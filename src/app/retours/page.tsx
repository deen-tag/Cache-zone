import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Retours et remboursement", alternates: { canonical: "/retours" } };

export default function Page() {
  return (
    <LegalPage title="Politique de retour et remboursement">
      <h2>Droit de rétractation</h2><p>Vous disposez de 14 jours après réception pour vous rétracter, sans justification.</p>
      <h2>Procédure</h2>
      <ul><li>Écrivez à {SITE.email} avec votre numéro de commande.</li><li>Renvoyez le produit dans son état d'origine, à l'adresse de retour indiquée [à renseigner].</li><li>Remboursement après réception et contrôle du produit, par le même moyen de paiement.</li></ul>
      <h2>Frais de retour</h2><p>[À définir : à la charge du client ou de la boutique].</p>
      <h2>Produit défectueux ou non conforme</h2><p>Les garanties légales s'appliquent : contactez-nous.</p>
    </LegalPage>
  );
}
