#!/usr/bin/env node
// tokens.json -> Qt C++ header and mobile CSS/JSON.
// The generated files carry concrete values so consumers without a CSS
// custom-property engine (Qt) and consumers without a browser (mobile JSON)
// read the same source. Values that reference another custom property are
// resolved against the :root declarations.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tokensPath = path.join(root, "tokens.json");
const outputs = [
  {
    path: path.join(root, "dist", "qt", "dndl_tokens.h"),
    label: "dist/qt/dndl_tokens.h",
    render: renderQtHeader
  },
  {
    path: path.join(root, "dist", "mobile", "dndl-tokens.css"),
    label: "dist/mobile/dndl-tokens.css",
    render: renderMobileCss
  },
  {
    path: path.join(root, "dist", "mobile", "dndl-tokens.json"),
    label: "dist/mobile/dndl-tokens.json",
    render: renderMobileJson
  }
];

const tokens = JSON.parse(await readFile(tokensPath, "utf8"));
const baseSelector = ":root";
const baseTokens = tokens.css?.[baseSelector];
if (!baseTokens) throw new Error("tokens.json: css map has no :root selector");

function resolvePath(dotted) {
  let value = tokens;
  for (const key of dotted.split(".")) {
    if (value === null || value === undefined || !(key in value)) {
      throw new Error(`tokens.json: css map points at missing path "${dotted}"`);
    }
    value = value[key];
  }
  return value;
}

function rawValue(spec) {
  if (typeof spec === "string") return spec;
  if (!spec || typeof spec.$ !== "string") {
    throw new Error("tokens.json: css value must be a string or an object with a $ path");
  }
  const raw = resolvePath(spec.$);
  if (typeof raw === "number") return `${raw}${spec.suffix ?? ""}`;
  if (typeof raw !== "string") {
    throw new Error(`tokens.json: css map path "${spec.$}" is not a scalar value`);
  }
  return raw + (spec.suffix ?? "");
}

function resolveVar(value, stack = []) {
  return value.replace(/var\((--[\w-]+)\)/g, (_, name) => {
    if (stack.includes(name)) {
      throw new Error(`tokens.json: circular custom property ${name}`);
    }
    const spec = baseTokens[name];
    if (!spec) {
      throw new Error(`tokens.json: custom property ${name} is not declared in :root`);
    }
    return resolveVar(rawValue(spec), [...stack, name]);
  });
}

function resolvedValue(spec) {
  return resolveVar(rawValue(spec));
}

function cppString(value) {
  return JSON.stringify(value);
}

function cppName(cssName) {
  return (
    "k" +
    cssName
      .replace(/^--/, "")
      .split("-")
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join("")
  );
}

function renderTokenArray(name, selector) {
  const declarations = tokens.css[selector];
  if (!declarations) throw new Error(`tokens.json: missing selector ${selector}`);
  const lines = [`inline constexpr Token ${name}[] = {`];
  for (const [tokenName, spec] of Object.entries(declarations)) {
    lines.push(`  {${cppString(tokenName)}, ${cppString(resolvedValue(spec))}},`);
  }
  lines.push("};");
  return lines;
}

function renderQtHeader() {
  const productSelectors = Object.keys(tokens.css).filter((selector) =>
    /^\[data-product="[^"]+"\]$/.test(selector)
  );
  const expressionSelectors = Object.keys(tokens.css).filter((selector) =>
    /^\[data-expression="[^"]+"\]$/.test(selector)
  );

  const lines = [
    `// Generated from tokens.json ${tokens.version} by scripts/export-platform-tokens.mjs; do not edit.`,
    "#pragma once",
    "",
    "#include <cstddef>",
    "#include <string_view>",
    "",
    "namespace dndl::tokens {",
    "",
    `inline constexpr std::string_view kVersion = ${cppString(tokens.version)};`
  ];

  const colors = Object.entries(baseTokens).filter(([name]) =>
    /^--(?:ref|sys|moe)-/.test(name)
  );
  for (const [name, spec] of colors) {
    lines.push(`inline constexpr std::string_view ${cppName(name)} = ${cppString(resolvedValue(spec))};`);
  }

  const space = tokens.space;
  lines.push(`inline constexpr int kSpaceUnit = ${space.unit};`);
  space.steps.forEach((value, index) => {
    lines.push(`inline constexpr int kSpace${index + 1} = ${value};`);
  });
  lines.push(
    `inline constexpr int kSpaceRail = ${space.rail};`,
    `inline constexpr int kSpaceTop = ${space.top};`,
    `inline constexpr int kSpacePage = ${space.page};`,
    `inline constexpr int kSpaceStage = ${space.stage};`,
    `inline constexpr int kControlHeight = ${space.control};`,
    `inline constexpr int kRowHeight = ${space.row};`
  );

  for (const key of ["display", "ui", "body", "jp", "mono"]) {
    const name = `kType${key[0].toUpperCase() + key.slice(1)}`;
    lines.push(`inline constexpr std::string_view ${name} = ${cppString(tokens.type[key].family)};`);
  }

  for (let index = 0; index <= 5; index += 1) {
    lines.push(`inline constexpr int kShape${index} = ${parseFloat(tokens.shape[index])};`);
  }
  lines.push(`inline constexpr int kShapeFull = ${parseFloat(tokens.shape.full)};`);

  const motionConstants = [
    ["kMotionSpatialFastMs", ["spatial", "fast", "duration"]],
    ["kMotionSpatialDefaultMs", ["spatial", "default", "duration"]],
    ["kMotionSpatialSlowMs", ["spatial", "slow", "duration"]],
    ["kMotionEffectsFastMs", ["effects", "fast", "duration"]],
    ["kMotionEffectsDefaultMs", ["effects", "default", "duration"]],
    ["kMotionEffectsSlowMs", ["effects", "slow", "duration"]],
    ["kMotionStandardFastSpatialMs", ["standard", "fastSpatial", "duration"]]
  ];
  for (const [name, dotted] of motionConstants) {
    let value = tokens.motion;
    for (const key of dotted) value = value[key];
    lines.push(`inline constexpr int ${name} = ${value};`);
  }

  lines.push(
    "",
    "struct Token {",
    "  std::string_view name;",
    "  std::string_view value;",
    "};",
    ""
  );

  lines.push(...renderTokenArray("kBase", baseSelector), "");
  lines.push(
    "inline constexpr std::size_t kBaseCount = sizeof(kBase) / sizeof(kBase[0]);",
    ""
  );

  const products = productSelectors.map((selector) => {
    const name = selector.match(/^\[data-product="([^"]+)"\]$/)[1];
    const arrayName = `kProduct${name[0].toUpperCase() + name.slice(1)}`;
    lines.push(...renderTokenArray(arrayName, selector), "");
    return { name, arrayName };
  });

  const expressions = expressionSelectors.map((selector) => {
    const name = selector.match(/^\[data-expression="([^"]+)"\]$/)[1];
    const arrayName = `kExpression${name[0].toUpperCase() + name.slice(1)}`;
    lines.push(...renderTokenArray(arrayName, selector), "");
    return { name, arrayName };
  });

  lines.push(
    "struct TokenSet {",
    "  std::string_view name;",
    "  const Token* tokens;",
    "  std::size_t count;",
    "};",
    "",
    "inline constexpr TokenSet kProducts[] = {"
  );
  for (const { name, arrayName } of products) {
    lines.push(`  {${cppString(name)}, ${arrayName}, sizeof(${arrayName}) / sizeof(${arrayName}[0])},`);
  }
  lines.push("};", "", "inline constexpr TokenSet kExpressions[] = {");
  for (const { name, arrayName } of expressions) {
    lines.push(`  {${cppString(name)}, ${arrayName}, sizeof(${arrayName}) / sizeof(${arrayName}[0])},`);
  }
  lines.push(
    "};",
    "",
    "inline constexpr std::string_view value(std::string_view name) noexcept {",
    "  for (const Token& token : kBase) {",
    "    if (token.name == name) return token.value;",
    "  }",
    "  return {};",
    "}",
    "",
    "inline constexpr std::string_view productValue(std::string_view product, std::string_view name) noexcept {",
    "  for (const TokenSet& set : kProducts) {",
    "    if (set.name != product) continue;",
    "    for (std::size_t index = 0; index < set.count; index += 1) {",
    "      if (set.tokens[index].name == name) return set.tokens[index].value;",
    "    }",
    "    return value(name);",
    "  }",
    "  return {};",
    "}",
    "",
    "inline constexpr std::string_view expressionValue(std::string_view expression, std::string_view name) noexcept {",
    "  for (const TokenSet& set : kExpressions) {",
    "    if (set.name != expression) continue;",
    "    for (std::size_t index = 0; index < set.count; index += 1) {",
    "      if (set.tokens[index].name == name) return set.tokens[index].value;",
    "    }",
    "    return value(name);",
    "  }",
    "  return {};",
    "}",
    "",
    "}  // namespace dndl::tokens",
    ""
  );

  return lines.join("\n");
}

function renderMobileCss() {
  const lines = [
    `/* Generated from tokens.json ${tokens.version} by scripts/export-platform-tokens.mjs; do not edit. */`
  ];
  for (const [selector, declarations] of Object.entries(tokens.css)) {
    lines.push(`${selector}{`);
    for (const [name, spec] of Object.entries(declarations)) {
      lines.push(`  ${name}:${rawValue(spec)};`);
    }
    lines.push("}");
  }
  const text = lines.join("\n") + "\n";
  validateCss(text);
  return text;
}

function validateCss(text) {
  let depth = 0;
  let quote = null;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quote) {
      if (char === "\\") index += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth < 0) throw new Error("generated mobile CSS: unbalanced closing brace");
    }
  }
  if (depth !== 0 || quote) throw new Error("generated mobile CSS: unbalanced block or quote");

  let blocks = 0;
  for (const match of text.matchAll(/\{([^{}]*)\}/g)) {
    blocks += 1;
    for (const declaration of match[1].split(";")) {
      if (!declaration.trim()) continue;
      if (!/^\s*--[\w-]+\s*:\s*\S[\s\S]*$/.test(declaration)) {
        throw new Error(`generated mobile CSS: invalid declaration "${declaration.trim()}"`);
      }
    }
  }
  if (blocks !== Object.keys(tokens.css).length) {
    throw new Error("generated mobile CSS: selector count changed");
  }
}

function renderMobileJson() {
  const selectors = {};
  for (const [selector, declarations] of Object.entries(tokens.css)) {
    selectors[selector] = {};
    for (const [name, spec] of Object.entries(declarations)) {
      selectors[selector][name] = resolvedValue(spec);
    }
  }
  return (
    JSON.stringify(
      {
        name: tokens.name,
        version: tokens.version,
        generatedFrom: "tokens.json",
        selectors
      },
      null,
      2
    ) + "\n"
  );
}

function firstDifference(expected, actual) {
  const expectedLines = expected.split("\n");
  const actualLines = actual.split("\n");
  const index = expectedLines.findIndex((line, position) => line !== actualLines[position]);
  const line = index === -1 ? Math.max(expectedLines.length, actualLines.length) : index;
  return {
    line: line + 1,
    expected: expectedLines[index] ?? "<end of file>",
    actual: actualLines[index] ?? "<end of file>"
  };
}

const mode = process.argv[2] ?? "--check";
if (mode !== "--check" && mode !== "--write") {
  console.error("usage: node scripts/export-platform-tokens.mjs [--check|--write]");
  process.exit(2);
}

let failed = false;
let written = 0;
const rendered = outputs.map((output) => ({ ...output, text: output.render() }));

for (const output of rendered) {
  let actual = null;
  try {
    actual = await readFile(output.path, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  if (mode === "--check") {
    if (actual === null) {
      console.error(`${output.label}: missing; run npm run build`);
      failed = true;
      continue;
    }
    if (actual !== output.text) {
      const difference = firstDifference(output.text, actual);
      console.error(`${output.label}: stale at line ${difference.line}; run npm run build`);
      console.error(`  tokens.json: ${difference.expected}`);
      console.error(`  ${output.label}: ${difference.actual}`);
      failed = true;
      continue;
    }
    console.log(`${output.label}: ok`);
    continue;
  }

  if (actual === output.text) {
    console.log(`${output.label}: unchanged`);
    continue;
  }
  await mkdir(path.dirname(output.path), { recursive: true });
  await writeFile(output.path, output.text);
  written += 1;
  console.log(`${output.label}: wrote ${output.text.split("\n").length - 1} lines`);
}

if (failed) process.exit(1);

const tokenCount = Object.values(tokens.css).reduce(
  (total, declarations) => total + Object.keys(declarations).length,
  0
);
if (mode === "--check") {
  console.log(`${rendered.length} platform outputs match tokens.json (${tokenCount} token declarations)`);
} else {
  console.log(`${rendered.length} platform outputs ready (${written} written, ${tokenCount} token declarations)`);
}
