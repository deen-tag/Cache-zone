"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PackageOpen } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";
import { orderService, type Order } from "@/lib/services";
import { eur, dateFr } from "@/lib/format";
import { getProduct } from "@/data/products";

export default function Commandes() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => setOrders(orderService.list()), []);
  return (
    <AccountShell title="Mes commandes">
      {orders.length === 0 ? (
        <div className="card grid place-items-center gap-3 p-12 text-center"><PackageOpen className="h-10 w-10 text-violet" /><p>Aucune commande pour le moment.</p><Link href="/boutique" className="btn-primary">Découvrir la boutique</Link></div>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">Commande #{o.id}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${o.status === "paid" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{o.status === "paid" ? "Payée" : "Démonstration"}</span></div>
              <p className="text-xs text-neutral-500">{dateFr(o.createdAt)} · {eur(o.totals.total)}</p>
              <ul className="mt-3 text-sm text-neutral-700">{o.lines.map((l) => <li key={l.slug}>{l.qty} × {getProduct(l.slug)?.name ?? l.slug}</li>)}</ul>
              <Link href={`/suivi?commande=${o.id}`} className="mt-3 inline-block text-sm font-semibold text-violet">Suivre la livraison →</Link>
            </li>
          ))}
        </ul>
      )}
    </AccountShell>
  );
}
