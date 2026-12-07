import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/lib/config";
import { productsByCategory } from "@/data/products";
import { PageHero } from "@/components/PageHero";
import { ProductVisual } from "@/components/ProductVisual";

export const metadata: Metadata = { title: "Toutes les catégories", description: "Maison & décoration, accessoires discrets, coffres & sécurité, objets du quotidien.", alternates: { canonical: "/categories" } };

export default function Categories() {
  return (
    <>
      <PageHero title="Toutes les catégories" subtitle="Des univers, un même principe : un compartiment là où on ne l'attend pas." />
      <div className="container-cz grid gap-5 py-10 sm:grid-cols-2">
        {CATEGORIES.filter((c) => productsByCategory(c.slug).length > 0).map((c) => {
          const items = productsByCategory(c.slug);
          return (
            <Link key={c.slug} href={c.path} className="group card flex overflow-hidden transition hover:shadow-glow">
              <div className="w-2/5 shrink-0 overflow-hidden"><div className="h-full min-h-40 transition duration-500 group-hover:scale-105"><ProductVisual product={items[0]} /></div></div>
              <div className="p-5"><h2 className="text-lg font-bold">{c.name}</h2><p className="mt-1 text-sm text-neutral-600">{c.blurb}</p>
                <p className="mt-3 text-sm font-semibold text-violet">{items.length} produits →</p></div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
