import { tools, whyMe } from "@/data/site";

export default function WhyMe() {
  return (
    <section id="why" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Why work with me</p>
          <h2>I own the problem, not just the task</h2>
        </div>
        <div className="why-grid">
          {whyMe.map((w) => (
            <div key={w.title} className="why-item">
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
          ))}
        </div>
        <p className="tools-label">Tools I pick from, depending on the problem</p>
        <ul className="tools">
          {tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
