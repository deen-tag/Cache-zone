"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, SearchX } from "lucide-react";
import { CATEGORIES, type CategorySlug } from "@/lib/config";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { useStore } from "@/lib/store";

const RANGES = [
  { id: "0-15", label: "Moins de 15 €", min: 0, max: 15 },
  { id: "15-30", label: "15 € – 30 €", min: 15, max: 30 },
  { id: "30+", label: "Plus de 30 €", min: 30, max: Infinity },
];
const SORTS = [
  { id: "relevance", label: "Pertinence" },
  { id: "price-asc", label: "Prix croissant" },
  { id: "price-desc", label: "Prix décroissant" },
  { id: "name", label: "Nom (A–Z)" },
];

export function ShopClient({ fixedCategory }: { fixedCategory?: CategorySlug }) {
  const sp = useSearchParams();
  const { ready } = useStore();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [cats, setCats] = useState<CategorySlug[]>([]);
  const [ranges, setRanges] = useState<string[]>([]);
  const [sort, setSort] = useState("relevance");
  const [showFilters, setShowFilters] = useState(false);

  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let r = PRODUCTS.filter((p) => {
      if (fixedCategory && p.category !== fixedCategory) return false;
      if (!fixedCategory && cats.length && !cats.includes(p.category)) return false;
      if (needle && !(p.name + " " + p.tagline + " " + p.description).toLowerCase().includes(needle)) return false;
      if (ranges.length) {
        if (p.priceTTC === null) return false;
        const price = p.priceTTC;
        if (!ranges.some((id) => { const g = RANGES.find((x) => x.id === id)!; return price >= g.min && price < g.max; })) return false;
      }
      return true;
    });
    const price = (p: (typeof r)[number]) => p.priceTTC ?? Infinity;
    if (sort === "price-asc") r = [...r].sort((a, b) => price(a) - price(b));
    if (sort === "price-desc") r = [...r].sort((a, b) => (b.priceTTC ?? -1) - (a.priceTTC ?? -1));
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name, "fr"));
    return r;
  }, [q, cats, ranges, sort, fixedCategory]);

  const reset = () => { setQ(""); setCats([]); setRanges([]); setSort("relevance"); };

  const filters = (
    <div className="space-y-6">
      <div>
        <label htmlFor="shop-q" className="label">Recherche</label>
        <input id="shop-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex. horloge, clé…" className="input" />
      </div>
      {!fixedCategory && (
        <fieldset>
          <legend className="label">Catégories</legend>
          {CATEGORIES.map((c) => (
            <label key={c.slug} className="flex items-center gap-2 py-1 text-sm">
              <input type="checkbox" className="accent-violet" checked={cats.includes(c.slug)} onChange={() => setCats(toggle(cats, c.slug))} /> {c.name}
            </label>
          ))}
        </fieldset>
      )}
      <fieldset>
        <legend className="label">Prix</legend>
        {RANGES.map((g) => (
          <label key={g.id} className="flex items-center gap-2 py-1 text-sm">
            <input type="checkbox" className="accent-violet" checked={ranges.includes(g.id)} onChange={() => setRanges(toggle(ranges, g.id))} /> {g.label}
          </label>
        ))}
      </fieldset>
      <button onClick={reset} className="btn-outline w-full">Réinitialiser</button>
    </div>
  );

  return (
    <div className="container-cz grid grid-cols-[minmax(0,1fr)] gap-8 py-8 lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="hidden lg:block"><div className="card sticky top-24 p-5">{filters}</div></aside>
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-neutral-600" aria-live="polite">{list.length} produit{list.length > 1 ? "s" : ""}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowFilters((s) => !s)} className="btn-outline !px-3 !py-2 lg:hidden" aria-expanded={showFilters}>
              <SlidersHorizontal className="h-4 w-4" /> Filtres
            </button>
            <label className="sr-only" htmlFor="sort">Trier par</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="input !w-auto !max-w-[11rem] !py-2">
              {SORTS.map((s) => <option key={s.id} value={s.id}>Trier : {s.label}</option>)}
            </select>
          </div>
        </div>
        {showFilters && <div className="card mb-5 p-5 lg:hidden">{filters}</div>}
        {!ready ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-mist" />)}
          </div>
        ) : list.length === 0 ? (
          <div className="card grid place-items-center gap-3 p-12 text-center">
            <SearchX className="h-10 w-10 text-violet" />
            <p className="font-semibold">Aucun produit ne correspond à votre recherche.</p>
            <button onClick={reset} className="btn-primary">Voir tous les produits</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
