import type { Metadata } from "next";
import { FlaskConical } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { SHIPPING, BUNDLE_OFFER } from "@/lib/config";
import { missingSpecs } from "@/data/specs";
import { analyze } from "@/lib/pricing";
import { eur } from "@/lib/format";

export const metadata: Metadata = { title: "Administration (démo)", robots: { index: false, follow: false } };

/**
 * ⚠️ PAGE DE DÉMONSTRATION EN LECTURE SEULE, NON PROTÉGÉE.
 * Avant la mise en ligne : la protéger par authentification ou la supprimer.
 * Données lues depuis src/data/products.ts ; la gestion réelle (produits, stocks, commandes, clients)
 * se branchera via src/lib/services.ts sur votre backend.
 */
export default function Admin() {
  return (
    <div className="container-cz py-10">
      <h1 className="text-3xl font-bold">Administration</h1>
      <p className="mt-3 flex gap-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-900"><FlaskConical className="h-4 w-4 shrink-0" />Lecture seule, données de démonstration, non connectée à un backend. À protéger ou supprimer avant publication.</p>
      <h2 className="mt-8 text-xl font-bold">Frais de livraison & promotions (config)</h2>
      <ul className="mt-2 text-sm">{Object.values(SHIPPING).map((s) => <li key={s.id}>{s.label} — {eur(s.price)} — {s.enabled ? "activée" : "désactivée"}</li>)}<li>Remise lot : {BUNDLE_OFFER.active ? BUNDLE_OFFER.label : "désactivée"}</li></ul>
      <h2 className="mt-8 text-xl font-bold">Produits & rentabilité indicative</h2>
      <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm">
        <thead><tr className="border-b text-neutral-500"><th className="py-2">Produit</th><th>Coût (indic.)</th><th>Prix TTC</th><th>Marge brute</th><th>Infos manquantes</th><th>Stock</th></tr></thead>
        <tbody>{PRODUCTS.map((p) => { const m = p.costUSD !== null && p.priceTTC !== null ? analyze(p.costUSD, p.priceTTC) : null;
          return <tr key={p.id} className="border-b"><td className="py-2">{p.name}</td><td>{m ? eur(m.costEur) : "À vérifier"}</td><td>{p.priceTTC !== null ? eur(p.priceTTC) : "À définir"}</td><td>{m ? eur(m.grossMargin) : "–"}</td><td className="text-amber-700">{missingSpecs(p.slug).join(", ") || "—"}</td><td className="text-neutral-400">non géré</td></tr>; })}</tbody>
      </table></div>
    </div>
  );
}
