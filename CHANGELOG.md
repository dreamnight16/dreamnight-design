# Changelog

## 3.0.0-rc.1 — 2026-12-08

First production candidate. The goal changed from "explore a visual language"
to "ship a language an agent can execute consistently".

### Added

- Design tokens (`tokens.css`, generated `tokens.json`): type scale, paper and
  terminal palettes, DNDL 1.0 brand colours as content roles, spacing, radius,
  cut geometry, control heights, shadows, motion, z-index, density.
- Base stylesheet `dndl.css` and page composition layer `pages.css`.
- 21 component families with default variants, sizes, states and keyboard
  behaviour, documented in `pages/components.html`.
- Dependency-free interaction layer `js/dndl.js`: theme, density, tabs, menu,
  dialog, inline expansion, range output, optional depth parallax and tilt,
  reduced-motion handling.
- Six reference screens plus the component index: project archive, browse,
  desktop tool, settings, data/research lab, doujin project.
- Formal candidate spec `SPEC.html` (16 sections, 106 rules), `AGENTS.md`,
  `docs/AI-GUIDE.md`, `docs/VISUAL-QA.md`, `docs/THIRD-PARTY.md`.
- Migration trial: 爱丽丝生日会 About page rebuilt on the DNDL shell, with
  before/after screenshots and content-parity assertions.
- Automated visual/interaction gate `tools/verify.mjs`, migration gate
  `tools/verify-migration.mjs`, token checks and generator.

### Changed

- DNDL 2.0 is frozen as experimental research under `archive/dndl-2.0/`.
- DNDL 1.0 source is restored under `archive/dndl-1.0/`; 3.0 starts from its
  principles and package shape, not from 2.0's surface system.
- All historical references other than Arknights UI, QIANSI and DNDL 1.0 are
  demoted to archive material and carry no art direction.

### Fixed

- Restored the missing `.d3-mt-*` / `.d3-mb-*` utilities, so the spacing
  classes used by all eight pages actually apply.
- Display-type descenders no longer collide with the lede on the index and
  project heroes (`.ix-title`, `.pf-name`, adjacent `.d3-lede`).
- Table body text and mono cells now meet AA in both themes.
- Desktop-tool shell adapts at 390 px: the header wraps, low-priority columns
  are removed, and the table fits without page overflow.
- Toolbar labels no longer wrap vertically at narrow widths.
- The doujin poster keeps ink typography in the terminal theme: its cream
  artwork is product content, not a theme surface, so local ink tokens are
  pinned rather than inheriting light terminal text.
- Restored the missing small primitives used by the reference pages: filter
  chips, keyboard keys, text links, spec lists, tab panels, inline fields,
  padding/ink utilities and the full-bleed page variant. They had been falling
  back to native browser controls.
- Restored `.d3-sr-only`; search labels and table captions are visually hidden
  again instead of rendering as page text.
- Settings forms stack to one column below 860 px; the doujin title clears its
  lede at 390 px; the project sample tag no longer covers the plate title.
- Migration trial uses the shared status marker instead of a second dot.

### Post-tag hardening

The annotated `dndl-3.0.0-rc.1` tag points at `257c7ee` (the production
candidate commit). `2af9962` is the later commit that promotes the 3.0 tree to
the repository root; it is not the tag target. The commits below land after the
tag and keep the same version until the final `3.0.0` release; the tag is a
snapshot, not a moving reference.

- Ink panels no longer inherit dark body text (1.96:1); selected list metadata
  and figures reach AA in the terminal theme; the 520 px top bar uses 9 px type.
- Tabs are 32 px high; rail index, breadcrumb, section action and topbar links
  have at least a 28 px hit area.
- Buttons no longer suppress the global focus ring: keyboard focus shows the
  2 px signal outline at 2 px offset in both themes; the cut variant keeps its
  inset ring.
- Added `tools/export-qt.mjs` and generated `dist/qt/dndl3_tokens.h`: 133
  tokens with paper/terminal values, 6 density overrides and `kVersion`.
  `examples/qt-tokens.cpp` compiles against the header and asserts the surface.

### Not in this candidate

- Safari/Firefox and screen-reader certification.
- Batch migration of projects already on 2.0.
- A JavaScript component runtime or framework adapters.
- Qt/Flutter component packages (portable rules and a Qt token header only).