"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Minus, Plus, ShoppingCart, Zap } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/lib/store";

export function ProductActions({ product }: { product: Product }) {
  const { add, toggleFav, favorites } = useStore();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const buyable = product.priceTTC !== null;
  const fav = favorites.includes(product.slug);

  if (!buyable) {
    return (
      <div className="rounded-xl bg-mist p-4 text-sm text-neutral-700">
        Ce produit n'est pas encore disponible à l'achat : prix et caractéristiques en cours de vérification.
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-xl border border-neutral-300" role="group" aria-label="Quantité">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuer" className="grid h-11 w-11 place-items-center"><Minus className="h-4 w-4" /></button>
          <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Augmenter" className="grid h-11 w-11 place-items-center"><Plus className="h-4 w-4" /></button>
        </div>
        <button onClick={() => add(product.slug, qty)} className="btn-primary order-last h-11 w-full whitespace-nowrap sm:order-none sm:w-auto sm:flex-1"><ShoppingCart className="h-4 w-4" /> Ajouter au panier</button>
        <button onClick={() => toggleFav(product.slug)} aria-pressed={fav} aria-label="Favori" className="ml-auto grid h-11 w-11 place-items-center rounded-xl border border-neutral-300 hover:border-violet sm:ml-0">
          <Heart className={`h-5 w-5 ${fav ? "fill-violet text-violet" : ""}`} />
        </button>
      </div>
      <button onClick={() => { add(product.slug, qty); router.push("/panier"); }} className="btn-dark w-full"><Zap className="h-4 w-4" /> Acheter maintenant</button>
    </div>
  );
}
