import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "./PageHero";

/** Les textes juridiques sont des MODÈLES à faire valider : voir docs/A_VERIFIER.md */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} />
      <div className="container-cz max-w-3xl py-10">
        <div className="mb-6 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <p>Texte modèle à compléter et à faire valider (identité du vendeur, SIRET, médiateur, délais réels) avant toute mise en vente.</p>
        </div>
        <div className="prose-cz">{children}</div>
      </div>
    </>
  );
}
