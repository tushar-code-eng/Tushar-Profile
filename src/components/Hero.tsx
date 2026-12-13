import IntroVideo from "./IntroVideo";
import { profile, stats } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        {/* 3/4 — introduction video */}
        <div className="hero-video">
          <IntroVideo />
        </div>

        {/* 1/4 — what a client wants to know at a glance */}
        <aside className="hero-panel">
          <span className={`badge ${profile.availability.open ? "badge-open" : "badge-closed"}`}>
            <span className="dot" />
            {profile.availability.open ? profile.availability.label : "Currently booked"}
          </span>

          <div>
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
          </div>

          <p className="hero-value">{profile.valueProp}</p>

          {profile.promise && (
            <p className="hero-promise">
              <span aria-hidden>⚡</span>
              {profile.promise}
            </p>
          )}

          <ul className="hero-stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="hero-ctas">
            <a href={profile.bookingUrl} className="btn btn-primary">
              Book a free call
            </a>
            <a href="#work" className="btn btn-ghost">
              See my work ↓
            </a>
          </div>

          <p className="hero-meta">{profile.location}</p>
        </aside>
      </div>
    </section>
  );
}
