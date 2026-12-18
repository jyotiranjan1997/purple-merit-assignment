import { useState } from "react";
import { weekDays, defaultHours } from "../data";
import Modal from "../components/Modal";
import Toast from "../components/Toast";

const NEW_SLOT = "9:00 AM – 5:00 PM";

// C5 / C25 / C26 / C27 / C40 / C41 / C42 — Availability & pricing page.
// `user.availability` holds what was saved last time; onSaved stores the new values.
export default function Availability({ user, onBack, onSaved }) {
  const saved = user.availability || {};
  const [tab, setTab] = useState("Availability");
  const [hours, setHours] = useState(saved.hours || defaultHours);
  const [unavailable, setUnavailable] = useState(saved.unavailable || [{ dates: "Oct 15–18", note: "Travelling" }]);
  const [rules, setRules] = useState(saved.rules || { gap: "15 min", notice: "24 hours", bookUpTo: "30 days ahead" });
  const [prices, setPrices] = useState(saved.prices || { video: 1500, voice: 800 });

  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [showUnavailableModal, setShowUnavailableModal] = useState(false);
  const [leaveTarget, setLeaveTarget] = useState(null); // "back" or a tab name, when unsaved changes exist

  // Every edit goes through this so we know there is something to save.
  function update(setter, value) {
    setter(value);
    setHasChanges(true);
  }

  // ---------- Weekly hours ----------

  function toggleDay(day) {
    const isOn = hours[day].length > 0;
    update(setHours, { ...hours, [day]: isOn ? [] : [NEW_SLOT] });
  }

  function addSlot(day) {
    update(setHours, { ...hours, [day]: [...hours[day], NEW_SLOT] });
  }

  function editSlot(day, index, value) {
    const slots = [...hours[day]];
    slots[index] = value;
    update(setHours, { ...hours, [day]: slots });
  }

  function removeSlot(day, index) {
    update(setHours, { ...hours, [day]: hours[day].filter((_, i) => i !== index) });
  }

  function copyToAll(day) {
    const copied = {};
    weekDays.forEach((d) => (copied[d] = hours[d].length > 0 ? [...hours[day]] : []));
    update(setHours, copied);
    setToast(`${day}'s hours copied to all working days`);
  }

  // ---------- Save / leave ----------

  function save() {
    setSaving(true);
    onSaved({ hours, unavailable, rules, prices }); // stored in localStorage
    setTimeout(() => {
      setSaving(false);
      setHasChanges(false);
      setToast("Changes saved");
    }, 1000);
  }

  function tryLeave(target) {
    if (hasChanges) return setLeaveTarget(target);
    target === "back" ? onBack() : setTab(target);
  }

  function finishLeave(shouldSave) {
    if (shouldSave) save();
    else setHasChanges(false);
    const target = leaveTarget;
    setLeaveTarget(null);
    target === "back" ? onBack() : setTab(target);
  }

  return (
    <div className="page">
      <button className="link small muted" onClick={() => tryLeave("back")}>← Bookings</button>

      <div className="page-head">
        <div>
          <h1>Availability &amp; pricing</h1>
          <p className="muted small">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="row">
          <select className="select">
            <option>🌐 Asia/Kolkata (IST)</option>
            <option>🌐 Europe/London (GMT)</option>
          </select>
          <button className="btn primary" disabled={!hasChanges || saving} onClick={save}>
            {saving ? "Saving…" : "Save availability"}
          </button>
        </div>
      </div>

      <div className="tabs">
        {["Availability", "Pricing"].map((t) => (
          <button key={t} className={tab === t ? "tab active" : "tab"} onClick={() => t !== tab && tryLeave(t)}>{t}</button>
        ))}
      </div>

      {tab === "Availability" ? (
        <div className="availability-grid">
          {/* Weekly hours */}
          <div className="card">
            <h3>Weekly hours</h3>
            <p className="muted small">Set when you're free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent's hours while it's on.</p>

            {weekDays.map((day) => {
              const isOn = hours[day].length > 0;
              return (
                <div key={day} className="day-row">
                  <label className="check day-name">
                    <input type="checkbox" checked={isOn} onChange={() => toggleDay(day)} />
                    <b className={isOn ? "" : "muted"}>{day}</b>
                  </label>

                  <div className="slots">
                    {!isOn && <span className="muted small">Unavailable</span>}
                    {hours[day].map((slot, i) => (
                      <span key={i} className="slot">
                        <input value={slot} onChange={(e) => editSlot(day, i, e.target.value)} />
                        <button className="link" title="Remove" onClick={() => removeSlot(day, i)}>×</button>
                      </span>
                    ))}
                    {isOn && <button className="btn outline small square" title="Add hours" onClick={() => addSlot(day)}>+</button>}
                  </div>

                  <button className="link small muted" disabled={!isOn} onClick={() => copyToAll(day)}>Copy</button>
                </div>
              );
            })}

            <div className="info-box small">🛡 Changes to your hours only apply to new bookings — calls already booked won't change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</div>
          </div>

          {/* Right column */}
          <div className="stack">
            <div className="card">
              <h4>Unavailable days</h4>
              <p className="muted small">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
              {unavailable.map((u, i) => (
                <div key={i} className="unavailable-row">
                  <b className="small">{u.dates}</b>
                  <div className="grow">
                    <b className="small">{u.note || "Unavailable"}</b>
                    <p className="muted tiny">Unavailable all day</p>
                  </div>
                  <button className="link" onClick={() => update(setUnavailable, unavailable.filter((_, j) => j !== i))}>✕</button>
                </div>
              ))}
              <button className="btn outline full" onClick={() => setShowUnavailableModal(true)}>Add unavailable days</button>
            </div>

            <div className="card">
              <h4>Booking rules</h4>
              <p className="muted small">Recommended settings — most creators keep these.</p>
              <RuleRow label="Break between calls" options={["0 min", "15 min", "30 min"]} value={rules.gap} onChange={(v) => update(setRules, { ...rules, gap: v })} />
              <RuleRow label="Notice before a booking" options={["2 hours", "24 hours", "48 hours"]} value={rules.notice} onChange={(v) => update(setRules, { ...rules, notice: v })} />
              <RuleRow label="Book up to" options={["7 days ahead", "30 days ahead", "60 days ahead"]} value={rules.bookUpTo} onChange={(v) => update(setRules, { ...rules, bookUpTo: v })} />
              <button className="link small bold" onClick={() => update(setRules, { gap: "15 min", notice: "24 hours", bookUpTo: "30 days ahead" })}>Reset to recommended</button>
            </div>

            <div className="card">
              <h4>Barter collaborations</h4>
              <p className="muted small">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
              <p className="small"><b>● Available to you</b> — under 10,000 Instagram followers</p>
              <p className="muted tiny">AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="card" style={{ maxWidth: 520 }}>
          <h3>Call pricing</h3>
          <p className="muted small">What fans pay for a 1:1 call with you.</p>
          <div className="rule-row">
            <span>🎥 Video call · 30 min</span>
            <span className="price-input">₹<input type="number" value={prices.video} onChange={(e) => update(setPrices, { ...prices, video: e.target.value })} /></span>
          </div>
          <div className="rule-row">
            <span>📞 Voice call · 15 min</span>
            <span className="price-input">₹<input type="number" value={prices.voice} onChange={(e) => update(setPrices, { ...prices, voice: e.target.value })} /></span>
          </div>
        </div>
      )}

      {/* Booking page pill (bottom right) */}
      <div className="booking-pill">
        🌐 <span className="tiny">Your booking page<br /><b>creator.link/{user.username}</b></span>
        <button className="btn outline small">Copy</button>
        <button className="btn primary small">↗ Open</button>
      </div>

      {showUnavailableModal && (
        <UnavailableModal
          onClose={() => setShowUnavailableModal(false)}
          onAdd={(entry) => {
            update(setUnavailable, [...unavailable, entry]);
            setShowUnavailableModal(false);
          }}
        />
      )}

      {leaveTarget && (
        <Modal
          title="You have unsaved changes"
          subtitle={leaveTarget === "back" ? "Save before leaving this page?" : `Save before switching to ${leaveTarget}?`}
          onClose={() => setLeaveTarget(null)}
          width={400}
        >
          <div className="modal-footer">
            <button className="btn outline" onClick={() => finishLeave(false)}>Discard</button>
            <button className="btn primary" onClick={() => finishLeave(true)}>Save changes</button>
          </div>
        </Modal>
      )}

      {toast && <Toast text={toast} onDone={() => setToast("")} />}
    </div>
  );
}

function RuleRow({ label, options, value, onChange }) {
  return (
    <div className="rule-row">
      <span className="small">{label}</span>
      <select className="select small" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

// C27 — pick days on a simple October 2026 calendar.
function UnavailableModal({ onClose, onAdd }) {
  const [selected, setSelected] = useState([20, 21, 22]);
  const [note, setNote] = useState("");

  const alreadyOff = [15, 16, 17, 18]; // from the "Travelling" entry
  const firstWeekday = 3; // Oct 1, 2026 is a Thursday (Mon = 0)
  const cells = [...Array(firstWeekday).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];

  function toggle(day) {
    setSelected(selected.includes(day) ? selected.filter((d) => d !== day) : [...selected, day].sort((a, b) => a - b));
  }

  const summary = selected.length
    ? `Oct ${selected[0]}${selected.length > 1 ? ` – Oct ${selected[selected.length - 1]}` : ""} · ${selected.length} day${selected.length > 1 ? "s" : ""} unavailable`
    : "Pick one or more days";

  return (
    <Modal title="Add unavailable days" subtitle="Pick the days you're not available. No one can book you on these days." onClose={onClose} width={420}>
      <div className="calendar">
        <div className="row between"><span>‹</span><b className="small">October 2026</b><span>›</span></div>
        <div className="cal-grid">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="muted tiny">{d}</span>)}
          {cells.map((day, i) =>
            day === null ? <span key={i} /> : (
              <button
                key={i}
                disabled={alreadyOff.includes(day)}
                className={selected.includes(day) ? "cal-day selected" : "cal-day"}
                onClick={() => toggle(day)}
              >
                {day}
              </button>
            )
          )}
        </div>
        <p className="muted tiny">Oct 15–18 is already unavailable (Travelling)</p>
      </div>

      <div className="info-box small">🗓 {summary}</div>

      <label>Note for yourself <span className="muted">(optional)</span></label>
      <input className="input" placeholder="e.g. Goa shoot" value={note} onChange={(e) => setNote(e.target.value)} />

      {selected.some((d) => d === 21 || d === 22) && (
        <div className="warning-box small">
          <b>⚠ 2 booked calls fall on these days</b>
          <p><b>Ananya Rao</b> <span className="muted">Wed, Oct 21 · 6:00 PM · Voice</span></p>
          <p><b>Mamaearth</b> <span className="muted">Thu, Oct 22 · 2:00 PM · Video</span></p>
          <p className="tiny">These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.</p>
        </div>
      )}

      <div className="modal-footer">
        <button className="btn outline" onClick={onClose}>Cancel</button>
        <button
          className="btn primary"
          disabled={selected.length === 0}
          onClick={() => onAdd({ dates: `Oct ${selected[0]}${selected.length > 1 ? "–" + selected[selected.length - 1] : ""}`, note })}
        >
          Add unavailable days
        </button>
      </div>
    </Modal>
  );
}
