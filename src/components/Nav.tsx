import { profile } from "@/data/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#reviews", label: "Reviews" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-logo">
          {profile.name}
        </a>
        <nav className="nav-links" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={profile.bookingUrl} className="btn btn-primary btn-sm">
          Book a call
        </a>
      </div>
    </header>
  );
}
