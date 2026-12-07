import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SHIPPING } from "@/lib/config";
import { eur } from "@/lib/format";

export const metadata: Metadata = { title: "Conditions générales de vente", alternates: { canonical: "/cgv" } };

export default function Page() {
  return (
    <LegalPage title="Conditions générales de vente">
      <h2>1. Vendeur</h2><p>[Dénomination, forme juridique, SIRET, adresse, TVA, email].</p>
      <h2>2. Prix</h2><p>Prix en euros, TVA incluse (à confirmer selon votre statut). Les frais de livraison, payants, sont indiqués avant la validation de la commande ({SHIPPING.standard.label} : {eur(SHIPPING.standard.price)}).</p>
      <h2>3. Commande et paiement</h2><p>La commande est ferme après confirmation du paiement par le prestataire de paiement.</p>
      <h2>4. Livraison</h2><p>Voir la politique de livraison. Les délais sont indicatifs.</p>
      <h2>5. Droit de rétractation</h2><p>14 jours à compter de la réception, selon la politique de retour.</p>
      <h2>6. Garanties légales</h2><p>Garantie légale de conformité et des vices cachés : [à compléter].</p>
      <h2>7. Description des produits</h2><p>Les compartiments servent à ranger de petits objets ; aucune résistance à l'effraction n'est garantie.</p>
      <h2>8. Médiation</h2><p>[Coordonnées du médiateur de la consommation à renseigner].</p>
    </LegalPage>
  );
}
