// DNDL 3.0 · migration trial gate
// Drives a real Chromium over CDP, asserts content parity and visual invariants
// for migration/alice-about/, and writes migration/alice-about/report.json.
import fs from "node:fs";
import path from "node:path";

const BASE = "http://127.0.0.1:4173";
const URL_PAGE = BASE + "/migration/alice-about/";
const CDP_PORT = 9333;
const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "migration", "alice-about");
const shotDir = path.join(ROOT, "screenshots");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect() {
  const list = await (await fetch("http://127.0.0.1:" + CDP_PORT + "/json/list")).json();
  const target = list.find((t) => t.type === "page");
  if (!target) throw new Error("No CDP page target on " + CDP_PORT);
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
  });
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    } else if (m.method) {
      for (const fn of listeners.get(m.method) || []) fn(m.params);
    }
  });
  const send = (method, params = {}) => new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  return { send, on: (event, fn) => { if (!listeners.has(event)) listeners.set(event, []); listeners.get(event).push(fn); }, close: () => ws.close() };
}

const evaluate = async (cdp, expression) => {
  const r = await cdp.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result.value;
};

const waitReady = async (cdp) => {
  for (let i = 0; i < 80; i++) {
    if ((await evaluate(cdp, "document.readyState")) === "complete") break;
    await sleep(100);
  }
  await evaluate(cdp, "document.fonts.ready.then(() => true)").catch(() => {});
  await sleep(450);
};

const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

const overflow = () => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.position === "fixed" || cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (!(r.width > 0 && (r.right > vw + 1.5 || r.left < -1.5))) continue;
    let clipped = false;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const pc = getComputedStyle(p);
      if (/(auto|scroll|hidden|clip)/.test(pc.overflowX)) {
        const pr = p.getBoundingClientRect();
        if (pr.left >= -1.5 && pr.right <= vw + 1.5) { clipped = true; break; }
      }
    }
    if (!clipped) bad.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 90), left: Math.round(r.left), right: Math.round(r.right) });
    if (bad.length >= 8) break;
  }
  return { vw, docWidth: document.documentElement.scrollWidth, bad };
};

const contrast = () => {
  const parse = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(",").map((x) => parseFloat(x.trim()));
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = (c) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const bgOf = (el) => {
    let node = el;
    const stack = [];
    while (node && node !== document.documentElement) {
      const c = parse(getComputedStyle(node).backgroundColor);
      if (c && c.a > 0) stack.push(c);
      node = node.parentElement;
    }
    const base = parse(getComputedStyle(document.body).backgroundColor) || { r: 236, g: 236, b: 230, a: 1 };
    let bg = base;
    for (let i = stack.length - 1; i >= 0; i--) bg = blend(stack[i], bg);
    return bg;
  };
  const selectors = [".al-lede", ".al-section p", ".al-index__item", ".al-meta__k", ".al-meta__v", ".al-contact__state", ".al-foot p", ".d3-kicker", ".d3-topbar__link", ".d3-topbar__meta", ".al-section__en", ".al-index__note p"];
  const results = [];
  for (const sel of selectors) {
    for (const el of document.querySelectorAll(sel)) {
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") continue;
      const fg = parse(cs.color);
      if (!fg) continue;
      const bg = bgOf(el);
      const c = fg.a < 1 ? blend(fg, bg) : fg;
      const L1 = lum(c), L2 = lum(bg);
      const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const px = parseFloat(cs.fontSize);
      const large = px >= 24 || (px >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
      const min = large ? 3 : 4.5;
      results.push({ selector: sel, sample: (el.textContent || "").trim().slice(0, 16), ratio: Math.round(ratio * 100) / 100, px, large, pass: ratio >= min });
    }
  }
  return results;
};

const EXPECTED = [
  "非官方同人企划",
  "素材与署名",
  "隐私说明",
  "权利联络",
  "天童双子生日会是围绕爱丽丝与凯伊开展的非官方同人活动。",
  "展示素材按授权使用，署名随内容展示，权利归相应权利人所有。",
  "本站不设账号与站内报名；加载播放器会连接哔哩哔哩，外部报名资料由招募页所列收集方处理。",
  "联络方式待主办方公布。",
  "天童双子生日会的企划性质、素材权利和隐私说明。"
];

const pressTab = async (cdp) => {
  await cdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: "Tab", code: "Tab" });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: "Tab", code: "Tab" });
  await sleep(180);
};

const run = async () => {
  const cdp = await connect();
  const report = { generatedAt: new Date().toISOString(), url: URL_PAGE, assertions: [], screenshots: [], pass: false };
  const check = (name, cond, detail) => { report.assertions.push({ name, pass: !!cond, detail }); if (!cond) throw new Error(name + ": " + JSON.stringify(detail)); };
  try {
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: "try{localStorage.setItem('dndl-theme','paper')}catch(e){}" });
    const networkErrors = [];
    cdp.on("Network.responseReceived", (p) => { if (p.response.status >= 400) networkErrors.push({ status: p.response.status, url: p.response.url }); });
    cdp.on("Network.loadingFailed", (p) => { if (!p.canceled) networkErrors.push({ status: 0, url: p.requestId, error: p.errorText }); });
    const consoleErrors = [];
    cdp.on("Runtime.consoleAPICalled", (p) => { if (p.type === "error") consoleErrors.push(p.args.map((a) => a.value || a.description).join(" ")); });

    const viewport = (width, height) => cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    const shot = async (name, full = false) => {
      const opts = { format: "png", fromSurface: true, captureBeyondViewport: full };
      if (full) {
        const m = await cdp.send("Page.getLayoutMetrics");
        const size = m.cssContentSize || m.contentSize;
        opts.clip = { x: 0, y: 0, width: Math.ceil(size.width), height: Math.ceil(size.height), scale: 1 };
      }
      const r = await cdp.send("Page.captureScreenshot", opts);
      const file = path.join(OUT, name + ".png");
      fs.writeFileSync(file, Buffer.from(r.data, "base64"));
      report.screenshots.push(path.relative(ROOT, file).replaceAll("\\", "/"));
    };

    await viewport(1440, 1000);
    await cdp.send("Page.navigate", { url: URL_PAGE });
    await waitReady(cdp);
    check("theme is paper", (await evaluate(cdp, "document.documentElement.dataset.theme")) === "paper");

    const page = await evaluate(cdp, `(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      h1: document.querySelector('h1')?.textContent.trim(),
      sections: [...document.querySelectorAll('.al-section')].map(s => ({ id: s.id, h2: s.querySelector('h2')?.textContent.trim(), p: [...s.querySelectorAll(':scope > p')].map(p => p.textContent.trim()) })),
      facts: [...document.querySelectorAll('.al-facts div')].map(d => [d.querySelector('dt')?.textContent.trim(), d.querySelector('dd')?.textContent.trim()]),
      bodyText: document.querySelector('.al-page')?.innerText || '',
      topbar: [...document.querySelectorAll('.d3-topbar__link')].map(a => a.textContent.trim()),
      index: [...document.querySelectorAll('.al-index__item')].map(a => a.textContent.replace(/\\s+/g, ' ').trim()),
      railLabel: document.querySelector('.d3-rail__label')?.textContent.trim()
    }))()`);
    check("title", page.title === "关于本站 · 天童双子生日会", page.title);
    check("h1", page.h1 === "关于本站", page.h1);
    check("description parity", page.description === "天童双子生日会的企划性质、素材权利和隐私说明。", page.description);
    check("four sections", page.sections.length === 4 && page.sections.map(s => s.h2).join(" / ") === "非官方同人企划 / 素材与署名 / 隐私说明 / 权利联络", page.sections.map(s => s.h2));
    for (const sentence of EXPECTED) check("content parity: " + sentence.slice(0, 18), page.bodyText.includes(sentence));
    check("three privacy facts", page.facts.length === 3 && page.facts.map(f => f.join("=")).join(";") === "账号=不设;站内报名=不设;外部播放器=哔哩哔哩", page.facts);
    check("topbar navigation", page.topbar.join(" / ") === "首页 / 2026 回顾 / 作品 / 关于本站", page.topbar);
    check("contents index", page.index.length === 4, page.index);
    check("rail identity", page.railLabel === "Tendou Twins Birthday · 2027", page.railLabel);

    const ov = await evaluate(cdp, "(" + overflow.toString() + ")()");
    check("desktop no overflow", ov.docWidth === 1440 && ov.bad.length === 0, ov);
    const contrastResults = await evaluate(cdp, "(" + contrast.toString() + ")()");
    const contrastFailures = contrastResults.filter((c) => !c.pass);
    check("desktop contrast", contrastFailures.length === 0, contrastFailures);
    check("fonts", await evaluate(cdp, "document.fonts.check('16px \"Noto Serif SC\"') && document.fonts.check('16px \"Noto Sans SC\"') && document.fonts.check('16px \"Oswald\"') && document.fonts.check('16px \"IBM Plex Mono\"')"));
    await shot("after-1440");
    await shot("after-1440-full", true);

    // Keyboard: first Tab must reveal the skip link, not lose focus in the rail.
    await evaluate(cdp, "document.body.focus()");
    await pressTab(cdp);
    const skip = await evaluate(cdp, "(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return { cls: a.className, text: a.textContent.trim(), top: Math.round(r.top), visible: r.top >= 0 && getComputedStyle(a).transform !== 'none' }; })()");
    check("skip link is first tab stop", skip.cls.includes("d3-skip-link") && skip.top >= 0, skip);
    await evaluate(cdp, "document.activeElement && document.activeElement.blur()");

    // Theme switch through the real control, then back.
    await evaluate(cdp, "document.querySelector('[data-theme-toggle]').click()");
    await sleep(450);
    check("terminal theme applies", (await evaluate(cdp, "document.documentElement.dataset.theme")) === "terminal");
    const terminalContrast = await evaluate(cdp, "(" + contrast.toString() + ")()");
    const terminalFailures = terminalContrast.filter((c) => !c.pass);
    check("terminal contrast", terminalFailures.length === 0, terminalFailures);
    await shot("after-terminal");
    await evaluate(cdp, "document.querySelector('[data-theme-toggle]').click()");
    await sleep(250);

    await viewport(390, 844);
    await cdp.send("Page.navigate", { url: URL_PAGE });
    await waitReady(cdp);
    const ovMobile = await evaluate(cdp, "(" + overflow.toString() + ")()");
    check("mobile no overflow", ovMobile.vw === 390 && ovMobile.docWidth === 390 && ovMobile.bad.length === 0, ovMobile);
    check("mobile navigation visible", await evaluate(cdp, "(() => { const n = document.querySelector('.d3-topbar__nav'); const r = n.getBoundingClientRect(); return getComputedStyle(n).display !== 'none' && r.height > 0 && r.width > 0; })()"));
    await shot("after-390");

    check("no console errors", consoleErrors.length === 0, consoleErrors);
    check("no network errors", networkErrors.length === 0, networkErrors);
    check("no broken local links", await evaluate(cdp, `(async () => { const bad=[]; for (const a of document.querySelectorAll('a[href]')) { const href=a.getAttribute('href'); if (!href || href.startsWith('#') || /^https?:/.test(href)) continue; const u=new URL(href, location.href); if (u.origin!==location.origin) continue; const r=await fetch(u,{method:'HEAD'}); if(!r.ok) bad.push([href,r.status]); } return bad; })()`).then((b) => b.length === 0));

    report.pass = true;
    report.contrast = contrastResults;
    report.contrastTerminal = terminalContrast;
    report.overflow = { desktop: ov, mobile: ovMobile };
    fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2) + "\n", "utf8");
    console.log(JSON.stringify({ pass: report.pass, assertions: report.assertions.length, screenshots: report.screenshots, contrast: contrastResults.length }, null, 2));
  } catch (error) {
    report.error = String(error && error.stack || error);
    fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2) + "\n", "utf8");
    console.error("MIGRATION VERIFY FAILED:", error.message);
    process.exitCode = 1;
  } finally {
    cdp.close();
  }
};

await run();
