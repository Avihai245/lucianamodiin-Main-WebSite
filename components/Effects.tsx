"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SITE } from "@/lib/site";
import { IconPhone, IconWhatsapp, IconCalendar } from "./Icons";

/** Reveal-on-scroll, smooth scroll (Lenis) and the mobile action bar. */
type LenisLike = {
  raf: (t: number) => void;
  destroy: () => void;
  stop: () => void;
  start: () => void;
  on: (e: string, f: () => void) => void;
  scrollTo: (t: number, o?: { immediate?: boolean; force?: boolean }) => void;
};
let lenisRef: LenisLike | null = null;

export default function Effects() {
  const path = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const els = document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    if (reduce) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis: LenisLike | null = null;
    let id = 0;
    let mo: MutationObserver | null = null;
    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({
        lerp: 0.11,
        smoothWheel: true,
      }) as unknown as LenisLike;
      lenisRef = lenis;
      lenis!.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => {
        lenis!.raf(t);
        id = requestAnimationFrame(loop);
      };
      id = requestAnimationFrame(loop);
      // stop smooth scroll while a modal is open
      mo = new MutationObserver(() => {
        const busy = document.documentElement.classList.contains("modal-open");
        if (busy) lenis!.stop();
        else lenis!.start();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    })();
    return () => {
      cancelAnimationFrame(id);
      mo?.disconnect();
      lenis?.destroy();
      lenisRef = null;
    };
  }, []);

  // New page starts at the top: Lenis keeps its own scroll target, so reset it too.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (window.location.hash) return;
    lenisRef?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const t = requestAnimationFrame(() => {
      lenisRef?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(t);
  }, [path]);

  useEffect(() => {
    const bar = document.querySelector(".mobile-bar");
    const on = () =>
      bar?.classList.toggle("show", window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  return (
    <>
      <div className="fab">
        <a
          className="wa"
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener"
          aria-label="שליחת הודעת וואטסאפ"
        >
          <IconWhatsapp size={26} />
        </a>
        <a
          className="ph"
          href={SITE.phoneHref}
          aria-label={`התקשרו: ${SITE.phone}`}
        >
          <IconPhone size={22} />
        </a>
      </div>
      <div className="mobile-bar">
        <a href={SITE.phoneHref}>
          <IconPhone size={17} /> חייגו
        </a>
        <a href={SITE.whatsappHref} target="_blank" rel="noopener">
          <IconWhatsapp size={18} /> וואטסאפ
        </a>
        <a className="r" href={SITE.reserveUrl} target="_blank" rel="noopener">
          <IconCalendar size={17} /> הזמנת שולחן
        </a>
      </div>
    </>
  );
}
