"use client";

import Link from "next/link";
import { AccountShell } from "@/components/AccountShell";
import { useStore } from "@/lib/store";

export default function Compte() {
  const { user, favorites } = useStore();
  return (
    <AccountShell title="Mon compte">
      <div className="card p-6">
        <p className="text-sm text-neutral-600">Nom</p><p className="font-semibold">{user?.name}</p>
        <p className="mt-4 text-sm text-neutral-600">Email</p><p className="font-semibold">{user?.email}</p>
        <p className="mt-4 text-sm text-neutral-600">Favoris</p><p className="font-semibold">{favorites.length} produit(s)</p>
        <div className="mt-6 flex gap-3"><Link href="/compte/commandes" className="btn-primary">Mes commandes</Link><Link href="/favoris" className="btn-outline">Mes favoris</Link></div>
      </div>
    </AccountShell>
  );
}
