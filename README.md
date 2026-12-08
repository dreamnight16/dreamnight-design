# DreamNight Design Language

This repository contains the production design language and its history.
The current work is **DNDL 3.0**, a candidate release built from DNDL 1.0,
Arknights UI / ak-ui and QIANSI.

## Where things are

| Path | What it is |
| --- | --- |
| [`dndl-3/`](dndl-3/) | DNDL 3.0: tokens, CSS, components, six reference screens plus a component index, specification, AI guide, verification tools and a real migration trial. |
| [`archive/dndl-1.0/`](archive/dndl-1.0/) | The recovered 1.0 source (GitHub tag `v1.1.0`), kept verbatim. |
| [`archive/dndl-2.0/`](archive/dndl-2.0/) | DNDL 2.0 frozen as experimental research: release, package, experiments and design records. |
| [`archive/README.md`](archive/README.md) | Provenance, SHA-256 manifest and how the archive was assembled. |

## Start here

```bash
cd dndl-3
node tools/serve.mjs 4173
# http://127.0.0.1:4173/
```

- Design authority: [`dndl-3/SPEC.html`](dndl-3/SPEC.html) — 16 sections, 106 rules.
- Agent entry: [`dndl-3/AGENTS.md`](dndl-3/AGENTS.md) and [`dndl-3/docs/AI-GUIDE.md`](dndl-3/docs/AI-GUIDE.md).
- Components: [`dndl-3/pages/components.html`](dndl-3/pages/components.html).
- Verification: [`dndl-3/docs/VISUAL-QA.md`](dndl-3/docs/VISUAL-QA.md); evidence in [`dndl-3/screenshots/report.json`](dndl-3/screenshots/report.json).
- Migration: [`dndl-3/docs/MIGRATION.md`](dndl-3/docs/MIGRATION.md).

## Status

DNDL 3.0 is a candidate (`3.0.0-rc.1`), not a released package. DNDL 2.0 is no
longer the default production language. Do not batch-migrate projects until the
candidate is frozen.

License: MIT. Third-party sources are credited in
[`dndl-3/docs/THIRD-PARTY.md`](dndl-3/docs/THIRD-PARTY.md).
