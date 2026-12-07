import type { Metadata } from "next";
import Link from "next/link";
import { Gem, Eye, Handshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "À propos de CacheZone", description: "Notre mission : allier utilité et discrétion avec des objets ingénieux à compartiment caché.", alternates: { canonical: "/a-propos" } };

const values = [
  { Icon: Gem, t: "Design soigné", d: "Des objets pensés pour s'intégrer à votre intérieur." },
  { Icon: Eye, t: "Transparence", d: "Nous décrivons honnêtement les usages et les limites de chaque compartiment." },
  { Icon: Handshake, t: "Relation client", d: "Prix, frais de livraison et conditions clairs avant de payer." },
];

export default function APropos() {
  return (
    <>
      <PageHero title="À propos de CacheZone" subtitle="Notre mission : allier utilité et discrétion." />
      <div className="container-cz max-w-3xl py-10">
        <p className="leading-relaxed text-neutral-700">CacheZone propose des objets ingénieux avec compartiments cachés : livres, horloges, coffres, accessoires et objets du quotidien. Nous croyons que la discrétion doit être accessible à tous, sans promettre ce qu'un simple compartiment ne peut pas offrir : ces objets servent à ranger de petits effets personnels, ils ne remplacent pas un coffre-fort certifié.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">{values.map(({ Icon, t, d }) => <li key={t} className="card p-5"><Icon className="h-7 w-7 text-violet" /><h2 className="mt-3 font-bold">{t}</h2><p className="mt-1 text-sm text-neutral-600">{d}</p></li>)}</ul>
        <Link href="/contact" className="btn-primary mt-8">Nous contacter</Link>
      </div>
    </>
  );
}
