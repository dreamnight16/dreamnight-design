# Contributing

DNDL is a small language package, not a component framework. Changes should keep the specification, the generated token outputs and the examples consistent.

## Before changing a token

`tokens.json` is the source of truth. Do not edit the generated block in `css/dndl.css`, the Qt header in `dist/qt/` or the mobile files in `dist/mobile/` by hand.

1. Change the token or its binding in `tokens.json`.
2. Run `npm run build`.
3. Run `npm run check`.
4. Include the source change and every regenerated output in the same commit.

Token renames or role changes affect downstream products. Open an issue first and describe which products consume the role.

## Local checks

Node 18 or newer is required.

```bash
npm run check          # token/CSS parity and platform exports
npm run check:platform # Qt header and mobile exports only
```

There is no remote CI gate in this repository. A pull request should include the command output used for verification.

For the Qt example:

```bash
g++ -std=c++17 -Wall -Wextra -Wpedantic -I dist/qt examples/qt-tokens.cpp -o dndl-qt-tokens
./dndl-qt-tokens
```

## Visual and specification changes

- Read `LANGUAGE.md` and `ADOPTION.md` before changing shape, type, colour, material, motion, space or motif rules.
- Keep the object chain: information object, properties, relations, actions, space. Do not add a component that only exists to fill a layout.
- Do not introduce gradients, glass, blur or acrylic surfaces. The material rules are part of the language.
- Include before/after screenshots at a real viewport size for visual changes, and state which browser and viewport were used.
- State what was not tested. Safari, Firefox, screen readers, real touch input, low-end GPUs and long-page performance are not covered by the local checks.

## Platform exports

`scripts/export-platform-tokens.mjs` writes the Qt header and mobile token assets. If you add a platform, keep it generated, checked by `npm run check`, and documented in `README.md`.

Do not add a runtime dependency to the generator for a single consumer. The web runtime has no build step.

## Pull requests

- Keep a change focused. Separate token changes, specification changes and example changes when they can be reviewed independently.
- Use a clear commit message. Conventional Commits are fine but not required.
- Do not commit generated files that `npm run check` reports as stale.
- Do not remove a documented limitation without evidence.

## License

By contributing code, you agree that it is released under the MIT license. Fonts and third-party material keep their own licenses; see `README.md` and `docs/MATERIAL-NOTES.md`.
