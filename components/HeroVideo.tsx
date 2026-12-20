"use client";
import { useEffect, useRef, useState } from "react";
import { IconPause, IconPlay } from "./Icons";

export default function HeroVideo() {
  const d = useRef<HTMLVideoElement>(null);
  const m = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      d.current?.pause();
      m.current?.pause();
      setPaused(true);
    }
  }, []);

  const toggle = () => {
    const vs = [d.current, m.current];
    if (paused) vs.forEach((v) => v?.play().catch(() => {}));
    else vs.forEach((v) => v?.pause());
    setPaused(!paused);
  };

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <video
          ref={d}
          className="d"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/hero-desktop.jpg"
        >
          <source
            src="/videos/hero-desktop.mp4"
            type="video/mp4"
            media="(min-width: 761px)"
          />
        </video>
        <video
          ref={m}
          className="m"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/hero-mobile.jpg"
        >
          <source
            src="/videos/hero-mobile.mp4"
            type="video/mp4"
            media="(max-width: 760px)"
          />
        </video>
      </div>
      <button
        className="hero-pause"
        onClick={toggle}
        aria-label={paused ? "הפעלת סרטון הרקע" : "עצירת סרטון הרקע"}
      >
        {paused ? <IconPlay /> : <IconPause />}
      </button>
    </>
  );
}
