import Link from "next/link";
import { HOURS, NAV, SITE } from "@/lib/site";
import { IconFacebook, IconInstagram, IconTiktok, IconWhatsapp } from "./Icons";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <img
              src="/images/full/logo.webp"
              alt="לוצ׳נה, Italian House"
              width={164}
              height={64}
              loading="lazy"
            />
            <p style={{ marginTop: 18, maxWidth: "34ch" }}>
              מסעדה איטלקית בלב מודיעין. {SITE.kosher}.
            </p>
            <div className="social">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener"
                aria-label="אינסטגרם"
              >
                <IconInstagram />
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener"
                aria-label="פייסבוק"
              >
                <IconFacebook />
              </a>
              <a
                href={SITE.tiktok}
                target="_blank"
                rel="noopener"
                aria-label="טיקטוק"
              >
                <IconTiktok />
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener"
                aria-label="וואטסאפ"
              >
                <IconWhatsapp size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4>ניווט</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>שעות פתיחה</h4>
            <ul>
              {HOURS.map((h) => (
                <li key={h.day}>
                  {h.day}: <span dir="ltr">{h.time}</span>
                  {h.note && (
                    <small style={{ display: "block", opacity: 0.8 }}>
                      {h.note}
                    </small>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>יצירת קשר</h4>
            <ul>
              <li>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener">
                  {SITE.address}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener">
                  וואטסאפ: {SITE.whatsapp}
                </a>
              </li>
              <li>
                <a href={SITE.eventsPhoneHref}>
                  אירועים: {SITE.eventsContact} {SITE.eventsPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name}. כל הזכויות שמורות.
          </span>
          <nav aria-label="מידע משפטי">
            <Link href="/privacy">מדיניות פרטיות</Link>
            <Link href="/accessibility">הצהרת נגישות</Link>
            <CookieSettingsButton />
          </nav>
          <a href={SITE.credit.href} target="_blank" rel="noopener">
            {SITE.credit.text}
          </a>
        </div>
      </div>
    </footer>
  );
}
