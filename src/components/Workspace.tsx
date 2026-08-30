import { useState } from "react";
import type { Clause, Flag, Round } from "../types";
import { DEAL_FILE } from "../data/projectFalcon";

const MIN_COMMENT = 10;

export function Workspace(props: {
  round: Round;
  flags: Flag[];
  onChange: (flags: Flag[]) => void;
  onSubmit: () => void;
}) {
  const { round, flags } = props;
  const [confirming, setConfirming] = useState(false);
  const isRound2 = round.id.endsWith("r2");

  function upsertFlag(flag: Flag) {
    const rest = props.flags.filter((f) => f.clauseId !== flag.clauseId);
    props.onChange([...rest, flag]);
  }
  function removeFlag(clauseId: string) {
    props.onChange(props.flags.filter((f) => f.clauseId !== clauseId));
  }

  return (
    <div className="workspace">
      <div className="ws-header card">
        <div>
          <h2 className="ws-title">{round.docTitle}</h2>
          <p className="ws-subtitle">{round.docSubtitle}</p>
        </div>
        <div className="ws-header-right">
          <span className="chip chip-critical">Due {isRound2 ? "9:00 AM" : "2:00 PM"}</span>
          <span className="chip">{flags.length} {flags.length === 1 ? "flag" : "flags"}</span>
          <button className="btn btn-primary" onClick={() => setConfirming(true)}>
            Send markup to Sarah
          </button>
        </div>
      </div>

      <div className="ws-grid">
        <section className="doc-pane">
          <div className="doc-instructions card">
            <strong>Your task:</strong> flag each provision you'd raise with the
            senior associate, with the one-line comment you'd actually send.
            Provisions you leave alone are a call too — over-lawyering costs
            credibility and is scored. Every answer is in the{" "}
            <strong>deal file</strong> on the right → the executed term sheet
            and the diligence memo.
          </div>
          {round.clauses.map((c) => (
            <ClauseCard
              key={c.id}
              clause={c}
              flag={flags.find((f) => f.clauseId === c.id) ?? null}
              onFlag={upsertFlag}
              onUnflag={() => removeFlag(c.id)}
            />
          ))}
        </section>

        <SidePanel flags={flags} clauses={round.clauses} />
      </div>

      {confirming && (
        <div className="modal-backdrop" onClick={() => setConfirming(false)}>
          <div className="modal card" onClick={(e) => e.stopPropagation()}>
            <h3>Send markup to Sarah?</h3>
            <p>
              You're sending <strong>{flags.length}</strong>{" "}
              {flags.length === 1 ? "flag" : "flags"} on {round.clauses.length} provisions.
              Once sent, you'll see the partner-grade markup overlaid on yours —
              there's no un-sending, same as the real thing.
            </p>
            <div className="modal-actions">
              <button className="btn" onClick={() => setConfirming(false)}>
                Keep working
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setConfirming(false);
                  props.onSubmit();
                }}
              >
                Send it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ClauseCard(props: {
  clause: Clause;
  flag: Flag | null;
  onFlag: (f: Flag) => void;
  onUnflag: () => void;
}) {
  const { clause, flag } = props;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(flag?.comment ?? "");
  const tooShort = draft.trim().length < MIN_COMMENT;

  function save() {
    if (tooShort) return;
    props.onFlag({ clauseId: clause.id, comment: draft.trim() });
    setEditing(false);
  }

  return (
    <article className={`clause card${flag ? " flagged" : ""}`}>
      <div className="clause-head">
        <h3 className="clause-title">
          <span className="clause-num">§{clause.section}</span> {clause.heading}
        </h3>
        {flag ? (
          <span className="chip chip-critical">Flagged</span>
        ) : (
          !editing && (
            <button className="btn btn-sm" onClick={() => { setDraft(""); setEditing(true); }}>
              Flag issue
            </button>
          )
        )}
      </div>
      <div className="clause-text">
        {clause.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {flag && !editing && (
        <div className="comment-bubble">
          <div className="comment-label">Your comment</div>
          <p>{flag.comment}</p>
          <div className="comment-actions">
            <button className="btn-link" onClick={() => { setDraft(flag.comment); setEditing(true); }}>
              Edit
            </button>
            <button className="btn-link danger" onClick={props.onUnflag}>
              Remove flag
            </button>
          </div>
        </div>
      )}

      {editing && (
        <div className="comment-editor">
          <label className="comment-label" htmlFor={`c-${clause.id}`}>
            The comment you'd send — what's wrong, and why it matters
          </label>
          <textarea
            id={`c-${clause.id}`}
            value={draft}
            autoFocus
            rows={3}
            placeholder="e.g. “Survival should run from Closing, not signing — per term sheet §3. Costs us ~3 months of claim period.”"
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="comment-actions">
            <button className="btn btn-sm btn-primary" disabled={tooShort} onClick={save}>
              {flag ? "Update flag" : "Add flag"}
            </button>
            <button className="btn btn-sm" onClick={() => setEditing(false)}>
              Cancel
            </button>
            {tooShort && <span className="muted small">A flag without a “why” doesn't count — write the comment.</span>}
          </div>
        </div>
      )}
    </article>
  );
}

function SidePanel(props: { flags: Flag[]; clauses: Clause[] }) {
  const [tab, setTab] = useState<string>(DEAL_FILE[0].id);
  const tabs = [
    ...DEAL_FILE.map((d) => ({ id: d.id, label: d.tabLabel })),
    { id: "markup", label: `Your markup (${props.flags.length})` },
  ];
  const doc = DEAL_FILE.find((d) => d.id === tab);

  return (
    <aside className="side-panel card">
      <div className="panel-head">
        <h3 className="panel-title">Deal file</h3>
        <p className="panel-hint">
          The deal you actually struck, plus what diligence turned up.
        </p>
      </div>
      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`tab${tab === t.id ? " active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {doc ? (
        <div className="doc-view">
          <h3 className="doc-title">{doc.title}</h3>
          <p className="doc-subtitle">{doc.subtitle}</p>
          {doc.sections.map((s) => (
            <div key={s.ref} className="doc-section">
              <h4>
                <span className="doc-ref">{s.ref}</span> {s.title}
              </h4>
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="doc-view">
          <h3 className="doc-title">Your markup</h3>
          {props.flags.length === 0 ? (
            <p className="muted">No flags yet. The provisions you leave alone are a call too.</p>
          ) : (
            props.clauses
              .filter((c) => props.flags.some((f) => f.clauseId === c.id))
              .map((c) => {
                const f = props.flags.find((fl) => fl.clauseId === c.id)!;
                return (
                  <div key={c.id} className="doc-section">
                    <h4>
                      <span className="doc-ref">§{c.section}</span> {c.heading}
                    </h4>
                    <p>{f.comment}</p>
                  </div>
                );
              })
          )}
        </div>
      )}
    </aside>
  );
}
