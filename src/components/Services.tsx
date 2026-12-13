import { services } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">What I solve</p>
          <h2>Sound familiar?</h2>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <article key={s.title} className="service-card">
              <p className="service-problem">&ldquo;{s.problem}&rdquo;</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              {s.points && (
                <ul className="service-points">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
