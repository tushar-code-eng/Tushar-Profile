import Image from "next/image";
import { profile, reviews } from "@/data/site";

export default function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section id="reviews" className="section section-alt">
      <div className="container">
        <div className="section-head section-head-row">
          <div>
            <p className="eyebrow">Client reviews</p>
            <h2>5.0★ on every Upwork job</h2>
          </div>
          <a href={profile.upworkUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            See all on Upwork ↗
          </a>
        </div>
        <div className="reviews-grid">
          {reviews.map((r) => (
            <figure
              key={r.image}
              className="review-shot"
              style={"cropHeight" in r ? { aspectRatio: `${r.width} / ${r.cropHeight}` } : undefined}
            >
              <Image src={r.image} alt={r.alt} width={r.width} height={r.height} sizes="(max-width: 1100px) 100vw, 50vw" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
