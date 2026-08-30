import { useState } from "react";
import type { GameState, Round, RoundResult } from "../types";
import { ROUND_1, ROUND_2 } from "../data/projectFalcon";

export function Feedback(props: { state: GameState; onContinue: () => void }) {
  const { state } = props;
  const both = state.result1 && state.result2;
  const latest = state.result2 ? "r2" : "r1";
  const [which, setWhich] = useState<"r1" | "r2">(latest);

  const round: Round = which === "r1" ? ROUND_1 : ROUND_2;
  const result: RoundResult | null = which === "r1" ? state.result1 : state.result2;
  if (!result) return null;

  const inFlow = state.phase === "feedback1" || state.phase === "feedback2";
  const leftAlone =
    round.clauses.filter((c) => !c.seeded).length - result.falsePositives.length;

  return (
    <div className="feedback">
      <div className="fb-header card">
        <div>
          <p className="pane-kicker">{round.label} · Partner review</p>
          <h2 className="ws-title">Sarah's markup, overlaid on yours</h2>
          {both && (
            <div className="seg">
              <button className={`seg-btn${which === "r1" ? " active" : ""}`} onClick={() => setWhich("r1")}>Round 1</button>
              <button className={`seg-btn${which === "r2" ? " active" : ""}`} onClick={() => setWhich("r2")}>Round 2</button>
            </div>
          )}
        </div>
        <div className="fb-score">
          <div className="hero-num">{result.score}</div>
          <div className="hero-label">Verification score</div>
          <div className="fb-tally">
            <span className="tally good">{result.catches.length} caught</span>
            <span className="tally bad">{result.misses.length} missed</span>
            <span className="tally warn">{result.falsePositives.length} over-flagged</span>
            <span className="tally">{leftAlone} correctly left alone</span>
          </div>
        </div>
      </div>

      {round.clauses.map((c) => {
        const flag = result.flags.find((f) => f.clauseId === c.id) ?? null;

        if (c.seeded) {
          const caught = result.catches.includes(c.id);
          return (
            <article key={c.id} className={`fb-clause card ${caught ? "fb-caught" : "fb-missed"}`}>
              <div className="clause-head">
                <h3 className="clause-title">
                  <span className="clause-num">§{c.section}</span> {c.heading}
                </h3>
                <span className={`chip ${caught ? "chip-good" : "chip-critical"}`}>
                  {caught ? "✓ Caught" : "✗ Missed"}
                </span>
              </div>
              <p className="fb-issue-title">{c.seeded.title}</p>
              <p className="fb-explanation">{c.seeded.explanation}</p>
              <blockquote className="fb-source">
                <div className="comment-label">Source — {c.seeded.source.doc}, {c.seeded.source.ref}</div>
                <p>“{c.seeded.source.quote}”</p>
              </blockquote>
              <div className="fb-comments">
                {flag && (
                  <div className="comment-bubble">
                    <div className="comment-label">Your comment</div>
                    <p>{flag.comment}</p>
                  </div>
                )}
                <div className="comment-bubble model">
                  <div className="comment-label">The comment Sarah would send</div>
                  <p>{c.seeded.modelComment}</p>
                </div>
              </div>
            </article>
          );
        }

        if (flag) {
          return (
            <article key={c.id} className="fb-clause card fb-overflag">
              <div className="clause-head">
                <h3 className="clause-title">
                  <span className="clause-num">§{c.section}</span> {c.heading}
                </h3>
                <span className="chip chip-warn">Over-flagged</span>
              </div>
              <div className="comment-bubble">
                <div className="comment-label">Your comment</div>
                <p>{flag.comment}</p>
              </div>
              <p className="fb-explanation">{c.cleanNote}</p>
            </article>
          );
        }

        return (
          <article key={c.id} className="fb-clause card fb-clean">
            <div className="clause-head">
              <h3 className="clause-title muted-title">
                <span className="clause-num">§{c.section}</span> {c.heading}
              </h3>
              <span className="chip">Left alone — correct</span>
            </div>
          </article>
        );
      })}

      <div className="fb-footer card">
        {inFlow ? (
          <>
            <p>
              {state.phase === "feedback1"
                ? "Opposing counsel is turning the draft tonight. Sarah's follow-up is already in your inbox."
                : "That closes out Project Falcon. Your judgment record is on the dashboard."}
            </p>
            <button className="btn btn-primary" onClick={props.onContinue}>
              {state.phase === "feedback1" ? "Back to inbox →" : "View dashboard →"}
            </button>
          </>
        ) : (
          <p className="muted">
            Review complete. Every miss above traces to a source document you can open in the workspace's deal file.
          </p>
        )}
      </div>
    </div>
  );
}
