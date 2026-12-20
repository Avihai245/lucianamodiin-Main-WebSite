import type { Metadata, Viewport } from "next";
import "@fontsource/heebo/300.css";
import "@fontsource/heebo/400.css";
import "@fontsource/heebo/500.css";
import "@fontsource/frank-ruhl-libre/hebrew-500.css";
import "@fontsource/frank-ruhl-libre/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import A11yWidget from "@/components/A11yWidget";
import Effects from "@/components/Effects";
import { SITE } from "@/lib/site";
import { img } from "@/lib/media";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "לוצ'נה מודיעין | מסעדה איטלקית כשרה למהדרין",
    template: "%s | לוצ'נה מודיעין",
  },
  description:
    "לוצ'נה מודיעין, מסעדה איטלקית כשרה למהדרין בהשגחת בד״ץ בית יוסף. פסטות טריות, פיצות מהטאבון וריזוטו עשיר. שד׳ המלאכות 1, מודיעין.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: SITE.name,
    images: ["/videos/hero-desktop.jpg"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#110b0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  servesCuisine: ["Italian", "Kosher", "Dairy"],
  telephone: "+972-8-690-1111",
  url: SITE.url,
  menu: SITE.url + "/menu",
  acceptsReservations: SITE.reserveUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "שדרות המלאכות 1",
    addressLocality: "מודיעין-מכבים-רעות",
    addressCountry: "IL",
  },
  sameAs: [SITE.instagram, SITE.facebook, SITE.tiktok],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const logo = img("logo", "לוצ'נה מודיעין");
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip" href="#main">
          דלג לתוכן
        </a>
        <Header logo={logo?.src ?? null} />
        <main id="main">{children}</main>
        <Footer />
        <Effects />
        <CookieBanner />
        <A11yWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
