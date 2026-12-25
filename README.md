# RoleCue design workspace

Design repository for RoleCue: the design system, the product and UX contract, and the design of every screen for Candidates, Recruiters, Administrators, and the public pages.

## Repository entrypoints

1. [`DESIGN.md`](./DESIGN.md) — current RoleCue design contract: visual authority, brand direction, product boundaries, shells, density, runtime, accessibility, and historical-artifact policy.
2. [`SCREEN-INVENTORY.md`](./SCREEN-INVENTORY.md) — canonical manifest of **70** retained user-facing screens/subviews: 48 `DRAW`, 22 `DOC-ONLY`; also identifies preserved historical artifacts.
3. [`SCREEN-NOTES.md`](./SCREEN-NOTES.md) — product-only notes for every current canonical screen target.
4. [`flows/NOTES.md`](./flows/NOTES.md) — current public/account, Candidate, Personal 3D Avatar, Recruiter/Application, and Administrator flow contracts; preserved flow PNGs are labelled where stale.
5. [`design-system/`](./design-system/) — the pastel blue design system: tokens, ten live components, voice, and logo rules. Open `design-system/index.html` in a browser.
6. [`brand/`](./brand/) — logo files. `rolecue-cue.png` is the logo in use; the Split Halo vectors are historical.
7. [`references/open-design/`](./references/open-design/) — frozen reference material for the previous direction, kept for provenance.

## Artifact policy

- `screens/` and `flows/` may contain historical visual artifacts, not an automatically current product manifest. Consult the inventory status before using one.
- `references/open-design/*.webp` and `references/open-design/source-system/*` are frozen source/reference material.
- Change the design system in `design-system/tokens.json` and `design-system/components/`, then run `node design-system/build.mjs`. `tokens.css` and `index.html` are generated.
