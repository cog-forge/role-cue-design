# RoleCue Design System & Product Contract

This is the current RoleCue design contract for people designing, reviewing, or implementing RoleCue. It records product and UX scope and names the visual authority, [`design-system/`](./design-system/). Where older assets or references conflict with it, this contract governs.

## 1. Canonical authority hierarchy

Product and visual authority are deliberately separate.

### Product / UX truth

When sources conflict, use the following order:

1. The RoleCue application itself, [`cog-forge/rolecue`](https://github.com/cog-forge/rolecue): what a screen does, who may open it, and what it costs.
2. This repository's Markdown documents.
3. The September 2026 contract in [`archive/2026-09-contract/`](./archive/2026-09-contract/). It describes an earlier scope and is kept for provenance.

[`SCREEN-INVENTORY.md`](./SCREEN-INVENTORY.md) lists every screen of the current app with its picture. Internal automation is not a screen.

### Visual authority

[`design-system/`](./design-system/) is the single visual authority for RoleCue. It defines colour, type, spacing, radius, shadow, components, voice, the mascot, and logo use, and its token names are the shadcn variable names used by the frontend.

| Need | Source |
|---|---|
| Principles, voice, colour meaning, layout | [`design-system/README.md`](./design-system/README.md) |
| Exact values for the `light`, `dark`, and `public` themes | [`design-system/tokens.json`](./design-system/tokens.json), compiled to [`tokens.css`](./design-system/tokens.css) |
| Components, their states, and the code file each one mirrors | [`design-system/components/`](./design-system/components/), rendered by [`design-system/index.html`](./design-system/index.html) |
| Mascot | [`design-system/mascot.md`](./design-system/mascot.md), [`design-system/assets/cue/`](./design-system/assets/cue/) |
| Logo | [`design-system/logo.md`](./design-system/logo.md), [`brand/rolecue-cue.png`](./brand/rolecue-cue.png) |

### Provenance and historical references

- [`references/open-design/`](./references/open-design/) is the frozen OpenDesign material that shaped the previous editorial direction. It is kept for provenance and no longer directs the workspace.
- The landing and other public pages still carry that earlier look on purpose. Their palette is the `public` theme.
- The Split Halo vectors in [`brand/`](./brand/) are historical. The logo in use is `rolecue-cue.png`.

## 2. Product definition and boundaries

This section follows the application as of December 2026. It replaces the earlier scope, which excluded coins, the marketplace, and public pricing.

### What RoleCue is

RoleCue is an AI-supported technical interview practice platform with a moderated recruitment board.

- A **Candidate** keeps private Role Profiles made from job descriptions, confirms the extracted requirements, practises spoken interviews, reads reports, follows a learning roadmap, and applies to postings with a CV.
- A **Recruiter** writes Job Postings, prepares their interview questions and scoring, sends them for review, funds interview slots with coins, reviews CVs, and makes the final decision after the interview.
- An **Administrator** governs accounts, postings, marketplace listings, sessions, voices, interview behaviour, rubrics, prices and limits, and reads payments, revenue, and AI costs.
- A **Guest** can read the landing, pricing, and legal pages, and register.

### What RoleCue is not

- Not an AI chatbot, surveillance tool, or punitive proctoring experience.
- Not a full ATS: no shortlist board, multi-stage pipeline, ranking, scheduling, offers, or onboarding of hires.
- Not a multi-tenant company workspace: no organizations, tenant switching, or company membership.

### Core domain distinctions

- **Role Profile:** private practice input owned by a Candidate. Job description → AI extraction → review → confirmation. Only a confirmed profile can be practised.
- **Job Posting:** public vacancy owned by a Recruiter after an Administrator approves it. It goes live once its interview slots are funded.
- **Interview preparation:** internal. A Candidate never sees, edits, or confirms the prepared questions.
- **Recruitment interview:** free for the Candidate, with the interviewer and voice the company chose, inside a deadline.
- **Coins:** the one currency in the app. Candidates spend them on practice, avatar slots, and marketplace avatars. Recruiters spend them on interview slots and question-bank capacity. Top-ups go through PayOS.
- **AI score:** always shown with "/ 100", its coverage, and the answers it is based on. Opening a transcript or a recording is logged.

## 3. Brand identity and visual thesis

> Pastel blue is the frame. White is the page. Deeper blue is for pressing. Navy ink is for reading.

RoleCue is calm and friendly, like someone who sits down to rehearse with you before the real interview. That someone is **Cue**, a small whale.

- **Frame and page:** the sidebar is a pale mist (`sidebar`). The page beside it is white (`background`), and cards sit on it with a thin blue-grey line and a soft blue shadow.
- **Current page:** the one pastel pill in the sidebar. Page names are ink; group names are small and muted, because they only fold their pages.
- **Cue:** the mascot greets, waits, cheers, and looks over the edge of toasts. Its spout is its voice and turns into the speech bubble of the logo.
- **Action:** one primary button per screen, in `primary`, shaped as a pill with a solid lower edge that shortens when pressed.
- **Hero surface:** at most one large pastel area per screen (`hero`), for the next step or the overall score. It carries the landing's pastel into the app.
- **Meaning:** each subject has one pastel (`tone-*`) on every screen. Status uses a badge with an icon and words.
- **Type:** Baloo 2 for headings and large figures, Albert Sans for everything else.

Unchanged by this direction: the landing, pricing and legal pages, the logo, and the structure of the workspace sidebar (its items, order, groups, search, and account menu). The interview room keeps its current look and is being redesigned on its own.

Avoid: blue-purple AI gradients, neon glow, glass effects, coloured bars on cards, colours picked without a meaning, white text on a pastel ground, floating cards nested inside floating cards, and more than one Cue on a screen. Do not recolour third-party provider brands.

## 4. Core product shells

1. **Public pages:** landing, pricing, privacy, terms. They keep the `public` theme.
2. **Sign-in and onboarding:** one form beside one pastel panel with Cue and a line for the step.
3. **Workspace:** the same frame for Candidate, Recruiter, and Administrator. A pale sidebar floats on the left; the top bar holds the path, the coin balance, and the language.
4. **Interview room:** full screen, dark, without the workspace frame.

### Page anatomy

Every workspace page is built from the same parts, in this order:

1. **Header.** A section page shows its sidebar icon in a large tile, tinted with the subject's `tone-*`. A detail page shows a back link instead. Then the title, its state and dates, one line of help, and the actions on the right. No small label above the title, no rule under it.
2. **Hero**, at most one: the next step, the overall score, the balance, or the progress figure.
3. **Content**, at the full width of the frame (1280 px at most), so every title and card shares one left edge. A detail page uses a main column and a 320 to 336 px side rail for facts, status, and the decision.

Inside a card, a figure sits on a quiet tile (`muted` ground, no outline). A selected row is tinted with `accent`. A table's header row is tinted with `muted`.

**Lists** share one bar above the rows: the search, the filters as pills, and the list's own actions on the far side. A filter in use is a tinted pill with its own ×, so nothing else moves. Under them stand how many results there are, "Clear filters", and the order. Results follow the typing.

**Flows** with steps share one bar: a check on what is done, one solid circle on the step you are on, and a link back to a finished step. On a phone only the current step keeps its name.

**Motion** has three lengths (150, 250, 400 ms) and one curve. A title moves from its row to the page it opens, and a practice score counts up the first time. Nothing moves under reduced motion.

On a phone the side rail moves under the main column, except on a job posting, where the facts and the apply button come first.

### Where Cue appears

[`design-system/mascot.md`](./design-system/mascot.md) has the ten moods and the rules. In short:

- **Yes:** sign-in, onboarding, the next-step card, a page that is empty, the microphone check, the wait for a report, a complete score that beats the earlier ones, an accepted application, the 404 page, and every toast.
- **No:** the interview room, the public pages, a score that did not rise, a rejected application, a failed load inside a page, and the tables and forms of Recruiters and Administrators.
- One Cue per screen, always beside a sentence that says the same thing without it.

## 5. Density and runtime principles

| Dimension | Candidate workspace | Recruiter workspace | Administrator workspace |
|---|---|---|---|
| Primary mode | Guided individual practice | Posting/application operations | Platform governance |
| Density | Low to medium | Medium | Medium to high |
| Information shape | Clear next action and progress | Lists, filters, detail dossiers | Dense records, controls, and audit context |
| Page help | None when the title says it, otherwise one sentence | Behind the (i) beside the title | Behind the (i) beside the title |

The interview room is a rehearsal space:

- Say whose turn it is: interviewer speaking, your turn, processing.
- Use a supportive, non-proctoring tone; never add surveillance framing or invented progress percentages.
- When 3D cannot run, keep the conversation going with a still room picture.
- Ask before a session ends early, and say what happens to it.
- In practice the Candidate chooses the interviewer, voice, and room. In a recruitment interview the company's choice is fixed.

## 6. Personal 3D Avatar boundary

An avatar enters the studio in one of three ways:

1. **Create:** the embedded Avaturn experience owns photo capture, retakes, customization, and the GLB. RoleCue converts it to VRM and stores it.
2. **Upload:** the user brings a VRM 1.0 file.
3. **Buy:** the user pays coins for a listing on the marketplace. A bought avatar cannot be resold.

Each account has a number of avatar slots and can buy more. A listing goes live after an Administrator checks its rights declaration. Do not describe RoleCue-controlled photo capture.

## 7. Accessibility and responsive constraints

Keep the established WCAG-oriented contract:

- Do not use color alone for status; pair status with text and a visible cue.
- Keep accessible focus treatment, explicit form labels, associated error/help text, and at least 44 × 44 px touch targets.
- Respect reduced-motion preferences.
- Preserve the canonical 1440 px desktop, 1280 px laptop, and 390 px mobile constraints where the screen supports them.
- Candidate and Recruiter workspace screens should retain readable, role-appropriate density. Administrator tables and records may be denser without compromising operability.
- The live runtime is desktop/laptop-first; do not promise a redesigned mobile runtime beyond the canonical degradation/support constraints.

## 8. Screens

- [`SCREEN-INVENTORY.md`](./SCREEN-INVENTORY.md) is generated from [`screens/screens.json`](./screens/screens.json). A row is a page, or a dialog or state of a page (an ID that ends in a letter).
- The pictures come from the running app, so a picture never shows something the code cannot do. When a screen changes, replace its picture and update its row.
- [`flows/NOTES.md`](./flows/NOTES.md) describes how the screens connect.

## 9. Archive policy

- [`archive/2026-09-contract/`](./archive/2026-09-contract/) holds the previous screen inventory, notes, pictures, and flow drawings. Do not copy layout or scope from it.
- [`references/open-design/`](./references/open-design/) is frozen reference material for the landing's direction.
- Nothing is deleted when it goes out of date. It moves to `archive/`.
