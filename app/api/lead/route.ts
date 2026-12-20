import { NextResponse } from "next/server";

const WEBHOOK =
  process.env.LEAD_WEBHOOK_URL ||
  "https://services.leadconnectorhq.com/hooks/3UucQxJn9vkIchtf67Gw/webhook-trigger/7kMomBtGdFmFDbwWMJ8C";

const clean = (v: unknown, max = 1000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 30);
  if (!name || phone.replace(/\D/g, "").length < 9 || b.consent !== "yes") {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const [firstName, ...rest] = name.split(/\s+/);
  const payload = {
    source: "lucianamodiin.co.il",
    form: b.kind === "event" ? "אירועים" : "צור קשר",
    page: clean(b.page, 200),
    full_name: name,
    first_name: firstName,
    last_name: rest.join(" "),
    phone,
    email: clean(b.email, 160),
    event_type: clean(b.eventType, 60),
    guests: clean(b.guests, 10),
    event_date: clean(b.date, 20),
    message: clean(b.message, 2000),
    privacy_consent: true,
    submitted_at: new Date().toISOString(),
  };
  try {
    const r = await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
