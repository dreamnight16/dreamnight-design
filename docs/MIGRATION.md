# Migration · DNDL 3.0

DNDL 3.0 does not migrate projects by rewriting them. It replaces the visual
shell and the controls, and leaves product logic, data and tests alone. This is
the record of the first real trial.

## Trial target

**天童双子生日会 / 关于本站** — a live Astro project at
`F:/项目/爱丽丝生日会`, commit `81f5fae`.

- Source of copy: `src/pages/about/index.astro`.
- Production: <https://bth.tendouaris.fans/about/>.
- Why this page: real public copy, real legal/privacy language, a product accent
  (rose), and an existing visual identity that is not DNDL. If the fixed layer
  can hold this without erasing the project, it can hold ordinary product pages.

The trial adds one static page at `migration/alice-about/index.html`. It does
**not** modify the Astro project, its commit history, its build, its tests or
its data.

## What changed, and what did not

| | Before | After |
| --- | --- | --- |
| Shell | Project-specific header/footer, pastel page | DNDL rail + topbar + page frame |
| Typography | Single sans hierarchy | Serif title, sans body, mono labels, narrow figures |
| Accent | Site-wide pink | Product rose reserved for the stamp and status; cyan signal |
| Sections | Prose blocks | Numbered sections, contents index, meta cells, fact row |
| Content | 4 statements + footer credits | Exactly the same 4 statements; footer credits retained in substance |
| Business behaviour | Astro page | Static visual trial; no forms, auth or routing touched |

No new factual claim was added. The meta row only restates facts already in the
copy (non-official status, no accounts, contact pending). An earlier draft added
"本页信息适用于全站" and a "SOURCE OF TRUTH" banner; both were removed because
they were invented copy, not migration.

## Evidence

| File | What it shows |
| --- | --- |
| `migration/alice-about/before-1440.png` | Production build, desktop |
| `migration/alice-about/before-390.png` | Production build, mobile |
| `migration/alice-about/after-1440.png` | DNDL rebuild, paper, desktop |
| `migration/alice-about/after-1440-full.png` | Full page, paper |
| `migration/alice-about/after-terminal.png` | Terminal theme |
| `migration/alice-about/after-390.png` | DNDL rebuild, mobile |
| `migration/alice-about/report.json` | Assertions, contrast samples, overflow |

Gate: `node tools/verify-migration.mjs`. Candidate result: **29 assertions,
all pass**; 30 contrast samples pass in paper and 30 in terminal; no overflow at
1440 or 390; skip link is the first tab stop; theme switch works; 0 console
errors; 0 failed requests.

## Deviations from the fixed layer

Only the configuration and product layers were used:

- Product accent `--al-brand: #8d3f52` (rose) for the vertical stamp and the
  pending status. It does not replace the signal cyan.
- Product layout: stamp column, 4-cell meta row, sticky contents index.
- Page CSS is namespaced `.al-*` and lives in `about.css`; it does not fork a
  single `d3-` component.

No radius, new font family, new control height or new shadow was introduced.

## Migration recipe for the next project

1. **Freeze the current state.** Commit or tag the project first; capture the
   screens you are about to change at desktop and mobile.
2. **Inventory content.** List the real headings, sentences, fields, empty and
   error states. Do not design before this list exists.
3. **Pick the nearest reference screen** from `pages/`: archive, browse,
   desktop, settings, lab or doujin. Copy its shell, not its content.
4. **Port one page only.** Keep the project's URLs, data fetches, forms and
   tests. Replace the visual shell and controls; do not rename business code.
5. **Use the fixed layer as-is.** Tokens, type roles, control sizes, focus,
   motion. Product changes go into `.project-*` CSS and a decision record.
6. **Verify before expanding.** Run the visual gate, compare before/after,
   record exceptions, then migrate the next page. Never batch-refactor an
   unstable design language.

## Qt and native consumers

Qt has no custom-property cascade, so it cannot link `tokens.css` directly.
`node tools/export-qt.mjs` parses the token file (comments stripped) and writes
`dist/qt/dndl3_tokens.h`: 133 name → paper/terminal pairs, six density
overrides and `kVersion`. The inline SVG `--d3-check-icon` is skipped on
purpose; paint it in code instead of embedding a data URL.

A Qt product resolves each token once through `d3::value("--d3-…", dark)` and
builds its stylesheet from those values. Do not copy literal colours, heights or
font stacks into C++; that is how the 2.0 drift started. The header is generated,
so regenerate it instead of editing it by hand:

```bash
node tools/export-qt.mjs
g++ -std=c++17 examples/qt-tokens.cpp -o dist/qt/qt-tokens && dist/qt/qt-tokens
```

`examples/qt-tokens.cpp` asserts the exported surface (version, canvas, signal,
radius, compact control height and base font size). It is a compile check for
the export, not a Qt component package: widgets, spacing and states are still
implemented by each product.

## Known limits

- This trial is a static page, not yet wired into the Astro build. That is
  deliberate: the candidate language is still being frozen. Integration is the
  next step, not a claim already made.
- Only one project and one page were migrated. Other 2.0 projects are not
  scheduled here.
- Safari/Firefox and screen readers are not certified in this round.
