import type { GameState, RoundResult } from "../types";
import { CLASS_MEDIAN, EXERCISE_LABELS, ROUND_1, ROUND_2, UPCOMING } from "../data/projectFalcon";
import { ScoreChart } from "./ScoreChart";

const pct = (v: number) => `${Math.round(v * 100)}%`;

export function Dashboard(props: { state: GameState }) {
  const { result1, result2 } = props.state;
  const results = [result1, result2].filter(Boolean) as RoundResult[];
  const latest = results.at(-1) ?? null;

  const yourValues: (number | null)[] = EXERCISE_LABELS.map((_, i) =>
    i === 0 ? result1?.score ?? null : i === 1 ? result2?.score ?? null : null,
  );

  const avg = (f: (r: RoundResult) => number) =>
    results.length === 0 ? null : results.reduce((s, r) => s + f(r), 0) / results.length;

  const latestMedian = latest ? CLASS_MEDIAN[results.length - 1] : null;
  const delta = latest && latestMedian !== null ? latest.score - latestMedian : null;

  return (
    <div className="dashboard">
      <div className="dash-head">
        <div>
          <p className="pane-kicker">A. Rivera · First-Year, Corporate</p>
          <h2 className="ws-title">Judgment record</h2>
        </div>
      </div>

      <div className="stat-row">
        <StatTile
          label="Verification score"
          value={latest ? String(latest.score) : "—"}
          delta={delta === null ? undefined : { value: delta, vs: "class median", upGood: true }}
        />
        <StatTile
          label="Catch rate"
          value={results.length ? pct(avg((r) => r.catchRate)!) : "—"}
          sub="seeded errors found"
        />
        <StatTile
          label="Markup precision"
          value={results.length ? pct(avg((r) => r.precision)!) : "—"}
          sub="flags that were real issues"
        />
        <StatTile
          label="Exercises complete"
          value={`${results.length} / ${EXERCISE_LABELS.length}`}
          sub="Project Falcon arc"
        />
      </div>

      <section className="card dash-chart">
        <h3 className="section-title">Verification score by exercise</h3>
        <p className="muted small">
          Benchmarked against the anonymized median of your class year across the same seeded drafts.
        </p>
        {results.length === 0 ? (
          <p className="muted">Complete your first markup to start your record — the assignment is in your inbox.</p>
        ) : (
          <ScoreChart
            labels={EXERCISE_LABELS}
            series={[
              { name: "You", color: "var(--series-1)", values: yourValues },
              { name: "Class median", color: "var(--series-2)", values: CLASS_MEDIAN },
            ]}
          />
        )}
      </section>

      <section className="card">
        <h3 className="section-title">Deal record</h3>
        <ul className="deal-list">
          <DealRow
            code="F-1"
            name={`Project Falcon — ${ROUND_1.label}`}
            focus="Term-sheet conformance; omissions; defined terms"
            result={result1}
          />
          <DealRow
            code="F-2"
            name={`Project Falcon — ${ROUND_2.label}`}
            focus="Verifying fixes; re-trades; new-section traps"
            result={result2}
            locked={!result1}
          />
          {UPCOMING.map((u) => (
            <DealRow key={u.code} code={u.code} name={u.name} focus={u.focus} locked />
          ))}
        </ul>
      </section>
    </div>
  );
}

function StatTile(props: {
  label: string;
  value: string;
  sub?: string;
  delta?: { value: number; vs: string; upGood: boolean };
}) {
  const d = props.delta;
  return (
    <div className="card stat-tile">
      <div className="stat-label">{props.label}</div>
      <div className="stat-value">{props.value}</div>
      {d && (
        <div className={`stat-delta ${d.value >= 0 === d.upGood ? "good" : "bad"}`}>
          {d.value >= 0 ? "▲" : "▼"} {d.value >= 0 ? "+" : ""}{d.value} vs {d.vs}
        </div>
      )}
      {props.sub && <div className="stat-sub">{props.sub}</div>}
    </div>
  );
}

function DealRow(props: {
  code: string;
  name: string;
  focus: string;
  result?: RoundResult | null;
  locked?: boolean;
}) {
  return (
    <li className={`deal-row${props.locked ? " locked" : ""}`}>
      <span className="deal-code">{props.code}</span>
      <span className="deal-name">
        {props.name}
        <span className="deal-focus">{props.focus}</span>
      </span>
      {props.result ? (
        <span className="chip chip-good">Score {props.result.score}</span>
      ) : props.locked ? (
        <span className="chip">Locked</span>
      ) : (
        <span className="chip chip-critical">In progress</span>
      )}
    </li>
  );
}
