import { useState } from "react";
import { stats, requests as initialRequests, upcomingCalls as initialUpcoming } from "../data";
import Modal from "../components/Modal";
import Toast from "../components/Toast";

const declineReasons = ["I'm not available then", "Not something I offer", "Fully booked this week", "Other"];

// C1 / C23 / C32 / C36 / C49 — Bookings landing page.
export default function Bookings({ user, onManageAvailability }) {
  const bookingLink = `creator.link/${user.username}`;
  const [tab, setTab] = useState("Fans");
  const [requests, setRequests] = useState(initialRequests);
  const [upcoming, setUpcoming] = useState(initialUpcoming);
  const [detailsFor, setDetailsFor] = useState(null); // request shown in side panel
  const [declineFor, setDeclineFor] = useState(null); // request shown in decline modal
  const [openMenu, setOpenMenu] = useState(null); // id of upcoming call with open ⋯ menu
  const [toast, setToast] = useState("");

  function acceptRequest(request) {
    setRequests(requests.filter((r) => r.id !== request.id));
    const newCall = {
      id: Date.now(),
      day: request.day,
      date: request.dayNumber,
      name: request.name,
      time: request.time,
      type: request.type,
      duration: request.duration,
      price: request.price,
    };
    setUpcoming([...upcoming, newCall]);
    setDetailsFor(null);
    setToast(`Accepted — ${request.name} has been notified`);
  }

  function declineRequest(request) {
    setRequests(requests.filter((r) => r.id !== request.id));
    setDeclineFor(null);
    setDetailsFor(null);
    setToast(`Declined — ${request.name.split(" ")[0]} gets ₹${request.price.toLocaleString("en-IN")} back`);
  }

  function cancelCall(call) {
    setUpcoming(upcoming.filter((c) => c.id !== call.id));
    setOpenMenu(null);
    setToast(`Call with ${call.name} cancelled`);
  }

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Bookings</h1>
          <p className="muted small">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <div className="row">
          <button className="btn outline" onClick={onManageAvailability}>🗓 Manage availability &amp; Pricing</button>
          <button className="btn primary">📞 Schedule a brand call</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="card stat">
            <div className="stat-box">
              <span className="muted small">{s.label}</span>
              <b>{s.value}</b>
            </div>
            <p className="small"><span className="green">↗ {s.change}</span> <span className="muted">from last week</span></p>
          </div>
        ))}
      </div>

      <div className="tabs">
        {["Brands", "Fans"].map((t) => (
          <button key={t} className={tab === t ? "tab active" : "tab"} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      <div className="bookings-grid">
        {/* Left column */}
        <div>
          <div className="section-head">
            <span className="caps">Needs your response <span className="count">{requests.length}</span></span>
            <span className="muted tiny">Unanswered requests expire after 48h, or 2h before the call</span>
          </div>

          {tab === "Brands" && <div className="card empty">No brand requests right now.</div>}
          {tab === "Fans" && requests.length === 0 && <div className="card empty">You're all caught up 🎉</div>}

          {tab === "Fans" && requests.map((r) => (
            <div key={r.id} className="card request">
              <div className="row between">
                <div className="row">
                  <span className="avatar small">{r.name[0]}</span>
                  <b>{r.name}</b>
                  <span className="muted small">{r.type === "Video" ? "🎥" : "📞"} {r.type} · {r.duration}</span>
                </div>
                <b>₹{r.price.toLocaleString("en-IN")}</b>
              </div>
              <div className="row between">
                <span className="muted small">{r.handle} · {r.note}</span>
                <span className="pill orange">⏱ Respond in {r.respondIn}</span>
              </div>
              <p className="small">🗓 {r.date}</p>
              {r.clash && <span className="pill">ⓘ {r.clash}</span>}
              <p className="small muted">"{r.message.split("!")[0]}"</p>
              <div className="row between">
                <button className="link small" onClick={() => setDetailsFor(r)}>View details ›</button>
                <div className="row">
                  <button className="btn outline small" onClick={() => setDeclineFor(r)}>Decline</button>
                  <button className="btn primary small" onClick={() => acceptRequest(r)}>Accept</button>
                </div>
              </div>
            </div>
          ))}

          <div className="section-head">
            <span className="caps">Upcoming <span className="count">{upcoming.length}</span></span>
          </div>
          <div className="card list">
            {upcoming.map((call, index) => (
              <div key={call.id} className="list-row">
                <div className={index === 0 ? "date-box dark" : "date-box"}>
                  <span className="tiny">{call.day}</span>
                  <b>{call.date}</b>
                </div>
                <div className="grow">
                  <b>{call.name}</b>
                  <p className="muted small">{call.type === "Video" ? "🎥" : "📞"} {call.time} · {call.type} · {call.duration} · ₹{call.price.toLocaleString("en-IN")}</p>
                </div>
                {call.startsIn ? (
                  <span className="muted small">⏱ Starts in {call.startsIn}</span>
                ) : (
                  <button className="btn outline small">Details</button>
                )}
                <div className="menu-wrap">
                  <button className="icon-btn" onClick={() => setOpenMenu(openMenu === call.id ? null : call.id)}>⋯</button>
                  {openMenu === call.id && (
                    <div className="dropdown">
                      <button onClick={() => setOpenMenu(null)}>Reschedule</button>
                      <button onClick={() => setOpenMenu(null)}>Message {call.name.split(" ")[0]}</button>
                      <button className="red" onClick={() => cancelCall(call)}>Cancel call</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="stack">
          <button className="link small right">Past calls ›</button>
          {upcoming[0] && (
            <div className="next-call">
              <div className="row between">
                <span className="pill dark-pill">Next call</span>
                <span className="small">in {upcoming[0].startsIn || "2 days"}</span>
              </div>
              <div className="row">
                <span className="avatar small">{upcoming[0].name[0]}</span>
                <div>
                  <b>{upcoming[0].name}</b>
                  <p className="tiny faded">{upcoming[0].day === "TODAY" ? "Today" : upcoming[0].day} · {upcoming[0].time.split(" – ")[0]} · {upcoming[0].type} · {upcoming[0].duration}</p>
                </div>
              </div>
              <button className="btn ghost full">Opens at 3:50 PM</button>
              <p className="tiny faded">You can join 10 minutes before the call.</p>
            </div>
          )}

          <div className="card row between">
            <span className="small">✦ Your AI agent spoke with 2 brands — Zomato and Lenskart</span>
            <button className="link small bold">View all ›</button>
          </div>

          <div className="card">
            <b>Your booking link</b>
            <p className="muted small">One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.</p>
            <div className="chip-row">
              🔗 {bookingLink}
              <button className="btn outline small" onClick={() => { navigator.clipboard?.writeText(bookingLink); setToast("Link copied"); }}>Copy</button>
            </div>
            <button className="link small">↗ Preview booking page</button>
          </div>
        </div>
      </div>

      {detailsFor && (
        <DetailsPanel
          request={detailsFor}
          onClose={() => setDetailsFor(null)}
          onAccept={() => acceptRequest(detailsFor)}
          onDecline={() => setDeclineFor(detailsFor)}
        />
      )}

      {declineFor && (
        <DeclineModal request={declineFor} onClose={() => setDeclineFor(null)} onConfirm={() => declineRequest(declineFor)} />
      )}

      {toast && <Toast text={toast} onDone={() => setToast("")} />}
    </div>
  );
}

// C23 — side panel with the full request.
function DetailsPanel({ request, onClose, onAccept, onDecline }) {
  return (
    <div className="backdrop light" onClick={onClose}>
      <div className="side-panel" onClick={(e) => e.stopPropagation()}>
        <div className="row between">
          <div className="row">
            <span className="avatar">{request.name[0]}</span>
            <div>
              <h3>{request.name}</h3>
              <p className="muted small">{request.handle} · Fan since Aug 2026</p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>
        <div className="row">
          <span className="pill">{request.note}</span>
          <span className="pill orange">⏱ Respond in {request.respondIn}</span>
        </div>
        <hr />
        <div className="detail"><span className="muted small">Call</span><b>{request.type} call · {request.duration}</b></div>
        <div className="detail"><span className="muted small">When</span><b>{request.date} IST</b></div>
        <div className="detail">
          <span className="muted small">Payment</span>
          <b>₹{request.price.toLocaleString("en-IN")} paid</b>
          <span className="muted tiny">Held safely until you accept. Refunded automatically if you decline.</span>
        </div>
        <div className="message-box">
          <span className="muted tiny">Message from {request.name.split(" ")[0]}</span>
          <p className="small">"{request.message}"</p>
        </div>
        <div className="panel-footer">
          <button className="btn outline red-text" onClick={onDecline}>Decline</button>
          <button className="btn primary" onClick={onAccept}>Accept</button>
        </div>
      </div>
    </div>
  );
}

// C36 — decline modal.
function DeclineModal({ request, onClose, onConfirm }) {
  const firstName = request.name.split(" ")[0];
  const [reason, setReason] = useState(declineReasons[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);

  return (
    <Modal title={`Decline ${firstName}'s request?`} subtitle={`${request.date.split(" – ")[0]} · ${request.type} · ${request.duration} · ₹${request.price.toLocaleString("en-IN")}`} onClose={onClose} width={440}>
      <label>Reason</label>
      <div className="row wrap">
        {declineReasons.map((r) => (
          <button key={r} className={reason === r ? "pill-btn active" : "pill-btn"} onClick={() => setReason(r)}>{r}</button>
        ))}
      </div>

      <label>Message for {firstName} <span className="muted">(optional)</span></label>
      <p className="muted tiny">{firstName} will see this. A short note on why helps.</p>
      <textarea
        className="input"
        rows={3}
        maxLength={300}
        placeholder={`e.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <p className="muted tiny right">{message.length} / 300</p>

      <label className="check">
        <input type="checkbox" checked={sendLink} onChange={() => setSendLink(!sendLink)} />
        <span>
          Send my booking link so {firstName} can pick another time
          <span className="muted tiny block">They'll see your open times for the next 30 days.</span>
        </span>
      </label>

      <div className="info-box small">🧾 {firstName} gets ₹{request.price.toLocaleString("en-IN")} back automatically. The slot opens up for others.</div>

      <div className="modal-footer">
        <button className="btn outline" onClick={onClose}>Cancel</button>
        <button className="btn danger" onClick={onConfirm}>Decline request</button>
      </div>
    </Modal>
  );
}
