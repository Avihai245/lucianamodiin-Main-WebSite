import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { MENU, MENU_NOTES } from "@/lib/menu";
import { img } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "תפריט",
  description:
    "התפריט של לוצ'נה מודיעין: ראשונות, סלטים, פסטה טרייה, פיצות ופוקאצ'ות מהטאבון, המיוחדים של השף, דגים וקינוחים. כשר למהדרין.",
  alternates: { canonical: "/menu" },
};

const slug = (i: number) => `s${i}`;

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="התפריט"
        title="Buon appetito"
        lead="מטבח איטלקי אותנטי: פסטות טריות, פיצות מהטאבון וריזוטו עשיר, כשרים למהדרין."
        mosaic={PICKS.menuMosaic.map((n) => img(n, ""))}
      />
      <nav className="menu-tabs" aria-label="קטגוריות בתפריט">
        <div className="wrap">
          {MENU.map((s, i) => (
            <a key={s.title} href={`#${slug(i)}`}>
              {s.title}
            </a>
          ))}
        </div>
      </nav>
      <section className="sec-tight" style={{ paddingTop: 50 }}>
        <div className="wrap">
          {MENU.map((s, i) => (
            <div className="menu-sec" id={slug(i)} key={s.title}>
              <span className="it menu-it rv" lang="it">
                {s.it}
              </span>
              <h2 className="rv">{s.title}</h2>
              {s.note && <p className="note rv">{s.note}</p>}
              <div className="menu-list">
                {s.items.map((it) => (
                  <div className="mi rv" key={it.name}>
                    <div className="mi-top">
                      <span className="mi-name">
                        {it.name}
                        {it.fish && (
                          <span className="mi-w" title="מכילה חלב ודג יחד">
                            *
                          </span>
                        )}
                        {it.vegan && <span className="mi-w">טבעוני</span>}
                      </span>
                      <span className="mi-dots" aria-hidden="true" />
                      {it.price && <span className="mi-price">{it.price}</span>}
                    </div>
                    {it.desc && <p className="mi-desc">{it.desc}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div style={{ marginTop: 50, color: "var(--muted)", fontSize: 14 }}>
            {MENU_NOTES.map((n) => (
              <p key={n} style={{ marginBottom: 6 }}>
                {n}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band" style={{ padding: "100px 0" }}>
        <div className="wrap rv">
          <h2 className="h-lg">רעבים? בואו לשבת אצלנו</h2>
          <div className="btns">
            <a
              className="btn btn-solid"
              href={SITE.reserveUrl}
              target="_blank"
              rel="noopener"
            >
              הזמנת שולחן
            </a>
            <a className="btn btn-ghost" href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
