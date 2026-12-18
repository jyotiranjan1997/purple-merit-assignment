function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// Home page with grey placeholder cards (the design keeps it lo-fi).
export default function Home({ user }) {
  return (
    <div className="page">
      <h1>{greeting()}, {user.firstName}</h1>
      <p className="muted small">Here's what's happening with your page today.</p>

      <div className="stats" style={{ border: "none", marginTop: 20 }}>
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="card skeleton-card"><span className="bar w40" /><span className="bar w20 tall" /></div>
        ))}
      </div>
      <div className="two-cols" style={{ marginTop: 14 }}>
        {[1, 2].map((n) => (
          <div key={n} className="card skeleton-card big-card">
            <span className="bar w60" /><span className="bar w40" /><span className="bar w80" /><span className="bar w40" /><span className="bar w60" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Pages that are in the menu but not part of this design.
export function ComingSoon({ title }) {
  return (
    <div className="page">
      <h1>{title}</h1>
      <div className="card empty" style={{ marginTop: 20 }}>This section isn't part of the design yet.</div>
    </div>
  );
}
