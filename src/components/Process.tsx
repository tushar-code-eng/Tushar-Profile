import { process } from "@/data/site";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Process</p>
          <h2>What working together looks like</h2>
        </div>
        <ol className="process-list">
          {process.map((p) => (
            <li key={p.step}>
              <span className="process-step">{p.step}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
