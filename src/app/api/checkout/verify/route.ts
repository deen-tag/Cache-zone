import { NextResponse } from "next/server";

/** Vérifie auprès de Stripe (serveur à serveur) qu'une session est réellement payée. */
export async function GET(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const id = new URL(req.url).searchParams.get("session_id");
  if (!key || !id || !/^cs_[A-Za-z0-9_]+$/.test(id)) return NextResponse.json({ paid: false }, { status: 400 });
  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, { headers: { Authorization: `Bearer ${key}` } });
    if (!res.ok) return NextResponse.json({ paid: false }, { status: 404 });
    const s = await res.json();
    return NextResponse.json({ paid: s.payment_status === "paid" });
  } catch {
    return NextResponse.json({ paid: false }, { status: 502 });
  }
}
