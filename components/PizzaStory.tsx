"use client";
import { useEffect, useRef, useState } from "react";

export type PizzaStep = { num: string; title: string; text: string };

const SLICES = 8;

/** Wedge i of a circle as a clip-path, from the centre out past the rim (the image itself is round). */
function wedge(i: number) {
  const a0 = (i / SLICES) * Math.PI * 2 - Math.PI / 2;
  const a1 = ((i + 1) / SLICES) * Math.PI * 2 - Math.PI / 2;
  const pts = ["50% 50%"];
  for (let k = 0; k <= 6; k++) {
    const a = a0 + ((a1 - a0) * k) / 6;
    pts.push(
      `${(50 + Math.cos(a) * 75).toFixed(2)}% ${(50 + Math.sin(a) * 75).toFixed(2)}%`,
    );
  }
  return `polygon(${pts.join(", ")})`;
}

/** Direction of wedge i's middle, as a unit vector. */
function dir(i: number) {
  const a = ((i + 0.5) / SLICES) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(a), y: Math.sin(a) };
}

/** Pinned scene: a pizza from the taboon opens into slices while the steps beside it change. */
export default function PizzaStory({ steps }: { steps: PizzaStep[] }) {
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
        const disc = root.current!.querySelector<HTMLElement>(".pz-disc")!;
        const slices = gsap.utils.toArray<HTMLElement>(".pz-slice");
        const texts = gsap.utils.toArray<HTMLElement>(".pz-step");
        const bars = gsap.utils.toArray<HTMLElement>(".pz-progress b");
        const glow = root.current!.querySelector<HTMLElement>(".pz-glow");
        const size = () => disc.offsetWidth;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".pz-pin",
            start: "center center",
            end: () => "+=" + window.innerHeight * (steps.length * 0.85),
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.set(disc, { rotate: -28, scale: 0.86 });
        // 1: the whole pizza settles in
        tl.to(
          disc,
          { rotate: 0, scale: 1, duration: 1, ease: "power1.out" },
          0,
        );
        tl.to(glow, { opacity: 1, duration: 1 }, 0);
        // 2: first cut, slices part a little
        tl.to(
          slices,
          {
            x: (i) => dir(i).x * size() * 0.035,
            y: (i) => dir(i).y * size() * 0.035,
            duration: 1,
          },
          1,
        );
        // 3: open wide, each slice turns a touch
        tl.to(
          slices,
          {
            x: (i) => dir(i).x * size() * 0.12,
            y: (i) => dir(i).y * size() * 0.12,
            rotate: (i) => (i % 2 ? 4 : -4),
            duration: 1,
          },
          2,
        );
        tl.to(disc, { rotate: 18, duration: 2 }, 2);
        // 4: one slice is lifted towards you
        tl.to(
          slices[0]!,
          {
            x: dir(0).x * size() * 0.06,
            y: () => dir(0).y * size() * 0.2,
            scale: 1.1,
            rotate: -8,
            duration: 1,
          },
          3,
        );
        tl.to(slices[0]!, { "--shade": 1, duration: 1 }, 3);
        steps.forEach((_, i) => {
          tl.to(bars[i]!, { scaleX: 1, duration: 1 }, i);
          if (i < steps.length - 1) {
            tl.to(texts[i]!, { opacity: 0, y: -22, duration: 0.18 }, i + 0.8);
            tl.fromTo(
              texts[i + 1]!,
              { opacity: 0, y: 22 },
              { opacity: 1, y: 0, duration: 0.2 },
              i + 0.92,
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
      className={`pz${isStatic ? " static" : ""}`}
      aria-label="מהטאבון אל השולחן"
    >
      <div className="wrap pz-pin">
        <div className="pz-stage" aria-hidden="true">
          <div className="pz-glow" />
          <div className="pz-disc">
            {Array.from({ length: SLICES }, (_, i) => (
              <div className="pz-slice" key={i}>
                <div className="pz-cut" style={{ clipPath: wedge(i) }} />
              </div>
            ))}
          </div>
        </div>
        <div className="pz-copy">
          <div className="pz-text">
            {steps.map((s, i) => (
              <div
                className="pz-step"
                key={i}
                aria-hidden={isStatic ? undefined : i > 0}
              >
                <span className="story-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="pz-progress" aria-hidden="true">
            {steps.map((_, i) => (
              <i key={i}>
                <b />
              </i>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
