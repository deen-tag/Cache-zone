"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Tag } from "lucide-react";
import { useStore } from "@/lib/store";
import { getProduct } from "@/data/products";
import { computeTotals } from "@/lib/cart-math";
import { BUNDLE_OFFER, FREE_SHIPPING_THRESHOLD, SHIPPING } from "@/lib/config";
import { eur } from "@/lib/format";
import { ProductVisual } from "@/components/ProductVisual";

export default function Panier() {
  const { lines, setQty, remove, ready, clear } = useStore();
  const t = computeTotals(lines, "standard");

  if (!ready) return <div className="container-cz py-16"><div className="h-64 animate-pulse rounded-2xl bg-mist" aria-busy="true" /></div>;

  if (lines.length === 0)
    return (
      <div className="container-cz grid place-items-center gap-4 py-24 text-center">
        <ShoppingBag className="h-14 w-14 text-violet" />
        <h1 className="text-2xl font-bold">Votre panier est vide</h1>
        <Link href="/boutique" className="btn-primary">Découvrir la boutique</Link>
      </div>
    );

  const missingForBundle = BUNDLE_OFFER.active ? Math.max(0, BUNDLE_OFFER.minUnits - t.units) : 0;

  return (
    <div className="container-cz py-10">
      <div className="flex items-end justify-between"><h1 className="text-3xl font-bold">Votre panier</h1>
        <button onClick={clear} className="text-sm text-neutral-500 hover:text-red-600">Vider le panier</button></div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-4">
          {lines.map((l) => {
            const p = getProduct(l.slug)!;
            return (
              <li key={l.slug} className="card flex gap-4 p-3 sm:p-4">
                <Link href={`/produit/${p.slug}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl"><ProductVisual product={p} /></Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <Link href={`/produit/${p.slug}`} className="font-semibold hover:text-violet">{p.name}</Link>
                    <button onClick={() => remove(p.slug)} aria-label={`Retirer ${p.name}`} className="text-neutral-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-neutral-300" role="group" aria-label="Quantité">
                      <button onClick={() => setQty(p.slug, l.qty - 1)} disabled={l.qty <= 1} aria-label="Diminuer" className="grid h-9 w-9 place-items-center disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                      <span className="w-7 text-center text-sm font-semibold">{l.qty}</span>
                      <button onClick={() => setQty(p.slug, l.qty + 1)} aria-label="Augmenter" className="grid h-9 w-9 place-items-center"><Plus className="h-4 w-4" /></button>
                    </div>
                    <p className="font-bold">{eur(p.priceTTC! * l.qty)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Récapitulatif</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Sous-total</dt><dd>{eur(t.subtotal)}</dd></div>
            {t.discount > 0 && <div className="flex justify-between text-violet"><dt>Remise {BUNDLE_OFFER.percent} % (3 articles et +)</dt><dd>-{eur(t.discount)}</dd></div>}
            <div className="flex justify-between"><dt>Livraison ({SHIPPING.standard.label.toLowerCase()})</dt><dd>{t.shipping === 0 ? "Offerte" : eur(t.shipping)}</dd></div>
            <div className="flex justify-between border-t pt-3 text-lg font-bold"><dt>Total TTC</dt><dd>{eur(t.total)}</dd></div>
          </dl>
          {missingForBundle > 0 && <p className="mt-3 flex gap-2 rounded-lg bg-mist p-3 text-xs"><Tag className="h-4 w-4 shrink-0 text-violet" />Plus que {missingForBundle} article{missingForBundle > 1 ? "s" : ""} pour -{BUNDLE_OFFER.percent} %.</p>}
          {FREE_SHIPPING_THRESHOLD !== null && <p className="mt-2 text-xs text-neutral-600">Livraison offerte dès {eur(FREE_SHIPPING_THRESHOLD)}.</p>}
          <p className="mt-3 text-xs text-neutral-500">Le mode de livraison (et son tarif exact) se choisit à l'étape suivante.</p>
          <Link href="/paiement" className="btn-primary mt-5 w-full">Passer la commande</Link>
          <Link href="/boutique" className="mt-3 block text-center text-sm text-neutral-600 hover:text-violet">← Continuer mes achats</Link>
        </aside>
      </div>
    </div>
  );
}
