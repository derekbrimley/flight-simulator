import { useState } from "react";
import type { Email, GameState } from "../types";
import { ROUND_1 } from "../data/projectFalcon";

export function Inbox(props: {
  emails: Email[];
  state: GameState;
  onOpenRound: (roundId: string) => void;
  onGoDashboard: () => void;
}) {
  const [openId, setOpenId] = useState<string | null>(props.emails[0]?.id ?? null);
  const open = props.emails.find((e) => e.id === openId) ?? null;
  const { state } = props;

  function roundStatus(email: Email): string | null {
    if (!email.opensRound) return null;
    const isR1 = email.opensRound === ROUND_1.id;
    const result = isR1 ? state.result1 : state.result2;
    if (result) return "Markup sent";
    if ((isR1 && state.phase === "round1") || (!isR1 && state.phase === "round2"))
      return "In progress";
    return "Action needed";
  }

  return (
    <div className="inbox">
      <aside className="inbox-list">
        <h2 className="pane-title">Inbox</h2>
        {props.emails.map((e) => {
          const status = roundStatus(e);
          return (
            <button
              key={e.id}
              className={`email-row${openId === e.id ? " selected" : ""}`}
              onClick={() => setOpenId(e.id)}
            >
              <div className="email-row-top">
                <span className="email-from">{e.from}</span>
                <span className="email-time">{e.time}</span>
              </div>
              <div className="email-subject">{e.subject}</div>
              {status && (
                <span className={`chip ${status === "Action needed" ? "chip-critical" : status === "In progress" ? "chip-warn" : "chip-good"}`}>
                  {status}
                </span>
              )}
            </button>
          );
        })}
      </aside>

      <section className="inbox-reading card">
        {open ? (
          <>
            <h2 className="email-open-subject">{open.subject}</h2>
            <div className="email-meta">
              <div className="avatar" aria-hidden>{open.from.split(" ").map((w) => w[0]).join("")}</div>
              <div>
                <div className="email-from">{open.from}</div>
                <div className="email-role">{open.fromRole} · {open.time}</div>
              </div>
            </div>
            <div className="email-body">
              {open.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {open.opensRound && (
              <div className="email-actions">
                {roundStatus(open) === "Markup sent" ? (
                  <span className="muted">You've already turned this markup — see Review for the partner's feedback.</span>
                ) : (
                  <button className="btn btn-primary" onClick={() => props.onOpenRound(open.opensRound!)}>
                    Open assignment in Workspace →
                  </button>
                )}
              </div>
            )}
            {open.id === "email-wrap" && (
              <div className="email-actions">
                <button className="btn btn-primary" onClick={props.onGoDashboard}>
                  View your judgment record →
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="muted">Select a message.</p>
        )}
      </section>
    </div>
  );
}
