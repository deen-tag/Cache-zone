"use client";

import Link from "next/link";
import { HeartOff } from "lucide-react";
import { useStore } from "@/lib/store";
import { getProduct } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";

export default function Favoris() {
  const { favorites, ready } = useStore();
  const items = favorites.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <>
      <PageHero title="Mes favoris" subtitle="Les produits que vous avez mis de côté (enregistrés sur cet appareil)." />
      <div className="container-cz py-10">
        {!ready ? <div className="h-48 animate-pulse rounded-2xl bg-mist" /> : items.length === 0 ? (
          <div className="grid place-items-center gap-3 py-12 text-center"><HeartOff className="h-10 w-10 text-violet" /><p>Aucun favori pour le moment.</p><Link href="/boutique" className="btn-primary">Voir la boutique</Link></div>
        ) : <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
      </div>
    </>
  );
}
