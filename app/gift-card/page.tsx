import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Pic from "@/components/Pic";
import { img } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "גיפט קארד",
  description:
    "גיפט קארד של לוצ'נה מודיעין: מתנה של ערב איטלקי כשר למהדרין. רכישה אונליין.",
  alternates: { canonical: "/gift-card" },
};

export default function GiftCardPage() {
  return (
    <>
      <PageHero
        eyebrow="גיפט קארד"
        title="מתנה בטעם של איטליה"
        lead="ערב בלוצ׳נה, לאנשים שאתם אוהבים."
        image={img(PICKS.giftHero, "")}
      />
      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">Regalo</span>
            <h2 className="h-lg">כרטיס מתנה של לוצ׳נה</h2>
            <p className="lead">
              ליום הולדת, לחג, לצוות בעבודה או סתם כי מגיע. כרטיס המתנה של
              לוצ׳נה נרכש אונליין, ומממשים אותו בארוחה במסעדה.
            </p>
            <div className="btns">
              <a
                className="btn btn-solid"
                href={SITE.giftCardUrl}
                target="_blank"
                rel="noopener"
              >
                לרכישת גיפט קארד
              </a>
              <Link className="btn btn-ghost" href="/menu">
                לתפריט
              </Link>
            </div>
            <p style={{ marginTop: 20, color: "var(--muted)", fontSize: 14 }}>
              הרכישה מתבצעת באתר ValueCard. לשאלות על כרטיס קיים:{" "}
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </p>
          </div>
          <div className="split-media rv">
            <Pic i={img("page-about-3", "שולחן ערוך במנות של לוצ׳נה")} />
          </div>
        </div>
      </section>
    </>
  );
}
