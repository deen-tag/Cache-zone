import { PRICING_ASSUMPTIONS as A, SHIPPING } from "./config";

export interface Margin {
  costEur: number;
  revenueHT: number;
  grossMargin: number; // CA HT − coût produit − livraison fournisseur
  fees: number;
  returns: number;
  ads: number;
  netContribution: number; // après frais de paiement, retours et pub (hors frais fixes et impôts)
  multiplier: number;
}

/** Calcule la rentabilité d'une commande d'un seul produit (livraison standard payée par le client). */
export function analyze(costUSD: number, priceTTC: number): Margin {
  const costEur = costUSD * A.usdToEur;
  const shipTTC = SHIPPING.standard.price;
  const revenueHT = (priceTTC + shipTTC) / (1 + A.vatRate);
  const grossMargin = revenueHT - costEur - A.supplierShippingEur;
  const fees = (priceTTC + shipTTC) * A.paymentPct + A.paymentFixed;
  const returns = (priceTTC / (1 + A.vatRate)) * A.returnsRate;
  const ads = A.adCostPerOrder;
  return {
    costEur, revenueHT, grossMargin, fees, returns, ads,
    netContribution: grossMargin - fees - returns - ads,
    multiplier: priceTTC / costEur,
  };
}

/** Arrondi psychologique en x,90. */
export const roundPrice = (v: number) => Math.max(0.9, Math.round(v) - 0.1);

export const scenarioPrices = (costUSD: number) =>
  [2, 2.5, 3].map((m) => roundPrice(costUSD * A.usdToEur * m));
