#!/usr/bin/env node
// tokens.json -> the generated token block in css/dndl.css.
// The css map is the only place that binds a token to a custom property.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokensPath = path.join(root, "tokens.json");
const cssPath = path.join(root, "css", "dndl.css");
const beginMarker = "/* @tokens:begin";
const endMarker = "/* @tokens:end */";
const blockPattern = /\/\* @tokens:begin[^\n]*\*\/[\s\S]*?\/\* @tokens:end \*\//;

const tokens = JSON.parse(await readFile(tokensPath, "utf8"));

function resolveToken(dotted) {
  let value = tokens;
  for (const key of dotted.split(".")) {
    if (value === null || value === undefined || !(key in value)) {
      throw new Error(`tokens.json: css map points at missing path "${dotted}"`);
    }
    value = value[key];
  }
  return value;
}

function cssValue(spec) {
  if (typeof spec === "string") return spec;
  if (!spec || typeof spec.$ !== "string") {
    throw new Error("tokens.json: css value must be a string or an object with a $ path");
  }
  const raw = resolveToken(spec.$);
  if (typeof raw === "number") return `${raw}${spec.suffix ?? ""}`;
  if (typeof raw !== "string") {
    throw new Error(`tokens.json: css map path "${spec.$}" is not a scalar value`);
  }
  return raw + (spec.suffix ?? "");
}

function renderBlock(newline) {
  const lines = [
    "/* @tokens:begin — generated from tokens.json by scripts/build-tokens.mjs; do not edit by hand */"
  ];
  let count = 0;
  for (const [selector, declarations] of Object.entries(tokens.css)) {
    lines.push(`${selector}{`);
    for (const [name, spec] of Object.entries(declarations)) {
      lines.push(`  ${name}:${cssValue(spec)};`);
      count += 1;
    }
    lines.push("}");
  }
  lines.push(endMarker);
  return { text: lines.join(newline), count };
}

const mode = process.argv[2] ?? "--check";
if (mode !== "--check" && mode !== "--write") {
  console.error("usage: node scripts/build-tokens.mjs [--check|--write]");
  process.exit(2);
}

const css = await readFile(cssPath, "utf8");
const newline = css.includes("\r\n") ? "\r\n" : "\n";
const rendered = renderBlock(newline);
const match = css.match(blockPattern);

if (!match) {
  console.error("css/dndl.css: missing @tokens:begin/@tokens:end markers");
  process.exit(2);
}

const expectedNames = [...new Set(Object.values(tokens.css).flatMap((declarations) => Object.keys(declarations)))];
const mapped = new Set(expectedNames);

const outside = css.replace(blockPattern, "");
const outsideDeclarations = [];
outside.split(/\r?\n/).forEach((line, index) => {
  const declaration = line.match(/^\s*(--[\w-]+)\s*:/);
  if (declaration && mapped.has(declaration[1])) {
    outsideDeclarations.push(`${declaration[1]} (outside block, line ${index + 1})`);
  }
});
if (outsideDeclarations.length > 0) {
  console.error("css/dndl.css: token custom properties declared outside the generated block:");
  for (const item of outsideDeclarations) console.error(`  ${item}`);
  console.error("Move the value into tokens.json and run: npm run build");
  process.exit(1);
}

if (mode === "--write") {
  const updated = css.replace(blockPattern, rendered.text);
  await writeFile(cssPath, updated);
  console.log(`css/dndl.css: wrote ${rendered.count} custom properties across ${Object.keys(tokens.css).length} selectors`);
  process.exit(0);
}

const missing = expectedNames.filter((name) => !match[0].includes(`${name}:`));
if (missing.length > 0) {
  console.error(`css/dndl.css: generated block is missing ${missing.join(", ")}`);
  process.exit(1);
}

if (match[0] !== rendered.text) {
  const expectedLines = rendered.text.split(newline);
  const actualLines = match[0].split(newline);
  const index = expectedLines.findIndex((line, i) => line !== actualLines[i]);
  console.error("css/dndl.css: token block is stale. Run: npm run build");
  console.error(`  first difference at block line ${index + 1}`);
  console.error(`  tokens.json: ${expectedLines[index] ?? "<end of block>"}`);
  console.error(`  css/dndl.css: ${actualLines[index] ?? "<end of block>"}`);
  process.exit(1);
}

console.log(`css/dndl.css: ${rendered.count} custom properties across ${Object.keys(tokens.css).length} selectors match tokens.json`);
