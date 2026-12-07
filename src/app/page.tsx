import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Headphones, LockKeyhole, ShieldCheck, Sparkles, Truck, Undo2, WandSparkles } from "lucide-react";
import { CATEGORIES, BUNDLE_OFFER } from "@/lib/config";
import { PRODUCTS, productsByCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { Newsletter } from "@/components/Newsletter";

const perks = [
  { Icon: ShieldCheck, t: "Paiement sécurisé", d: "Via un prestataire de paiement" },
  { Icon: Truck, t: "Livraison suivie", d: "Frais annoncés avant paiement" },
  { Icon: Undo2, t: "Retours encadrés", d: "Conditions clairement expliquées" },
  { Icon: Headphones, t: "Une équipe à l'écoute", d: "Contact par email" },
];

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.featured && p.priceTTC !== null).slice(0, 4);
  const news = PRODUCTS.filter((p) => p.isNew && p.priceTTC !== null).slice(0, 4);
  const hero = PRODUCTS.find((p) => p.featured) ?? PRODUCTS[0];

  return (
    <>
      <section className="hero-shell text-white">
        <div className="container-cz relative grid items-center gap-12 py-14 sm:py-20 lg:min-h-[650px] lg:grid-cols-[1.02fr_.98fr] lg:py-24">
          <div className="relative z-10 animate-fade-up">
            <span className="hero-kicker"><Sparkles className="h-3.5 w-3.5" /> L'art du rangement discret</span>
            <h1 className="hero-title mt-7 max-w-[650px]">L'ordinaire cache <em>l'extraordinaire.</em></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/70 sm:text-lg">
              Une sélection d’objets malins qui réinventent le rangement des petits essentiels, avec style et simplicité.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/boutique" className="btn-primary !px-7 !py-3.5">Explorer la collection <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/a-propos" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/50 hover:bg-white/5">Notre univers <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-10 flex items-center gap-4 text-xs text-white/55">
              <span className="flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-violet-light" /> L’ingéniosité au quotidien</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Collection à découvrir</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[530px] lg:mr-2">
            <div className="hero-visual-frame animate-float">
              <div className="aspect-[1.04/1] overflow-hidden rounded-[26px] bg-[#211b29]"><ProductVisual product={hero} /></div>
            </div>
            <div className="hero-floating-note flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/20 text-violet-light"><LockKeyhole className="h-5 w-5" /></span>
              <span><span className="block text-[10px] font-bold uppercase tracking-[.15em] text-violet-light">La sélection CacheZone</span><span className="mt-0.5 block text-sm font-semibold text-white">Des détails bien pensés.</span></span>
            </div>
            <div className="absolute -right-3 -top-5 hidden rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-white/75 backdrop-blur-md sm:block">Cachez · Protégez · Emportez</div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-black/20">
          <ul className="container-cz grid grid-cols-2 gap-x-5 gap-y-5 py-6 lg:grid-cols-4">
            {perks.map(({ Icon, t, d }) => <li key={t} className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5"><Icon className="h-[18px] w-[18px] text-violet-light" /></span><span><span className="block text-xs font-bold text-white">{t}</span><span className="mt-1 block text-[11px] text-white/50">{d}</span></span></li>)}
          </ul>
        </div>
      </section>

      <section className="container-cz py-16 sm:py-20" aria-labelledby="cats">
        <div className="mx-auto max-w-xl text-center"><p className="section-eyebrow">Explorer par univers</p><h2 id="cats" className="section-heading mt-3">Une place pour chaque idée.</h2><p className="mt-3 text-sm leading-6 text-neutral-500">Des objets du quotidien revisités, sélectionnés pour leur côté pratique et inattendu.</p></div>
        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CATEGORIES.filter((c) => productsByCategory(c.slug).length > 0).map((c) => { const sample = productsByCategory(c.slug)[0]; return <Link key={c.slug} href={c.path} className="category-tile group"><div className="aspect-[1.18/1] overflow-hidden"><div className="h-full transition duration-500 group-hover:scale-105"><ProductVisual product={sample} /></div></div><div className="flex items-center justify-between gap-2 px-4 py-4"><span><span className="block text-sm font-bold">{c.name}</span><span className="mt-1 block text-[11px] text-neutral-500">{productsByCategory(c.slug).length} idées à découvrir</span></span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f2edf9] text-violet transition group-hover:bg-violet group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span></div></Link>; })}
        </div>
      </section>

      <section className="container-cz py-14 sm:py-20" aria-label="L'univers CacheZone">
        <div className="editorial-panel grid overflow-hidden rounded-[30px] lg:grid-cols-[.9fr_1.1fr]">
          <div className="editorial-copy flex flex-col justify-center px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-14">
            <span className="editorial-mark"><WandSparkles className="h-4 w-4" /> L'UNIVERS CACHEZONE</span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-[#cbb6ff]">L'ingéniosité au quotidien</p>
            <h2 className="mt-3 max-w-lg text-3xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-4xl">Des objets familiers. <span className="text-[#cbb6ff]">Une fonction inattendue.</span></h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">CacheZone explore une autre façon de ranger les petits essentiels : des formes discrètes, des idées astucieuses et une sélection qui sort des sentiers battus.</p>
            <Link href="/a-propos" className="editorial-link mt-7">Découvrir notre univers <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="editorial-art relative min-h-[280px] sm:min-h-[360px]">
            <div className="editorial-orbit editorial-orbit-one"/><div className="editorial-orbit editorial-orbit-two"/>
            <div className="editorial-caption"><Compass className="h-4 w-4"/><span>La discrétion devient design</span></div>
            <div className="editorial-product"><ProductVisual product={hero} /></div>
          </div>
        </div>
      </section>

      <section className="bg-[#f1edf5] py-16 sm:py-20" aria-labelledby="pop">
        <div className="container-cz">
          <div className="flex items-end justify-between gap-4"><div><p className="section-eyebrow">À découvrir</p><h2 id="pop" className="section-heading mt-3">La sélection du moment.</h2></div><Link href="/boutique" className="hidden items-center gap-2 text-sm font-bold text-violet hover:gap-3 sm:flex">Toute la boutique <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="mt-7 text-center sm:hidden"><Link href="/boutique" className="btn-outline">Voir toute la boutique <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section className="container-cz py-16 sm:py-20">
        <div className="promo-panel relative overflow-hidden rounded-[30px] px-6 py-9 text-white sm:px-10 sm:py-12 lg:px-14">
          <div className="relative z-10 max-w-2xl"><span className="section-eyebrow !text-[#cbb6ff]">L'esprit CacheZone</span><h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Le meilleur rangement est parfois celui qu'on ne remarque pas.</h2><p className="mt-4 max-w-xl text-sm leading-6 text-white/65">Découvrez des objets malins qui associent esthétique, fonctionnalité et discrétion au quotidien.</p><Link href="/boutique" className="btn-primary mt-7">Trouver mon prochain coup de cœur <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="pointer-events-none absolute -right-10 -top-20 h-80 w-80 rounded-full border border-white/10 sm:right-8 sm:top-1/2 sm:-translate-y-1/2"><div className="absolute inset-8 rounded-full border border-white/10"/><div className="absolute inset-16 rounded-full border border-white/10"/></div>
        </div>
      </section>

      {news.length > 0 && <section className="container-cz pb-16 sm:pb-20" aria-labelledby="new"><div className="flex items-end justify-between gap-4"><div><p className="section-eyebrow">Fraîchement repérés</p><h2 id="new" className="section-heading mt-3">Les dernières trouvailles.</h2></div><Link href="/boutique" className="text-sm font-bold text-violet hover:underline">Tout voir →</Link></div><div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{news.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>}

      <section className="trust-strip py-8"><div className="container-cz grid gap-5 text-center sm:grid-cols-3 sm:text-left"><div><p className="text-sm font-bold">Une sélection singulière</p><p className="mt-1 text-xs text-neutral-500">Des objets qui ne ressemblent pas aux autres.</p></div><div><p className="text-sm font-bold">Des informations transparentes</p><p className="mt-1 text-xs text-neutral-500">Prix et frais affichés avant validation.</p></div><div><p className="text-sm font-bold">Un achat en toute clarté</p><p className="mt-1 text-xs text-neutral-500">Conditions et contact accessibles à tout moment.</p></div></div></section>
      <section className="container-cz py-16 text-center sm:py-20" aria-labelledby="rev"><p className="section-eyebrow">Votre expérience compte</p><h2 id="rev" className="section-heading mt-3">La confiance se construit.</h2><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-neutral-500">Nous publierons les retours authentiques de nos clients au fur et à mesure des premières commandes.</p><Link href="/avis" className="btn-outline mt-5">En savoir plus sur les avis</Link></section>
      <Newsletter />
    </>
  );
}
