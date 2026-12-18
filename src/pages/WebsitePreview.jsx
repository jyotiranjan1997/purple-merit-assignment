import { useState } from "react";
import { themeColors, themeFonts, applyTheme } from "../theme";

// 3g — "Here's your website". Picking a colour or font changes the whole app
// straight away (applyTheme); "Complete Building the Website" saves it.
export default function WebsitePreview({ user, onSave, onBack }) {
  const [color, setColor] = useState(user.theme.color);
  const [font, setFont] = useState(user.theme.font);

  function pick(newColor, newFont) {
    setColor(newColor);
    setFont(newFont);
    applyTheme({ color: newColor, font: newFont });
  }

  function cancel() {
    applyTheme(user.theme); // undo the live preview
    onBack();
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="website-page">
      {onBack && <button className="link small muted self-start" onClick={cancel}>← Back to dashboard</button>}
      <h1 className="center">Here's your website</h1>
      <p className="muted center">Preview and customize the look — you can always change this later.</p>

      <div className="website-grid">
        {/* Left: live preview of the creator's site */}
        <div className="browser">
          <div className="browser-bar"><span className="url">creators.app/{user.username}</span></div>
          <div className="site-nav">
            <span><b>Home</b> &nbsp; Exclusive</span>
            <span>Log in <button className="btn small primary">Join</button></span>
          </div>

          <div className="site-body">
            <div className="site-profile">
              <div className="cover" />
              {user.photo ? <img className="avatar big" src={user.photo} alt={fullName} /> : <div className="avatar big">{user.firstName[0]}</div>}
              <b>{fullName}</b>
              <p className="muted tiny">@{user.username} · Creator on Creators.app. Sharing my journey and helping you grow.</p>
              <div className="row">
                <button className="btn small primary">Send Enquiry</button>
                <button className="btn small outline">Connect ▾</button>
              </div>
            </div>

            <div className="site-feed">
              <div className="row tiny"><span className="pill accent">All</span><span className="pill">Members Only</span><span className="pill">Public</span></div>
              <div className="img-grid">
                <div className="ph tall" /><div className="ph" /><div className="ph" /><div className="ph" /><div className="ph dark">+3</div>
              </div>
              <p className="small">Sunday market haul + what's in my studio bag this week</p>
              <p className="small muted">Three things I wish someone told me before my first year…</p>
            </div>

            <div className="site-side">
              <div className="live-card">
                <span className="tiny">UPCOMING LIVE</span>
                <b>Live Q&amp;A: Building a Slow Morning Routine</b>
                <button className="btn small">Set Reminder</button>
              </div>
              <p className="small"><b>Subscriptions</b></p>
              {[["Community", 199], ["Inner Circle", 599]].map(([name, price]) => (
                <div key={name} className="sub-card">
                  <span className="tiny muted">{name}</span>
                  <b>₹{price} <span className="tiny muted">/mo</span></b>
                  <button className="btn small full primary">Subscribe</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: customize panel */}
        <div className="stack">
          <div className="card">
            <h3>Make it yours</h3>
            <p className="muted small">Pick a look for your site. It is used across your whole dashboard too.</p>

            <p className="small muted">Color</p>
            <div className="row">
              {themeColors.map((c) => (
                <button key={c.name} className="swatch-btn" onClick={() => pick(c.value, font)}>
                  <span className={color === c.value ? "swatch selected" : "swatch"} style={{ background: c.value }} />
                  <span className="tiny muted">{c.name}{c.value === themeColors[0].value && " (default)"}</span>
                </button>
              ))}
            </div>

            <p className="small muted">Font</p>
            {themeFonts.map((f) => (
              <button key={f} className={font === f ? "font-option selected" : "font-option"} style={{ fontFamily: `"${f}", sans-serif` }} onClick={() => pick(color, f)}>
                Aa &nbsp; {f} {font === f && "✓"}
              </button>
            ))}
          </div>

          <div className="card">
            <p className="small">▣ Post exclusive content for your subscribers</p>
            <p className="small">▤ Sell memberships &amp; one-off unlocks</p>
            <p className="small">🔗 Replace every other bio link with this one</p>
          </div>
        </div>
      </div>

      <button className="btn big primary" onClick={() => onSave({ color, font })}>
        {onBack ? "Save Theme" : "Complete Building the Website"}
      </button>
    </div>
  );
}
