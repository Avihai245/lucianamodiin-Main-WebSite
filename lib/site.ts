export const SITE = {
  name: "לוצ'נה מודיעין",
  tagline: "מסעדה איטלקית כשרה בלב מודיעין",
  url: "https://site.lucianamodiin.co.il",
  phone: "08-690-1111",
  phoneHref: "tel:086901111",
  whatsapp: "052-4933979",
  whatsappHref: "https://api.whatsapp.com/send?phone=972524933979",
  eventsPhone: "051-5353-021",
  eventsPhoneHref: "tel:0515353021",
  eventsContact: "רן",
  email: "lucimodiin@gmail.com",
  privacyEmail: "lucimodiin@gmail.com",
  address: "שד׳ המלאכות 1, מודיעין-מכבים-רעות",
  addressShort: "שד׳ המלאכות 1, ישפרו סנטר",
  kosher: "כשרות בד״ץ בית יוסף (מהדרין) · רבנות מודיעין",
  reserveUrl:
    "https://tabitisrael.co.il/%D7%94%D7%96%D7%9E%D7%A0%D7%AA-%D7%9E%D7%A7%D7%95%D7%9D/create-reservation?step=search&orgId=5d89d1534a72641661a29544&locale=he-IL&source=website&type=future_reservation",
  giftCardUrl: "https://valuecard.co.il/GiftCards/Luciana#Welcome",
  wazeUrl:
    "https://waze.com/ul?q=%D7%A9%D7%93%D7%A8%D7%95%D7%AA%20%D7%94%D7%9E%D7%9C%D7%90%D7%9B%D7%95%D7%AA%201%2C%20%D7%9E%D7%95%D7%93%D7%99%D7%A2%D7%99%D7%9F&navigate=yes",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=%D7%9C%D7%95%D7%A6%27%D7%A0%D7%94%2C%20%D7%A9%D7%93%D7%A8%D7%95%D7%AA%20%D7%94%D7%9E%D7%9C%D7%90%D7%9B%D7%95%D7%AA%201%2C%20%D7%9E%D7%95%D7%93%D7%99%D7%A2%D7%99%D7%9F",
  mapEmbed:
    "https://maps.google.com/maps?q=%D7%A9%D7%93%D7%A8%D7%95%D7%AA%20%D7%94%D7%9E%D7%9C%D7%90%D7%9B%D7%95%D7%AA%201%2C%20%D7%9E%D7%95%D7%93%D7%99%D7%A2%D7%99%D7%9F&z=16&output=embed",
  instagram: "https://www.instagram.com/luciana_modiin/",
  facebook: "https://www.facebook.com/Lucianamodiin/",
  tiktok: "https://www.tiktok.com/@lucianamodiin",
  credit: {
    text: "האתר פותח ע״י חברת SABATIER GROUP Digital Solutions",
    href: "https://www.instagram.com/sabatier_group_ai_marketing",
  },
};

export const HOURS: { day: string; time: string; note?: string }[] = [
  { day: "ראשון עד רביעי", time: "12:00 - 23:00" },
  { day: "חמישי", time: "12:00 - 23:30" },
  { day: "שישי", time: "10:00 - 13:00", note: "בשעון קיץ עד 14:00" },
  { day: "מוצאי שבת", time: "עד 00:00", note: "כ-45 דקות מצאת השבת" },
];

export const NAV = [
  { href: "/", label: "בית" },
  { href: "/menu", label: "תפריט" },
  { href: "/events", label: "אירועים" },
  { href: "/gallery", label: "גלריה" },
  { href: "/about", label: "אודות" },
  { href: "/reviews", label: "חוות דעת" },
  { href: "/gift-card", label: "גיפט קארד" },
  { href: "/contact", label: "צור קשר" },
];

/** A short line from a published review (Arutz 7, Luciana Modiin). Keep it short and attributed. */
export const REVIEW = {
  quote: "המסעדה מעוצבת יפה, עם הרבה עלים ירוקים ובמרכז המסעדה ישנה מזרקה יפה",
  source: "ערוץ 7, ביקורת על לוצ׳נה מודיעין",
  url: "https://www.inn.co.il/news/543184",
};
