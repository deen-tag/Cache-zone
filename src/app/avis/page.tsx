import type { Metadata } from "next";
import Link from "next/link";
import { Star, MessageSquareText } from "lucide-react";
import { REVIEWS } from "@/data/reviews";
import { getProduct } from "@/data/products";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Avis clients", description: "Les avis de nos clients, publiés uniquement après achat réel.", alternates: { canonical: "/avis" } };

export default function Avis() {
  return (
    <>
      <PageHero title="Avis clients" subtitle="Uniquement des avis réels, issus de commandes réelles." />
      <div className="container-cz max-w-3xl py-10">
        {REVIEWS.length === 0 ? (
          <div className="card grid place-items-center gap-3 p-12 text-center">
            <MessageSquareText className="h-10 w-10 text-violet" />
            <p className="font-semibold">Pas encore d'avis.</p>
            <p className="max-w-md text-sm text-neutral-600">Nous préférons n'afficher aucun avis plutôt qu'un avis inventé. Les premiers apparaîtront ici après les premières livraisons.</p>
            <Link href="/boutique" className="btn-primary">Voir la boutique</Link>
          </div>
        ) : (
          <ul className="space-y-4">{REVIEWS.map((r) => (
            <li key={r.id} className="card p-5">
              <div className="flex gap-0.5" aria-label={`${r.rating} sur 5`}>{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-violet text-violet" />)}</div>
              <p className="mt-2">{r.text}</p><p className="mt-2 text-xs text-neutral-500">{r.author} · {getProduct(r.productSlug)?.name}</p>
            </li>))}</ul>
        )}
      </div>
    </>
  );
}
