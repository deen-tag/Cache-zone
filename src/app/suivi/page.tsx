"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { PackageSearch } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { orderService, type Order } from "@/lib/services";
import { eur, dateFr } from "@/lib/format";

/**
 * Le suivi réel (transporteur) n'est pas connecté : seul l'état de la commande enregistrée sur cet appareil est affiché.
 * À raccorder : API du transporteur / numéro de suivi AliExpress (ou agrégateur 17track, AfterShip…).
 */
function Inner() {
  const sp = useSearchParams();
  const [id, setId] = useState(sp.get("commande") ?? "");
  const [res, setRes] = useState<Order | null | undefined>(() => (sp.get("commande") ? orderService.find(sp.get("commande")!) ?? null : undefined));
  const submit = (e: FormEvent) => { e.preventDefault(); setRes(orderService.find(id) ?? null); };
  return (
    <div className="container-cz max-w-xl py-10">
      <form onSubmit={submit} className="card space-y-4 p-6">
        <label className="label" htmlFor="oid">Numéro de commande</label>
        <input id="oid" value={id} onChange={(e) => setId(e.target.value)} placeholder="CZ2026000000" className="input" />
        <button className="btn-primary w-full"><PackageSearch className="h-4 w-4" /> Suivre</button>
      </form>
      {res === null && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">Aucune commande trouvée avec ce numéro sur cet appareil.</p>}
      {res && (
        <div className="card mt-4 p-6 text-sm">
          <p className="font-semibold">Commande #{res.id}</p>
          <p className="text-neutral-600">Passée le {dateFr(res.createdAt)} · {eur(res.totals.total)}</p>
          <p className="mt-3 rounded-lg bg-mist p-3">{res.status === "demo" ? "Commande de démonstration : aucune expédition." : "Commande enregistrée. Le numéro de suivi transporteur n'est pas encore disponible : il vous sera communiqué par email dès l'expédition."}</p>
        </div>
      )}
    </div>
  );
}

export default function Suivi() {
  return (<><PageHero title="Suivi de livraison" subtitle="Entrez votre numéro de commande." /><Suspense fallback={null}><Inner /></Suspense></>);
}
