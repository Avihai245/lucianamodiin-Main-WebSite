import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FeatureVideo from "@/components/FeatureVideo";
import Visit from "@/components/Visit";
import { img, video } from "@/lib/media";
import { PICKS } from "@/lib/picks";

export const metadata: Metadata = {
  title: "אודות",
  description:
    "לוצ'נה מודיעין: איטליה אמיתית עם כשרות למהדרין. מסעדה איטלקית בהשגחת בד״ץ בית יוסף, בהשראת הסניף הירושלמי האהוב.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const film = video("videos/reels/reel-1.mp4");
  return (
    <>
      <PageHero
        eyebrow="אודות"
        title="איטליה אמיתית, כשרות למהדרין"
        lead="מסעדה איטלקית בלב מודיעין, בהשגחת בד״ץ בית יוסף."
        mosaic={PICKS.aboutMosaic.map((n) => img(n, ""))}
      />
      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">איך הכל התחיל</span>
            <h2 className="h-lg">מירושלים אל מודיעין</h2>
            <p className="lead">
              לוצ׳נה נולדה בעקבות הצלחתו של הסניף הירושלמי האהוב והחזון להקים
              מסעדה איטלקית שמציעה גם כשרות למהדרין וגם טעמים איטלקיים אותנטיים,
              ללא פשרות.
            </p>
            <p className="lead">
              אנו מאמינים שכשרות ואיכות הולכות יד ביד, ולכן כל חומר גלם נבחר
              בקפידה, וכל מנה מוכנה בתשומת לב לפרטים ולטעמים המקוריים של המטבח
              האיטלקי.
            </p>
          </div>
          <div className="rv">
            {film && (
              <FeatureVideo
                src={film}
                poster={film.replace(".mp4", ".jpg")}
                label="סרטון מהמטבח של לוצ׳נה"
              />
            )}
          </div>
        </div>
      </section>
      <section className="sec-tight" style={{ background: "var(--bg-2)" }}>
        <div className="wrap rv" style={{ maxWidth: 900, textAlign: "center" }}>
          <span className="eyebrow">האווירה</span>
          <p
            className="h-md"
            style={{
              marginTop: 22,
              lineHeight: 1.45,
              fontFamily: "var(--display)",
            }}
          >
            לצד התפריט המוקפד, תיהנו מאווירה ייחודית הכוללת צמחייה חיה, תאורה
            חמימה ומזרקה מרשימה, עם שירות אישי ומזמין שגורם לכל אורח להרגיש
            בבית.
          </p>
          <p className="lead" style={{ margin: "26px auto 0" }}>
            כל זאת בשילוב כשרות למהדרין בהשגחת בד״ץ בית יוסף, לחוויה קולינרית
            יוצאת דופן בלב מודיעין.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              marginTop: 34,
              flexWrap: "wrap",
            }}
          >
            <Link className="btn btn-solid" href="/menu">
              לתפריט
            </Link>
            <Link className="btn btn-ghost" href="/events">
              אירועים
            </Link>
          </div>
        </div>
      </section>
      <Visit />
    </>
  );
}
