# RoleCue Design System & Product Contract

This is the current RoleCue design contract for people designing, reviewing, or implementing RoleCue. It records product and UX scope and names the visual authority, [`design-system/`](./design-system/). Where older assets or references conflict with it, this contract governs.

## 1. Canonical authority hierarchy

Product and visual authority are deliberately separate.

### Product / UX truth

When sources conflict, use the following order:

1. The latest canonical RoleCue Brain/contracts in `/home/dorriss/Documents/SEP490/`.
2. [`2026-09-27-navigation-screen-contract-pruned.md`](/home/dorriss/Documents/SEP490/99_Inbox/2026-09-27-navigation-screen-contract-pruned.md), the finalized screen and navigation staging contract.
3. [`Report7_Final_Project_Report.pdf`](/home/dorriss/Documents/SEP490/production_report/Report7_Final_Project_Report.pdf), read as a lower-priority report source.
4. Finalized main business flows in the canonical vault.
5. This repository's Markdown documents, which record the synchronized design contract rather than superseding the sources above.

The finalized formal use-case count is **57**. [`SCREEN-INVENTORY.md`](./SCREEN-INVENTORY.md) is the repository's current manifest of the **70 retained user-facing screens and subviews**: 48 `DRAW` and 22 `DOC-ONLY`. Internal automation is not a screen deliverable.

### Visual authority

[`design-system/`](./design-system/) is the single visual authority for RoleCue. It defines colour, type, spacing, radius, shadow, components, voice, and logo use, and its token names are the shadcn variable names used by the frontend.

| Need | Source |
|---|---|
| Principles, voice, colour meaning, layout | [`design-system/README.md`](./design-system/README.md) |
| Exact values for the `light`, `dark`, and `public` themes | [`design-system/tokens.json`](./design-system/tokens.json), compiled to [`tokens.css`](./design-system/tokens.css) |
| Components, their states, and the code file each one mirrors | [`design-system/components/`](./design-system/components/), rendered by [`design-system/index.html`](./design-system/index.html) |
| Logo | [`design-system/logo.md`](./design-system/logo.md), [`brand/rolecue-cue.png`](./brand/rolecue-cue.png) |

### Provenance and historical references

- [`references/open-design/`](./references/open-design/) is the frozen OpenDesign material that shaped the previous editorial direction. It is kept for provenance and no longer directs the workspace.
- The landing and other public pages still carry that earlier look on purpose. Their palette is the `public` theme.
- The Split Halo vectors in [`brand/`](./brand/) are historical. The logo in use is `rolecue-cue.png`.

## 2. Product definition and boundaries

### What RoleCue is

RoleCue is an AI-supported technical interview practice platform with a lightweight, moderated recruitment board.

- A **Candidate** privately manages Target Job Descriptions for practice, reviews AI-extracted technical information, adds natural-language refinement notes, configures a session, completes an interview, and reviews results.
- A **Recruiter** owns Job Postings, which are the company's Job Descriptions in the recruitment context. The Recruiter configures the company interviewer and Voice Profile, submits the posting for moderation, receives completed applications, and records an Approve or Reject decision.
- An **Administrator** governs accounts, Job Posting moderation, interview operations, AI/evaluation settings, provider-sourced Voice Profiles, and membership financial operations.
- A **Guest** has the restricted public entry scope defined by the canonical contract: landing and account registration. Login remains the authentication entry point for registered users; public pricing and anonymous product demos are not canonical guest destinations.
- **Better Auth** is the selected authentication library. This contract specifies only user-facing behaviors (registration, login, Forgot Password/Set New Password, Change Password, and eligible 2FA), not library internals.

### What RoleCue is not

- Not an AI chatbot, surveillance tool, or punitive proctoring experience.
- Not a full ATS: no shortlist Kanban, multi-stage pipeline, ranking, interview scheduling, offers, or onboarding.
- Not a multi-tenant company-workspace system: no organizations, tenant switching, membership administration, or company tenancy.
- Not a credit-wallet product: no practice-credit ledger, packs, per-interview deductions, or public credit-package pricing.
- Not a 3D marketplace or community-publishing product.

### Core domain distinctions

- **Target JD for Practice:** private Candidate-owned practice input. Raw JD → AI extraction → Candidate review/refinement → confirmation. Refinement notes influence the internal preparation plan.
- **Job Posting:** Recruiter-owned company Job Description and public vacancy after Administrator approval. Do not introduce a separate Corporate JD entity.
- **Interview Blueprint:** internal only. It is generated from confirmed inputs, remains hidden from Candidates, and is never previewed, edited, or confirmed by them.
- **Question:** the generic runtime unit. The LLM determines subsequent Questions from the Answer and immutable Interview Context; the UX does not expose separate Core Question or Follow-up Question paths.
- **Membership:** Candidate subscription status gates access where required. Payment transactions are recorded; credits are not.

## 3. Brand identity and visual thesis

> Pastel blue is the ground. Deeper blue is for pressing. Navy ink is for reading.

RoleCue is calm and friendly, like someone who sits down to rehearse with you before the real interview.

- **Ground:** a pale sky page (`background`) with white cards that float on a blue-tinted shadow. Grey outlines no longer carry the layout.
- **Action:** one primary button per screen, in `primary`, shaped as a pill with a solid lower edge that shortens when pressed.
- **Hero surface:** at most one large pastel area per screen (`hero`), for the next step or the overall score. It carries the landing's pastel into the app.
- **Meaning:** each subject has one pastel (`tone-*`) on every screen. Status uses a badge with an icon and words.
- **Type:** Baloo 2 for headings and large figures, Albert Sans for everything else.

Unchanged by this direction: the landing and public pages, the workspace sidebar, the logo, and the dark interview room.

Avoid: blue-purple AI gradients, neon glow, glass effects, coloured bars on cards, colours picked without a meaning, white text on a pastel ground, and floating cards nested inside floating cards. Do not recolour third-party provider brands.

## 4. Core product shells

```text
RoleCue application suite
├── Public / authentication shell
├── Candidate workspace
├── Recruiter workspace
├── Interview runtime room
└── Administrator operations workspace
```

1. **Public / authentication shell:** landing, registration, login, Forgot Password journey, profile, and security account paths. It does not require a public pricing destination.
2. **Candidate workspace:** lower-density practice, Target JD, personal avatar, evaluation, job-board/application, membership, and account work. Do not present Blueprint controls here.
3. **Recruiter workspace:** operational Job Posting and Application work, with clear list/detail relationships. It is more operational than Candidate work but less governance-heavy than Administrator work.
4. **Interview runtime room:** a focused spoken-interview environment for both Candidate practice and Job Posting interviews.
5. **Administrator operations workspace:** high-density governance for accounts, Job Posting moderation, sessions, AI/evaluation configuration, Voice Profiles, and financial reporting. It has no avatar-catalog or environment-catalog area.

## 5. Density and runtime principles

| Dimension | Candidate workspace | Recruiter workspace | Administrator workspace |
|---|---|---|---|
| Primary mode | Guided individual practice | Posting/application operations | Platform governance |
| Density | Low to medium | Medium | Medium to high |
| Information shape | Clear next action and progress | Lists, filters, detail dossiers | Dense records, controls, and audit context |
| Scope guardrail | Supportive, non-proctoring | No ATS pipeline | No 3D avatar/background catalog |

The live interview room is a confidence-building rehearsal space:

- Clearly communicate turn ownership: interviewer speaking, candidate response, and processing.
- Use a supportive, non-proctoring tone; never add surveillance framing or artificial progress percentages.
- Present the 3D interviewer stage without distracting workspace chrome.
- When WebGL cannot be used, preserve the spoken interaction with the canonical 2D animated waveform fallback.
- Require explicit confirmation before an early exit. Do not describe a credit consequence.
- For a Target JD session, the Candidate chooses an allowed system or personal 3D interviewer option and an allowed Voice Profile as part of **Configure Interview Session**. For a Job Posting session, the Recruiter's company interviewer and Voice Profile are fixed and cannot be overridden.

## 6. Personal 3D Avatar boundary

Personal 3D Avatar generation is in scope, with a strict integration boundary:

1. Candidate opens **Personal 3D Avatar Studio**.
2. The embedded **free Avaturn** experience owns photo capture, validation/retakes, generation/preview, accessories/customization, and final GLB generation.
3. Avaturn hands the final GLB to RoleCue.
4. RoleCue handles GLB-to-VRM conversion and persistence of the Candidate-owned avatar.

Do not describe Avaturn Pro API orchestration, a paid API, or RoleCue-controlled photo capture. Administrators curate provider-sourced Voice Profiles, not 3D avatars or environment presets.

## 7. Accessibility and responsive constraints

Keep the established WCAG-oriented contract:

- Do not use color alone for status; pair status with text and a visible cue.
- Keep accessible focus treatment, explicit form labels, associated error/help text, and at least 44 × 44 px touch targets.
- Respect reduced-motion preferences.
- Preserve the canonical 1440 px desktop, 1280 px laptop, and 390 px mobile constraints where the screen supports them.
- Candidate and Recruiter workspace screens should retain readable, role-appropriate density. Administrator tables and records may be denser without compromising operability.
- The live runtime is desktop/laptop-first; do not promise a redesigned mobile runtime beyond the canonical degradation/support constraints.

## 8. Screen and artifact taxonomy

The authoritative screen classification is the staging contract:

| Classification | Meaning | Inventory treatment |
|---|---|---|
| `DRAW` | Major navigable page or meaningful user-opened subview | Canonical design target and navigation-flow node |
| `DOC-ONLY` | Legitimate UI subview, panel, drawer, modal, or confirmation | Canonical design target, omitted from navigation-flow drawing |
| `NON-SCREEN` | Internal system or automated function | Documented only as behavior; no screen target |
| `REMOVE` | Contradicted legacy concept | Historical/provenance only; never a canonical target |

The terms `TOP-LEVEL SCREEN`, `SUPPORTING UX STATE`, and `PROCESS STATE` may be used descriptively inside a screen note, but must not create additional deliverables beyond the 70 retained `DRAW`/`DOC-ONLY` records.

## 9. Artifact handoff and historical-artifact policy

The canonical targets are the screen records marked `EXISTING / NEEDS CONTENT SYNC` or `TO DESIGN` in [`SCREEN-INVENTORY.md`](./SCREEN-INVENTORY.md). A target path is a future handoff location, not authorization to generate or replace an image during this pass.

- Existing `screens/**/*.png`, `flows/**/*.png`, `references/open-design/*.webp`, `brand/*`, and `references/open-design/source-system/*` remain preserved.
- A historical artifact may retain good visual language while no longer represent current product scope. It must be labelled `HISTORICAL / STALE` rather than silently reused.
- No HTML, CSS, React, Figma, Stitch output, image regeneration, or implementation artifact is a result of this documentation phase.

## 10. Screen notes and flow documentation

[`SCREEN-NOTES.md`](./SCREEN-NOTES.md) records only the canonical frame name, target path, classification, purpose, primary action, important information, navigation, UX constraints, and design status. A `TO DESIGN` note intentionally does not prescribe a new layout.

[`flows/NOTES.md`](./flows/NOTES.md) describes the current Candidate, Recruiter, Administrator, Personal 3D Avatar, and interview/application lifecycles. It does not authorize regeneration of the preserved flow PNGs.
