import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Visit from "@/components/Visit";
import { img } from "@/lib/media";
import { PICKS } from "@/lib/picks";
import { SITE } from "@/lib/site";
import { IconPhone, IconWhatsapp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "צור קשר",
  description:
    "צרו קשר עם לוצ'נה מודיעין: טלפון 08-690-1111, וואטסאפ, הזמנת שולחן אונליין. שד׳ המלאכות 1, מודיעין.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="צור קשר"
        title="דברו איתנו"
        lead="הזמנת שולחן, אירוע או כל שאלה. אנחנו כאן."
        image={img(PICKS.contactHero, "")}
        video={{
          src: "/videos/hero-desktop.mp4",
          poster: "/videos/hero-desktop.jpg",
        }}
      />
      <section className="sec">
        <div className="wrap split">
          <div className="split-body rv">
            <span className="eyebrow">בדרך הקצרה</span>
            <h2 className="h-md">הזמנות ויצירת קשר</h2>
            <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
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
                href={SITE.giftCardUrl}
                target="_blank"
                rel="noopener"
              >
                גיפט קארד לוצ׳נה
              </a>
              <a className="btn btn-ghost" href={SITE.phoneHref}>
                <IconPhone size={17} /> {SITE.phone}
              </a>
              <a
                className="btn btn-ghost"
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener"
              >
                <IconWhatsapp size={18} /> וואטסאפ {SITE.whatsapp}
              </a>
              <a className="btn btn-ghost" href={SITE.eventsPhoneHref}>
                אירועים: {SITE.eventsContact} {SITE.eventsPhone}
              </a>
              <a className="btn btn-ghost" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </div>
          </div>
          <div className="rv">
            <LeadForm kind="contact" title="השאירו הודעה" />
          </div>
        </div>
      </section>
      <Visit />
    </>
  );
}
