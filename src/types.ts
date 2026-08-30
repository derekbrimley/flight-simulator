export type Severity = "high" | "medium";

export interface SeededIssue {
  severity: Severity;
  /** Short name of the defect, e.g. "Survival runs from signing" */
  title: string;
  /** Partner-grade explanation of why it's wrong and what it costs the client */
  explanation: string;
  /** Where in the deal record the answer lives */
  source: { doc: string; ref: string; quote: string };
  /** The one-line comment a partner would actually send */
  modelComment: string;
}

export interface Clause {
  id: string;
  section: string; // e.g. "8.01"
  heading: string;
  text: string[]; // paragraphs of operative language
  seeded?: SeededIssue;
  /** For clean clauses: why flagging it is over-lawyering */
  cleanNote?: string;
}

export interface DocSection {
  ref: string; // e.g. "TS §4"
  title: string;
  body: string[];
}

export interface DealFileDoc {
  id: string;
  /** Label for this document's tab in the workspace deal-file panel */
  tabLabel: string;
  title: string;
  subtitle: string;
  sections: DocSection[];
}

export interface Email {
  id: string;
  from: string;
  fromRole: string;
  time: string;
  subject: string;
  body: string[];
  /** id of the round this email opens, if any */
  opensRound?: string;
}

export interface Round {
  id: string;
  label: string; // "Round 1 — Seller's first draft"
  docTitle: string;
  docSubtitle: string;
  clauses: Clause[];
}

export interface Flag {
  clauseId: string;
  comment: string;
}

export interface RoundResult {
  roundId: string;
  catches: string[];
  misses: string[];
  falsePositives: string[];
  score: number; // 0–100 verification score
  catchRate: number; // 0–1
  precision: number; // 0–1
  flags: Flag[];
}

export type Phase =
  | "start"
  | "round1"
  | "feedback1"
  | "round2"
  | "feedback2"
  | "done";

export interface GameState {
  phase: Phase;
  flags1: Flag[];
  flags2: Flag[];
  result1: RoundResult | null;
  result2: RoundResult | null;
}
