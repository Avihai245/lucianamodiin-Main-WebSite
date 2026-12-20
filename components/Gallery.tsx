"use client";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/lib/media";

export default function Gallery({ images }: { images: Img[] }) {
  const [i, setI] = useState<number | null>(null);
  const close = useCallback(() => setI(null), []);
  const go = useCallback(
    (d: number) =>
      setI((x) => (x === null ? x : (x + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", i !== null);
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(1);
      if (e.key === "ArrowRight") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [i, close, go]);

  if (!images.length) return <p className="lead">התמונות יתווספו בקרוב.</p>;

  return (
    <>
      <div className="masonry">
        {images.map((im, n) => (
          <button
            key={im.src}
            onClick={() => setI(n)}
            aria-label={`הגדלת תמונה ${n + 1} מתוך ${images.length}`}
          >
            <img
              src={im.thumb}
              width={im.w}
              height={im.h}
              alt={im.alt}
              loading={n < 6 ? "eager" : "lazy"}
              decoding="async"
            />
          </button>
        ))}
      </div>
      {i !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="תצוגת תמונה"
          onClick={close}
        >
          <img
            src={images[i].src}
            alt={images[i].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lb-btn lb-close"
            onClick={close}
            aria-label="סגירה"
            autoFocus
          >
            ×
          </button>
          <button
            className="lb-btn lb-prev"
            onClick={(e) => (e.stopPropagation(), go(-1))}
            aria-label="התמונה הקודמת"
          >
            ›
          </button>
          <button
            className="lb-btn lb-next"
            onClick={(e) => (e.stopPropagation(), go(1))}
            aria-label="התמונה הבאה"
          >
            ‹
          </button>
          <span className="lb-count">
            {i + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}
