/* Génère docs/PRICING.md : npm run pricing */
import { writeFileSync } from "node:fs";
import { PRODUCTS } from "../src/data/products";
import { analyze, scenarioPrices } from "../src/lib/pricing";
import { PRICING_ASSUMPTIONS as A, SHIPPING } from "../src/lib/config";

const e = (n: number) => n.toFixed(2).replace(".", ",") + " €";
let md = `# Rentabilité indicative – CacheZone

> Hypothèses **non vérifiées** : coûts fournisseur « évoqués » dans le fichier Excel, taux USD→EUR ${A.usdToEur},
> livraison fournisseur ${e(A.supplierShippingEur)}/commande, TVA ${A.vatRate * 100} %, frais de paiement ${A.paymentPct * 100} % + ${e(A.paymentFixed)},
> retours ${A.returnsRate * 100} % du HT, publicité ${e(A.adCostPerOrder)}/commande, livraison client ${e(SHIPPING.standard.price)} TTC.
> Chiffre d'affaires ≠ marge brute ≠ bénéfice net : la colonne « Contribution » est avant frais fixes, abonnements et impôts.

| # | Produit | Coût fourn. | Scénarios 2× / 2,5× / 3× | Prix retenu | Multiplicateur | Marge brute | Contribution après pub |
|---|---|---|---|---|---|---|---|
`;
for (const p of PRODUCTS) {
  if (p.costUSD === null || p.priceTTC === null) {
    md += `| ${p.id} | ${p.name} | À vérifier | – | **À définir** | – | – | – |\n`;
    continue;
  }
  const m = analyze(p.costUSD, p.priceTTC);
  md += `| ${p.id} | ${p.name} | ${e(m.costEur)} | ${scenarioPrices(p.costUSD).map(e).join(" / ")} | **${e(p.priceTTC)}** | ×${m.multiplier.toFixed(1)} | ${e(m.grossMargin)} | ${e(m.netContribution)} |\n`;
}
md += `
## Lecture
- Avec ${e(A.adCostPerOrder)} de publicité par commande, les références à moins de ~15 € de panier sont **peu ou pas rentables à l'unité** : vendre en lots / ventes croisées, ou tester d'abord en organique.
- L'offre « -${10} % dès 3 articles » (config) réduit encore la marge : à recalculer.
- Le multiplicateur 2–3× est un objectif ; les prix sont arrondis au « x,90 » et plafonnés par la valeur perçue (un faux chargeur à 25 € serait invendable).
`;
writeFileSync(new URL("../docs/PRICING.md", import.meta.url), md);
console.log("docs/PRICING.md généré");
