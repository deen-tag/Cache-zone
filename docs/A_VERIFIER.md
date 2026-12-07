# À vérifier avant la mise en vente

Ceci n'est pas un avis juridique : faites valider par un professionnel (expert-comptable, juriste, CCI).

## Produits
- [ ] Prix fournisseur réels (le fichier Excel ne contient que des repères en $ non vérifiés ; produits 3, 15, 20 sans prix).
- [ ] Liens AliExpress : ce sont des pages de **recherche**, pas des annonces. Choisir un vendeur, vérifier avis récents, photos clients, dimensions, matériaux.
- [ ] Commander des échantillons (conseil du fichier : 5 à 8 références d'abord, pas les 20).
- [ ] Photos réelles de chaque produit (droits d'utilisation inclus).
- [ ] Délais et frais de livraison réels vers la France ; adapter `SHIPPING`.

## Conformité France / UE
- [ ] Conformité de chaque produit (marquage CE si applicable, sécurité générale des produits, étiquetage, personne responsable dans l'UE / obligations d'importateur).
- [ ] Contact alimentaire pour mug et gourde (matériaux, déclaration de conformité).
- [ ] Faux chargeur, fausse prise, fausse batterie, fausse ampoule : vérifier qu'ils ne présentent aucun risque électrique et qu'ils sont décrits comme non fonctionnels.
- [ ] Certains objets imitant des produits courants peuvent poser question (contrefaçon, usage). Vérifier chaque fiche produit.
- [ ] TVA (franchise en base ou régime normal, OSS/IOSS pour importations), statut juridique, SIRET.
- [ ] Droit de rétractation 14 jours, garanties légales, médiateur de la consommation, mentions légales complètes (éditeur, hébergeur).
- [ ] RGPD : registre, politique de confidentialité, bandeau cookies si outils de mesure/publicité ajoutés.
- [ ] Marque « CacheZone » : disponibilité (INPI), nom de domaine, réseaux sociaux.

## Technique
- [ ] `npm run typecheck` et `npm run build` sans erreur (le code n'a pas pu être compilé à sa création).
- [ ] Tests Stripe en mode test, puis webhook `checkout.session.completed`.
- [ ] `NEXT_PUBLIC_DEMO_MODE=false` en production ; protéger ou supprimer `/admin`.
- [ ] Remplacer comptes/commandes de démo par un vrai backend.
- [ ] Test sur vrais iPhone et Android.

## Communication
- Aucune promesse de sécurité ou d'inviolabilité. Aucun faux avis, faux compteur ou fausse promotion (le site n'en contient pas : à maintenir).
