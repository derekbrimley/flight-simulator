import { useEffect, useMemo, useState } from "react";
import type { Flag, GameState, Phase } from "./types";
import {
  EMAIL_ROUND_1,
  EMAIL_ROUND_2,
  EMAIL_WRAP,
  ROUND_1,
  ROUND_2,
} from "./data/projectFalcon";
import { scoreRound } from "./lib/scoring";
import { clearState, INITIAL_STATE, loadState, saveState } from "./lib/storage";
import { Landing } from "./components/Landing";
import { Inbox } from "./components/Inbox";
import { Workspace } from "./components/Workspace";
import { Feedback } from "./components/Feedback";
import { Dashboard } from "./components/Dashboard";

type View = "landing" | "inbox" | "workspace" | "review" | "dashboard";

export default function App() {
  const [state, setState] = useState<GameState>(() => loadState());
  const [view, setView] = useState<View>(() =>
    loadState().phase === "start" ? "landing" : "inbox",
  );

  useEffect(() => saveState(state), [state]);

  const activeRound =
    state.phase === "round1" ? ROUND_1 : state.phase === "round2" ? ROUND_2 : null;
  const activeFlags = state.phase === "round1" ? state.flags1 : state.flags2;

  const emails = useMemo(() => {
    const list = [EMAIL_ROUND_1];
    if (state.result1) list.unshift(EMAIL_ROUND_2);
    if (state.result2) list.unshift(EMAIL_WRAP);
    return list;
  }, [state.result1, state.result2]);

  function openRound(roundId: string) {
    const next: Phase = roundId === ROUND_1.id ? "round1" : "round2";
    setState((s) => ({ ...s, phase: next }));
    setView("workspace");
  }

  function setFlags(flags: Flag[]) {
    setState((s) =>
      s.phase === "round1" ? { ...s, flags1: flags } : { ...s, flags2: flags },
    );
  }

  function submitRound() {
    setState((s) => {
      if (s.phase === "round1") {
        return { ...s, phase: "feedback1", result1: scoreRound(ROUND_1, s.flags1) };
      }
      return { ...s, phase: "feedback2", result2: scoreRound(ROUND_2, s.flags2) };
    });
    setView("review");
  }

  function continueFromFeedback() {
    if (state.phase === "feedback2") {
      setState((s) => ({ ...s, phase: "done" }));
      setView("dashboard");
    } else {
      setView("inbox");
    }
  }

  function reset() {
    if (!window.confirm("Reset the simulation? Your markups and scores will be cleared.")) return;
    clearState();
    setState(INITIAL_STATE);
    setView("landing");
  }

  const hasResults = state.result1 !== null;
  const navDisabled = view === "landing";

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setView(navDisabled ? "landing" : "inbox")}>
          <span className="brand-mark" aria-hidden>⟋</span> Redline
          <span className="brand-tag">Judgment Simulator</span>
        </button>
        {!navDisabled && (
          <nav className="nav">
            <NavBtn label="Inbox" active={view === "inbox"} onClick={() => setView("inbox")} />
            <NavBtn
              label="Workspace"
              active={view === "workspace"}
              disabled={!activeRound}
              onClick={() => setView("workspace")}
            />
            <NavBtn
              label="Review"
              active={view === "review"}
              disabled={!hasResults}
              onClick={() => setView("review")}
            />
            <NavBtn
              label="Dashboard"
              active={view === "dashboard"}
              onClick={() => setView("dashboard")}
            />
          </nav>
        )}
        <div className="persona">
          <span className="persona-name">A. Rivera</span>
          <span className="persona-role">First-Year · Corporate</span>
        </div>
      </header>

      <main className="main">
        {view === "landing" && <Landing onEnter={() => setView("inbox")} />}
        {view === "inbox" && (
          <Inbox emails={emails} state={state} onOpenRound={openRound} onGoDashboard={() => setView("dashboard")} />
        )}
        {view === "workspace" &&
          (activeRound ? (
            <Workspace
              round={activeRound}
              flags={activeFlags}
              onChange={setFlags}
              onSubmit={submitRound}
            />
          ) : (
            <div className="empty-state card">
              <h2>No active assignment</h2>
              <p>Open an assignment from your inbox to start a markup.</p>
              <button className="btn btn-primary" onClick={() => setView("inbox")}>Go to inbox</button>
            </div>
          ))}
        {view === "review" && (
          <Feedback state={state} onContinue={continueFromFeedback} />
        )}
        {view === "dashboard" && <Dashboard state={state} />}
      </main>

      <footer className="footer">
        <span>Redline — prototype. All matters, parties and work product are simulated.</span>
        <button className="btn-link" onClick={reset}>Reset simulation</button>
      </footer>
    </div>
  );
}

function NavBtn(props: { label: string; active: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      className={`nav-btn${props.active ? " active" : ""}`}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
