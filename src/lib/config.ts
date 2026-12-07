/**
 * Configuration centrale de CacheZone.
 * Tout ce qui est marqué `verified: false` doit être confirmé AVANT la mise en vente.
 */

export const SITE = {
  name: "CacheZone",
  slogan: "Cachez. Protégez. Emportez.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "contact@cachezone.fr", // à remplacer par l'adresse réelle
  phone: "", // vide tant qu'aucun numéro réel n'existe : rien n'est affiché
  address: "", // adresse légale de l'éditeur : à renseigner (mentions légales obligatoires)
  currency: "EUR",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE === "true",
};

export type ShippingMethodId = "standard" | "express";

export interface ShippingMethod {
  id: ShippingMethodId;
  label: string;
  price: number; // TTC, en euros
  delay: string;
  enabled: boolean;
  /** false = délai non confirmé auprès du fournisseur → affiché comme estimation */
  verified: boolean;
}

/** Tarifs configurables. L'express est désactivé tant qu'il n'est pas réellement disponible. */
export const SHIPPING: Record<ShippingMethodId, ShippingMethod> = {
  standard: {
    id: "standard",
    label: "Livraison standard",
    price: 4.9,
    delay: "10 à 20 jours ouvrés (estimation)",
    enabled: true,
    verified: false,
  },
  express: {
    id: "express",
    label: "Livraison express",
    price: 9.9,
    delay: "5 à 8 jours ouvrés (estimation)",
    enabled: false,
    verified: false,
  },
};

/** Seuil de livraison offerte : null = la livraison est toujours payante (choix par défaut). */
export const FREE_SHIPPING_THRESHOLD: number | null = null;

/** Offre réellement appliquée dans le panier (aucune fausse promotion). */
export const BUNDLE_OFFER = {
  active: true,
  minUnits: 3,
  percent: 10,
  label: "-10 % dès 3 articles dans le panier",
};

/** Hypothèses de rentabilité (à remplacer par les vraies valeurs). */
export const PRICING_ASSUMPTIONS = {
  usdToEur: 0.92, // taux indicatif, à vérifier
  supplierShippingEur: 3.0, // coût de livraison fournisseur supposé par commande, À VÉRIFIER
  vatRate: 0.2, // TVA France ; à confirmer selon votre statut
  paymentPct: 0.015, // frais Stripe indicatifs (cartes UE) : à vérifier
  paymentFixed: 0.25,
  returnsRate: 0.05, // provision retours/remboursements sur le HT
  adCostPerOrder: 6.0, // coût publicitaire par commande, hypothèse
};

export const CATEGORIES = [
  { slug: "maison-decoration", name: "Maison & décoration", short: "Maison", path: "/maison-decoration", blurb: "Des objets du décor qui cachent un rangement discret." },
  { slug: "accessoires-discrets", name: "Accessoires discrets", short: "Accessoires", path: "/accessoires-discrets", blurb: "Du petit rangement à emporter partout avec vous." },
  { slug: "coffres-securite", name: "Coffres & sécurité", short: "Coffres", path: "/coffres-securite", blurb: "Coffres, boîtes à code et rangements verrouillables." },
  { slug: "objets-du-quotidien", name: "Objets du quotidien", short: "Quotidien", path: "/objets-du-quotidien", blurb: "Le quotidien, avec un compartiment en plus." },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique" },
  { href: "/promotions", label: "Promotions" },
  { href: "/a-propos", label: "À propos" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
