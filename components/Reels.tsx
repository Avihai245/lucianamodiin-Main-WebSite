"use client";
import { useEffect, useState } from "react";
import { IconPlay } from "./Icons";

type V = { src: string; poster: string | null };

/** Vertical videos that preview muted on hover; click opens with sound. */
export default function Reels({
  videos,
  autoFirst,
}: {
  videos: V[];
  autoFirst?: boolean;
}) {
  const [open, setOpen] = useState<V | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", !!open);
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  if (!videos.length) return null;
  return (
    <>
      <div className="reels">
        {videos.map((v, n) => (
          <button
            key={v.src}
            className="reel"
            aria-label={`צפייה בסרטון ${n + 1}`}
            onClick={() => setOpen(v)}
            onMouseEnter={(e) =>
              e.currentTarget
                .querySelector("video")
                ?.play()
                .catch(() => {})
            }
            onMouseLeave={(e) =>
              !(autoFirst && n === 0) &&
              e.currentTarget.querySelector("video")?.pause()
            }
          >
            <video
              src={autoFirst && n === 0 ? v.src : v.src + "#t=0.5"}
              poster={v.poster ?? undefined}
              muted
              loop
              playsInline
              autoPlay={autoFirst && n === 0}
              preload={(autoFirst && n === 0) || !v.poster ? "metadata" : "none"}
            />
            <span className="play">
              <IconPlay />
            </span>
          </button>
        ))}
      </div>
      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="צפייה בסרטון"
          onClick={() => setOpen(null)}
        >
          <video
            src={open.src}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lb-btn lb-close"
            onClick={() => setOpen(null)}
            aria-label="סגירה"
            autoFocus
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
