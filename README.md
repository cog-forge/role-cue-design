# RoleCue design workspace

The design of RoleCue: the design system, the product and UX contract, and a picture of every screen for Candidates, Recruiters, Administrators, and the public pages.

## Start here

1. [`screens/index.html`](./screens/index.html) shows every screen. Open it in a browser.
2. [`SCREEN-INVENTORY.md`](./SCREEN-INVENTORY.md) is the same list with routes, purpose, and design notes.
3. [`DESIGN.md`](./DESIGN.md) is the design contract: product boundaries, brand, page anatomy, density, and accessibility.
4. [`design-system/`](./design-system/) is the pastel blue design system: tokens, components, voice, logo rules, and [Cue the mascot](./design-system/mascot.md). Open `design-system/index.html` in a browser.
5. [`flows/NOTES.md`](./flows/NOTES.md) describes how the screens connect.
6. [`brand/`](./brand/) holds the logo files. `rolecue-cue.png` is the logo in use; the Split Halo vectors are historical.

7. [`handoff/`](./handoff/) is for whoever brings this design into the app: the code behind the pictures and the order to work in.

## Changing things

- Design system: edit `design-system/tokens.json` or `design-system/components/`, then run `node design-system/build.mjs`. `tokens.css` and `index.html` are generated.
- Screens: put the picture in `screens/` and an 800 px wide 16:10 crop of its top in `screens/thumbs/`, edit `screens/screens.json`, then run `node screens/build.mjs`. `SCREEN-INVENTORY.md` and `screens/index.html` are generated; `screens/gallery.html` is the page's template.

## Kept for provenance

- [`archive/2026-09-contract/`](./archive/2026-09-contract/) is the previous scope and its pictures. It no longer matches the app.
- [`references/open-design/`](./references/open-design/) is the frozen reference material of the previous direction.
