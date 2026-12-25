# Bringing the design into the app

For the person or agent who implements this design in [`cog-forge/rolecue`](https://github.com/cog-forge/rolecue). Start only when the owner says so.

## What already exists

| Step | Where | State |
| --- | --- | --- |
| 1. Pastel blue redesign of every workspace screen | rolecue branch `claude/pastel-blue-redesign` at `4991621` | Pushed, no pull request |
| 2. Pastel sidebar, white page, Cue, toasts | [`cue-and-pastel-sidebar.patch`](./cue-and-pastel-sidebar.patch) in this folder | Trial code, never pushed to rolecue |

The pictures in [`screens/`](../screens/) show step 1 and step 2 together.

## How to apply

From the root of a rolecue checkout:

```bash
git switch claude/pastel-blue-redesign
```

```bash
git apply --index ../role-cue-design/handoff/cue-and-pastel-sidebar.patch
```

The branch was cut from `main` at `50882c8`, and `main` has moved since. Merge or rebase first, then apply.

## What the patch does

- **`globals.css`:** the page turns white, the sidebar gets its own pastel tokens in both themes, `.sidebar-notch` cuts out the current page, and toasts follow the theme with Cue on their edge.
- **`components/cue/cue.tsx`:** the mascot. Ten moods, one component, no dependency. `public/cue/*.svg` are the still versions that the toasts load.
- **`EmptyState`:** uses Cue when the empty state is the page (`default`, `card`) and keeps icons inside cards and tables (`plain`, `dashed`). `cue` overrides that.
- **`LoginView`:** takes a `scene` (`login`, `register`, `recover`, `verify`) that picks the mood and the greeting. Cue shuts its eyes while a password field is in use. New words are in `auth.cue` in both languages.
- **`NextStepCard`:** Cue is surprised when an invitation runs out within a day, and asleep after seven days without practice.
- **Report:** Cue celebrates only a complete score above the earlier sessions. It takes notes while a report is being graded.
- **Also:** onboarding, the microphone check, a ready or accepted application, the recruiter's "all done" card, two empty review queues, and the 404 page.
- **A fix for step 1:** the logo in the collapsed sidebar had shrunk to a dot.
- **`tests/e2e/sidebar.spec.ts`:** expects the new page colour.

## Checks run on the trial code

- Unit tests: all 3135 pass.
- Browser tests on a production build: 359 of 360 passed and 5 were skipped. The one failure had the old page colour written into it (`sidebar.spec.ts`). The patch updates that value, and the file passes.
- Type check, ESLint and Prettier are clean.
- Pricing and the legal pages look the same as before the patch.

## Still to do

- Update `frontend/UI-RULES.md`: the sidebar is pastel now, and Cue has rules ([`design-system/mascot.md`](../design-system/mascot.md)).
- Add tests for the Cue component, the four sign-in scenes, and the moods of the next-step card.
- Delete `public/images/login-art.webp` and `public/images/onboarding-art-blue.webp` once nothing uses them.
- Use `proud` on the learning roadmap when a topic is achieved. The mood is drawn but no screen shows it.
- Emails: use `cue/hello.svg` as a PNG in the header, because many mail clients do not show SVG.
