import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Politique de confidentialité", alternates: { canonical: "/confidentialite" } };

export default function Page() {
  return (
    <LegalPage title="Politique de confidentialité">
      <h2>Responsable du traitement</h2>
      <p>[Identité de l'éditeur, SIRET, adresse] — contact : {SITE.email}.</p>
      <h2>Données collectées</h2>
      <ul><li>Commande : nom, adresse de livraison, email, téléphone (facultatif).</li><li>Compte : nom, email.</li><li>Navigation : panier et favoris, conservés dans votre navigateur (stockage local).</li></ul>
      <h2>Finalités et bases légales</h2>
      <p>Exécution du contrat (commande, livraison), obligations légales (comptabilité), consentement (newsletter).</p>
      <h2>Paiement</h2>
      <p>Les données bancaires sont saisies sur la page du prestataire de paiement et ne sont jamais stockées par ce site.</p>
      <h2>Vos droits</h2>
      <p>Accès, rectification, effacement, opposition, portabilité : écrivez à {SITE.email}. Vous pouvez saisir la CNIL.</p>
      <h2>Cookies</h2>
      <p>Ce site n'utilise que du stockage technique. Si des outils de mesure ou de publicité sont ajoutés, un bandeau de consentement sera nécessaire.</p>
    </LegalPage>
  );
}
