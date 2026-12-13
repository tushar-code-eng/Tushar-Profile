"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { work, workRows, type WorkItem } from "@/data/site";

export default function Work() {
  const [open, setOpen] = useState<{ item: WorkItem; index: number } | null>(null);
  const openGallery = useCallback((item: WorkItem) => setOpen({ item, index: 0 }), []);

  const rows = workRows
    .map((r) => ({ ...r, items: r.categories.flatMap((c) => work.filter((w) => w.category === c)) }))
    .filter((r) => r.items.length > 0);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Problems I&apos;ve solved</h2>
        </div>
      </div>

      <div className="container">
        <div className="work-rows">
          {rows.map((row) =>
            row.scroll ? (
              <Carousel key={row.title} title={row.title} items={row.items} onOpen={openGallery} />
            ) : (
              <div key={row.title} className="work-row">
                <div className="work-row-head">
                  <h3 className="work-row-title">{row.title}</h3>
                </div>
                <div className="work-static">
                  {row.items.map((w) => (
                    <WorkCard key={w.title} w={w} onOpen={openGallery} />
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {open && (
        <Lightbox
          item={open.item}
          index={open.index}
          onIndex={(index) => setOpen({ item: open.item, index })}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}

function Carousel({
  title,
  items,
  onOpen,
}: {
  title: string;
  items: WorkItem[];
  onOpen: (w: WorkItem) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);

  // Only show the arrows when the row has more cards than fit on screen
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const check = () => setOverflows(el.scrollWidth > el.clientWidth + 4);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".work-card");
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    // Wrap around at either end so the row never dead-ends
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth - el.clientWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="work-row">
      <div className="work-row-head">
        <h3 className="work-row-title">{title}</h3>
        {overflows && (
          <div className="carousel-arrows">
            <button type="button" className="carousel-arrow" onClick={() => move(-1)} aria-label={`Previous: ${title}`}>
              ←
            </button>
            <button type="button" className="carousel-arrow" onClick={() => move(1)} aria-label={`Next: ${title}`}>
              →
            </button>
          </div>
        )}
      </div>
      <div className="carousel" ref={track}>
        {items.map((w) => (
          <WorkCard key={w.title} w={w} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

function WorkCard({ w, onOpen }: { w: WorkItem; onOpen: (w: WorkItem) => void }) {
  const hasGallery = !w.link && !!w.gallery?.length;

  const inner = (
    <>
      <div className="work-thumb">
        {w.image ? (
          <Image src={w.image} alt={`${w.client}: ${w.title}`} fill sizes="440px" />
        ) : (
          <span>{w.category}</span>
        )}
        {w.link && <span className="work-live">View live ↗</span>}
        {hasGallery && (
          <span className="work-live">
            View {w.gallery!.length > 1 ? `${w.gallery!.length} screenshots` : "screenshot"} ⤢
          </span>
        )}
      </div>
      <div className="work-body">
        <div className="work-meta">
          <span>{w.client}</span>
          <span>{w.year}</span>
        </div>
        <h3>{w.title}</h3>
        <p>{w.summary}</p>
        {w.result && <p className="work-result">{w.result}</p>}
        {w.tags && w.tags.length > 0 && (
          <ul className="tags">
            {w.tags.map((t, j) => (
              <li key={t + j}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  );

  if (w.link) {
    return (
      <a className="work-card" href={w.link} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  if (hasGallery) {
    return (
      <button type="button" className="work-card work-card-button" onClick={() => onOpen(w)}>
        {inner}
      </button>
    );
  }
  return (
    <div className="work-card">
      {inner}
    </div>
  );
}

function Lightbox({
  item,
  index,
  onIndex,
  onClose,
}: {
  item: WorkItem;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const shots = item.gallery ?? [];
  const count = shots.length;
  const go = useCallback((d: number) => onIndex((index + d + count) % count), [index, count, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (count > 1 && e.key === "ArrowRight") go(1);
      if (count > 1 && e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose, count]);

  const shot = shots[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-head">
          <div>
            <p className="lightbox-title">{item.title}</p>
            {shot.caption && <p className="lightbox-caption">{shot.caption}</p>}
          </div>
          <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="lightbox-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt={shot.caption ?? item.title} />
        </div>
        {count > 1 && (
          <div className="lightbox-nav">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(-1)}>
              ← Prev
            </button>
            <span>
              {index + 1} / {count}
            </span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(1)}>
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
