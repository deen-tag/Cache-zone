import { Suspense } from "react";
import { CATEGORIES, type CategorySlug } from "@/lib/config";
import { PageHero, Crumbs } from "./PageHero";
import { ShopClient } from "./ShopClient";

export function CategoryPage({ slug }: { slug: CategorySlug }) {
  const c = CATEGORIES.find((x) => x.slug === slug)!;
  return (
    <>
      <PageHero title={c.name} subtitle={c.blurb} />
      <Crumbs items={[{ label: "Accueil", href: "/" }, { label: "Catégories", href: "/categories" }, { label: c.name }]} />
      <Suspense fallback={null}><ShopClient fixedCategory={slug} /></Suspense>
    </>
  );
}

export const categoryMeta = (slug: CategorySlug) => {
  const c = CATEGORIES.find((x) => x.slug === slug)!;
  return { title: c.name, description: `${c.blurb} Découvrez la catégorie ${c.name} chez CacheZone.`, alternates: { canonical: c.path } };
};
