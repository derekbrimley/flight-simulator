export function Landing(props: { onEnter: () => void }) {
  return (
    <div className="landing">
      <p className="landing-kicker">A flight simulator for legal judgment</p>
      <h1 className="landing-title">
        AI made drafting free.
        <br />
        We make judgment measurable.
      </h1>
      <p className="landing-sub">
        Redline trains the one skill the AI era demands of junior lawyers:
        telling <em>plausible</em> from <em>correct</em>. You'll review
        AI-drafted deal documents seeded with the errors that survive a
        careless read — under real deadlines, against a real data room —
        and get partner-grade feedback on every call you make.
      </p>
      <div className="landing-steps">
        <div className="landing-step">
          <span className="step-num">1</span>
          <div>
            <strong>Work the matter</strong>
            <p>An assignment lands in your inbox. The term sheet and diligence memo are your ground truth.</p>
          </div>
        </div>
        <div className="landing-step">
          <span className="step-num">2</span>
          <div>
            <strong>Mark up the draft</strong>
            <p>Flag what's wrong — and write the one-line comment you'd actually send. Over-lawyering is scored too.</p>
          </div>
        </div>
        <div className="landing-step">
          <span className="step-num">3</span>
          <div>
            <strong>See the partner's markup</strong>
            <p>What you caught, what you missed, what was fine all along — each miss traced to the source you didn't check.</p>
          </div>
        </div>
      </div>
      <button className="btn btn-primary btn-lg" onClick={props.onEnter}>
        Open your inbox →
      </button>
      <p className="landing-fine">
        Prototype: one simulated matter (Project Falcon, a $40M acquisition), two negotiation rounds.
      </p>
    </div>
  );
}
