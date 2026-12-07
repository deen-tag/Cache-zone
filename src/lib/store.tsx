"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MAX_QTY, type CartLine } from "./cart-math";
import { getProduct } from "@/data/products";

/**
 * État global : panier, favoris, compte et notifications.
 * Persistance : localStorage (DÉMO). Le panier survit à l'actualisation.
 * Pour la production : remplacer par un backend (voir src/lib/services.ts).
 */

export interface User { name: string; email: string }
export interface Toast { id: number; message: string; tone: "ok" | "error" }

interface Store {
  ready: boolean;
  lines: CartLine[];
  favorites: string[];
  user: User | null;
  toasts: Toast[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  toggleFav: (slug: string) => void;
  login: (u: User) => void;
  logout: () => void;
  notify: (message: string, tone?: Toast["tone"]) => void;
}

const Ctx = createContext<Store | null>(null);
const K = { cart: "cz_cart", fav: "cz_fav", user: "cz_user" };

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    // On ignore les produits disparus du catalogue ou non vendables.
    const cart = read<CartLine[]>(K.cart, []).filter((l) => {
      const p = getProduct(l.slug);
      return p && p.priceTTC !== null && l.qty > 0;
    });
    setLines(cart);
    setFavorites(read<string[]>(K.fav, []).filter((s) => getProduct(s)));
    setUser(read<User | null>(K.user, null));
    setReady(true);
  }, []);

  useEffect(() => { if (ready) write(K.cart, lines); }, [lines, ready]);
  useEffect(() => { if (ready) write(K.fav, favorites); }, [favorites, ready]);
  useEffect(() => { if (ready) write(K.user, user); }, [user, ready]);

  const notify = useCallback((message: string, tone: Toast["tone"] = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const add = useCallback((slug: string, qty = 1) => {
    const p = getProduct(slug);
    if (!p || p.priceTTC === null) { notify("Ce produit n'est pas encore disponible à l'achat.", "error"); return; }
    setLines((ls) => {
      const found = ls.find((l) => l.slug === slug);
      if (found) return ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
      return [...ls, { slug, qty: Math.min(MAX_QTY, qty) }];
    });
    notify(`${p.name} ajouté au panier`);
  }, [notify]);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((ls) => ls.map((l) => (l.slug === slug ? { ...l, qty: Math.max(1, Math.min(MAX_QTY, qty)) } : l)));
  }, []);
  const remove = useCallback((slug: string) => setLines((ls) => ls.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const toggleFav = useCallback((slug: string) => {
    setFavorites((f) => {
      const has = f.includes(slug);
      notify(has ? "Retiré des favoris" : "Ajouté aux favoris");
      return has ? f.filter((s) => s !== slug) : [...f, slug];
    });
  }, [notify]);

  const login = useCallback((u: User) => { setUser(u); notify(`Bienvenue ${u.name}`); }, [notify]);
  const logout = useCallback(() => { setUser(null); notify("Vous êtes déconnecté"); }, [notify]);

  const value = useMemo<Store>(() => ({
    ready, lines, favorites, user, toasts,
    count: lines.reduce((n, l) => n + l.qty, 0),
    add, setQty, remove, clear, toggleFav, login, logout, notify,
  }), [ready, lines, favorites, user, toasts, add, setQty, remove, clear, toggleFav, login, logout, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore doit être utilisé dans <StoreProvider>");
  return s;
}
