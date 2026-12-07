# CacheZone — boutique e-commerce (Next.js 15 · TypeScript · Tailwind · Lucide)

> ⚠️ **Ce projet a été écrit sans pouvoir être compilé ni lancé** (pas d'accès npm dans l'environnement de création).
> Il n'a donc **pas été testé dans un navigateur**. Premier réflexe : `npm install && npm run typecheck && npm run build`,
> et corriger les éventuelles erreurs avant tout.

## Lancer en local

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run typecheck  # vérification TypeScript
npm run build      # build de production
npm run pricing    # régénère docs/PRICING.md
```

## Ce qui est réel / ce qui est démo

| Élément | État |
|---|---|
| Catalogue de 18 produits, filtres, tri, recherche, favoris, panier persistant | Fonctionnel (données dans `src/data/products.ts`) |
| Calcul panier : sous-total, remise lot, livraison, total | Fonctionnel (`src/lib/cart-math.ts`, recalculé côté serveur au paiement) |
| Paiement Stripe Checkout | Préparé (`src/app/api/checkout`), **à tester en mode test Stripe**. Sans `STRIPE_SECRET_KEY` : erreur claire, aucun faux paiement |
| Confirmation de commande | Affichée uniquement si Stripe confirme `paid` côté serveur |
| Mode démo (`NEXT_PUBLIC_DEMO_MODE=true`) | Bouton « Simuler une commande », commande étiquetée DÉMO. **À désactiver en production** |
| Comptes, commandes, suivi | Démo locale (localStorage), sans vrai mot de passe. À remplacer via `src/lib/services.ts` |
| Newsletter, formulaire de contact | Validés mais **non envoyés** (démo) |
| Page `/admin` | Lecture seule, **non protégée** : à protéger ou supprimer |
| Avis clients | Vide volontairement (`src/data/reviews.ts`) : uniquement de vrais avis |

## Recherche produits (voir `docs/RECHERCHE_PRODUITS.md`)

Quelques candidats AliExpress ont été repérés via des pages de suivi de prix ; les annonces, prix finaux, frais vers la France, variantes et conformité restent à vérifier auprès des vendeurs. Ne pas traiter les prix suivis comme des devis.

## Données à compléter (voir `docs/A_VERIFIER.md`)

- Visuels : 20 illustrations conceptuelles sont présentes dans `public/produits/` et marquées « Visuel conceptuel · à confirmer ». Elles ne sont pas des photos contractuelles : les remplacer par des photos réelles autorisées du fournisseur ou des échantillons avant la mise en vente.
- Prix des produits 3, 15 et 20 (« à vérifier » dans l'Excel) : renseigner `costUSD` et `priceTTC`.
- Dimensions, matériaux, variantes : ajouter une fois vérifiées.
- Coordonnées légales, textes juridiques, délais de livraison : `src/lib/config.ts` et pages légales.

## Configuration rapide (`src/lib/config.ts`)

Frais et délais de livraison, activation de l'express, seuil de livraison offerte, remise sur lot, hypothèses de marge.

## Mise en ligne (Vercel)

1. Poussez le dossier sur GitHub.
2. Sur vercel.com : *Add New → Project*, importez le dépôt (Next.js détecté automatiquement).
3. Variables d'environnement : `NEXT_PUBLIC_SITE_URL` (votre domaine), `NEXT_PUBLIC_DEMO_MODE=false`, `STRIPE_SECRET_KEY` (clé **test** d'abord).
4. Déployez, puis faites une commande en mode test Stripe (carte 4242 4242 4242 4242).
5. Ajoutez votre domaine, passez Stripe en mode live seulement après validation de `docs/A_VERIFIER.md`.

## Branchement d'un backend

Remplacez le contenu de `src/lib/services.ts` (commandes) et `src/data/*` (catalogue) par vos appels API/BDD. Prévoir aussi : webhook Stripe (`checkout.session.completed`) pour enregistrer la commande côté serveur — la vérification actuelle au retour de page ne suffit pas si le client ferme l'onglet.

## Édition visuelle CacheZone — décembre 2026

Cette version apporte une direction artistique plus éditoriale et premium :
- En-tête clair ivoire avec navigation plus lisible et annonce prune foncé.
- Nouvelle hero d'accueil sombre, typographie expressive, grille discrète, halo violet et visuel produit encadré.
- Sections d'accueil mieux hiérarchisées : univers/catégories, sélection, bloc de marque, nouveautés et réassurance.
- Cartes produits plus soignées : ratio image, badges conceptuels explicites, favoris, prix et bouton d'action harmonisés.
- Palette et styles globaux affinés pour un rendu cohérent sur les pages internes.

Les images restent des visuels conceptuels générés et ne doivent pas être présentées comme des photos fournisseur authentifiées. Le projet n'a pas été compilé dans cet environnement : exécuter `npm install`, `npm run typecheck`, puis `npm run build` dans un environnement avec accès au registre npm avant déploiement.

## Édition Studio

Voir `docs/EDITION_STUDIO.md` pour le détail des dernières finitions visuelles, des améliorations mobiles et des vérifications restant à effectuer avant publication.
