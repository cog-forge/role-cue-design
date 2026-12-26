# The design in the app

For the person or agent who works on this design in [`cog-forge/rolecue`](https://github.com/cog-forge/rolecue).

All of it is on one branch, `feature/pastel-ui-cue-mascot`, on top of `main`. The pictures in [`screens/`](../screens/) come from that branch.

## What the branch does

- **`globals.css`:** pastel tokens for the workspace, a pale sidebar with one pastel pill on the current page, a white page, and the look of the toasts. Public pages (`data-rolecue-theme="light"`) and the interview room (`"room"`) keep the original palette.
- **`components/cue/cue.tsx`:** the mascot. Ten moods, one component, no dependency. `public/cue/*.svg` are the still versions that the toasts load.
- **`components/ui/goey-toaster.tsx`:** wraps `goey-toast`. Every toast gets a short title, one line, Cue on its edge and a timer bar. Import `gooeyToast` from here, not from the library.
- **`EmptyState`:** uses Cue when the empty state is the page (`default`, `card`) and keeps icons inside cards and tables (`plain`, `dashed`). `cue` overrides that. `description={null}` leaves the line out.
- **`LoginView`:** takes a `scene` (`login`, `register`, `recover`, `verify`) that picks the mood and the greeting. Cue shuts its eyes while a password field is in use.
- **`NextStepCard`:** Cue is surprised when an invitation runs out within a day, and asleep after seven days without practice.
- **Report:** the score and the feedback come first, with a button for the topic to practise next. The comparison with earlier sessions follows. Cue celebrates only a complete score above the earlier sessions, and takes notes while a report is being graded.
- **Practice goal** (Role Profile): four figures, at most three next steps, and the charts folded under "Scores in detail".
- **Role Profile:** no "Refresh status". The page follows the analysis by itself. Each requirement takes one line.
- **`FilterBar`, `FilterSelect`, `FilterMenu`** (`components/data-table/filter-bar.tsx`): the bar above every list. `useTypedFilter` makes the list follow the typing. The question bank keeps its own builder.
- **`StepBar`** (`components/ui/step-bar.tsx`): role profile, interview setup, job posting, avatar and onboarding. Leave out `href` when going back would lose work.
- **`ShellSkeleton` and `PageSkeleton`:** the frame and the page while the account or the page loads.
- **`CountUp`, `TitleGlide`, `MOTION_*`:** the only motion helpers. Lengths come from `--duration-quick`, `--duration-fast` and `--duration-slow`.
- **Recruiter dashboard:** what needs attention is the first card, before the figures.

## Words

A line stays only if it says something the screen does not. Cut what repeats the title, describes what is visible, or teaches the interface. Keep cost, deadlines, limits, what cannot be undone, who can see something, and what to do after an error. The rule is also in `frontend/UI-RULES.md`.

## Not in the branch

- **The interview room.** Its owner redesigns it separately. Only the shared buttons and dialogs look new there.
- **`proud` on the learning roadmap** when a topic is achieved. The mood is drawn but no screen shows it.
- **Emails.** Use `cue/hello.svg` as a PNG in the header, because many mail clients do not show SVG.
- **`public/images/login-art.webp` and `onboarding-art-blue.webp`:** nothing uses them any more. They can be deleted.
