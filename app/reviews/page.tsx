import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reels from "@/components/Reels";
import { img, reels } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { REVIEW, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "חוות דעת",
  description:
    "מה כותבים על לוצ'נה מודיעין: ביקורות, חוות דעת של אורחים וסרטונים מהמסעדה.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="חוות דעת"
        title="מה אומרים עלינו"
        lead="ביקורות, אורחים וסרטונים מהשולחנות שלנו."
        image={img(PICKS.reviewsHero, "")}
      />
      <section className="sec">
        <div className="wrap">
          <figure className="quote rv">
            <span className="eyebrow">בעיתונות</span>
            <blockquote>{REVIEW.quote}</blockquote>
            <figcaption>
              <a href={REVIEW.url} target="_blank" rel="noopener">
                לביקורת המלאה: {REVIEW.source}
              </a>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="sec-tight" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">האורחים שלנו</span>
              <h2 className="h-lg">ביקרתם? ספרו לנו</h2>
            </div>
          </div>
          <p className="lead rv">
            חוות הדעת שלכם עוזרות לנו להשתפר ועוזרות לאורחים הבאים לבחור. אפשר
            לכתוב ביקורת בגוגל, לתייג אותנו באינסטגרם או לשלוח לנו הודעה.
          </p>
          <div className="btns rv" style={{ marginTop: 30 }}>
            <a
              className="btn btn-solid"
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener"
            >
              כתיבת ביקורת בגוגל
            </a>
            <a
              className="btn btn-ghost"
              href={SITE.instagram}
              target="_blank"
              rel="noopener"
            >
              @luciana_modiin
            </a>
            <a
              className="btn btn-ghost"
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener"
            >
              הודעה בוואטסאפ
            </a>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">מהאינסטגרם</span>
              <h2 className="h-lg">ככה זה נראה אצלנו</h2>
            </div>
          </div>
          <Reels videos={reels().slice(3, 6)} autoFirst />
        </div>
      </section>
    </>
  );
}
