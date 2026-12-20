"use client";
import { useRef, useState } from "react";
import { IconPause, IconPlay } from "./Icons";

/** Vertical video that autoplays muted, with sound and pause buttons. */
export default function FeatureVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string;
  label: string;
}) {
  const v = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  return (
    <div className="fvideo">
      <video
        ref={v}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      />
      <div className="fvideo-ctrl">
        <button
          onClick={() => {
            const el = v.current!;
            el.muted = !muted;
            if (muted) {
              el.currentTime = 0;
              el.play().catch(() => {});
              setPaused(false);
            }
            setMuted(!muted);
          }}
          aria-label={muted ? "הפעלת סאונד" : "השתקה"}
        >
          {muted ? "הפעלת סאונד" : "השתקה"}
        </button>
        <button
          className="round"
          onClick={() => {
            const el = v.current!;
            if (paused) el.play().catch(() => {});
            else el.pause();
            setPaused(!paused);
          }}
          aria-label={paused ? "הפעלת הסרטון" : "עצירת הסרטון"}
        >
          {paused ? <IconPlay /> : <IconPause />}
        </button>
      </div>
    </div>
  );
}
