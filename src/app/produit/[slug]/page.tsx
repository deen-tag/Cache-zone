import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, ShieldCheck, Truck, Undo2 } from "lucide-react";
import { PRODUCTS, getProduct, similarProducts } from "@/data/products";
import { CATEGORIES, SHIPPING, SITE } from "@/lib/config";
import { eur } from "@/lib/format";
import { Crumbs } from "@/components/PageHero";
import { ProductVisual } from "@/components/ProductVisual";
import { ProductActions } from "@/components/ProductActions";
import { ProductCard } from "@/components/ProductCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.seoTitle, description: p.seoDescription, alternates: { canonical: `/produit/${p.slug}` },
    openGraph: { title: p.seoTitle, description: p.seoDescription, type: "website" } };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = CATEGORIES.find((c) => c.slug === p.category)!;
  const ship = SHIPPING.standard;

  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description,
    category: cat.name, brand: { "@type": "Brand", name: "CacheZone" },
    ...(p.priceTTC !== null && {
      offers: { "@type": "Offer", priceCurrency: "EUR", price: p.priceTTC.toFixed(2), url: `${SITE.url}/produit/${p.slug}`,
        availability: "https://schema.org/InStock" /* À ADAPTER avec le vrai stock */ },
    }),
  };

  return (
    <>
      <Crumbs items={[{ label: "Accueil", href: "/" }, { label: "Boutique", href: "/boutique" }, { label: cat.name, href: cat.path }, { label: p.name }]} />
      <div className="container-cz grid gap-8 py-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="aspect-square overflow-hidden rounded-3xl border border-neutral-200"><ProductVisual product={p} /></div>
          {p.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {p.images.map((_, i) => <div key={i} className="aspect-square overflow-hidden rounded-xl border"><ProductVisual product={p} index={i} /></div>)}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{p.name}</h1>
          <p className="mt-2 text-neutral-600">{p.tagline}</p>
          <p className="mt-4 text-4xl font-extrabold text-violet">
            {p.priceTTC !== null ? eur(p.priceTTC) : <span className="text-xl text-neutral-500">Prix à venir</span>}
          </p>
          {p.priceTTC !== null && <p className="mt-1 text-xs text-neutral-500">TVA incluse · + livraison {eur(ship.price)} (calculée au panier)</p>}
          <div className="mt-6"><ProductActions product={p} /></div>
          <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-neutral-600">
            <li className="rounded-xl bg-mist p-3"><ShieldCheck className="mx-auto mb-1 h-5 w-5 text-violet" />Paiement sécurisé</li>
            <li className="rounded-xl bg-mist p-3"><Truck className="mx-auto mb-1 h-5 w-5 text-violet" />Livraison payante</li>
            <li className="rounded-xl bg-mist p-3"><Undo2 className="mx-auto mb-1 h-5 w-5 text-violet" />Retours encadrés</li>
          </ul>
        </div>
      </div>

      <div className="container-cz grid gap-8 pb-4 lg:grid-cols-3">
        <section className="lg:col-span-2" aria-labelledby="desc">
          <h2 id="desc" className="text-xl font-bold">Description</h2>
          <p className="mt-3 leading-relaxed text-neutral-700">{p.description}</p>
          <h3 className="mt-6 font-semibold">Idées d'usage</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-700">{p.usage.map((u) => <li key={u}>{u}</li>)}</ul>
        </section>
        <section aria-labelledby="spec" className="card h-fit p-5">
          <h2 id="spec" className="font-bold">Caractéristiques</h2>
          <dl className="mt-3 space-y-2 text-sm">
            {["Dimensions", "Matériaux", "Capacité du compartiment", "Variantes / couleurs"].map((k) => (
              <div key={k} className="flex justify-between gap-3 border-b border-neutral-100 pb-2"><dt className="text-neutral-600">{k}</dt><dd className="font-medium text-amber-700">À vérifier</dd></div>
            ))}
            <div className="flex justify-between gap-3"><dt className="text-neutral-600">Délai de livraison</dt><dd className="text-right font-medium">{ship.delay}</dd></div>
          </dl>
          <p className="mt-4 flex gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900"><AlertTriangle className="h-4 w-4 shrink-0" />Aucune caractéristique n'est affichée tant qu'elle n'a pas été confirmée par le fournisseur.</p>
        </section>
      </div>

      {similarProducts(p).length > 0 && <section className="container-cz mt-12" aria-labelledby="sim">
        <h2 id="sim" className="text-2xl font-bold">Produits similaires</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{similarProducts(p).map((s) => <ProductCard key={s.id} product={s} />)}</div>
      </section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
