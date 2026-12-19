#!/usr/bin/env node
/**
 * DNDL 3.0 visual + interaction verification.
 *
 * Prerequisite: a static server (node tools/serve.mjs 4173) and a Chromium
 * browser with CDP on port 9333. If CDP is not reachable, this script starts
 * Edge/Chrome headless itself (Windows path detection).
 *
 * Usage: node tools/verify.mjs
 * Output: screenshots/*.png, screenshots/report.json
 */
import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = process.env.DNDL_BASE || "http://127.0.0.1:4173";
const cdpPort = Number(process.env.DNDL_CDP_PORT || 9333);
const shotDir = path.join(root, "screenshots");
const pages = ["index", "project", "browse", "desktop", "settings", "lab", "doujin", "components"];
const urlFor = (name) => name === "index" ? base + "/index.html" : base + "/pages/" + name + ".html";
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function ensureBrowser() {
  try {
    const r = await fetch("http://127.0.0.1:" + cdpPort + "/json/version");
    if (r.ok) return null;
  } catch {}
  const candidates = [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe"
  ];
  let exe = null;
  for (const c of candidates) { try { await fs.access(c); exe = c; break; } catch {} }
  if (!exe) throw new Error("No Chromium browser found and CDP is not running on " + cdpPort);
  const profile = path.join(root, ".runtime-browser-profile", "verify");
  await fs.mkdir(profile, { recursive: true });
  const child = spawn(exe, [
    "--headless=new", "--remote-debugging-port=" + cdpPort, "--user-data-dir=" + profile,
    "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--hide-scrollbars", "about:blank"
  ], { detached: true, stdio: "ignore", windowsHide: true });
  child.unref();
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch("http://127.0.0.1:" + cdpPort + "/json/version"); if (r.ok) return child.pid; } catch {}
    await sleep(250);
  }
  throw new Error("Browser did not expose CDP on port " + cdpPort);
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let id = 0;
    const pending = new Map();
    const listeners = new Map();
    ws.addEventListener("open", () => resolve({
      send(method, params = {}) {
        return new Promise((res, rej) => {
          const mid = ++id; pending.set(mid, { res, rej });
          ws.send(JSON.stringify({ id: mid, method, params }));
        });
      },
      on(method, fn) {
        const arr = listeners.get(method) || []; arr.push(fn); listeners.set(method, arr);
      },
      close: () => ws.close()
    }));
    ws.addEventListener("error", reject);
    ws.addEventListener("message", ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
        msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
      } else if (msg.method) {
        for (const fn of listeners.get(msg.method) || []) fn(msg.params);
      }
    });
  });
}

const evaluate = async (cdp, expression) => {
  const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true, userGesture: true });
  if (r.exceptionDetails) throw new Error("evaluate failed: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};

const waitReady = async (cdp, timeout = 12000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const state = await evaluate(cdp, "document.readyState");
    if (state === "complete") break;
    await sleep(100);
  }
  await evaluate(cdp, "document.fonts.ready.then(() => true)").catch(() => {});
  await sleep(450);
};

const overflowCheck = () => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.position === "fixed" || cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (!(r.width > 0 && (r.right > vw + 1.5 || r.left < -1.5))) continue;
    // A descendant may extend past the viewport inside its own scroll container.
    // That is intentional local scrolling, not page overflow; the container is
    // still checked on its own.
    let clipped = false;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const pc = getComputedStyle(p);
      if (/(auto|scroll|hidden|clip)/.test(pc.overflowX)) {
        const pr = p.getBoundingClientRect();
        if (pr.left >= -1.5 && pr.right <= vw + 1.5) { clipped = true; break; }
      }
    }
    if (clipped) continue;
    bad.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 90), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) });
    if (bad.length >= 8) break;
  }
  return { vw, docWidth: document.documentElement.scrollWidth, bad };
};

const imageCheck = () => [...document.images]
  .filter(img => !img.complete || img.naturalWidth === 0)
  .map(img => ({ src: img.getAttribute("src"), alt: img.alt }));

const fontCheck = () => ({
  status: document.fonts.status,
  sans: document.fonts.check('16px "Noto Sans SC"'),
  serif: document.fonts.check('16px "Noto Serif SC"'),
  narrow: document.fonts.check('16px "Oswald"'),
  mono: document.fonts.check('16px "IBM Plex Mono"'),
  body: getComputedStyle(document.body).fontFamily
});

const contrastCheck = () => {
  const sel = [".d3-body", ".d3-lede", ".d3-caption", ".d3-kicker", ".d3-small", ".d3-btn--primary", ".d3-nav__item", ".d3-topbar__link", ".d3-label", ".d3-table td", ".d3-card__excerpt", ".d3-status", ".d3-spec-list dd", ".dj-hero__title", ".dj-hero__sub"];
  const parse = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(",").map(x => parseFloat(x.trim()));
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
    const base = parse(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
    let out = base.a < 1 ? { r: 255, g: 255, b: 255, a: 1 } : base;
    for (let i = stack.length - 1; i >= 0; i--) out = blend(stack[i], out);
    return out;
  };
  const out = [];
  for (const s of sel) {
    const el = document.querySelector(s); if (!el) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const fg0 = parse(cs.color); if (!fg0) continue;
    const bg = bgOf(el);
    const fg = fg0.a < 1 ? blend(fg0, bg) : fg0;
    const L1 = Math.max(lum(fg), lum(bg)), L2 = Math.min(lum(fg), lum(bg));
    const ratio = Math.round(((L1 + 0.05) / (L2 + 0.05)) * 100) / 100;
    const px = parseFloat(cs.fontSize);
    const bold = parseInt(cs.fontWeight, 10) >= 700;
    const large = px >= 24 || (px >= 18.66 && bold);
    out.push({ selector: s, ratio, px, large, pass: ratio >= (large ? 3 : 4.5) });
  }
  return out;
};

const run = async () => {
  await fs.mkdir(shotDir, { recursive: true });
  const spawned = await ensureBrowser();
  const list = await (await fetch("http://127.0.0.1:" + cdpPort + "/json/list")).json();
  const target = list.find(t => t.type === "page");
  if (!target) throw new Error("No page target");
  const cdp = await connect(target.webSocketDebuggerUrl);
  await cdp.send("Page.enable"); await cdp.send("Runtime.enable"); await cdp.send("Log.enable"); await cdp.send("Network.enable");
  const consoleErrors = [];
  const networkErrors = [];
  cdp.on("Runtime.exceptionThrown", p => consoleErrors.push({ type: "exception", text: p.exceptionDetails?.exception?.description || p.exceptionDetails?.text }));
  cdp.on("Log.entryAdded", p => { if (p.entry.level === "error") consoleErrors.push({ type: "log", text: p.entry.text }); });
  cdp.on("Runtime.consoleAPICalled", p => { if (p.type === "error") consoleErrors.push({ type: "console", text: p.args.map(a => a.value || a.description).join(" ") }); });
  cdp.on("Network.responseReceived", p => { if (p.response.status >= 400) networkErrors.push({ status: p.response.status, url: p.response.url }); });
  cdp.on("Network.loadingFailed", p => { if (!p.canceled) networkErrors.push({ status: 0, url: p.requestId, error: p.errorText }); });

  const viewport = async (width, height, mobile = false) => {
    await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
  };
  const shot = async (name) => {
    const r = await cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    await fs.writeFile(path.join(shotDir, name + ".png"), Buffer.from(r.data, "base64"));
  };
  const shotFull = async (name) => {
    const m = await cdp.send("Page.getLayoutMetrics");
    const size = m.cssContentSize || m.contentSize;
    const height = Math.min(Math.ceil(size.height), 12000);
    const r = await cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: true, clip: { x: 0, y: 0, width: Math.ceil(size.width), height, scale: 1 } });
    await fs.writeFile(path.join(shotDir, name + ".png"), Buffer.from(r.data, "base64"));
  };
  const load = async (name) => {
    await cdp.send("Page.navigate", { url: urlFor(name) });
    await waitReady(cdp);
    await evaluate(cdp, "document.fonts.ready.then(() => true)").catch(() => {});
    await evaluate(cdp, "scrollTo(0,0)");
    await sleep(300);
  };

  const report = { generatedAt: new Date().toISOString(), base, pages: {}, interactions: [], reducedMotion: null, mobile: [], consoleErrors, contrast: {}, offsets: {} };

  await viewport(1440, 900, false);
  for (const name of pages) {
    await load(name);
    report.pages[name] = {
      overflow: await evaluate(cdp, "(" + overflowCheck.toString() + ")()"),
      images: await evaluate(cdp, "(" + imageCheck.toString() + ")()"),
      fonts: await evaluate(cdp, "(" + fontCheck.toString() + ")()"),
      title: await evaluate(cdp, "document.title")
    };
    report.contrast[name] = await evaluate(cdp, "(" + contrastCheck.toString() + ")()");
    await shot(name + "-paper");
    if (["index", "project", "browse", "components"].includes(name)) await shotFull(name + "-full");
  }

  // Theme: one semantic switch, all pages follow.
  await load("index");
  await evaluate(cdp, "document.querySelector('[data-theme-toggle]').click()");
  await sleep(500);
  report.themeAfterToggle = await evaluate(cdp, "document.documentElement.getAttribute('data-theme')");
  await shot("index-terminal");
  await load("components");
  report.themePersisted = await evaluate(cdp, "document.documentElement.getAttribute('data-theme')");
  report.contrastTerminal = {};
  for (const name of pages) {
    await load(name);
    report.contrastTerminal[name] = await evaluate(cdp, "(" + contrastCheck.toString() + ")()");
    await shot(name + "-terminal");
  }
  await evaluate(cdp, "document.querySelector('[data-theme-toggle]').click()");
  await sleep(300);
  report.themeBack = await evaluate(cdp, "document.documentElement.getAttribute('data-theme')");

  // Interactions.
  const click = async (selector) => evaluate(cdp, "(() => { const el = document.querySelector(" + JSON.stringify(selector) + "); if (!el) throw new Error('missing " + selector.replace(/'/g, "") + "'); el.click(); return true; })()");
  const pressEscape = async () => {
    await cdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
    await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  };
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const interaction = async (name, fn) => {
    try { const detail = await fn(); report.interactions.push({ name, pass: true, detail }); }
    catch (e) { report.interactions.push({ name, pass: false, error: String(e.message || e) }); }
  };

  await load("browse");
  await interaction("browse: expand opens in place", async () => {
    await click("[data-expand-trigger]");
    await sleep(450);
    const detail = await evaluate(cdp, "(() => { const t = document.querySelector('[data-expand-trigger]'); const p = document.getElementById(t.getAttribute('aria-controls')); return { expanded: t.getAttribute('aria-expanded'), open: p.classList.contains('is-open'), height: Math.round(p.getBoundingClientRect().height) }; })()");
    assert(detail.expanded === "true", "aria-expanded is " + detail.expanded);
    assert(detail.open, "expand panel is not open");
    assert(detail.height > 40, "expand panel height is " + detail.height);
    return detail;
  });
  await interaction("browse: filter chips use the fixed control style", async () => {
    const detail = await evaluate(cdp, "(() => { const active = document.querySelector('.d3-chip.is-active'); const idle = [...document.querySelectorAll('.d3-chip')].find(c => !c.classList.contains('is-active')); const a = getComputedStyle(active), i = getComputedStyle(idle); return { activeBg: a.backgroundColor, idleBg: i.backgroundColor, height: parseFloat(i.height), border: i.borderTopStyle, radius: i.borderRadius, font: parseFloat(i.fontSize) }; })()");
    assert(detail.activeBg !== detail.idleBg, "active and idle chips have the same background: " + JSON.stringify(detail));
    assert(detail.height === 28, "chip height is " + detail.height);
    assert(detail.border === "solid", "chip border is " + detail.border);
    assert(detail.radius === "0px", "chip radius is " + detail.radius);
    assert(detail.font <= 12, "chip font is " + detail.font);
    return detail;
  });
  await interaction("browse: dialog opens and closes on Escape", async () => {
    await click('[data-dialog-open="dlg-new"]');
    await sleep(400);
    const opened = await evaluate(cdp, "document.getElementById('dlg-new').open");
    assert(opened, "dialog did not open");
    await pressEscape();
    await sleep(400);
    const closed = !(await evaluate(cdp, "document.getElementById('dlg-new').open"));
    const focus = await evaluate(cdp, "document.activeElement.getAttribute('data-dialog-open')");
    assert(closed, "dialog stayed open after Escape");
    assert(focus === "dlg-new", "focus did not return to the trigger (" + focus + ")");
    return { opened, closed, focusReturned: focus === "dlg-new" };
  });

  await load("components");
  await interaction("components: tabs switch", async () => {
    await click("#tab-2");
    await sleep(250);
    const detail = await evaluate(cdp, "({ selected: document.getElementById('tab-2').getAttribute('aria-selected'), panelHidden: document.getElementById('panel-2').hidden, panel3Hidden: document.getElementById('panel-3').hidden })");
    assert(detail.selected === "true" && detail.panelHidden === false && detail.panel3Hidden === true, "tab state is " + JSON.stringify(detail));
    return detail;
  });
  await interaction("components: side nav label precedes its index", async () => {
    const detail = await evaluate(cdp, "(() => { const item = document.querySelector('.d3-nav__item'); const label = item.firstElementChild.getBoundingClientRect(); const index = item.querySelector('.d3-nav__index').getBoundingClientRect(); return { labelLeft: Math.round(label.left), labelWidth: Math.round(label.width), indexLeft: Math.round(index.left), text: item.textContent.trim() }; })()");
    assert(detail.labelWidth > 10, "nav label has no width: " + JSON.stringify(detail));
    assert(detail.labelLeft < detail.indexLeft, "nav label is not before the index: " + JSON.stringify(detail));
    return detail;
  });
  await interaction("components: menu opens, Escape closes", async () => {
    await click("[data-menu-trigger='menu-demo']");
    await sleep(200);
    const opened = await evaluate(cdp, "!document.getElementById('menu-demo').hidden");
    assert(opened, "menu did not open");
    await pressEscape();
    await sleep(300);
    const closed = await evaluate(cdp, "document.getElementById('menu-demo').hidden");
    const focus = await evaluate(cdp, "document.activeElement.getAttribute('data-menu-trigger')");
    assert(closed, "menu stayed open after Escape");
    assert(focus === "menu-demo", "menu focus did not return to trigger (" + focus + ")");
    return { opened, closed, focus };
  });
  await interaction("components: dialog opens and closes", async () => {
    await click('[data-dialog-open="dlg-demo"]');
    await sleep(300);
    const opened = await evaluate(cdp, "document.getElementById('dlg-demo').open");
    assert(opened, "dialog did not open");
    await click('[data-dialog-close]');
    await sleep(300);
    const closed = !(await evaluate(cdp, "document.getElementById('dlg-demo').open"));
    assert(closed, "dialog did not close from the close button");
    return { opened, closed };
  });
  await interaction("components: range output updates", async () => {
    const value = await evaluate(cdp, "(() => { const r = document.getElementById('cg-range'); const o = document.getElementById('cg-range-out'); r.value = 1200; r.dispatchEvent(new Event('input', { bubbles: true })); return o.textContent.trim(); })()");
    assert(value === "1200", "range output is " + value);
    return value;
  });
  await interaction("components: depth layer responds to pointer", async () => {
    await evaluate(cdp, "document.querySelector('[data-depth-root]').scrollIntoView({ block: 'center', behavior: 'instant' })");
    await sleep(450);
    const box = await evaluate(cdp, "(() => { const el = document.querySelector('[data-depth-root]'); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top, bottom: r.bottom, scrollY }; })()");
    assert(box.y > 0 && box.y < 900, "depth demo is outside the viewport: " + JSON.stringify(box));
    await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x + 40, y: box.y + 20 });
    await sleep(400);
    const transforms = await evaluate(cdp, "([...document.querySelectorAll('[data-depth]')].map(e => getComputedStyle(e).transform))");
    const moved = transforms.filter(t => /matrix\(1, 0, 0, 1, (-?\d+\.?\d*), (-?\d+\.?\d*)\)/.test(t) && t !== "matrix(1, 0, 0, 1, 0, 0)");
    assert(moved.length >= 1, "no depth layer moved: " + JSON.stringify(transforms));
    return { transforms, moved: moved.length, scrollY: box.scrollY };
  });

  await load("desktop");
  await interaction("desktop: density switch", async () => {
    await click("[data-density-set='compact']");
    await sleep(200);
    const density = await evaluate(cdp, "document.documentElement.getAttribute('data-density')");
    assert(density === "compact", "density is " + density);
    return density;
  });

  await load("settings");
  await interaction("settings: theme swatch", async () => {
    await click("[data-theme-set='terminal']");
    await sleep(300);
    const theme = await evaluate(cdp, "document.documentElement.getAttribute('data-theme')");
    assert(theme === "terminal", "theme is " + theme);
    return theme;
  });
  await click("[data-theme-set='paper']");

  // Reduced motion: transforms and parallax must be inert.
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await load("components");
  report.reducedMotion = await evaluate(cdp, "({ matches: matchMedia('(prefers-reduced-motion: reduce)').matches, transition: getComputedStyle(document.querySelector('.d3-btn')).transitionDuration })");
  await evaluate(cdp, "document.querySelector('[data-depth-root]').scrollIntoView({ block: 'center', behavior: 'instant' })");
  await sleep(300);
  const stillBox = await evaluate(cdp, "(() => { const r = document.querySelector('[data-depth-root]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()");
  await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: stillBox.x + 30, y: stillBox.y + 20 });
  await sleep(300);
  report.reducedMotion.parallax = await evaluate(cdp, "getComputedStyle(document.querySelector('[data-depth=\"4\"]') || document.querySelector('[data-depth]')).transform");
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });

  // Mobile pass at a true 390 CSS px viewport (no shrink-to-fit).
  await viewport(390, 844, false);
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  for (const name of pages) {
    await load(name);
    const overflow = await evaluate(cdp, "(" + overflowCheck.toString() + ")()");
    assert(overflow.vw === 390, "mobile viewport is " + overflow.vw + "px, not 390px");
    report.mobile.push({ name, overflow });
    await shot(name + "-mobile");
  }
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await viewport(1440, 900, false);

  // Offsets: verify shared shell geometry is identical across pages.
  for (const name of pages) {
    await load(name);
    report.offsets[name] = await evaluate(cdp, "(() => { const r = (s) => { const el = document.querySelector(s); if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; }; return { rail: r('.d3-rail'), topbar: r('.d3-topbar'), main: r('main') }; })()");
  }

  // Broken-link crawl: every internal link and asset must resolve.
  const linkTargets = new Map();
  for (const name of pages) {
    await load(name);
    const hrefs = await evaluate(cdp, "([...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => h.startsWith('http://127.0.0.1:4173')))");
    for (const href of hrefs) linkTargets.set(href, true);
  }
  report.links = { total: 0, failed: [] };
  for (const href of linkTargets.keys()) {
    report.links.total++;
    try {
      const res = await fetch(href, { method: "GET" });
      if (!res.ok) report.links.failed.push({ href, status: res.status });
    } catch (e) {
      report.links.failed.push({ href, status: 0, error: String(e) });
    }
  }

  const shellKeys = Object.keys(report.offsets);
  const shellOf = (o) => ({ rail: o.rail, topbar: o.topbar, main: { x: o.main.x, y: o.main.y, w: o.main.w } });
  const shellRef = shellOf(report.offsets[shellKeys[0]]);
  report.shellConsistent = shellKeys.every(k => JSON.stringify(shellOf(report.offsets[k])) === JSON.stringify(shellRef));

  report.pass = {
    noPageErrors: report.consoleErrors.length === 0,
    noNetworkErrors: networkErrors.length === 0,
    noOverflowDesktop: Object.values(report.pages).every(p => p.overflow.docWidth <= p.overflow.vw + 1 && p.overflow.bad.length === 0),
    noOverflowMobile: report.mobile.every(m => m.overflow.docWidth <= m.overflow.vw + 1 && m.overflow.bad.length === 0),
    fontsLoaded: Object.values(report.pages).every(p => p.fonts.sans && p.fonts.serif && p.fonts.narrow && p.fonts.mono),
    imagesOk: Object.values(report.pages).every(p => p.images.length === 0),
    contrastPass: Object.values(report.contrast).every(list => list.every(c => c.pass)),
    terminalContrastPass: Object.values(report.contrastTerminal || {}).every(list => list.every(c => c.pass)),
    interactionsPass: report.interactions.every(i => i.pass),
    themeSwitch: report.themeAfterToggle === "terminal" && report.themePersisted === "terminal" && report.themeBack === "paper",
    reducedMotion: report.reducedMotion.matches === true && (report.reducedMotion.parallax === "none" || report.reducedMotion.parallax === "matrix(1, 0, 0, 1, 0, 0)"),
    shellConsistent: report.shellConsistent,
    linksOk: report.links.failed.length === 0
  };
  report.pass.all = Object.values(report.pass).every(Boolean);

  await fs.writeFile(path.join(shotDir, "report.json"), JSON.stringify(report, null, 2), "utf8");
  console.log(JSON.stringify({ pass: report.pass, interactions: report.interactions, contrastFailures: Object.entries(report.contrast).flatMap(([p, list]) => list.filter(c => !c.pass).map(c => ({ page: p, ...c }))), terminalContrastFailures: Object.entries(report.contrastTerminal || {}).flatMap(([p, list]) => list.filter(c => !c.pass).map(c => ({ page: p, ...c }))), consoleErrors: report.consoleErrors, networkErrors, links: report.links, mobile: report.mobile.map(m => ({ name: m.name, vw: m.overflow.vw, docWidth: m.overflow.docWidth, bad: m.overflow.bad })), reducedMotion: report.reducedMotion, spawned: spawned || null }, null, 2));
  cdp.close();
};

run().catch(e => { console.error(e); process.exit(1); });