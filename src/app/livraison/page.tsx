import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SHIPPING } from "@/lib/config";
import { eur } from "@/lib/format";

export const metadata: Metadata = { title: "Politique de livraison", alternates: { canonical: "/livraison" } };

export default function Page() {
  return (
    <LegalPage title="Politique de livraison">
      <h2>Zone et tarifs</h2>
      <ul>{Object.values(SHIPPING).filter((s) => s.enabled).map((s) => <li key={s.id}>{s.label} : {eur(s.price)} — {s.delay}</li>)}</ul>
      <p>Les frais sont toujours affichés avant la validation de la commande. Livraison en France uniquement pour le moment.</p>
      <h2>Délais</h2>
      <p>Les délais sont des estimations, non garantis, et dépendent du fournisseur et du transporteur. Ils doivent être confirmés avant l'ouverture de la boutique.</p>
      <h2>Suivi</h2><p>Un numéro de suivi est transmis par email dès l'expédition, lorsqu'il est disponible.</p>
      <h2>Colis endommagé ou perdu</h2><p>Contactez-nous avec votre numéro de commande : nous traiterons la demande.</p>
    </LegalPage>
  );
}
