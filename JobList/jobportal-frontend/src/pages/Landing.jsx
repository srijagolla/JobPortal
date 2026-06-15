// src/pages/Landing.jsx
// Public landing page — shown at "/" before login
// Add to App.jsx: <Route path="/" element={<Landing />} />
// Move Login to "/login" and Signup to "/signup"

import { Link } from "react-router-dom";
import "../styles/Landing.css";

const STATS = [
  { num: "1,284+", label: "Active users" },
  { num: "142",    label: "Open positions" },
  { num: "87",     label: "Hires this month" },
];

const FEATURES = [
  {
    icon: "🔍",
    title: "Smart job search",
    desc: "Vector-powered semantic search finds relevant roles, not just keyword matches.",
  },
  {
    icon: "📋",
    title: "Track applications",
    desc: "See every application's status — pending, interview, selected, or rejected — in one place.",
  },
  {
    icon: "👥",
    title: "Role-based access",
    desc: "Separate dashboards for job seekers, hiring managers, and platform admins.",
  },
];

function Landing() {
  return (
    <div className="landing">
      {/* ── Navbar ── */}
      <nav className="land-nav">
        <div className="land-logo">
          JobList <span>Portal</span>
        </div>
        <div className="land-nav-links">
          <Link to="/login" className="land-btn land-btn--ghost">Log in</Link>
          <Link to="/signup" className="land-btn land-btn--primary">Get started →</Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="land-hero">
        <h1>
          Find your next <span className="land-accent">great opportunity</span>
          <br />faster than ever
        </h1>
        <p>
          JobList Portal connects job seekers with top employers. Track
          applications, get interview updates, and land the role you deserve.
        </p>
        <div className="land-hero-btns">
          <Link to="/signup" className="land-btn land-btn--primary land-btn--lg">
            Create free account
          </Link>
          <Link to="/login" className="land-btn land-btn--ghost land-btn--lg">
            Browse as guest
          </Link>
        </div>
      </section>

      {/* ── Stats ── */}
      <div className="land-stats">
        {STATS.map((s) => (
          <div className="land-stat" key={s.label}>
            <div className="land-stat__num">{s.num}</div>
            <div className="land-stat__lbl">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Features ── */}
      <section className="land-features">
        {FEATURES.map((f) => (
          <div className="land-feat" key={f.title}>
            <div className="land-feat__icon">{f.icon}</div>
            <h3 className="land-feat__title">{f.title}</h3>
            <p className="land-feat__desc">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* ── CTA strip ── */}
      <section className="land-cta">
        <h2>Ready to get started?</h2>
        <p>Join thousands of professionals already using JobList Portal.</p>
        <Link to="/signup" className="land-btn land-btn--primary land-btn--lg">
          Create your free account
        </Link>
      </section>

      {/* ── Footer ── */}
      <footer className="land-footer">
        <p>© 2026 JobList Portal</p>
        <p>Built for job seekers and employers alike</p>
      </footer>
    </div>
  );
}

export default Landing;