# RoleCue screens

Every screen of the current app in the pastel blue design, with Cue the whale: **75 pages** and **25 dialogs and states**. Open [`screens/index.html`](./screens/index.html) in a browser to look through them, or follow the links below.

This file is generated from [`screens/screens.json`](./screens/screens.json). Edit that file, then run `node screens/build.mjs`.

- Desktop pictures are 1440 px wide at 2x. Mobile pictures are 390 px wide. Very long pages are cut at the bottom.
- The data is the app's demo seed. Every avatar uses one stand-in model.
- The pictures come from the app's branch `feature/pastel-ui-cue-mascot`, which is not merged yet. [`handoff/`](./handoff/README.md) says where things live in its code.
- The interview room pictures come from a scripted test session. In the CV pictures the file is drawn in place of the browser's PDF viewer.
- An ID with a letter at the end (`CAN-12-A`) is a dialog or a state of the page before it.
- These IDs follow the current app. They do not match the IDs of the September 2026 contract, which is kept in [`archive/2026-09-contract/`](./archive/2026-09-contract/).

## Public

**Who:** Anyone. The landing, pricing and legal pages keep the `public` theme. The product pictures inside the landing still show the previous workspace look.

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `PUB-01` | [Landing](./screens/public/PUB-01-landing.webp) | `/` | Introduce RoleCue and lead to registration. |  |  |
| `PUB-02` | [Pricing](./screens/public/PUB-02-pricing.webp) | `/pricing` | Explain coins and what each use costs. |  |  |
| `PUB-03` | [Privacy policy](./screens/public/PUB-03-privacy.webp) | `/privacy` | Legal text. |  |  |
| `PUB-04` | [Terms of service](./screens/public/PUB-04-terms.webp) | `/terms` | Legal text. |  |  |
| `PUB-05` | [Page not found](./screens/public/PUB-05-not-found.webp) | any unknown address | Say the page is missing and offer the way on. | Search |  |

Design notes:

- **Page not found** (`PUB-05`): Cue thinks it over.

## Sign-in and onboarding

**Who:** Anyone. One form on the left, Cue on the pastel panel on the right with one line for the step. Labels are sentence case and always visible.

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `AUTH-01` | [Register](./screens/auth/AUTH-01-register.webp) | `/register` | Create an account. | Create account |  |
| `AUTH-02` | [Sign in](./screens/auth/AUTH-02-login.webp) | `/login` | Return to the workspace of your role. | Sign in | [mobile](./screens/mobile/AUTH-02-login.webp) |
| `AUTH-03` | [Forgot password](./screens/auth/AUTH-03-forgot-password.webp) | `/forgot-password` | Ask for a reset link without revealing whether the account exists. | Send reset link |  |
| `AUTH-04` | [Set a new password](./screens/auth/AUTH-04-reset-password.webp) | `/reset-password` | Finish the reset from the emailed link. | Update password |  |
| `AUTH-05` | [Two-factor code](./screens/auth/AUTH-05-two-factor.webp) | `/two-factor` | Second step of sign-in, with a backup-code path. | Verify and sign in |  |
| `AUTH-06` | [Onboarding](./screens/auth/AUTH-06-onboarding.webp) | after the first sign-in | Choose Candidate or Recruiter, then fill in the profile. | Open my workspace |  |

Design notes:

- **Sign in** (`AUTH-02`): Cue greets you, and shuts its eyes while the password field is in use.

## Account

**Who:** Every signed-in user. Outside the sidebar's sections, so these pages name their own icon tile.

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `ACC-01` | [Your profile](./screens/account/ACC-01-profile.webp) | `/profile` | Edit name, photo and, for Recruiters, the company. | Save changes |  |
| `ACC-02` | [Account security](./screens/account/ACC-02-security.webp) | `/settings` | Password, two-factor, sign-in methods, sessions, data export and account deletion. |  | [mobile](./screens/mobile/ACC-02-security.webp) |
| `ACC-02-A` | [Change password](./screens/account/ACC-02-A-change-password-dialog.webp) | `/settings` | Replace a known password. |  | Dialog |
| `ACC-02-B` | [Enable authenticator](./screens/account/ACC-02-B-enable-authenticator-dialog.webp) | `/settings` | Set up two-factor sign-in. |  | Dialog |
| `ACC-02-C` | [Toast, done](./screens/account/ACC-02-C-toast-success.webp) | `/settings` | Something worked. Every success message in the app looks like this. |  | State |
| `ACC-02-D` | [Toast, not done](./screens/account/ACC-02-D-toast-error.webp) | `/settings` | Something did not work, and what to do next. |  | State |
| `ACC-03` | [Search pages](./screens/account/ACC-03-command-palette.webp) | Ctrl K, any workspace page | Jump to a page by name. |  | Dialog |

Design notes:

- **Account security** (`ACC-02`): A four-cell summary first, then one row per topic. The dangerous action is last and tinted, not outlined in red.
- **Toast, done** (`ACC-02-C`): Cue looks over the edge. A short title, one friendly line, and a bar that runs out with the time left.

## Candidate workspace

**Who:** Candidate. Low to medium density. Each screen answers one question: what do I do next?

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `CAN-01` | [Dashboard](./screens/candidate/CAN-01-dashboard.webp) | `/dashboard` | The next step, practice progress and applications. |  | [mobile](./screens/mobile/CAN-01-dashboard.webp), [dark](./screens/dark/CAN-01-dashboard.webp) |
| `CAN-01-A` | [Dashboard, first run](./screens/candidate/CAN-01-A-dashboard-first-run.webp) | `/dashboard` | What a new Candidate sees before any practice. |  | State |
| `CAN-02` | [Interviews](./screens/candidate/CAN-02-interviews.webp) | `/interviews` | Start from a confirmed role, resume, or open a recent report. | New interview | [mobile](./screens/mobile/CAN-02-interviews.webp) |
| `CAN-03` | [Role Profiles](./screens/candidate/CAN-03-role-profiles.webp) | `/role-profiles` | Private job descriptions the Candidate practises against. | Add Role Profile |  |
| `CAN-03-A` | [Role Profiles, empty](./screens/candidate/CAN-03-A-role-profiles-empty.webp) | `/role-profiles` | The first visit, before any profile exists. |  | State |
| `CAN-04` | [Add a Role Profile](./screens/candidate/CAN-04-role-profile-new.webp) | `/role-profiles/new` | Paste a job description or upload its PDF. | Analyze role |  |
| `CAN-05` | [Review a Role Profile](./screens/candidate/CAN-05-role-profile-review.webp) | `/role-profiles/[id]` | Check the extracted requirements before practising. | Confirm role |  |
| `CAN-05-A` | [Confirmed Role Profile](./screens/candidate/CAN-05-A-role-profile-confirmed.webp) | `/role-profiles/[id]` | Requirements, practice goal and personal insights. | Continue to interviewer | State, [mobile](./screens/mobile/CAN-05-A-role-profile-confirmed.webp) |
| `CAN-06` | [Learning roadmaps](./screens/candidate/CAN-06-learning-roadmaps.webp) | `/roadmaps` | The next topic to practise, then every roadmap. | Practice this topic | [mobile](./screens/mobile/CAN-06-learning-roadmaps.webp) |
| `CAN-07` | [Interview practice roadmap](./screens/candidate/CAN-07-roadmap.webp) | `/role-profiles/[id]/roadmap` | Progress per topic against the target score. |  | [mobile](./screens/mobile/CAN-07-roadmap.webp), [dark](./screens/dark/CAN-07-roadmap.webp) |
| `CAN-08` | [Setup 1: role and topic](./screens/candidate/CAN-08-setup-role-and-topic.webp) | `/interviews/new/setup` | Pick the confirmed Role Profile to be asked about. | Continue to interviewer |  |
| `CAN-08-A` | [Setup: requirements check](./screens/candidate/CAN-08-A-setup-requirements-check.webp) | `/interviews/new/skills` | Read the requirements beside the first step. |  | State |
| `CAN-09` | [Setup 2: interviewer and room](./screens/candidate/CAN-09-setup-interviewer-and-room.webp) | `/interviews/new/interviewer` | Choose avatar, voice and room. | Continue to preflight |  |
| `CAN-10` | [Setup 3: check and start](./screens/candidate/CAN-10-setup-check-and-start.webp) | `/interviews/new/preflight` | Test the microphone, see the price, start. | Start interview | [mobile](./screens/mobile/CAN-10-setup-check-and-start.webp) |
| `CAN-11` | [Interview room](./screens/candidate/CAN-11-interview-room.webp) | `/interviews/[id]/room` | The spoken interview with the 3D interviewer. |  |  |
| `CAN-11-A` | [Interview room, typed answer](./screens/candidate/CAN-11-A-interview-room-typing.webp) | `/interviews/[id]/room` | Answer by typing instead of speaking. |  | State |
| `CAN-11-B` | [Leave the interview](./screens/candidate/CAN-11-B-leave-interview-dialog.webp) | `/interviews/[id]/room` | Confirm before a session ends early. |  | Dialog |
| `CAN-12` | [Interview report](./screens/candidate/CAN-12-report.webp) | `/reports/[id]` | Score, progress since earlier sessions, metrics and feedback per question. | Export PDF | [mobile](./screens/mobile/CAN-12-report.webp), [dark](./screens/dark/CAN-12-report.webp) |
| `CAN-12-A` | [Interview report, partial](./screens/candidate/CAN-12-A-report-partial.webp) | `/reports/[id]` | A session that ended before every question was graded. |  | State |
| `CAN-12-B` | [Interview report, being graded](./screens/candidate/CAN-12-B-report-being-graded.webp) | `/reports/[id]` | The wait between the interview and its report. |  | State |
| `CAN-13` | [Interview history](./screens/candidate/CAN-13-interview-history.webp) | `/history` | Every past session and its report. |  |  |
| `CAN-14` | [Job board](./screens/candidate/CAN-14-job-board.webp) | `/jobs` | Search approved postings with the selected one open beside the list. |  | [mobile](./screens/mobile/CAN-14-job-board.webp), [dark](./screens/dark/CAN-14-job-board.webp) |
| `CAN-14-A` | [Job board, no match](./screens/candidate/CAN-14-A-job-board-no-match.webp) | `/jobs` | A search without a result. |  | State |
| `CAN-15` | [Job posting](./screens/candidate/CAN-15-job-posting.webp) | `/jobs/[id]` | Read a posting and apply. | Apply with your CV | [mobile](./screens/mobile/CAN-15-job-posting.webp) |
| `CAN-15-A` | [Apply](./screens/candidate/CAN-15-A-apply-dialog.webp) | `/jobs/[id]` | Attach a CV and send the application. |  | Dialog |
| `CAN-16` | [My applications](./screens/candidate/CAN-16-my-applications.webp) | `/applications` | Where each application stands and what it needs. |  | [mobile](./screens/mobile/CAN-16-my-applications.webp) |
| `CAN-17` | [Application, ready to interview](./screens/candidate/CAN-17-application-ready-to-interview.webp) | `/applications/[id]` | The CV was approved; the interview has a deadline. | Start interview | [mobile](./screens/mobile/CAN-17-application-ready-to-interview.webp), [dark](./screens/dark/CAN-17-application-ready-to-interview.webp) |
| `CAN-17-A` | [Application, decided](./screens/candidate/CAN-17-A-application-approved.webp) | `/applications/[id]` | The final outcome. No hero, because nothing is left to do. |  | State |
| `CAN-18` | [Transactions](./screens/candidate/CAN-18-transactions.webp) | `/billing` | Coin balance and every movement. | Add coins | [mobile](./screens/mobile/CAN-18-transactions.webp), [dark](./screens/dark/CAN-18-transactions.webp) |
| `CAN-18-A` | [Add coins](./screens/candidate/CAN-18-A-add-coins-dialog.webp) | `/billing` | Pick a pack and pay through PayOS. |  | Dialog |

Design notes:

- **Dashboard** (`CAN-01`): Cue sits in the next-step card: surprised when the invitation runs out within a day, asleep after seven days without practice.
- **Role Profiles, empty** (`CAN-03-A`): An empty page uses Cue. An empty card inside a page keeps its icon.
- **Confirmed Role Profile** (`CAN-05-A`): The practice goal is four figures and at most three next steps. Scores and charts are folded below them.
- **Learning roadmaps** (`CAN-06`): The suggested topic is the hero. It replaces a gradient header and a card with a coloured left bar.
- **Interview practice roadmap** (`CAN-07`): Progress as one large figure in the hero; the selected topic keeps its detail in the side rail.
- **Setup 3: check and start** (`CAN-10`): Cue wears its headphones beside the microphone check.
- **Interview room** (`CAN-11`): Unchanged. The room keeps its current look and is being redesigned on its own.
- **Interview report** (`CAN-12`): The score, the feedback and the next topic to practise come first. Cue celebrates a complete score that beats the earlier sessions.
- **Interview report, being graded** (`CAN-12-B`): Cue takes notes.
- **Job board** (`CAN-14`): The number of results sits beside the filters and the sort order on the far side. Results follow the typing.
- **Job posting** (`CAN-15`): Facts and the apply button stay in view in the side rail.
- **Application, ready to interview** (`CAN-17`): Cue brings good news only. A rejection is shown without it.
- **Transactions** (`CAN-18`): The balance is the hero.

## Avatars and marketplace

**Who:** Candidate and Recruiter. Teal is the avatar tone. A picture always shows the avatar in the studio room, never on a bare ground.

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `AVA-01` | [Personal Avatar Studio](./screens/avatars/AVA-01-avatar-studio.webp) | `/avatar-studio` | The avatars you own and the slots you have left. | Create avatar or buy slots |  |
| `AVA-02` | [Create an avatar](./screens/avatars/AVA-02-create-avatar.webp) | `/avatar-studio/new` | Name and personality first, then the look in Avaturn. | Open Avaturn creator |  |
| `AVA-03` | [Upload a VRM](./screens/avatars/AVA-03-upload-vrm.webp) | `/avatar-studio/upload` | Bring a ready-made VRM 1.0 model. |  |  |
| `MKT-01` | [Avatar marketplace](./screens/avatars/MKT-01-marketplace.webp) | `/marketplace` | Browse avatars other people sell for coins. |  | [mobile](./screens/mobile/MKT-01-marketplace.webp) |
| `MKT-02` | [Marketplace listing](./screens/avatars/MKT-02-marketplace-listing.webp) | `/marketplace/[id]` | See an avatar in 2D or 3D and buy it. | Buy | [dark](./screens/dark/MKT-02-marketplace-listing.webp) |
| `MKT-02-A` | [Buy an avatar](./screens/avatars/MKT-02-A-buy-avatar-dialog.webp) | `/marketplace/[id]` | Confirm the price and the balance left. |  | Dialog |
| `MKT-03` | [My listings](./screens/avatars/MKT-03-my-listings.webp) | `/marketplace/my-listings` | Avatars you sell and their review status. | Sell an avatar |  |
| `MKT-04` | [Create a listing](./screens/avatars/MKT-04-new-listing.webp) | `/marketplace/my-listings/new` | Describe an avatar, declare the rights and set a price. | Save draft |  |
| `MKT-05` | [Your listing](./screens/avatars/MKT-05-my-listing.webp) | `/marketplace/my-listings/[id]` | Edit a draft or manage a live listing. |  |  |

## Recruiter workspace

**Who:** Recruiter. Medium density. Page explanations sit behind the (i) beside the title.

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `REC-01` | [Dashboard](./screens/recruiter/REC-01-dashboard.webp) | `/recruiter/dashboard` | What needs attention, activity and the hiring pipeline. |  | [mobile](./screens/mobile/REC-01-dashboard.webp), [dark](./screens/dark/REC-01-dashboard.webp) |
| `REC-02` | [Postings](./screens/recruiter/REC-02-postings.webp) | `/recruiter/job-postings` | Every posting with its state and next action. | Create job posting | [mobile](./screens/mobile/REC-02-postings.webp) |
| `REC-03` | [New job posting](./screens/recruiter/REC-03-posting-new.webp) | `/recruiter/job-postings/new` | Job description, requirements, details and interviewer. | Save and set up questions |  |
| `REC-04` | [Posting, live](./screens/recruiter/REC-04-posting-live.webp) | `/recruiter/job-postings/[id]` | Slots, applications and the posting's content. | Review awaiting CVs | [mobile](./screens/mobile/REC-04-posting-live.webp), [dark](./screens/dark/REC-04-posting-live.webp) |
| `REC-04-A` | [Posting, needs funding](./screens/recruiter/REC-04-A-posting-fund-slots.webp) | `/recruiter/job-postings/[id]` | Buy interview slots to publish an approved posting. |  | State |
| `REC-04-B` | [Posting, needs revision](./screens/recruiter/REC-04-B-posting-needs-revision.webp) | `/recruiter/job-postings/[id]` | Read the reviewer's reason, fix and resubmit. |  | State |
| `REC-05` | [Posting questions](./screens/recruiter/REC-05-posting-questions.webp) | `/recruiter/job-postings/[id]/questions` | The posting's interview questions and how each is scored. |  |  |
| `REC-06` | [Posting evaluation](./screens/recruiter/REC-06-posting-evaluation.webp) | `/recruiter/job-postings/[id]/evaluation` | Weights of the scoring metrics. |  |  |
| `REC-07` | [CV inbox](./screens/recruiter/REC-07-cv-inbox.webp) | `/recruiter/applications` | Read CVs and approve or reject them beside the list. |  | [mobile](./screens/mobile/REC-07-cv-inbox.webp) |
| `REC-08` | [Application](./screens/recruiter/REC-08-application.webp) | `/recruiter/job-postings/[id]/applications/[id]` | One candidate's CV, dates and status. |  |  |
| `REC-09` | [Interview results](./screens/recruiter/REC-09-interview-results.webp) | `/recruiter/interview-results` | Candidates who finished the interview. |  |  |
| `REC-10` | [Interview result](./screens/recruiter/REC-10-interview-result.webp) | `/recruiter/interview-results/[posting]/[application]` | Score, metrics and grading per question. |  | [mobile](./screens/mobile/REC-10-interview-result.webp), [dark](./screens/dark/REC-10-interview-result.webp) |
| `REC-10-A` | [Interview result, decision open](./screens/recruiter/REC-10-A-final-decision.webp) | `/recruiter/interview-results/[posting]/[application]` | The final approve or reject. | Approve application | State |
| `REC-11` | [Question bank](./screens/recruiter/REC-11-question-bank.webp) | `/recruiter/question-bank` | Reusable questions with search, filters and saved views. | New question |  |
| `REC-12` | [New question](./screens/recruiter/REC-12-question-new.webp) | `/recruiter/question-bank/new` | Write a question, its answer and its labels. | Save as draft |  |
| `REC-13` | [Question](./screens/recruiter/REC-13-question.webp) | `/recruiter/question-bank/[key]` | Edit in place; details stay in the side rail. |  |  |
| `REC-14` | [Question bank settings](./screens/recruiter/REC-14-question-bank-settings.webp) | `/recruiter/question-bank/settings` | Topics, labels, fields, values and defaults. |  |  |
| `REC-15` | [Scoring rubrics](./screens/recruiter/REC-15-scoring-rubrics.webp) | `/recruiter/rubrics` | The rubrics that grade answers. | Create rubric |  |
| `REC-15-A` | [Create a rubric](./screens/recruiter/REC-15-A-rubric-form.webp) | `/recruiter/rubrics` | Criteria, points and metric for each. |  | State |
| `REC-16` | [Transactions](./screens/recruiter/REC-16-transactions.webp) | `/recruiter/billing` | Coin balance and spending on slots. | Add coins |  |

Design notes:

- **Posting, live** (`REC-04`): Slot figures come first; closing intake is a quiet row below them.

## Administrator workspace

**Who:** Administrator. Highest density. Tables and records first, explanations behind the (i).

| ID | Screen | Route | What it is for | Main action | Also |
|---|---|---|---|---|---|
| `ADM-01` | [Admin dashboard](./screens/admin/ADM-01-dashboard.webp) | `/admin/dashboard` | Activity, what needs attention and key metrics. |  | [mobile](./screens/mobile/ADM-01-dashboard.webp), [dark](./screens/dark/ADM-01-dashboard.webp) |
| `ADM-02` | [Accounts](./screens/admin/ADM-02-accounts.webp) | `/admin/users` | Find an account, configure or lock it. |  | [mobile](./screens/mobile/ADM-02-accounts.webp) |
| `ADM-03` | [Account](./screens/admin/ADM-03-account.webp) | `/admin/users/[id]` | One account's status, usage, coins and history. |  |  |
| `ADM-03-A` | [Account configuration](./screens/admin/ADM-03-A-account-configuration.webp) | `/admin/users/[id]` | Per-account prices, limits and feature switches. |  | State |
| `ADM-04` | [Job posting moderation](./screens/admin/ADM-04-job-posting-moderation.webp) | `/admin/job-postings` | The queue of postings to review. |  |  |
| `ADM-05` | [Posting review](./screens/admin/ADM-05-posting-review.webp) | `/admin/job-postings/[id]` | Read requirements, criteria and questions, then decide. | Approve | [mobile](./screens/mobile/ADM-05-posting-review.webp) |
| `ADM-05-A` | [Reject a posting](./screens/admin/ADM-05-A-reject-posting-dialog.webp) | `/admin/job-postings/[id]` | Give the Recruiter a reason they can act on. |  | Dialog |
| `ADM-06` | [Marketplace review](./screens/admin/ADM-06-marketplace-review.webp) | `/admin/marketplace` | The queue of avatar listings. |  |  |
| `ADM-07` | [Listing review](./screens/admin/ADM-07-listing-review.webp) | `/admin/marketplace/[id]` | Check rights and content, then decide. | Approve listing |  |
| `ADM-08` | [Access audit](./screens/admin/ADM-08-access-audit.webp) | `/admin/access-audit` | Who opened which transcript or recording. |  |  |
| `ADM-09` | [Interview sessions](./screens/admin/ADM-09-interview-sessions.webp) | `/admin/interviews` | Every session with its report and recording state. |  |  |
| `ADM-10` | [Interview session](./screens/admin/ADM-10-interview-session.webp) | `/admin/interviews/[id]` | Setup and status of one session, without its content. |  |  |
| `ADM-11` | [Voice profiles](./screens/admin/ADM-11-voice-profiles.webp) | `/admin/voices` | Voices from the provider and where each is used. | Sync from provider |  |
| `ADM-12` | [Interview behaviour guidelines](./screens/admin/ADM-12-interview-guidelines.webp) | `/admin/interview-guidelines` | Tone, follow-ups and topics to avoid. | Save changes |  |
| `ADM-13` | [Business settings](./screens/admin/ADM-13-business-settings.webp) | `/admin/business-settings` | Prices, limits and session rules. | Save changes |  |
| `ADM-14` | [Scoring rubrics](./screens/admin/ADM-14-scoring-rubrics.webp) | `/admin/rubrics` | System templates every Recruiter can use. | Create rubric |  |
| `ADM-15` | [Question taxonomy](./screens/admin/ADM-15-question-taxonomy.webp) | `/admin/question-taxonomy` | The shared topic tree and the classification frameworks. |  |  |
| `ADM-16` | [Question bank setup](./screens/admin/ADM-16-question-bank-setup.webp) | `/admin/question-bank` | Labels and fields shared by all Recruiters. |  |  |
| `ADM-17` | [Plans and limits](./screens/admin/ADM-17-plans-and-limits.webp) | `/admin/entitlements` | System defaults and the limits of each plan. |  |  |
| `ADM-18` | [Payment transactions](./screens/admin/ADM-18-payment-transactions.webp) | `/admin/billing` | All money and coin movements. | Export CSV |  |
| `ADM-19` | [Revenue](./screens/admin/ADM-19-revenue.webp) | `/admin/revenue` | Revenue, payers and where the money came from. | Export CSV | [dark](./screens/dark/ADM-19-revenue.webp) |
| `ADM-20` | [AI costs](./screens/admin/ADM-20-ai-costs.webp) | `/admin/ai-costs` | Spend, forecast and the alert threshold. |  |  |
| `ADM-20-A` | [AI costs, analysis](./screens/admin/ADM-20-A-ai-costs-analysis.webp) | `/admin/ai-costs` | Spend by feature and model, down to single calls. |  | State |

Design notes:

- **Account configuration** (`ADM-03-A`): An overridden value tints its whole tile yellow; a switched-off feature tints red. Both also say so in words.
