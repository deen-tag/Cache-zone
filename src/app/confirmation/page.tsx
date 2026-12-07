"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, XCircle, FlaskConical } from "lucide-react";
import { orderService, type Order } from "@/lib/services";
import { useStore } from "@/lib/store";
import { eur } from "@/lib/format";

type State = { kind: "loading" } | { kind: "ok"; order: Order } | { kind: "fail"; msg: string };

function Inner() {
  const sp = useSearchParams();
  const { clear } = useStore();
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    const demo = sp.get("demo");
    const sid = sp.get("session_id");
    if (demo) {
      const o = orderService.find(demo);
      setState(o ? { kind: "ok", order: o } : { kind: "fail", msg: "Commande introuvable sur cet appareil." });
      return;
    }
    if (!sid) return setState({ kind: "fail", msg: "Aucune commande à confirmer." });
    // Confirmation UNIQUEMENT si Stripe indique « paid » côté serveur.
    fetch(`/api/checkout/verify?session_id=${encodeURIComponent(sid)}`)
      .then((r) => r.json())
      .then((d) => {
        if (!d.paid) return setState({ kind: "fail", msg: "Le paiement n'a pas été confirmé. Aucune commande n'est enregistrée." });
        const pending = JSON.parse(sessionStorage.getItem("cz_pending") ?? "null");
        if (!pending) return setState({ kind: "fail", msg: "Paiement confirmé, mais les détails sont introuvables sur cet appareil. Consultez votre email de confirmation." });
        const order: Order = { id: orderService.newId(), createdAt: new Date().toISOString(), lines: pending.lines, totals: pending.totals, shippingMethod: pending.method, address: pending.address, status: "paid", stripeSessionId: sid };
        orderService.save(order);
        sessionStorage.removeItem("cz_pending");
        clear();
        setState({ kind: "ok", order });
      })
      .catch(() => setState({ kind: "fail", msg: "Impossible de vérifier le paiement pour le moment." }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state.kind === "loading") return <div className="grid place-items-center gap-3 py-24 text-center"><Loader2 className="h-8 w-8 animate-spin text-violet" /><p>Vérification de votre commande…</p></div>;
  if (state.kind === "fail")
    return <div className="grid place-items-center gap-4 py-24 text-center"><XCircle className="h-14 w-14 text-red-500" /><p className="max-w-md">{state.msg}</p><Link href="/panier" className="btn-primary">Retour au panier</Link></div>;

  const o = state.order;
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-violet" />
      <h1 className="mt-4 text-3xl font-bold">{o.status === "paid" ? "Merci pour votre commande !" : "Commande de démonstration enregistrée"}</h1>
      <p className="mt-2 text-neutral-600">Numéro : <strong>{o.id}</strong> · Total : <strong>{eur(o.totals.total)}</strong></p>
      {o.status === "demo" && <p className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900"><FlaskConical className="h-4 w-4" />Mode démonstration : aucun paiement n'a été effectué et aucune marchandise ne sera expédiée.</p>}
      <div className="mt-8 flex justify-center gap-3"><Link href="/compte/commandes" className="btn-primary">Mes commandes</Link><Link href="/suivi" className="btn-outline">Suivre ma livraison</Link></div>
    </div>
  );
}

export default function Confirmation() {
  return <div className="container-cz"><Suspense fallback={null}><Inner /></Suspense></div>;
}
