"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Heart, LogOut, Package, Truck, User } from "lucide-react";
import { useStore } from "@/lib/store";

const links = [
  { href: "/compte", label: "Mon compte", Icon: User },
  { href: "/compte/commandes", label: "Mes commandes", Icon: Package },
  { href: "/favoris", label: "Mes favoris", Icon: Heart },
  { href: "/suivi", label: "Suivi de livraison", Icon: Truck },
];

export function AccountShell({ title, children }: { title: string; children: ReactNode }) {
  const { user, ready, logout } = useStore();
  const path = usePathname();
  if (!ready) return <div className="container-cz py-16"><div className="h-48 animate-pulse rounded-2xl bg-mist" /></div>;
  if (!user)
    return (
      <div className="container-cz grid place-items-center gap-4 py-24 text-center">
        <User className="h-12 w-12 text-violet" /><p className="font-semibold">Connectez-vous pour accéder à votre espace.</p>
        <div className="flex gap-3"><Link href="/connexion" className="btn-primary">Connexion</Link><Link href="/inscription" className="btn-outline">Créer un compte</Link></div>
      </div>
    );
  return (
    <div className="container-cz grid gap-8 py-10 md:grid-cols-[240px_1fr]">
      <aside className="card h-fit p-3">
        <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Espace client">
          {links.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${path === href ? "bg-violet/10 text-violet" : "hover:bg-mist"}`}><Icon className="h-4 w-4" />{label}</Link>
          ))}
          <button onClick={logout} className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-600 hover:bg-mist"><LogOut className="h-4 w-4" />Déconnexion</button>
        </nav>
      </aside>
      <section><h1 className="mb-6 text-2xl font-bold">{title}</h1>{children}</section>
    </div>
  );
}
