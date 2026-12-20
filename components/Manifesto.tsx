"use client";
import { useEffect, useRef } from "react";

/** A statement whose words light up one by one while scrolling. */
export default function Manifesto({
  eyebrow,
  text,
  sig,
}: {
  eyebrow: string;
  text: string;
  sig?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let kill: (() => void) | undefined;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      const ws = ref.current!.querySelectorAll(".w");
      const tw = gsap.to(ws, {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 78%",
          end: "bottom 45%",
          scrub: 0.6,
        },
      });
      kill = () => {
        tw.scrollTrigger?.kill();
        tw.kill();
      };
    })();
    return () => kill?.();
  }, []);

  return (
    <div ref={ref} className="manifesto">
      <span className="eyebrow">{eyebrow}</span>
      <p className="big">
        {text.split(" ").map((w, i) => (
          <span key={i} className="w">
            {w}{" "}
          </span>
        ))}
      </p>
      {sig && <p className="sig">{sig}</p>}
    </div>
  );
}
