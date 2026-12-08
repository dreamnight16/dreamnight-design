#!/usr/bin/env node
/**
 * Export tokens.css to tokens.json for tooling and non-CSS consumers.
 * No dependencies. Deterministic output.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await fs.readFile(path.join(root, "tokens.css"), "utf8");

function block(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(escaped + "\\s*\\{([\\s\\S]*?)\\}", "m"));
  if (!match) throw new Error("Missing token block: " + selector);
  const tokens = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^\s*(--d3-[a-z0-9-]+)\s*:\s*(.+?);\s*$/);
    if (m) tokens[m[1]] = m[2];
  }
  return tokens;
}

function group(tokens, prefix) {
  const out = {};
  for (const [name, value] of Object.entries(tokens)) {
    const key = name.replace("--d3-" + prefix + "-", "").replace("--d3-", "");
    out[key] = value;
  }
  return out;
}

const paper = block(":root");
const terminal = block('[data-theme="terminal"]');
const compact = block('[data-density="compact"]');
const comfortable = block('[data-density="comfortable"]');

const pick = (tokens, names) => Object.fromEntries(names.filter(n => tokens[n]).map(n => [n.replace("--d3-", ""), tokens[n]]));
const meta = {
  name: "DNDL 3.0",
  version: "3.0.0-rc.1",
  generated: "2026-12-08",
  source: "tokens.css",
  prefix: "d3",
  layers: { fixed: "type, colour roles, geometry, space, motion, components", config: "theme, density, depth", product: "page structure, domain components" }
};

const json = {
  $meta: meta,
  font: { display: paper["--d3-font-display"], sans: paper["--d3-font-sans"], narrow: paper["--d3-font-narrow"], mono: paper["--d3-font-mono"] },
  fontSize: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-fs-"))), "fs"),
  lineHeight: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-lh-"))), "lh"),
  fontWeight: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-fw-"))), "fw"),
  tracking: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-track-"))), "track"),
  color: {
    paper: Object.fromEntries(Object.entries(paper).filter(([k]) => /^--d3-(canvas|surface|ink|line|signal|brand|success|warning|danger|info|focus|overlay|on-|inverse-|accent-|selection|check-icon)/.test(k)).map(([k, v]) => [k.replace("--d3-", ""), v])),
    terminal: Object.fromEntries(Object.entries(terminal).filter(([k]) => /^--d3-(canvas|surface|ink|line|signal|brand|success|warning|danger|info|focus|overlay|on-|inverse-|accent-|selection|check-icon)/.test(k)).map(([k, v]) => [k.replace("--d3-", ""), v]))
  },
  space: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-space-"))), "space"),
  geometry: pick(paper, ["--d3-radius", "--d3-radius-circle", "--d3-border", "--d3-border-strong", "--d3-border-signal", "--d3-cut-sm", "--d3-cut-md", "--d3-cut-lg", "--d3-cut-xl"]),
  control: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-control-") || k.startsWith("--d3-icon-") || k.startsWith("--d3-target-"))), "control"),
  layout: pick(paper, ["--d3-container", "--d3-rail", "--d3-topbar", "--d3-gutter", "--d3-gutter-lg", "--d3-grid-gap", "--d3-grid-gap-lg"]),
  material: pick(paper, ["--d3-paper-grain-opacity", "--d3-acrylic", "--d3-acrylic-blur", "--d3-scan-line"]),
  shadow: pick(paper, ["--d3-shadow-1", "--d3-shadow-2", "--d3-shadow-3", "--d3-inset-line"]),
  motion: pick(paper, ["--d3-ease-standard", "--d3-ease-emphasis", "--d3-ease-exit", "--d3-dur-1", "--d3-dur-2", "--d3-dur-3", "--d3-dur-4", "--d3-dur-5", "--d3-stagger"]),
  z: group(pick(paper, Object.keys(paper).filter(k => k.startsWith("--d3-z-"))), "z"),
  density: {
    comfortable: Object.fromEntries(Object.entries(comfortable).map(([k, v]) => [k.replace("--d3-", ""), v])),
    compact: Object.fromEntries(Object.entries(compact).map(([k, v]) => [k.replace("--d3-", ""), v]))
  }
};

await fs.writeFile(path.join(root, "tokens.json"), JSON.stringify(json, null, 2) + "\n", "utf8");
console.log("tokens.json written:", Object.keys(json).length, "groups");
