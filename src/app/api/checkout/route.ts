import { NextResponse } from "next/server";
import { computeTotals, MAX_QTY, type CartLine } from "@/lib/cart-math";
import { getProduct } from "@/data/products";
import { SHIPPING, SITE, type ShippingMethodId } from "@/lib/config";

/**
 * Création d'une session Stripe Checkout.
 * Sécurité : les prix viennent UNIQUEMENT du catalogue serveur (jamais du navigateur).
 * Sans STRIPE_SECRET_KEY : erreur claire, aucun paiement fictif.
 * ⚠️ Non testé contre l'API Stripe réelle : à valider en mode test avant la mise en ligne.
 */
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json({ error: "Le paiement en ligne n'est pas encore activé sur ce site. Aucun montant n'a été débité." }, { status: 501 });
  }

  let body: { lines?: CartLine[]; method?: ShippingMethodId; address?: { email?: string; fullName?: string } };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Requête invalide." }, { status: 400 }); }

  const method: ShippingMethodId = body.method && SHIPPING[body.method]?.enabled ? body.method : "standard";
  const lines = (body.lines ?? []).filter((l) => {
    const p = getProduct(l.slug);
    return p && p.priceTTC !== null && Number.isInteger(l.qty) && l.qty >= 1 && l.qty <= MAX_QTY;
  });
  if (lines.length === 0) return NextResponse.json({ error: "Panier vide ou invalide." }, { status: 400 });

  const totals = computeTotals(lines, method);
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", `${SITE.url}/confirmation?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${SITE.url}/paiement`);
  params.set("locale", "fr");
  if (body.address?.email) params.set("customer_email", body.address.email);
  params.set("shipping_address_collection[allowed_countries][0]", "FR");

  lines.forEach((l, i) => {
    const p = getProduct(l.slug)!;
    params.set(`line_items[${i}][quantity]`, String(l.qty));
    params.set(`line_items[${i}][price_data][currency]`, "eur");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(p.priceTTC! * 100)));
    params.set(`line_items[${i}][price_data][product_data][name]`, p.name);
  });
  if (totals.shipping > 0) {
    const i = lines.length;
    params.set(`line_items[${i}][quantity]`, "1");
    params.set(`line_items[${i}][price_data][currency]`, "eur");
    params.set(`line_items[${i}][price_data][unit_amount]`, String(Math.round(totals.shipping * 100)));
    params.set(`line_items[${i}][price_data][product_data][name]`, SHIPPING[method].label);
  }

  const auth = { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" };
  try {
    if (totals.discount > 0) {
      const c = await fetch("https://api.stripe.com/v1/coupons", {
        method: "POST", headers: auth,
        body: new URLSearchParams({ amount_off: String(Math.round(totals.discount * 100)), currency: "eur", duration: "once", name: "Remise panier" }),
      });
      const coupon = await c.json();
      if (!c.ok) throw new Error(coupon?.error?.message ?? "coupon");
      params.set("discounts[0][coupon]", coupon.id);
    }
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: auth, body: params });
    const session = await res.json();
    if (!res.ok || !session.url) throw new Error(session?.error?.message ?? "session");
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json({ error: "Le paiement n'a pas pu être initialisé. Aucun montant n'a été débité." }, { status: 502 });
  }
}
