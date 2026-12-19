#!/usr/bin/env node
/**
 * Check that every var(--d3-*) reference resolves to a token defined in tokens.css,
 * and report tokens that are defined but never referenced. Exit 1 on undefined.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFile(path.join(root, p), "utf8");
const files = ["dndl.css", "pages.css", "index.html", "migration/alice-about/index.html", "migration/alice-about/about.css"];
const defined = new Set();
for (const file of ["tokens.css", "dndl.css", "pages.css"]) {
  const text = await read(file);
  for (const m of text.matchAll(/(--d3-[a-z0-9-]+)\s*:/g)) defined.add(m[1]);
}
for (const dir of ["pages"]) {
  for (const f of await fs.readdir(path.join(root, dir))) if (f.endsWith(".html")) files.push(dir + "/" + f);
}
let undefinedCount = 0;
const used = new Set();
for (const file of files) {
  const text = await read(file);
  for (const m of text.matchAll(/var\(\s*(--d3-[a-z0-9-]+)\s*([,)])/g)) {
    const [, name, terminator] = m;
    used.add(name);
    // A custom property supplied by markup/JS is valid when the CSS declares a fallback.
    if (!defined.has(name) && terminator !== ",") { console.error("UNDEFINED " + name + " in " + file); undefinedCount++; }
  }
}
const unused = [...defined].filter(t => !used.has(t)).sort();
console.log(JSON.stringify({ defined: defined.size, referenced: used.size, undefined: undefinedCount, unused }, null, 2));
if (undefinedCount) process.exit(1);
