import type { Metadata } from "next";
import Link from "next/link";
import { Percent, Truck } from "lucide-react";
import { BUNDLE_OFFER, FREE_SHIPPING_THRESHOLD } from "@/lib/config";
import { eur } from "@/lib/format";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Promotions", description: "Les offres en cours chez CacheZone, appliquées automatiquement au panier.", alternates: { canonical: "/promotions" } };

export default function Promotions() {
  return (
    <>
      <PageHero title="Promotions" subtitle="Des offres réelles, appliquées automatiquement dans votre panier." />
      <div className="container-cz grid max-w-4xl gap-5 py-10 sm:grid-cols-2">
        {BUNDLE_OFFER.active && (
          <div className="card p-6"><Percent className="h-8 w-8 text-violet" /><h2 className="mt-3 text-xl font-bold">{BUNDLE_OFFER.label}</h2>
            <p className="mt-2 text-sm text-neutral-600">Ajoutez {BUNDLE_OFFER.minUnits} articles ou plus : {BUNDLE_OFFER.percent} % de remise sur le sous-total, sans code.</p>
            <Link href="/boutique" className="btn-primary mt-4">Composer mon lot</Link></div>
        )}
        {FREE_SHIPPING_THRESHOLD !== null && (
          <div className="card p-6"><Truck className="h-8 w-8 text-violet" /><h2 className="mt-3 text-xl font-bold">Livraison offerte dès {eur(FREE_SHIPPING_THRESHOLD)}</h2></div>
        )}
        {!BUNDLE_OFFER.active && FREE_SHIPPING_THRESHOLD === null && <p>Aucune promotion en cours.</p>}
      </div>
      <p className="container-cz pb-10 text-xs text-neutral-500">Pas de prix « barrés » artificiels : les prix affichés sont les prix réellement pratiqués.</p>
    </>
  );
}
