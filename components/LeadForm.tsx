"use client";
import Link from "next/link";
import { useState } from "react";

type Props = { kind: "event" | "contact"; title?: string };

const EVENT_TYPES = ["יום הולדת", "אירוע חברה", "ברית", "בר/ת מצווה", "אחר"];

export default function LeadForm({ kind, title }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = Object.fromEntries(new FormData(f).entries()) as Record<
      string,
      string
    >;
    const phone = (data.phone || "").replace(/[^\d+]/g, "");
    f.querySelectorAll("[aria-invalid]").forEach((x) =>
      x.removeAttribute("aria-invalid"),
    );
    if (!data.name?.trim()) {
      f.elements.namedItem("name") &&
        (f.elements.namedItem("name") as HTMLInputElement).setAttribute(
          "aria-invalid",
          "true",
        );
      return setErr("נא למלא שם מלא");
    }
    if (phone.length < 9) {
      (f.elements.namedItem("phone") as HTMLInputElement).setAttribute(
        "aria-invalid",
        "true",
      );
      return setErr("נא למלא מספר טלפון תקין");
    }
    if (!data.consent) return setErr("נא לאשר את מדיניות הפרטיות");
    setErr("");
    setState("sending");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, page: location.pathname }),
      });
      if (!r.ok) throw new Error();
      setState("done");
    } catch {
      setState("idle");
      setErr("משהו השתבש בשליחה. אפשר לנסות שוב או להתקשר אלינו.");
    }
  }

  if (state === "done")
    return (
      <div className="form-card form-done" role="status">
        <h3>תודה, קיבלנו!</h3>
        <p className="lead" style={{ margin: "0 auto" }}>
          נחזור אליכם בהקדם.
        </p>
      </div>
    );

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      {title && (
        <h3 className="h-md" style={{ marginBottom: 24 }}>
          {title}
        </h3>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor={`${kind}-name`}>שם מלא *</label>
          <input id={`${kind}-name`} name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor={`${kind}-phone`}>טלפון *</label>
          <input
            id={`${kind}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            dir="ltr"
            style={{ textAlign: "right" }}
          />
        </div>
        <div className="field full">
          <label htmlFor={`${kind}-email`}>אימייל</label>
          <input
            id={`${kind}-email`}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            style={{ textAlign: "right" }}
          />
        </div>
        {kind === "event" && (
          <>
            <div className="field">
              <label htmlFor="event-type">סוג האירוע</label>
              <select id="event-type" name="eventType" defaultValue="">
                <option value="" disabled>
                  בחירה
                </option>
                {EVENT_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="event-guests">מספר אורחים</label>
              <input
                id="event-guests"
                name="guests"
                type="number"
                min={1}
                max={200}
                inputMode="numeric"
              />
            </div>
            <div className="field full">
              <label htmlFor="event-date">תאריך מבוקש</label>
              <input id="event-date" name="date" type="date" />
            </div>
          </>
        )}
        {kind === "contact" && (
          <div className="field full">
            <label htmlFor={`${kind}-msg`}>הודעה</label>
            <textarea id={`${kind}-msg`} name="message" />
          </div>
        )}
        <label className="check full">
          <input type="checkbox" name="consent" value="yes" required />
          <span>
            אני מאשר/ת את <Link href="/privacy">מדיניות הפרטיות</Link>
          </span>
        </label>
        <div
          className="full"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap",
          }}
        >
          <button
            className="btn btn-solid"
            type="submit"
            disabled={state === "sending"}
          >
            {state === "sending" ? "שולח..." : "שליחה"}
          </button>
          <p
            className={`form-msg${err ? " err" : ""}`}
            role="alert"
            aria-live="polite"
          >
            {err}
          </p>
        </div>
      </div>
    </form>
  );
}
