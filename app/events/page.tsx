import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Reels from "@/components/Reels";
import Pic from "@/components/Pic";
import FeatureVideo from "@/components/FeatureVideo";
import { img, reels as allReels, video } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "אירועים",
  description:
    "אירועים בלוצ'נה מודיעין: ימי הולדת, אירועי חברה, בריתות ובר ובת מצווה, עם תפריט איטלקי כשר למהדרין בהשגחת בד״ץ בית יוסף.",
  alternates: { canonical: "/events" },
};

const TYPES = [
  {
    t: "ימי הולדת",
    d: "חוגגים עם האנשים שאוהבים, סביב שולחן איטלקי עמוס בטוב.",
  },
  { t: "אירועים משפחתיים", d: "בריתות, אירוסין, בר ובת מצווה ומפגשי משפחה." },
  { t: "אירועי חברה", d: "ארוחות צוות, הרמת כוסית וחגיגות של העבודה." },
  { t: "ערב אינטימי", d: "דייט, יום נישואין או ארוחה קטנה ומיוחדת." },
];

const STEPS = [
  {
    n: "01",
    t: "משאירים פרטים",
    d: "ממלאים את הטופס או מתקשרים, ומספרים לנו על האירוע.",
  },
  {
    n: "02",
    t: "בונים תפריט",
    d: "מתאימים יחד את המנות והכמויות לאורחים שלכם, מהפוקאצ׳ה ועד הקינוח.",
  },
  { n: "03", t: "נהנים", d: "אתם מגיעים ונהנים, ואנחנו דואגים לכל השאר." },
];

export default function EventsPage() {
  const main = video("videos/reels/reel-2.mp4");
  const reels = allReels()
    .filter((r) => !r.src.endsWith("reel-2.mp4"))
    .slice(0, 4);
  return (
    <div className="page-events">
      {main ? (
        <section className="ev-hero">
          <div className="phero-bg" aria-hidden="true">
            <Pic i={img(PICKS.eventsHero, "")} full eager />
          </div>
          <div className="wrap ev-hero-in">
            <div className="ev-hero-text">
              <span className="eyebrow">אירועים</span>
              <h1 className="h-xl">חוגגים באיטלקית</h1>
              <p className="lead">
                שולחנות ערוכים באווירה של סמטה באיטליה, תפריט איטלקי כשר למהדרין
                שמותאם לאירוע, וצוות שדואג לכל פרט.
              </p>
              <div className="btns">
                <a className="btn btn-solid" href="#lead">
                  לבדיקת תאריך
                </a>
                <a className="btn btn-ghost" href={SITE.eventsPhoneHref}>
                  אירועים: {SITE.eventsPhone}
                </a>
              </div>
            </div>
            <FeatureVideo
              src={main}
              poster={main.replace(".mp4", ".jpg")}
              label="סרטון: שולחן ערוך בלוצ׳נה מודיעין"
            />
          </div>
        </section>
      ) : (
        <PageHero
          eyebrow="אירועים"
          title="חוגגים באיטלקית"
          lead="תפריט איטלקי כשר למהדרין שמותאם לאירוע, וצוות שדואג לכל פרט."
          image={img(PICKS.eventsHero, "")}
        />
      )}

      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">האירוע שלכם</span>
            <h2 className="h-lg">ערב שמרגיש כמו איטליה</h2>
            <p className="lead">
              צמחייה חיה, תאורה חמימה ומזרקה מרשימה במרכז המסעדה. בלוצ׳נה נערוך
              לכם את השולחנות, נבנה איתכם תפריט מהמטבח האיטלקי שלנו, ונדאג
              שהאורחים שלכם ירגישו בבית. הכל כשר למהדרין בהשגחת בד״ץ בית יוסף.
            </p>
            <div className="btns">
              <a className="btn btn-solid" href="#lead">
                לבדיקת תאריך
              </a>
              <a className="btn btn-ghost" href={SITE.eventsPhoneHref}>
                {SITE.eventsContact}, אירועים: {SITE.eventsPhone}
              </a>
            </div>
          </div>
          <div className="split-media rv">
            <Pic
              i={img(PICKS.events, "שולחנות ערוכים לאירוע בלוצ׳נה מודיעין")}
            />
          </div>
        </div>
      </section>

      <section className="sec-tight">
        <div className="wrap">
          <div className="rv" style={{ marginBottom: 40 }}>
            <span className="eyebrow">למה חוגגים אצלנו</span>
            <h2 className="h-lg" style={{ marginTop: 16 }}>
              אירוע לכל סיבה
            </h2>
          </div>
          <div className="event-types">
            {TYPES.map((x) => (
              <div className="rv" key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {reels.length > 0 && (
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
                עוד באינסטגרם
              </a>
            </div>
            <div className="rv">
              <Reels videos={reels} autoFirst />
            </div>
          </div>
        </section>
      )}

      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">המקום</span>
              <h2 className="h-lg">שולחנות שמחכים לחגיגה</h2>
            </div>
            <a className="btn btn-ghost" href="/gallery">
              לגלריה המלאה
            </a>
          </div>
          <div className="ev-mosaic">
            {PICKS.eventPlace.map((n, i) => (
              <figure
                className="rv"
                key={n}
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              >
                <Pic i={img(n, "חלל המסעדה בלוצ׳נה מודיעין")} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tight" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div className="rv" style={{ marginBottom: 40 }}>
            <span className="eyebrow">איך זה עובד</span>
            <h2 className="h-lg" style={{ marginTop: 16 }}>
              שלושה צעדים לאירוע מושלם
            </h2>
          </div>
          <div className="event-types three">
            {STEPS.map((s) => (
              <div className="rv" key={s.n}>
                <span className="story-num">{s.n}</span>
                <h3 style={{ marginTop: 10 }}>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="lead" style={{ scrollMarginTop: 80 }}>
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">בואו נדבר</span>
            <h2 className="h-lg">מתכננים אירוע?</h2>
            <p className="lead">
              השאירו פרטים ונחזור אליכם עם הצעה מותאמת. אפשר גם להתקשר ישירות ל
              {SITE.eventsContact}, אחראי האירועים.
            </p>
            <p>
              <a className="gold" href={SITE.eventsPhoneHref}>
                {SITE.eventsPhone}
              </a>
            </p>
          </div>
          <div className="rv">
            <LeadForm kind="event" />
          </div>
        </div>
      </section>
    </div>
  );
}
