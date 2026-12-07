"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Heart, Home, Menu, Search, ShoppingCart, Store, User, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/config";
import { useStore } from "@/lib/store";

export function Header() {
  const { count, favorites, user, ready } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => { setOpen(false); setSearching(false); }, [pathname]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/boutique?q=${encodeURIComponent(q.trim())}` : "/boutique");
    setSearching(false);
  };

  const badge = (n: number) =>
    ready && n > 0 ? (
      <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-violet px-1 text-[11px] font-bold text-white">{n}</span>
    ) : null;

  return (
    <>
      <div className="announcement px-4 py-2.5 text-center text-[10px] font-bold">
        Une sélection d’objets ingénieux · Frais de livraison affichés avant paiement
      </div>
      <header className="site-header sticky top-0 z-50">
        <div className="container-cz flex h-[76px] items-center justify-between gap-4">
          <Logo light={false} />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`text-sm font-semibold transition hover:text-violet ${pathname === n.href ? "text-violet" : "text-neutral-700"}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 text-ink sm:gap-2">
            <button onClick={() => setSearching((s) => !s)} aria-label="Rechercher" className="grid h-10 w-10 place-items-center rounded-full hover:bg-violet/10">
              <Search className="h-5 w-5" />
            </button>
            <Link href={user ? "/compte" : "/connexion"} aria-label="Mon compte" className="hidden h-10 w-10 place-items-center rounded-full hover:bg-violet/10 sm:grid">
              <User className="h-5 w-5" />
            </Link>
            <Link href="/favoris" aria-label="Mes favoris" className="relative hidden h-10 w-10 place-items-center rounded-full hover:bg-violet/10 sm:grid">
              <Heart className="h-5 w-5" />{badge(favorites.length)}
            </Link>
            <Link href="/panier" aria-label={`Panier, ${count} article(s)`} className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-violet/10">
              <ShoppingCart className="h-5 w-5" />{badge(count)}
            </Link>
            <button onClick={() => setOpen(true)} aria-label="Ouvrir le menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-violet/10 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        {searching && (
          <form onSubmit={submit} role="search" className="container-cz pb-3">
            <div className="flex gap-2">
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un produit…" aria-label="Rechercher un produit" className="input !bg-white" />
              <button className="btn-primary">Rechercher</button>
            </div>
          </form>
        )}
      </header>

      {/* Menu mobile */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm animate-fade-up flex-col bg-[#17121f] p-6 text-white shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Fermer le menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-violet/10"><X className="h-5 w-5" /></button>
            </div>
            <nav className="flex flex-col gap-1">
              {[...NAV, { href: "/categories", label: "Toutes les catégories" }, { href: "/avis", label: "Avis clients" }, { href: "/suivi", label: "Suivi de livraison" },
                { href: user ? "/compte" : "/connexion", label: user ? "Mon compte" : "Connexion" }, { href: "/favoris", label: "Mes favoris" }].map((n) => (
                <Link key={n.href + n.label} href={n.href} className="rounded-xl px-3 py-3 text-base font-medium hover:bg-violet/10">{n.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Barre d'onglets mobile */}
      <nav aria-label="Navigation mobile" className="pb-safe fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-white/10 bg-ink/95 text-white backdrop-blur md:hidden">
        {[
          { href: "/", label: "Accueil", Icon: Home, n: 0 },
          { href: "/boutique", label: "Boutique", Icon: Store, n: 0 },
          { href: "/panier", label: "Panier", Icon: ShoppingCart, n: count },
          { href: user ? "/compte" : "/connexion", label: "Compte", Icon: User, n: 0 },
        ].map(({ href, label, Icon, n }) => (
          <Link key={label} href={href} aria-current={pathname === href ? "page" : undefined} className={`mobile-tab relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] ${pathname === href ? "is-active text-violet-light" : "text-neutral-300"}`}>
            <Icon className="h-5 w-5" />{label}{badge(n)}
          </Link>
        ))}
      </nav>
    </>
  );
}
