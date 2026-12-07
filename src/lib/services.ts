/**
 * COUCHE D'ACCÈS AUX DONNÉES — point de raccordement du futur backend.
 *
 * Aujourd'hui : commandes stockées dans le navigateur (localStorage), donc DÉMO uniquement.
 * Demain : remplacer le contenu de ces fonctions par des appels à votre API / base de données
 * (Supabase, Prisma + Postgres, Medusa, Shopify Storefront…) sans toucher aux pages.
 */
import type { CartLine, Totals } from "./cart-math";

export interface OrderAddress {
  fullName: string; email: string; phone?: string; address: string; postalCode: string; city: string; country: string;
}

export interface Order {
  id: string;
  createdAt: string;
  lines: CartLine[];
  totals: Totals;
  shippingMethod: "standard" | "express";
  address: OrderAddress;
  /** demo = aucun paiement ; paid = confirmé par Stripe côté serveur */
  status: "demo" | "paid";
  stripeSessionId?: string;
}

const KEY = "cz_orders";

export const orderService = {
  list(): Order[] {
    try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Order[]; } catch { return []; }
  },
  save(order: Order) {
    const all = orderService.list().filter((o) => o.id !== order.id);
    localStorage.setItem(KEY, JSON.stringify([order, ...all]));
  },
  find(id: string) {
    return orderService.list().find((o) => o.id.toLowerCase() === id.trim().toLowerCase());
  },
  newId() {
    return "CZ" + new Date().getFullYear() + String(Math.floor(Math.random() * 1e6)).padStart(6, "0");
  },
};
