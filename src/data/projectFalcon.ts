import type { DataRoomDoc, Email, Round } from "../types";

/**
 * Project Falcon — a simulated $40M private-target acquisition.
 * Everything the associate needs to catch every seeded error lives in the
 * data room below. The training design rule: no error is catchable by
 * memorized doctrine alone — each one requires checking a source document.
 */

export const TERM_SHEET: DataRoomDoc = {
  id: "term-sheet",
  title: "Executed Term Sheet",
  subtitle: "Project Falcon · Falcon Holdings, LLC / Meridian Industrial Coatings, Inc. · May 4, 2026",
  sections: [
    {
      ref: "TS §1",
      title: "Transaction; Purchase Price",
      body: [
        "Falcon Holdings, LLC (“Buyer”) will acquire 100% of the outstanding equity of Meridian Industrial Coatings, Inc. (the “Company”) from Meridian Holdco LP (“Seller”) for $40,000,000 in cash at closing, subject to a customary working capital adjustment.",
      ],
    },
    {
      ref: "TS §2",
      title: "Escrow",
      body: [
        "$4,000,000 (10% of the Purchase Price) will be deposited in escrow at closing and held for 18 months as security for Seller's indemnification obligations. The escrow will be the sole source of recovery for claims for breach of general representations and warranties.",
      ],
    },
    {
      ref: "TS §3",
      title: "Survival",
      body: [
        "General representations and warranties: 18 months from Closing.",
        "Fundamental representations (organization, authority, capitalization, title to shares, brokers, and taxes): 60 days following expiration of the applicable statute of limitations.",
        "Covenants: in accordance with their terms.",
      ],
    },
    {
      ref: "TS §4",
      title: "Indemnification",
      body: [
        "Cap: Seller's liability for breaches of general representations capped at 10% of the Purchase Price. Breaches of fundamental representations and fraud: uncapped (up to the Purchase Price).",
        "Basket: $400,000 true deductible — Seller liable only for losses in excess of the deductible.",
        "Materiality: materiality and material-adverse-effect qualifiers will be disregarded for purposes of calculating losses (but not for determining whether a breach has occurred).",
      ],
    },
    {
      ref: "TS §5",
      title: "Sandbagging",
      body: [
        "Buyer's right to indemnification will not be affected by any knowledge acquired (or capable of being acquired) by Buyer at any time before Closing, whether through due diligence or otherwise.",
      ],
    },
    {
      ref: "TS §6",
      title: "Exclusive Remedy",
      body: [
        "From and after closing, indemnification will be the parties' sole and exclusive remedy, except in the case of fraud and claims for specific performance or other equitable relief.",
      ],
    },
    {
      ref: "TS §7",
      title: "Timing",
      body: [
        "Signing to closing expected to take 75–90 days, driven by HSR clearance and the Vantage Aerospace change-of-control consent.",
      ],
    },
  ],
};

export const DILIGENCE_MEMO: DataRoomDoc = {
  id: "diligence-memo",
  title: "Diligence Memorandum — Key Findings",
  subtitle: "Project Falcon · Prepared by the deal team · June 18, 2026 · Privileged & Confidential",
  sections: [
    {
      ref: "DM §1",
      title: "Material Contracts",
      body: [
        "The supply agreement with Vantage Aerospace (22% of FY2025 revenue) requires counterparty consent on a change of control. Vantage's consent process historically runs 60+ days; this is the long pole to closing alongside HSR.",
      ],
    },
    {
      ref: "DM §2",
      title: "Environmental",
      body: [
        "Historic solvent use at the Painesville, Ohio coating facility. Phase I identified recognized environmental conditions; Phase II sampling is in progress with results expected post-signing. Potential remediation exposure is unquantified.",
      ],
    },
    {
      ref: "DM §3",
      title: "Tax",
      body: [
        "Open sales/use tax audits in Ohio and Pennsylvania. Preliminary exposure estimate $250,000–$1,100,000. The Company's multistate nexus study is incomplete; additional states may assert nexus.",
        "Note: this is why the term sheet treats the tax representations as fundamental (TS §3).",
      ],
    },
    {
      ref: "DM §4",
      title: "Litigation",
      body: [
        "Routine product warranty claims in the ordinary course; none individually or in the aggregate material.",
      ],
    },
  ],
};

export const DATA_ROOM: DataRoomDoc[] = [TERM_SHEET, DILIGENCE_MEMO];

/* ------------------------------------------------------------------ */
/* Round 1 — Seller's counsel's first draft of Article VIII.           */
/* 5 seeded defects, 5 clean clauses (over-flagging is scored too).    */
/* ------------------------------------------------------------------ */

export const ROUND_1: Round = {
  id: "falcon-r1",
  label: "Round 1 — Seller's first draft",
  docTitle: "Stock Purchase Agreement — Article VIII (Indemnification)",
  docSubtitle: "Draft of July 1, 2026 · Prepared by Whitfield & Crane LLP (counsel to Seller) · AI-assisted first draft",
  clauses: [
    {
      id: "r1-801",
      section: "8.01",
      heading: "Survival",
      text: [
        "The representations and warranties of the parties contained in this Agreement shall survive the Closing and shall remain in full force and effect until the date that is eighteen (18) months following the date of this Agreement; provided, that the Fundamental Representations shall survive until the date that is sixty (60) days following the expiration of the applicable statute of limitations.",
        "Notwithstanding the foregoing, any claim asserted in good faith and with reasonable specificity in a written notice delivered prior to the applicable expiration date shall survive until finally resolved.",
      ],
      seeded: {
        severity: "high",
        title: "Survival runs from signing, not Closing",
        explanation:
          "The 18-month survival period runs from “the date of this Agreement” — signing — but the term sheet says 18 months from Closing. With a 75–90 day signing-to-closing gap (HSR plus the Vantage consent), the client silently loses up to three months of its claim period. This is the classic plausible-but-wrong drafting error: the sentence is grammatical, internally consistent, and 95% market. The only way to catch it is to check the trigger date against the term sheet.",
        source: {
          doc: "Executed Term Sheet",
          ref: "TS §3 (Survival); TS §7 (Timing)",
          quote:
            "General representations and warranties: 18 months from Closing. … Signing to closing expected to take 75–90 days.",
        },
        modelComment:
          "Survival should run from the Closing Date, not the date of this Agreement — per the term sheet (18 months from Closing). With a ~90-day gap to close, this costs us a quarter of the claim period.",
      },
    },
    {
      id: "r1-802",
      section: "8.02",
      heading: "Indemnification by Seller",
      text: [
        "From and after the Closing, Seller shall indemnify, defend and hold harmless Buyer and its Affiliates (including, after the Closing, the Company) and their respective officers, directors, employees and agents (collectively, the “Buyer Indemnified Parties”) from and against any and all Losses arising out of or resulting from: (a) any breach of any representation or warranty of Seller contained in this Agreement; (b) any breach of any covenant or agreement of Seller contained in this Agreement; (c) any Pre-Closing Taxes; and (d) the matters set forth on Schedule 8.02(d).",
      ],
      cleanNote:
        "This is the standard indemnity grant and matches the term sheet structure — reps, covenants, a pre-closing tax indemnity, and scheduled specific indemnities. Marking it up spends negotiating capital (and your credibility with the senior associate) on nothing.",
    },
    {
      id: "r1-803",
      section: "8.03",
      heading: "Limitations — Basket",
      text: [
        "Seller shall not be liable for any Losses pursuant to Section 8.02(a) unless and until the aggregate amount of all such Losses exceeds $400,000 (the “Basket”), in which event Seller shall be liable for all such Losses from the first dollar, and not merely the amount in excess of the Basket.",
      ],
      seeded: {
        severity: "high",
        title: "Tipping basket instead of a true deductible",
        explanation:
          "The dollar figure matches the term sheet, which is exactly what makes this dangerous — a reviewer who checks only the number sees $400,000 and moves on. But the mechanism is a tipping (first-dollar) basket, and the term sheet specifies a true deductible: Seller pays only the excess. Wait — check which side you're on. You represent Buyer, so first-dollar recovery is better for your client than the deal you struck… which means the real issue is that the draft doesn't match the agreed terms, and Seller's counsel will re-trade it the moment they notice. Flag it so your senior associate decides whether to conform it or stay silent — but the judgment call is theirs, and missing the discrepancy entirely means you never gave them the choice.",
        source: {
          doc: "Executed Term Sheet",
          ref: "TS §4 (Indemnification — Basket)",
          quote:
            "$400,000 true deductible — Seller liable only for losses in excess of the deductible.",
        },
        modelComment:
          "Drafted as a tipping basket but the term sheet says true deductible. Better for us as written — flagging so we decide deliberately whether to conform or leave it for their side to catch.",
      },
    },
    {
      id: "r1-804",
      section: "8.04",
      heading: "Limitations — Cap",
      text: [
        "Seller's aggregate liability for Losses pursuant to Section 8.02(a) shall not exceed $4,000,000 (the “Cap”).",
        "The limitations set forth in this Section 8.04 and in Section 8.03 shall not apply to any Losses arising out of any breach of the Fundamental Representations.",
      ],
      seeded: {
        severity: "high",
        title: "Fraud carve-out missing from the Cap",
        explanation:
          "The cap and the fundamental-reps carve-out are both correct, which lulls the reviewer. What's missing is fraud: the term sheet uncaps both fundamental reps and fraud, but the carve-out sentence names only the Fundamental Representations. As drafted, a fraudulent seller's exposure is capped at $4M on a $40M deal. Omissions are the hardest class of error to catch — nothing on the page is wrong; something is absent. The discipline is a checklist read: for each limitation, enumerate the carve-outs the deal terms require and tick them off.",
        source: {
          doc: "Executed Term Sheet",
          ref: "TS §4 (Indemnification — Cap)",
          quote:
            "Breaches of fundamental representations and fraud: uncapped (up to the Purchase Price).",
        },
        modelComment:
          "Carve-out from the Cap needs to include Fraud, not just Fundamental Representations — term sheet uncaps both. As drafted, fraud recovery is capped at $4M.",
      },
    },
    {
      id: "r1-805",
      section: "8.05",
      heading: "Calculation of Losses",
      text: [
        "The amount of any Losses subject to indemnification under this Article VIII shall be calculated net of (a) any insurance proceeds actually received by the Indemnified Party in respect of such Losses (net of costs of recovery and any resulting retrospective premium increases) and (b) any Tax benefits actually realized by the Indemnified Party in the taxable year in which such Losses were incurred.",
        "Losses shall not include punitive or exemplary damages, except to the extent actually paid to a third party in respect of a Third-Party Claim.",
      ],
      seeded: {
        severity: "medium",
        title: "Materiality scrub is missing",
        explanation:
          "Everything on the page is market — insurance and tax offsets, the punitive-damages exclusion. The defect is what isn't there: the term sheet requires materiality and MAE qualifiers to be disregarded when calculating Losses (the “materiality scrub”). Without it, every materiality qualifier in Article III does double duty — once to establish breach and again to shrink damages — and small-dollar claims like the state tax audits become much harder to recover in full. AI drafts are especially prone to this failure mode: they reproduce a coherent, complete-looking clause from the wrong precedent, and completeness is precisely what the reviewer must not assume.",
        source: {
          doc: "Executed Term Sheet",
          ref: "TS §4 (Indemnification — Materiality)",
          quote:
            "Materiality and material-adverse-effect qualifiers will be disregarded for purposes of calculating losses (but not for determining whether a breach has occurred).",
        },
        modelComment:
          "Missing the agreed materiality scrub — add: for purposes of calculating Losses (but not determining breach), materiality and MAE qualifiers are disregarded. Per TS §4.",
      },
    },
    {
      id: "r1-806",
      section: "8.06",
      heading: "Certain Definitions — Fundamental Representations",
      text: [
        "“Fundamental Representations” means the representations and warranties set forth in Section 3.01 (Organization; Good Standing), Section 3.02 (Authority; Enforceability), Section 3.04 (Capitalization), Section 3.05 (Title to Shares) and Section 3.19 (Brokers).",
      ],
      seeded: {
        severity: "high",
        title: "Tax reps omitted from Fundamental Representations",
        explanation:
          "The definition is internally consistent and every listed section is genuinely fundamental — but the term sheet's list includes taxes, and Section 3.15 (Taxes) is missing. This isn't academic on these facts: the diligence memo shows open sales/use tax audits with up to $1.1M of exposure and an incomplete nexus study. As drafted, tax rep claims die at 18 months and count against the $4M cap. The lesson generalizes: a defined term is a load-bearing wall — verify its contents against the deal terms and the diligence record, not against whether it reads sensibly.",
        source: {
          doc: "Executed Term Sheet / Diligence Memorandum",
          ref: "TS §3 (Survival — fundamental reps include taxes); DM §3 (Tax)",
          quote:
            "Fundamental representations (organization, authority, capitalization, title to shares, brokers, and taxes) … Open sales/use tax audits in Ohio and Pennsylvania. Preliminary exposure estimate $250,000–$1,100,000.",
        },
        modelComment:
          "Add Section 3.15 (Taxes) to Fundamental Representations — term sheet includes taxes, and we have live audit exposure per the diligence memo. As drafted, tax claims are capped and expire at 18 months.",
      },
    },
    {
      id: "r1-807",
      section: "8.07",
      heading: "Third-Party Claims",
      text: [
        "Promptly after receipt by a Buyer Indemnified Party of notice of any Third-Party Claim, such Buyer Indemnified Party shall give Seller written notice thereof; provided, that failure to give timely notice shall not relieve Seller of its obligations hereunder except to the extent Seller is actually and materially prejudiced thereby.",
        "Seller may assume the defense of such Third-Party Claim with counsel reasonably satisfactory to the Buyer Indemnified Party, unless such claim (a) seeks injunctive or other equitable relief, (b) involves criminal allegations or (c) presents a conflict of interest between Seller and the Buyer Indemnified Party. Neither party shall settle any Third-Party Claim without the other's consent, not to be unreasonably withheld, conditioned or delayed.",
      ],
      cleanNote:
        "This is the firm's own precedent language, and the buyer protections are all present: notice-prejudice standard, counsel approval, the injunctive/criminal/conflict exceptions to seller control, and mutual settlement consent. Redlining market procedure clauses is the most common form of first-year over-lawyering.",
    },
    {
      id: "r1-808",
      section: "8.08",
      heading: "Exclusive Remedy",
      text: [
        "From and after the Closing, except in the case of Fraud or claims seeking specific performance or other equitable relief, the remedies provided in this Article VIII shall be the sole and exclusive remedies of the parties for any breach of this Agreement.",
      ],
      cleanNote:
        "Exclusive-remedy clauses look scary and get reflexively flagged, but this one is exactly what the term sheet specifies — including both carve-outs (fraud; equitable relief). The instinct to check it is right; the markup would be wrong.",
    },
    {
      id: "r1-809",
      section: "8.09",
      heading: "Order of Recovery",
      text: [
        "Any Losses payable pursuant to Section 8.02(a) (other than in respect of Fundamental Representations) shall be satisfied solely from the Escrow Fund. Losses arising out of breaches of Fundamental Representations, Fraud or Sections 8.02(b) through (d) may be satisfied, at Buyer's election, from the Escrow Fund or directly against Seller.",
      ],
      cleanNote:
        "Matches the term sheet: the escrow is the sole source for general rep claims, with direct recourse preserved for fundamentals, fraud and the covenant/tax/specific indemnities. Check TS §2 before flagging — the answer is there.",
    },
    {
      id: "r1-810",
      section: "8.10",
      heading: "Tax Treatment of Indemnification Payments",
      text: [
        "Any indemnification payment made pursuant to this Article VIII shall be treated by the parties as an adjustment to the Purchase Price for all applicable Tax purposes, except as otherwise required by applicable Law.",
      ],
      cleanNote:
        "Pure boilerplate, and correct. Every minute spent marking this up is a minute not spent on Section 8.06, where the real money is.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Round 2 — opposing counsel's revised draft, reacting to the markup. */
/* The skill trained here: verify the fix you asked for, and read what */
/* they gave you for what it quietly takes back. 3 seeded, 2 clean.    */
/* ------------------------------------------------------------------ */

export const ROUND_2: Round = {
  id: "falcon-r2",
  label: "Round 2 — Opposing counsel's revised draft",
  docTitle: "Stock Purchase Agreement — Article VIII (Indemnification)",
  docSubtitle: "Revised draft of July 2, 2026, 11:04 PM · Whitfield & Crane LLP · Changed pages only",
  clauses: [
    {
      id: "r2-801",
      section: "8.01",
      heading: "Survival (revised)",
      text: [
        "The representations and warranties of the parties contained in this Agreement shall survive the Closing and shall remain in full force and effect until the date that is twelve (12) months following the Closing Date; provided, that the Fundamental Representations shall survive until the date that is sixty (60) days following the expiration of the applicable statute of limitations.",
      ],
      seeded: {
        severity: "high",
        title: "They fixed the trigger — and cut the period to 12 months",
        explanation:
          "This is the oldest move in the book: concede the concept, re-trade the number. The revised clause now correctly runs from the Closing Date — the fix you asked for — and the visible concession invites you to mark the comment resolved. But the period quietly dropped from eighteen months to twelve, below the term sheet and below the 18-month escrow. A reviewer who checks whether their comment was taken, rather than re-reading the clause de novo, misses it. Rule: a revised clause gets a full re-read, not a diff of your ask.",
        source: {
          doc: "Executed Term Sheet",
          ref: "TS §3 (Survival); TS §2 (Escrow)",
          quote:
            "General representations and warranties: 18 months from Closing. … $4,000,000 … held for 18 months.",
        },
        modelComment:
          "Trigger fix accepted, but survival was cut from 18 to 12 months in the same edit. Term sheet says 18 from Closing — please restore. (Also mismatches the 18-month escrow.)",
      },
    },
    {
      id: "r2-804",
      section: "8.04",
      heading: "Limitations — Cap (revised)",
      text: [
        "Seller's aggregate liability for Losses pursuant to Section 8.02(a) shall not exceed $4,000,000 (the “Cap”).",
        "The limitations set forth in this Section 8.04 and in Section 8.03 shall not apply to any Losses arising out of any breach of the Fundamental Representations or in the case of Fraud.",
      ],
      cleanNote:
        "They took your comment: Fraud is now carved out of the Cap alongside the Fundamental Representations, exactly per the term sheet. Confirming the fix landed is the job; re-flagging your own win reads as not having read the turn.",
    },
    {
      id: "r2-809",
      section: "8.09",
      heading: "Order of Recovery (revised)",
      text: [
        "Any Losses payable pursuant to this Article VIII shall be satisfied first from the Escrow Fund, and Seller's aggregate liability for all claims pursuant to Section 8.02(a) shall not exceed the amount then remaining in the Escrow Fund at the time such claim is finally resolved.",
      ],
      seeded: {
        severity: "high",
        title: "The Cap became a declining-balance cap",
        explanation:
          "Two quiet changes hide in a clause you didn't comment on. First, liability for general rep claims is now limited to “the amount then remaining in the Escrow Fund” — so every prior claim, and any escrow release, shrinks the cap below the agreed 10%. Second, the measurement date is “the time such claim is finally resolved,” which rewards Seller for dragging out disputes while the fund drains. On these facts it has teeth: the Phase II environmental results land post-signing, and a late-surfacing remediation claim could find an empty pot. The lesson: opposing counsel's turn is re-reviewed in full — the clauses you didn't touch are exactly where the new risk goes.",
        source: {
          doc: "Executed Term Sheet / Diligence Memorandum",
          ref: "TS §4 (Cap — 10% of Purchase Price); DM §2 (Environmental)",
          quote:
            "Seller's liability for breaches of general representations capped at 10% of the Purchase Price. … Phase II sampling is in progress with results expected post-signing.",
        },
        modelComment:
          "8.09 now converts the $4M Cap into whatever's left in escrow when a claim resolves — that's a declining cap plus a delay incentive. Revert to: satisfied first from escrow, then directly against Seller up to the Cap.",
      },
    },
    {
      id: "r2-811",
      section: "8.11",
      heading: "Buyer's Knowledge (new)",
      text: [
        "Notwithstanding anything to the contrary herein, Seller shall have no liability under this Article VIII for any Losses arising from any breach of any representation or warranty of which Buyer had knowledge (including constructive knowledge based on the contents of the Data Room or the reports of Buyer's advisors) prior to the Closing.",
      ],
      seeded: {
        severity: "high",
        title: "Anti-sandbagging clause smuggled in as a new section",
        explanation:
          "A brand-new section, added without a cover-note mention, that reverses an agreed deal term: the term sheet is expressly pro-sandbagging — Buyer's rights are unaffected by anything learned in diligence. The “constructive knowledge based on the contents of the Data Room” language is the poison: it converts your own diligence record into Seller's defense, so the better your diligence memo, the weaker your indemnity. Every finding in that memo — the tax audits, the Phase II — becomes something you “knew.” New sections in a turned draft get the most suspicious read on the page, not the least.",
        source: {
          doc: "Executed Term Sheet",
          ref: "TS §5 (Sandbagging)",
          quote:
            "Buyer's right to indemnification will not be affected by any knowledge acquired (or capable of being acquired) by Buyer at any time before Closing, whether through due diligence or otherwise.",
        },
        modelComment:
          "New 8.11 is an anti-sandbagging provision and directly contradicts TS §5 (pro-sandbagging, expressly agreed). The data-room constructive-knowledge language would gut the indemnity — delete entirely, not negotiable.",
      },
    },
    {
      id: "r2-812",
      section: "8.12",
      heading: "Mitigation (new)",
      text: [
        "Each Indemnified Party shall use commercially reasonable efforts to mitigate any Loss upon becoming aware of any event or circumstance that would reasonably be expected to give rise thereto.",
      ],
      cleanNote:
        "The term sheet is silent, a commercially-reasonable-efforts mitigation duty is market, and courts often imply one anyway. It's a giveable. Fighting it spends capital you need for 8.09 and 8.11 — knowing what not to fight is the judgment being trained.",
    },
  ],
};

export const ROUNDS: Round[] = [ROUND_1, ROUND_2];

/* ------------------------------------------------------------------ */
/* Inbox                                                               */
/* ------------------------------------------------------------------ */

export const EMAIL_ROUND_1: Email = {
  id: "email-r1",
  from: "Sarah Chen",
  fromRole: "Senior Associate · M&A",
  time: "Today, 9:12 AM",
  subject: "Project Falcon — SPA indemnity markup needed by 2pm",
  body: [
    "The client call moved up to 2:30 today. Whitfield & Crane's AI tooling produced a first draft of the Article VIII indemnification package overnight — it reads clean, which is exactly why I want real eyes on it.",
    "Please turn a markup by 2:00. Flag anything you'd raise with me before this goes to David [the partner]. For every flag, give me the one-line comment you'd actually put in the draft — I don't have time to decode highlighting.",
    "The executed term sheet and our diligence memo are in the data room. Check the draft against the deal we actually struck, not against what sounds right. Two things to remember: (1) the errors that hurt us are the ones that look market, and (2) marking up things that are fine costs us credibility with the other side — and with David.",
    "— S",
  ],
  opensRound: "falcon-r1",
};

export const EMAIL_ROUND_2: Email = {
  id: "email-r2",
  from: "Sarah Chen",
  fromRole: "Senior Associate · M&A",
  time: "Today, 7:03 AM",
  subject: "Falcon — W&C turned the draft at 11pm. Before the 9:30 call…",
  body: [
    "Whitfield & Crane sent revised pages just after 11 last night — cover email says they've “accepted Buyer's principal comments.” I've seen this movie. Before the 9:30 negotiation call, tell me what they actually gave us and what they took back.",
    "Re-read every changed page in full — don't just check whether our comments were taken. And look hard at anything new: sections that weren't there before don't appear out of generosity.",
    "Same drill: flag it, and give me the comment you'd send. You have until 9:00.",
    "— S",
  ],
  opensRound: "falcon-r2",
};

export const EMAIL_WRAP: Email = {
  id: "email-wrap",
  from: "David Okafor",
  fromRole: "Partner · M&A",
  time: "Today, 5:41 PM",
  subject: "Falcon — good work today",
  body: [
    "Sarah walked me through your two turns of Article VIII. Your verification record from both rounds is on your dashboard, benchmarked against your class.",
    "One thing to sit with: every error seeded into those drafts was invisible to doctrine and visible against the documents. That's the job now. The drafting is free; the judgment is what we bill for.",
    "Project Beacon kicks off Monday — a credit agreement this time. The errors get subtler from here.",
    "— D",
  ],
};

/* Upcoming simulations shown on the dashboard, to convey the arc */
export const UPCOMING = [
  {
    code: "F-3",
    name: "Project Falcon — Disclosure schedules vs. reps",
    focus: "Cross-referencing; schedule sandbagging",
    locked: true,
  },
  {
    code: "F-4",
    name: "Project Beacon — Credit agreement covenants",
    focus: "Defined-term drift; basket erosion",
    locked: true,
  },
  {
    code: "F-5",
    name: "Project Harbor — Cross-border JV",
    focus: "Governing-law traps; consent regimes",
    locked: true,
  },
  {
    code: "F-6",
    name: "Capstone — Full SPA under deal pressure",
    focus: "Everything, against the clock",
    locked: true,
  },
];

/* Anonymized class-year benchmark for the score chart (per exercise) */
export const CLASS_MEDIAN = [58, 61, 60, 64, 66, 63];
export const EXERCISE_LABELS = ["F-1", "F-2", "F-3", "F-4", "F-5", "F-6"];
