# RoleCue flows

How the screens in [`SCREEN-INVENTORY.md`](../SCREEN-INVENTORY.md) connect. IDs refer to that file.

## Account

```text
Register (AUTH-01) → email verification → Onboarding: role, then details (AUTH-06) → workspace of that role
Sign in (AUTH-02) → two-factor code when it is on (AUTH-05) → workspace
Forgot password (AUTH-03) → emailed link → Set a new password (AUTH-04) → sign in
```

Profile (ACC-01) and Account security (ACC-02) open from the account menu in every workspace.

## Practice

```text
Add a Role Profile (CAN-04) → AI extraction → Review it (CAN-05) → confirmed (CAN-05-A)
→ Setup: role and topic (CAN-08) → interviewer and room (CAN-09) → check and start (CAN-10)
→ Interview room (CAN-11) → Report (CAN-12) → Roadmap (CAN-07) → practise the next topic
```

- Only a confirmed Role Profile can be practised.
- A confirmed profile gets a learning roadmap. A topic is achieved once its average reaches the target over enough different questions.
- The price in coins is shown before the start. An unfinished session can be resumed at no cost.
- Leaving the room asks first (CAN-11-B).

## Applying

```text
Job board (CAN-14) → Posting (CAN-15) → Apply with a CV (CAN-15-A) → My applications (CAN-16)
→ the Recruiter approves the CV → Application with a deadline (CAN-17) → Interview (CAN-10, CAN-11)
→ the Recruiter decides → outcome (CAN-17-A)
```

- The interview is free for the Candidate and has a deadline.
- The company's interviewer and voice are fixed.
- The Candidate sees the outcome and, after a rejection, the reason. The recruitment score is not shown to them.

## Hiring

```text
New posting (REC-03) → Questions (REC-05) → Evaluation weights (REC-06) → Administrator review (ADM-05)
→ approved: fund interview slots (REC-04-A) → live (REC-04)
→ rejected: read the reason, fix, resubmit (REC-04-B)
CV inbox (REC-07) → approve a CV, which uses a slot → Interview results (REC-09) → Result (REC-10) → final decision (REC-10-A)
```

- Only an approval uses a slot. A submitted CV does not.
- The final decision opens after the interview deadlines pass, or earlier when intake is closed and every interview is done.

## Avatars and marketplace

```text
Avatar Studio (AVA-01) → Create in Avaturn (AVA-02) or upload a VRM (AVA-03) → ready for interviews
My listings (MKT-03) → New listing (MKT-04) → Administrator review (ADM-07) → live on the marketplace (MKT-01)
Marketplace (MKT-01) → Listing (MKT-02) → Buy with coins (MKT-02-A) → Avatar Studio
```

## Administration

- **Queues:** Job posting moderation (ADM-04), Marketplace review (ADM-06). Each opens a review page with the decision in the side rail.
- **Oversight:** Accounts (ADM-02), Interview sessions (ADM-09), Access audit (ADM-08).
- **Rules:** Voice profiles (ADM-11), Interview guidelines (ADM-12), Business settings (ADM-13), Rubrics (ADM-14), Question taxonomy (ADM-15), Question bank setup (ADM-16), Plans and limits (ADM-17).
- **Money:** Payment transactions (ADM-18), Revenue (ADM-19), AI costs (ADM-20).
