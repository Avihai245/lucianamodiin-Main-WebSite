"use client";
import { useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/media";
import Pic from "./Pic";

export type Step = {
  num: string;
  title: string;
  text: string;
  img: Img | null;
};

/** Pinned scroll story: image cross-fades with gentle zoom, text steps change with progress. */
export default function Story({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLElement>(null);
  const [isStatic, setStatic] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-still")
    ) {
      setStatic(true);
      return;
    }
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      ctx = gsap.context(() => {
        const slides = gsap.utils.toArray<HTMLElement>(".slide");
        const texts = gsap.utils.toArray<HTMLElement>(".story-step");
        const bars = gsap.utils.toArray<HTMLElement>(".story-progress b");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".story-pin",
            start: "center center",
            end: () => "+=" + window.innerHeight * (steps.length * 0.9),
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });
        gsap.set(slides, { scale: 1.05 });
        steps.forEach((_, i) => {
          const at = i;
          tl.to(slides[i], { scale: 1, duration: 1 }, at);
          tl.to(bars[i], { scaleX: 1, duration: 1 }, at);
          if (i < steps.length - 1) {
            tl.to(slides[i + 1], { opacity: 1, duration: 0.25 }, at + 0.8);
            tl.to(texts[i], { opacity: 0, y: -24, duration: 0.18 }, at + 0.78);
            tl.fromTo(
              texts[i + 1],
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.2 },
              at + 0.92,
            );
          }
        });
      }, root);
      ScrollTrigger.refresh();
    })();
    return () => ctx?.revert();
  }, [steps]);

  return (
    <section
      ref={root}
      className={`story${isStatic ? " static" : ""}`}
      aria-label="הסיפור שלנו"
    >
      <div className="wrap story-pin">
        <div className="story-media">
          {steps.map((s, i) => (
            <div className="slide" key={i}>
              <Pic i={s.img} full />
            </div>
          ))}
        </div>
        <div>
          <div className="story-text">
            {steps.map((s, i) => (
              <div
                className="story-step"
                key={i}
                aria-hidden={isStatic ? undefined : i > 0}
              >
                <span className="story-num">{s.num}</span>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="story-progress" aria-hidden="true">
            {steps.map((_, i) => (
              <i key={i}>
                <b />
              </i>
            ))}
          </div>
        </div>
        <div className="story-static">
          {steps.map((s, i) => (
            <figure key={i}>
              <Pic i={s.img} />
              <figcaption>
                <span className="story-num">{s.num}</span>
                <h3 className="h-md" style={{ margin: "8px 0" }}>
                  {s.title}
                </h3>
                <p className="lead">{s.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
