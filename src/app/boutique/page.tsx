import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Boutique – tous nos objets avec cachette",
  description: "Parcourez les 20 objets CacheZone : livres, horloges, coffres, accessoires. Filtres par prix et catégorie.",
  alternates: { canonical: "/boutique" },
};

export default function Boutique() {
  return (
    <>
      <PageHero title="Notre boutique" subtitle="Découvrez notre sélection d'objets avec cachettes secrètes." />
      <Suspense fallback={<div className="container-cz py-16 text-center text-neutral-500">Chargement…</div>}>
        <ShopClient />
      </Suspense>
    </>
  );
}
