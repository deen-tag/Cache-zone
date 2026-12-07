import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SHIPPING } from "@/lib/config";

export const metadata: Metadata = { title: "FAQ – Questions fréquentes", description: "Livraison, retours, paiement, discrétion des produits : toutes les réponses.", alternates: { canonical: "/faq" } };

const faq = [
  { q: "Quels sont les délais de livraison ?", a: `Le délai indicatif de la livraison standard est de ${SHIPPING.standard.delay}. Il n'est pas garanti : il dépend du fournisseur et du transporteur.` },
  { q: "La livraison est-elle payante ?", a: "Oui. Les frais sont affichés clairement et calculés dans le panier, avant toute validation de commande." },
  { q: "Puis-je retourner un produit ?", a: <>Oui, selon les conditions de notre <Link href="/retours" className="underline">politique de retour</Link>.</> },
  { q: "Le paiement est-il sécurisé ?", a: "Le paiement par carte s'effectue sur la page sécurisée d'un prestataire de paiement. Ce site ne stocke aucune donnée bancaire." },
  { q: "Les produits sont-ils vraiment discrets ?", a: "Ils imitent des objets courants, mais un compartiment ne garantit ni sécurité ni inviolabilité. Ils servent à ranger de petits objets personnels." },
  { q: "Comment suivre ma commande ?", a: <>Utilisez la page <Link href="/suivi" className="underline">Suivi de livraison</Link> avec votre numéro de commande.</> },
];

export default function Faq() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.filter((f) => typeof f.a === "string").map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a as string } })) };
  return (
    <>
      <PageHero title="Questions fréquentes" subtitle="Trouvez rapidement les réponses à vos questions." />
      <div className="container-cz max-w-3xl space-y-3 py-10">
        {faq.map((f) => (
          <details key={f.q} className="card group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">{f.q}<ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" /></summary>
            <p className="mt-3 text-sm text-neutral-700">{f.a}</p>
          </details>
        ))}
        <div className="rounded-2xl bg-ink p-6 text-white"><p className="font-bold">Une question spécifique ?</p><Link href="/contact" className="btn-primary mt-3">Nous contacter</Link></div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
