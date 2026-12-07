# DNDL

**A design language for information.**  
DNDL 2.0 is a small, framework-agnostic language package: core CSS, native JS, tokens, a language specification, and an object lab. It is not a full application and not a component framework.

```
OBJECT → PROPERTY → RELATION → ACTION → SPACE
```

Start with the information object. Its properties, relations and possible actions decide the form; buttons, tokens and animation only support that decision.

## Preview

- [Language specification](language/) — object chain, support layers, tokens, motifs, motion, expression, adoption
- [Object lab](system/) — track, selection, run and work as real information objects
- [Token gallery](examples/token-gallery.html) — runtime consumer of `tokens.json`; open it over HTTP, not `file://`
- [Mobile token example](examples/mobile-tokens.html) — loads only the generated mobile token CSS and reads the computed values back
- [Screenshots](docs/)

![Language](docs/preview-language.png)
![Object lab](docs/preview-system.png)

## Install

For the web runtime, copy:

```
css/dndl.css
js/dndl.js
tokens.json
```

Qt and mobile token consumers can copy `dist/` instead; see [Platform exports](#platform-exports).

Then:

```html
<link rel="stylesheet" href="/dndl/css/dndl.css">
<script src="/dndl/js/dndl.js"></script>
<body data-product="your-product">
```

Omit `data-product` to keep the default palette; `signal`, `shot`, `lab` and `dream` select the four reference palettes. There is no `data-theme` switch: a custom palette overrides the `--sys-*` roles (see [ADOPTION.md](ADOPTION.md)).

`DNDL.init()` handles reveal, camera and stagger. Page space is driven by `.cam` layers; motion is exposed as `DNDL.motion` (`enter`, `pop`, `scale`, `press`, `expand`, `stagger`, `swap`, `draw`).

## Tokens

`tokens.json` is the source of truth for the CSS custom properties. `css/dndl.css` contains one generated block between the `@tokens` markers; the `css` map in `tokens.json` binds each token path to a custom property. After editing `tokens.json`:

```bash
npm run build   # regenerate css/dndl.css and dist/ platform exports
npm run check   # fail if any generated output is stale or a mapped property is declared elsewhere
```

The generator is dependency-free and needs Node 18 or newer.

## Platform exports

The same `tokens.json` drives three non-web artifacts. They are generated, committed, and checked by `npm run check`:

| Path | Consumer | Shape |
| --- | --- | --- |
| `dist/qt/dndl_tokens.h` | Qt / C++17 | Header-only `dndl::tokens` namespace with typed constants, a base table, and product/expression override sets. Values that use `var()` are resolved. |
| `dist/mobile/dndl-tokens.css` | Mobile WebView / browser | The same eight selectors as the web token block. Aliases stay as `var()`; set `data-product` or `data-expression` on the root element. |
| `dist/mobile/dndl-tokens.json` | JS, TypeScript, native bridge | `selectors` map with resolved values; no browser CSS engine needed. |

Qt example — the header is data, not a Qt binding, so no Qt headers or runtime are required:

```cpp
#include "dndl_tokens.h"

auto background = dndl::tokens::kSysBg;
auto shotBackground = dndl::tokens::productValue("shot", "--sys-bg");
auto petalRadius = dndl::tokens::value("--shape-petal");
```

```bash
g++ -std=c++17 -Wall -Wextra -Wpedantic -I dist/qt examples/qt-tokens.cpp -o dndl-qt-tokens
./dndl-qt-tokens
```

Mobile example:

```html
<link rel="stylesheet" href="dist/mobile/dndl-tokens.css">
<body data-product="shot">
```

Compatibility boundaries:

- Generated from `tokens.json` version `2.0.0`; rerun `npm run build` after changing tokens. `npm run check` fails on missing, stale, or hand-edited generated files.
- Qt export requires C++17. It exposes values as `std::string_view`; colors are hex or `rgba()`, spacing and durations carry `px`/`ms`, and composite values such as `--shape-petal` remain CSS strings. The consumer converts them to `QColor`, numbers, or QSS. No QSS or QML export is generated: Qt Style Sheets have no custom-property layer, and widget selectors would add an API the tokens do not define.
- Mobile CSS is a token layer, not component CSS. It needs a CSS custom-property engine and is not a native widget theme.
- No Swift, Kotlin, Flutter, React Native, or QML binding is included. The generator has no npm runtime dependencies and writes no package outside this repository.

## What is in the package

| Path | Role |
| --- | --- |
| `css/dndl.css` | generated token block, shape, type, colour, material, camera, motion, components |
| `js/dndl.js` | reveal, camera, motion helpers, toast, copy/download |
| `tokens.json` | source of truth for custom properties, component decisions and expression presets |
| `scripts/build-tokens.mjs` | writes and checks the generated block in `css/dndl.css` |
| `scripts/export-platform-tokens.mjs` | writes and checks the Qt header and mobile token assets |
| `dist/qt/dndl_tokens.h` | generated C++17 token header |
| `dist/mobile/dndl-tokens.css` | generated mobile token layer |
| `dist/mobile/dndl-tokens.json` | generated resolved token map |
| `examples/token-gallery.html` | runtime consumer of `tokens.json`, including a WCAG contrast check |
| `examples/mobile-tokens.html` | browser consumer of `dist/mobile/dndl-tokens.css`; reads computed custom properties |
| `examples/qt-tokens.cpp` | compile example for the generated Qt header |
| `language/` | operable specification page |
| `system/` | information-object lab |
| `LANGUAGE.md` | rules behind the tokens |
| `ADOPTION.md` | integration and acceptance checklist |
| `docs/` | research notes, art direction, cross-product cases, preview stills |

## The eight support layers

1. **Shape** — cut, block, chip, plate, band, arch, pill, petal, leaf, bubble.
2. **Type** — Dela for display, Rounded for UI, Zen Maru for Japanese voice, Noto for body, Plex Mono for evidence.
3. **Colour** — brand, function and content roles; status has colour, body text does not.
4. **Material** — flat plates, 1–1.5px edges, hard offset shadows, layering. No gradient, grain or glass stacks.
5. **Motion** — M3 Expressive Web fallback curves: spatial 350 / 500 / 650ms, effects 150 / 200ms. Expand grows from the pressed object; collapse returns along the same path.
6. **Space** — object, layer, camera. 2.5D parallax follows objects, not a background.
7. **Composition** — asymmetry, one subject per page, density chosen by the product.
8. **Motif** — spark, petal, orbit, bubble, beat, kana. Each answers one kind of state, not one kind of decoration.

## Status and boundaries

- Version: `2.0.0`, 2026-12-05. MIT.
- Validated in four products, but this repository ships the **language**, specification and object lab only.
- Space is per-page 2.5D, not cross-page 3D. Shared-element flight and neighbour yield are fully wired in the original SIGNAL case only.
- Safari / Firefox / screen reader / real touch / low-end GPU / long-page performance are not fully tested.
- Dela Gothic One is included unsubsetted. Component API is not frozen.
- `npm run check` verifies token/CSS parity and platform exports locally. This repository has no CI workflow, so the check is not enforced by a remote gate.
- The Qt header example is compile-tested with g++ 16.1.0 in C++17 mode. The mobile CSS is generated and structurally validated, but real-device WebView behaviour is not tested.

## License

MIT. Fonts retain their own OFL licenses: Dela Gothic One, M PLUS Rounded 1c, Zen Maru Gothic, Noto Sans SC/JP, IBM Plex Mono. See [THIRD_PARTY](#third-party).

## Third party

Typefaces are distributed under the SIL Open Font License 1.1. The package contains no third-party UI code. Research screenshots of external products are evidence, not assets for reuse in products. See `docs/MATERIAL-NOTES.md` for the Material research record.
