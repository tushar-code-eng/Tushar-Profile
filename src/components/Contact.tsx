import { profile } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card">
          <p className="eyebrow">Let&apos;s work together</p>
          <h2>Got a problem worth solving?</h2>
          <p className="contact-sub">
            Tell me what&apos;s slowing your business down. I&apos;ll tell you honestly how I&apos;d fix it.
          </p>
          <div className="hero-ctas contact-ctas">
            <a
              href={profile.bookingUrl !== "#contact" ? profile.bookingUrl : profile.upworkUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              {profile.bookingUrl !== "#contact" ? "Book a free call" : "Message me on Upwork"}
            </a>
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                {profile.email}
              </a>
            )}
          </div>
          <ul className="socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <footer className="footer">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </footer>
      </div>
    </section>
  );
}
