"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { IconPhone } from "./Icons";

export default function Header({ logo }: { logo: string | null }) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", open);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const isOn = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href);

  return (
    <>
      <header className={`hdr${solid || open ? " solid" : ""}`}>
        <div className="wrap hdr-in">
          <Link href="/" className="logo" aria-label="לוצ׳נה מודיעין, לדף הבית">
            {logo ? (
              <img src={logo} alt="" width={164} height={64} />
            ) : (
              <span className="logo-text">
                {SITE.name}
                <small>ITALIAN HOUSE · MODIIN</small>
              </span>
            )}
          </Link>
          <nav className="nav" aria-label="ניווט ראשי">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isOn(n.href) ? "page" : undefined}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hdr-cta">
            <a className="btn btn-ghost btn-sm" href={SITE.phoneHref}>
              <IconPhone size={17} /> {SITE.phone}
            </a>
            <a
              className="btn btn-solid btn-sm"
              href={SITE.reserveUrl}
              target="_blank"
              rel="noopener"
            >
              הזמנת שולחן
            </a>
            <button
              className="burger"
              aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div
        id="drawer"
        className={`drawer${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        {NAV.map((n) => (
          <Link
            key={n.href}
            className="dl"
            href={n.href}
            tabIndex={open ? 0 : -1}
          >
            {n.label}
          </Link>
        ))}
        <div className="drawer-cta">
          <a
            className="btn btn-solid"
            href={SITE.reserveUrl}
            target="_blank"
            rel="noopener"
            tabIndex={open ? 0 : -1}
          >
            הזמנת שולחן
          </a>
          <a
            className="btn btn-ghost"
            href={SITE.phoneHref}
            tabIndex={open ? 0 : -1}
          >
            <IconPhone size={17} /> {SITE.phone}
          </a>
        </div>
      </div>
    </>
  );
}
