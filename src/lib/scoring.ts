import type { Clause, Flag, Round, RoundResult } from "../types";

const SEVERITY_WEIGHT = { high: 2, medium: 1 } as const;
const FALSE_POSITIVE_PENALTY = 8; // points per over-flagged clean clause

export function scoreRound(round: Round, flags: Flag[]): RoundResult {
  const flaggedIds = new Set(flags.map((f) => f.clauseId));
  const seeded = round.clauses.filter((c) => c.seeded);
  const clean = round.clauses.filter((c) => !c.seeded);

  const catches = seeded.filter((c) => flaggedIds.has(c.id)).map((c) => c.id);
  const misses = seeded.filter((c) => !flaggedIds.has(c.id)).map((c) => c.id);
  const falsePositives = clean
    .filter((c) => flaggedIds.has(c.id))
    .map((c) => c.id);

  const weight = (c: Clause) => SEVERITY_WEIGHT[c.seeded!.severity];
  const totalWeight = seeded.reduce((s, c) => s + weight(c), 0);
  const caughtWeight = seeded
    .filter((c) => flaggedIds.has(c.id))
    .reduce((s, c) => s + weight(c), 0);

  const raw =
    (totalWeight === 0 ? 0 : (caughtWeight / totalWeight) * 100) -
    falsePositives.length * FALSE_POSITIVE_PENALTY;
  const score = Math.round(Math.min(100, Math.max(0, raw)));

  const catchRate = seeded.length === 0 ? 0 : catches.length / seeded.length;
  const precision =
    flags.length === 0 ? 1 : catches.length / (catches.length + falsePositives.length);

  return { roundId: round.id, catches, misses, falsePositives, score, catchRate, precision, flags };
}
