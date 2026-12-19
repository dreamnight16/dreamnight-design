# Migration trial · 天童双子生日会 / 关于本站

Static visual migration of the real About page onto DNDL 3.0.

- **Source project:** `F:/项目/爱丽丝生日会`, commit `81f5fae` (not modified).
- **Copy source:** `src/pages/about/index.astro`.
- **Trial page:** `index.html` + `about.css` in this folder.
- **Full record:** [`../../docs/MIGRATION.md`](../../docs/MIGRATION.md).

## Evidence

| | Desktop | Mobile |
| --- | --- | --- |
| Before | [before-1440.png](before-1440.png) | [before-390.png](before-390.png) |
| After | [after-1440.png](after-1440.png) · [full](after-1440-full.png) | [after-390.png](after-390.png) |
| Terminal | [after-terminal.png](after-terminal.png) | — |

## Verification

```powershell
node tools/verify-migration.mjs
```

Candidate result: 29 assertions passed; paper and terminal contrast pass (30
samples each); 1440 and 390 have no page overflow; the skip link is the first
tab stop; theme switching works; 0 console errors; 0 failed requests. Full
output: [report.json](report.json).

## What this proves

The fixed layer survives real public copy, a non-DNDL product accent and a
different information structure without forking components. The page keeps its
four factual statements verbatim, its legal/privacy meaning and its footer
credits. What changes is the shell, type hierarchy and information design.

## What it does not prove

This is a static page, not an Astro integration. The production project was
not edited, built or deployed in this round. One page is a trial, not a
migration programme.
