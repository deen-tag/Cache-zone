import { BUNDLE_OFFER, FREE_SHIPPING_THRESHOLD, SHIPPING, type ShippingMethodId } from "./config";
import { getProduct } from "@/data/products";

export interface CartLine { slug: string; qty: number }

export interface Totals {
  units: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export const MAX_QTY = 10;

/** Utilisé côté navigateur (affichage) ET côté serveur (recalcul avant paiement). */
export function computeTotals(lines: CartLine[], method: ShippingMethodId = "standard"): Totals {
  let units = 0;
  let subtotal = 0;
  for (const l of lines) {
    const p = getProduct(l.slug);
    if (!p || p.priceTTC === null) continue;
    units += l.qty;
    subtotal += p.priceTTC * l.qty;
  }
  const discount =
    BUNDLE_OFFER.active && units >= BUNDLE_OFFER.minUnits
      ? Math.round(subtotal * BUNDLE_OFFER.percent) / 100
      : 0;
  const after = subtotal - discount;
  const free = FREE_SHIPPING_THRESHOLD !== null && after >= FREE_SHIPPING_THRESHOLD;
  const shipping = units === 0 || free ? 0 : SHIPPING[method].price;
  return { units, subtotal, discount, shipping, total: after + shipping };
}
