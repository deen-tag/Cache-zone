# CacheZone — édition Studio

Cette édition ajoute une passe de direction artistique et d'ergonomie au projet existant.

## Améliorations

- Nouvelle section éditoriale « L'univers CacheZone » sur l'accueil, avec composition graphique dédiée, cercles orbitaux et mise en scène du produit vedette.
- Hiérarchie de texte et micro-détails renforcés sur les cartes produits.
- États actifs explicites sur la barre d'onglets mobile.
- Lien d'accès direct au contenu pour la navigation clavier.
- Espace réservé en bas des pages mobiles pour éviter que la barre fixe ne masque le contenu.
- Respect de `prefers-reduced-motion` pour les animations ajoutées.

## Limites et vérifications indispensables

- Les visuels du catalogue restent des illustrations conceptuelles et non des photographies contractuelles des références fournisseurs.
- Les prix sont provisoires tant que les annonces et coûts d'expédition fournisseurs ne sont pas confirmés.
- L'installation des dépendances n'a pas été possible dans l'environnement de préparation. La compilation Next.js, le contrôle TypeScript complet et les tests en navigateur restent donc à exécuter localement.
- Avant toute mise en production : sécuriser ou retirer l'administration de démonstration, connecter les services réellement utilisés, renseigner les clés de paiement, vérifier les pages légales et contrôler la conformité des produits.

## Lancer le projet

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
