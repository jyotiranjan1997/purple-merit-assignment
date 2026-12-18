// Dummy landing page of the product (lo-fi). Sign In and Join as Creator sit top right.
export default function Landing({ onSignIn, onJoin }) {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="logo"><span className="logo-box" /> Creators.app</div>
        <div className="row nav-links">
          <a>Features</a><a>Pricing</a><a>Creators</a><a>Help</a>
        </div>
        <div className="row">
          <button className="link bold" onClick={onSignIn}>Sign In</button>
          <button className="btn primary" onClick={onJoin}>Join as Creator</button>
        </div>
      </nav>

      <section className="hero">
        <p className="caps">Your link-in-bio, bookings &amp; brand deals</p>
        <h1>Lo-Fi Dummy Headline Goes Here</h1>
        <p className="muted">Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalised.</p>
        <div className="row center-row">
          <button className="btn primary" onClick={onJoin}>Get Started</button>
          <button className="btn outline">Learn More</button>
        </div>
        <div className="hero-image">Hero image placeholder</div>
      </section>
    </div>
  );
}
