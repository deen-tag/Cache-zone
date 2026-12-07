"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { eur } from "@/lib/format";
import { useStore } from "@/lib/store";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ product }: { product: Product }) {
  const { add, toggleFav, favorites } = useStore();
  const fav = favorites.includes(product.slug);
  const buyable = product.priceTTC !== null;

  return (
    <article className="product-card group">
      <div className="product-card-media relative aspect-[.94/1] overflow-hidden">
        <Link href={`/produit/${product.slug}`} aria-label={`Découvrir ${product.name}`} className="block h-full">
          <div className="h-full transition duration-500 group-hover:scale-[1.035]"><ProductVisual product={product} /></div>
        </Link>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNew && <span className="rounded-full bg-[#211633] px-3 py-1 text-[10px] font-bold tracking-wide text-white">NOUVEAU</span>}
          {product.imageStatus === "concept" && <span className="rounded-full border border-white/70 bg-white/85 px-2.5 py-1 text-[9px] font-semibold text-neutral-700 backdrop-blur">VISUEL CONCEPT</span>}
        </div>
        <button onClick={() => toggleFav(product.slug)} aria-pressed={fav} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-black/5 bg-white/90 text-ink shadow-sm transition hover:scale-105 hover:text-violet">
          <Heart className={`h-4 w-4 ${fav ? "fill-violet text-violet" : ""}`} />
        </button>
        <Link href={`/produit/${product.slug}`} aria-label={`Voir ${product.name}`} className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-white text-violet opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></Link>
      </div>
      <div className="p-3.5 sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-2"><p className="text-[9px] font-extrabold uppercase tracking-[.15em] text-violet">{product.category.replaceAll("-", " ")}</p><span className="product-card-dot" aria-hidden="true" /></div>
        <Link href={`/produit/${product.slug}`} className="line-clamp-2 min-h-[2.7rem] text-[13px] font-bold leading-5 text-[#201a29] transition hover:text-violet sm:text-sm">{product.name}</Link>
        <div className="mt-2 flex min-h-8 items-end justify-between gap-2"><p className="text-lg font-extrabold tracking-[-.04em] text-[#211633]">{buyable ? eur(product.priceTTC!) : <span className="text-xs font-semibold text-neutral-500">Prix à confirmer</span>}</p><span className="pb-1 text-[9px] font-medium text-neutral-400">{buyable ? "Prix TTC" : "Bientôt"}</span></div>
        <button onClick={() => add(product.slug)} disabled={!buyable} className="btn-primary mt-3 w-full !gap-2 !rounded-xl !py-2.5 !text-xs"><ShoppingBag className="h-3.5 w-3.5" />{buyable ? "Ajouter au panier" : "Indisponible"}</button>
      </div>
    </article>
  );
}
