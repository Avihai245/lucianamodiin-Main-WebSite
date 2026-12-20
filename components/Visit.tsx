import { HOURS, SITE } from "@/lib/site";
import { IconPin, IconPhone } from "./Icons";

export default function Visit() {
  return (
    <section className="sec" id="visit">
      <div className="wrap">
        <div className="rv" style={{ marginBottom: 50 }}>
          <span className="eyebrow">ביקור</span>
          <h2 className="h-lg" style={{ marginTop: 16 }}>
            מחכים לכם במודיעין
          </h2>
        </div>
        <div className="visit">
          <div className="rv">
            <h3>שעות פתיחה</h3>
            <ul className="hours">
              {HOURS.map((h) => (
                <li key={h.day}>
                  <span>
                    {h.day}
                    {h.note && <small>{h.note}</small>}
                  </span>
                  <b>{h.time}</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="rv">
            <h3>איך מגיעים</h3>
            <p className="lead" style={{ fontSize: 18 }}>
              {SITE.address}
              <br />
              ישפרו סנטר
            </p>
            <div className="links">
              <a
                className="btn btn-ghost btn-sm"
                href={SITE.wazeUrl}
                target="_blank"
                rel="noopener"
              >
                <IconPin size={17} /> ניווט ב-Waze
              </a>
              <a
                className="btn btn-ghost btn-sm"
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener"
              >
                <IconPin size={17} /> Google Maps
              </a>
              <a className="btn btn-ghost btn-sm" href={SITE.phoneHref}>
                <IconPhone size={17} /> {SITE.phone}
              </a>
            </div>
          </div>
          <div className="rv">
            <iframe
              className="map"
              src={SITE.mapEmbed}
              title="מפה: לוצ׳נה, שד׳ המלאכות 1 מודיעין"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
