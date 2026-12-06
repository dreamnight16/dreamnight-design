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
- [Screenshots](docs/)

![Language](docs/preview-language.png)
![Object lab](docs/preview-system.png)

## Install

Copy:

```
css/dndl.css
js/dndl.js
tokens.json
```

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
npm run build   # regenerate the token block in css/dndl.css
npm run check   # fail if the block is stale or a mapped property is declared elsewhere
```

The generator is dependency-free and needs Node 18 or newer.

## What is in the package

| Path | Role |
| --- | --- |
| `css/dndl.css` | generated token block, shape, type, colour, material, camera, motion, components |
| `js/dndl.js` | reveal, camera, motion helpers, toast, copy/download |
| `tokens.json` | source of truth for custom properties, component decisions and expression presets |
| `scripts/build-tokens.mjs` | writes and checks the generated block in `css/dndl.css` |
| `examples/token-gallery.html` | runtime consumer of `tokens.json`, including a WCAG contrast check |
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
- `npm run check` verifies token/CSS parity locally. This repository has no CI workflow, so the check is not enforced by a remote gate.

## License

MIT. Fonts retain their own OFL licenses: Dela Gothic One, M PLUS Rounded 1c, Zen Maru Gothic, Noto Sans SC/JP, IBM Plex Mono. See [THIRD_PARTY](#third-party).

## Third party

Typefaces are distributed under the SIL Open Font License 1.1. The package contains no third-party UI code. Research screenshots of external products are evidence, not assets for reuse in products. See `docs/MATERIAL-NOTES.md` for the Material research record.
