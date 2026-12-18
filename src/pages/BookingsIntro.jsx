// C0 — first-time Bookings page, shown until the creator saves their hours once.
export default function BookingsIntro({ onSetup }) {
  return (
    <div className="page">
      <h1>Bookings</h1>
      <p className="muted small">Get booked for 1:1 calls by fans and brands.</p>

      <div className="intro-hero">
        <div>
          <p className="caps faded">Bookings · 1:1 calls</p>
          <h2 className="intro-title">Get paid for your time,<br />and let brands come to you</h2>
          <p className="faded small">Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
          <button className="btn white" onClick={onSetup}>Set up bookings ↗</button>
          <p className="faded tiny">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>
        <div className="intro-preview">
          <b className="small">Priya Sharma</b>
          <span className="tiny muted">Video · 30 min · Thu 4:00 PM · ₹1,500</span>
          <div className="row"><span className="btn outline small">Decline</span><span className="btn primary small">Accept</span></div>
        </div>
      </div>

      <div className="card steps">
        <div className="row between"><span className="caps">Get started · 2 steps</span><span className="muted tiny">0 of 2 done</span></div>
        <div className="two-cols">
          <div>
            <span className="step-num">1</span>
            <h4>Set your hours &amp; prices</h4>
            <p className="muted small">Pick when people can book you and what each call costs — all on one page.</p>
            <button className="btn primary small" onClick={onSetup}>🗓 Set hours &amp; prices</button>
          </div>
          <div>
            <span className="step-num">2</span>
            <h4>Let AI take brand calls <span className="pill">Optional</span></h4>
            <p className="muted small">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
