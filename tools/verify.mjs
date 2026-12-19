#!/usr/bin/env node
/**
 * DNDL 4.0 fixed-layer checks. No browser required.
 * Verifies token exports, page CSS discipline, local references and docs hygiene.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];
const read = (p) => fs.readFile(path.join(root, p), "utf8");
const exists = async (p) => fs.access(path.join(root, p)).then(() => true, () => false);

const css = await read("tokens.css");
const vars = new Set([...css.matchAll(/(--dndl-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const tokens = JSON.parse(await read("tokens.json"));
for (const n of vars) {
  if (!(n in tokens.tokens.paper)) errors.push("tokens.json paper missing " + n);
  if (!(n in tokens.tokens.ink)) errors.push("tokens.json ink missing " + n);
}
if (tokens.version !== "4.0.0-alpha.1") errors.push("tokens.json version mismatch: " + tokens.version);
if (/--dndl-shadow-overlay|--dndl-signal\b|--dndl-on-signal/.test(css)) errors.push("tokens.css still contains legacy aliases or overlay shadows");
const badShadow = (value) => {
  const v = value.trim().replace(/;$/, "");
  if (v === "none" || v === "var(--dndl-shadow)") return false;
  if (/^0\s+0\s+0\b/.test(v) || /^inset\b/.test(v)) return false;
  return true;
};
for (const m of (await read("dndl.css")).replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/box-shadow\s*:\s*([^;}]+)/g)) {
  if (badShadow(m[1])) errors.push("dndl.css contains elevation/blur box-shadow: " + m[1].trim().slice(0, 100));
}
const qt = await read("dist/qt/dndl4_tokens.h");
const qtCount = Number((qt.match(/std::array<TokenValue, (\d+)>/) || [])[1]);
if (qtCount !== Object.keys(tokens.tokens.paper).length) errors.push("Qt header token count " + qtCount + " != " + Object.keys(tokens.tokens.paper).length);
const unity = await read("dist/unity/Dndl4Tokens.cs");
if (!unity.includes('Version = "4.0.0-alpha.1"')) errors.push("Unity token version mismatch");

const pageCss = [["docs.css", await read("docs.css")], ["template.css", await read("template.css")]];
for (const [name, text] of pageCss) {
  text.split("\n").forEach((line, i) => {
    const l = line.trim();
    if (/^\s*\/\*|^\s*\*/.test(l)) return;
    if (/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(l)) errors.push(name + ":" + (i + 1) + " raw color: " + l.slice(0, 120));
    if (/border-radius\s*:\s*(?!var\(--dndl-radius\)|0)/.test(l)) errors.push(name + ":" + (i + 1) + " non-token radius: " + l.slice(0, 120));
    for (const m of l.matchAll(/box-shadow\s*:\s*([^;}]+)/g)) if (badShadow(m[1])) errors.push(name + ":" + (i + 1) + " shadow: " + l.slice(0, 120));
    if (/linear-gradient|radial-gradient|backdrop-filter/.test(l)) errors.push(name + ":" + (i + 1) + " gradient/blur in page CSS: " + l.slice(0, 120));
    if (/!important/.test(l)) errors.push(name + ":" + (i + 1) + " !important: " + l.slice(0, 120));
    if (/font-family\s*:/.test(l) && !/font-family\s*:\s*var\(--dndl-font-(?:display|sans|mono|serif)\)\s*;/.test(l)) errors.push(name + ":" + (i + 1) + " literal font-family: " + l.slice(0, 120));
    if (/--d3-|\.d3-|dndl3/.test(l)) errors.push(name + ":" + (i + 1) + " legacy prefix: " + l.slice(0, 120));
    if (/endfield|终末地|panel--cut|#fffa00|Oswald|Tactical Archive/i.test(l)) errors.push(name + ":" + (i + 1) + " obsolete direction marker: " + l.slice(0, 120));
  });
}

const htmlFiles = (await fs.readdir(root)).filter((f) => f.endsWith(".html"));
for (const f of htmlFiles) {
  const s = await read(f);
  if (/style="[^"]*#[0-9a-fA-F]{3,8}/.test(s)) errors.push(f + ": inline hex style");
  if (/--d3-|\.d3-|dndl3/.test(s)) errors.push(f + ": legacy dndl3 reference");
  if (/endfield|终末地|panel--cut|#fffa00|Oswald|Tactical Archive/i.test(s)) errors.push(f + ": obsolete direction marker");
  if (!s.includes("tokens.css") || !s.includes("dndl.css")) errors.push(f + ": missing fixed layer stylesheet");
  for (const m of s.matchAll(/(?:href|src)="([^"#?:]+\.(?:css|js|svg|png|woff2|ttf|html))/g)) {
    if (m[1].startsWith("http")) continue;
    if (!(await exists(m[1]))) errors.push(f + ": missing reference " + m[1]);
  }
}
for (const shot of ["index.png", "foundations.png", "components.png", "templates.png", "template-console.png", "template-catalog.png", "template-form.png", "template-archive.png"]) {
  if (!(await exists("assets/screenshots/" + shot))) warnings.push("missing screenshot " + shot);
}
if (/\bTODO\b|\bFIXME\b/.test(await read("SPEC.md"))) warnings.push("TODO/FIXME in SPEC.md");

const rootDocs = ["README.md", "SPEC.md", "SKILL.md", "AGENTS.md", "PLATFORMS.md", "CHANGELOG.md", "THIRD-PARTY.md"];
const machinePath = /[A-Za-z]:[\\/](?:dev|Users|项目|research)\b|\/Users\/[A-Za-z]|\/home\/[a-z]|tools\/(?:shot|interact)\.mjs/i;
for (const f of rootDocs) {
  const lines = (await read(f)).split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (machinePath.test(line)) errors.push(f + ":" + (i + 1) + " machine-specific path or external tool reference: " + line.trim().slice(0, 120));
    for (const m of line.matchAll(/\]\(([^)]+)\)/g)) {
      const target = m[1].split("#")[0];
      if (!target || /^(?:https?:|mailto:)/.test(target)) continue;
      if (!(await exists(target))) errors.push(f + ":" + (i + 1) + " missing markdown link target: " + target);
    }
  }
}

console.log("DNDL 4.0 verify:", vars.size, "tokens,", htmlFiles.length, "pages");
if (warnings.length) console.log("warnings:\n  " + warnings.join("\n  "));
if (errors.length) {
  console.error("FAIL (" + errors.length + "):\n  " + errors.join("\n  "));
  process.exit(1);
}
console.log("PASS");
