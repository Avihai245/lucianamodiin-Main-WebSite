import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import Manifesto from "@/components/Manifesto";
import PizzaStory from "@/components/PizzaStory";
import Pic from "@/components/Pic";
import Reels from "@/components/Reels";
import Visit from "@/components/Visit";
import { img, reels } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { REVIEW, SITE } from "@/lib/site";

export default function Home() {
  const steps = [
    {
      num: "01 · Il Forno",
      title: "חם מהטאבון",
      text: "פיצות ופוקאצ׳ות שנאפות בטאבון ויוצאות לשולחן חמות, פריכות בשוליים ורכות באמצע.",
    },
    {
      num: "02 · Ingredienti",
      title: "חומרי גלם טריים",
      text: "כל מנה מוכנה מחומרי גלם איכותיים וטריים. אוכל איטלקי אמיתי מתחיל בפשטות, בטריות ובטעמים מדויקים.",
    },
    {
      num: "03 · La Cucina",
      title: "המטבח האיטלקי כולו",
      text: "פסטות טריות, ריזוטו עשיר, דגים ומנות שף, לצד מבחר יינות וקפה משובח.",
    },
    {
      num: "04 · Kosher",
      title: "כשר למהדרין, בלי פשרות",
      text: "בהשגחת בד״ץ בית יוסף. כשרות ואיכות הולכות אצלנו יד ביד.",
    },
  ];

  const sig = [
    { t: "פיצה מהטאבון", d: "מרגריטה פרסקה, ביאנקה, פולנטה ופסטו עיזים" },
    { t: "פסטה טרייה", d: "טליאטלה, פפרדלה, בוקטיני ומנות השף" },
    { t: "דגים", d: "פילה סלמון, מוסר, דג ים ודג שלם בטאבון" },
  ];

  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="wrap hero-in">
          <p className="hero-kicker">{SITE.kosher}</p>
          <h1>
            מסעדה איטלקית
            <br />
            <span className="gold">בלב מודיעין</span>
          </h1>
          <p className="hero-sub">טעם אותנטי, עיצוב מרהיב, אווירה שלא תשכחו.</p>
          <div className="hero-btns">
            <a
              className="btn btn-solid"
              href={SITE.reserveUrl}
              target="_blank"
              rel="noopener"
            >
              הזמנת שולחן
            </a>
            <Link className="btn btn-ghost" href="/menu">
              צפו בתפריט
            </Link>
          </div>
          <div className="hero-bar">
            <div>
              <small>כתובת</small>
              {SITE.addressShort}
            </div>
            <div>
              <small>פתוח</small>
              א׳ עד ו׳ · מוצ״ש
            </div>
            <div>
              <small>אירועים</small>
              ארוחות וחגיגות
            </div>
          </div>
        </div>
        <span className="scroll-cue" aria-hidden="true" />
      </section>

      <section className="sec manifesto-sec">
        <div className="wrap">
          <figure className="quote rv">
            <span className="eyebrow">מה כתבו עלינו</span>
            <blockquote>{REVIEW.quote}</blockquote>
            <figcaption>
              <a href={REVIEW.url} target="_blank" rel="noopener">
                {REVIEW.source}
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <PizzaStory steps={steps} />

      <section className="sec">
        <div className="wrap">
          <Manifesto
            eyebrow="הטעם של איטליה"
            text="העיצוב בהשראת סמטאות איטליה, עם צמחייה חיה ומזרקה מרשימה, יוצר אווירה מושלמת לדייט, מפגש חברים או חגיגה אינטימית."
            sig="לוצ׳נה מודיעין"
          />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">מהתפריט</span>
              <h2 className="h-lg">מה מחכה לכם על השולחן</h2>
            </div>
            <Link className="btn btn-ghost" href="/menu">
              לתפריט המלא
            </Link>
          </div>
          <div className="sig-grid">
            {sig.map((s, i) => (
              <Link
                href="/menu"
                className="sig-card rv"
                key={s.t}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <Pic i={img(PICKS.signature[i]!, s.t)} />
                <div className="cap">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--bg-2)" }}>
        <div className="wrap split">
          <div className="split-media rv">
            <Pic
              i={img(PICKS.events, "שולחנות ערוכים לאירוע בלוצ׳נה מודיעין")}
            />
          </div>
          <div className="split-body rv">
            <span className="eyebrow">אירועים</span>
            <h2 className="h-lg">החגיגה הבאה שלכם, באיטלקית</h2>
            <p className="lead">
              ימי הולדת, ארוחות משפחתיות, אירועי חברה ובר ובת מצווה. שולחנות
              ערוכים, תפריט איטלקי כשר למהדרין וצוות שדואג לכל פרט.
            </p>
            <div className="facts">
              <div>
                <b>כשר</b>
                <span>מהדרין, בד״ץ בית יוסף</span>
              </div>
              <div>
                <b>איטלקי</b>
                <span>תפריט מותאם לאירוע</span>
              </div>
            </div>
            <div className="btns">
              <Link className="btn btn-solid" href="/events">
                לפרטים על אירועים
              </Link>
              <a className="btn btn-ghost" href={SITE.eventsPhoneHref}>
                {SITE.eventsPhone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-tight">
        <div className="wrap sec-head rv" style={{ marginBottom: 34 }}>
          <div>
            <span className="eyebrow">גלריה</span>
            <h2 className="h-lg">הצצה פנימה</h2>
          </div>
          <Link className="btn btn-ghost" href="/gallery">
            לכל התמונות
          </Link>
        </div>
        {[PICKS.strip, PICKS.strip2].map((row, r) => (
          <div
            className="strip-wrap rv"
            key={r}
            style={r ? { marginTop: 14 } : undefined}
          >
            <div className={`strip${r ? " strip-2" : ""}`}>
              {[0, 1].map((copy) =>
                row.map((n) => (
                  <figure
                    key={`${copy}-${n}`}
                    aria-hidden={copy ? true : undefined}
                  >
                    <Pic i={img(n, copy ? "" : "לוצ׳נה מודיעין")} />
                  </figure>
                )),
              )}
            </div>
          </div>
        ))}
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">מהאינסטגרם</span>
              <h2 className="h-lg">ככה זה נראה אצלנו</h2>
            </div>
            <a
              className="btn btn-ghost"
              href={SITE.instagram}
              target="_blank"
              rel="noopener"
            >
              @luciana_modiin
            </a>
          </div>
          <Reels videos={reels().slice(0, 3)} autoFirst />
        </div>
      </section>

      <Visit />

      <section className="cta-band">
        <div className="bg bg-mosaic" aria-hidden="true">
          {PICKS.ctaMosaic.map((n) => (
            <Pic key={n} i={img(n, "")} />
          ))}
        </div>
        <div className="wrap rv">
          <span className="eyebrow">Ci vediamo presto</span>
          <h2 className="h-xl" style={{ marginTop: 18 }}>
            השולחן שלכם מחכה
          </h2>
          <div className="btns">
            <a
              className="btn btn-solid"
              href={SITE.reserveUrl}
              target="_blank"
              rel="noopener"
            >
              הזמנת שולחן
            </a>
            <a
              className="btn btn-ghost"
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener"
            >
              שאלה בוואטסאפ
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
