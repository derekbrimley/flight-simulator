# Redline — a flight simulator for legal judgment

> AI made drafting free. We make judgment measurable.

AI collapsed the "productive struggle" that used to teach junior associates
judgment: they now review polished output they lack the expertise to evaluate.
Redline rebuilds that learning loop synthetically. Associates review
AI-drafted deal documents **seeded with plausible-but-wrong errors** — under
realistic deadlines, against a real deal file — and get partner-grade feedback
on every call they make, including the things they marked up that were fine
all along.

This is a fully-functional prototype: one simulated matter (**Project
Falcon**, a $40M private-target acquisition) with two negotiation rounds, a
scoring engine, and a judgment dashboard. It runs entirely in the browser —
no backend, no accounts, no data leaves the machine.

## The experience

1. **Inbox.** An assignment from a senior associate: opposing counsel's
   AI-drafted SPA indemnification article needs a markup by 2pm.
2. **Workspace.** The draft, clause by clause, next to the deal file (term
   sheet + diligence memo). Five of the ten provisions are seeded with
   defects — a survival period that quietly runs from signing, a fraud
   carve-out missing from the cap, tax reps dropped from the fundamental-reps
   definition, a missing materiality scrub, a tipping basket where the deal
   said deductible. Five are clean. Every flag requires the one-line comment
   you'd actually send. **Over-lawyering is scored too.**
3. **Partner review.** Submit, and see the partner-grade markup overlaid on
   yours: caught / missed / over-flagged, with each miss traced to the source
   document that made it catchable, plus the comment a senior associate would
   have sent.
4. **Round 2.** Opposing counsel turns the draft overnight: they "accepted
   your principal comments" — fixed the trigger but cut survival to 12
   months, took the fraud carve-out, converted the cap to a declining escrow
   balance, and smuggled in an anti-sandbagging section. Verify the fix;
   read what they took back.
5. **Dashboard.** Verification score trended against an (anonymized,
   simulated) class-year median, catch rate, markup precision, and the deal
   record — the seed of the "judgment telemetry" that becomes the product's
   real moat inside a firm.

Every seeded error follows one design rule: **invisible to doctrine, visible
against the documents.** Nothing is catchable by memorized rules alone; each
one requires checking the term sheet or the diligence memo.

## Run it locally

```bash
npm install
npm run dev
```

## Deploy and share

The build is fully static (`dist/`), so any static host works:

- **Vercel** (fastest): `npx vercel` from the repo root, accept the defaults.
- **Netlify**: `npx netlify-cli deploy --prod --dir dist` after `npm run build`,
  or drag the `dist/` folder onto https://app.netlify.com/drop.
- **GitHub Pages**: a workflow is included (`.github/workflows/deploy.yml`).
  Merge to `main`, then in the repo settings set **Pages → Source → GitHub
  Actions**. Every push to `main` deploys automatically.

## Where things live

```
src/
  data/projectFalcon.ts   ← ALL content: emails, deal file, both rounds,
                            every seeded error + partner explanation.
                            Adding a new exercise = adding data here.
  lib/scoring.ts          ← verification score (severity-weighted catches,
                            penalty for over-flagging)
  lib/storage.ts          ← localStorage persistence
  components/             ← Inbox, Workspace, Feedback, Dashboard, ScoreChart
```

The content/engine split is deliberate: the engine knows nothing about
Project Falcon. The next simulation (credit agreement, JV, disclosure
schedules) is a data file, and — in the real product — that data file is what
the firm-specific generation pipeline produces from the firm's precedent bank
and partner markups.

## What the real product adds (not in this prototype)

- Error-seeding pipeline over a firm's own precedent bank and markups
- LLM grading of comment *quality*, not just flag placement
- True redline (edit-the-text) interaction, multi-day negotiation arcs
- Judgment telemetry from live AI-supervision work; cohort analytics for
  staffing and advancement decisions
- SSO, admin, and the LMS costume procurement expects

---
All matters, parties, firms and work product are simulated.
