/**
 * Caractéristiques affichées sur les fiches produit.
 * Uniquement ce qui est annoncé par le fournisseur ; les mesures sont approximatives.
 * Une ligne absente = information inconnue : elle n'est pas affichée aux clients
 * (la page /admin liste ce qui manque).
 */
export type Spec = { label: string; value: string };

export const SPECS: Record<string, Spec[]> = {
  "allume-cigare-cachette": [
    { label: "Dimensions", value: "env. 3,5 cm de long × Ø 1,8 cm" },
    { label: "Aspect", value: "Bouchon noir, corps chromé" },
    { label: "Fonction", value: "Rangement uniquement" },
  ],
  "chargeur-cachette": [
    { label: "Aspect", value: "Boîtier blanc, prise européenne, port USB-C" },
    { label: "Fonction", value: "Rangement uniquement (ne charge pas)" },
  ],
  "adaptateur-secteur-cachette": [
    { label: "Dimensions", value: "env. 8,5 × 3,2 × 4,3 cm" },
    { label: "Aspect", value: "Boîtier noir nervuré, câble avec fiche" },
    { label: "Fonction", value: "Rangement uniquement (n'alimente rien)" },
  ],
  "cle-voiture-cachette": [
    { label: "Aspect", value: "Coque noire à 3 boutons, lame chromée" },
    { label: "Modèles", value: "2 styles de coque, expédiés au hasard" },
    { label: "Fonction", value: "Rangement uniquement (n'ouvre aucun véhicule)" },
  ],
  "ceinture-cache-billets": [
    { label: "Matière", value: "Toile noire, boucle plastique" },
    { label: "Largeur", value: "3,8 cm" },
    { label: "Longueur", value: "jusqu'à 120 cm, raccourcissable" },
    { label: "Compartiment", value: "Poche zippée intérieure" },
  ],
  "ampoule-cachette": [
    { label: "Dimensions", value: "env. 14,5 cm de haut × Ø 8 cm" },
    { label: "Poids", value: "100 g" },
    { label: "Culot", value: "E27 (n'éclaire pas)" },
  ],
  "aerosol-cachette": [
    { label: "Dimensions", value: "env. 16 cm de haut × Ø 6,5 cm" },
    { label: "Poids", value: "190 g" },
    { label: "Matériau", value: "Acier" },
    { label: "Ouverture", value: "Fond à dévisser" },
  ],
  "arroseur-cachette": [
    { label: "Dimensions", value: "env. 9,9 cm de haut × Ø 5,4 cm" },
    { label: "Matériau", value: "Plastique noir" },
    { label: "Usage", value: "À planter dans la terre ou la pelouse" },
  ],
  "brosse-cachette": [
    { label: "Dimensions", value: "env. 22,5 cm de long × 8 cm de large" },
    { label: "Compartiment", value: "env. Ø 3 cm × 11 cm de profondeur" },
    { label: "Ouverture", value: "Dessous à dévisser" },
  ],
  "tournevis-cachette": [
    { label: "Manche", value: "env. 14 mm de large" },
    { label: "Compartiment", value: "Cylindrique, bout du manche à dévisser" },
  ],
  "batterie-externe-cachette": [
    { label: "Dimensions", value: "env. 9 cm de haut × Ø 2 cm" },
    { label: "Matériaux", value: "Alliage d'aluminium et plastique" },
    { label: "Fonction", value: "Rangement (livré sans batterie ni câble)" },
  ],
  "gourde-cachette": [
    { label: "Dimensions", value: "env. 32 cm de haut × 8 cm de large" },
    { label: "Matériau", value: "Acier inoxydable noir, avec mousqueton" },
    { label: "Compartiment", value: "env. 7 cm, séparé et étanche, fond à dévisser" },
  ],
  "canettes-cachette": [
    { label: "Contenu", value: "Lot de 3 fausses canettes en métal" },
    { label: "Présentation", value: "Chaque canette dans son étui transparent" },
    { label: "Ouverture", value: "Haut à dévisser" },
  ],
  "montre-cachette": [
    { label: "Aspect", value: "Boîtier argenté, lunette noire" },
    { label: "Bracelet", value: "Silicone noir" },
    { label: "Vendue", value: "À l'unité" },
  ],
  "horloge-cachette": [
    { label: "Dimensions", value: "env. Ø 25 cm × 7 cm d'épaisseur" },
    { label: "Compartiment", value: "env. 21 cm de large, en plusieurs espaces" },
    { label: "Mécanisme", value: "Quartz (fonctionne comme une horloge)" },
    { label: "Fixation", value: "Accrochage mural au dos" },
  ],
  "etagere-cachette": [
    { label: "Dimensions", value: "env. 17 × 7 cm (marge d'erreur 1 à 3 cm)" },
    { label: "Matériau", value: "Plastique, finition mate" },
    { label: "Ouverture", value: "Partie coulissante" },
  ],
  "livre-coffre-fort": [
    { label: "Dimensions", value: "env. 18 × 11,5 × 5,5 cm (marge d'erreur 1 à 3 cm)" },
    { label: "Matériau", value: "Boîtier en acier, charnière" },
    { label: "Fermeture", value: "À clé (2 clés fournies)" },
  ],
  "marqueur-cachette": [
    { label: "Dimensions", value: "env. 15 cm de long" },
    { label: "Poids", value: "12 g" },
    { label: "Particularité", value: "La pointe reste utilisable comme un marqueur" },
  ],
};

export const getSpecs = (slug: string): Spec[] => SPECS[slug] ?? [];

/** Pour /admin : informations clés encore inconnues. */
export const missingSpecs = (slug: string): string[] => {
  const labels = getSpecs(slug).map((s) => s.label);
  const has = (...k: string[]) => k.some((x) => labels.includes(x));
  const out: string[] = [];
  if (!has("Dimensions", "Manche", "Largeur")) out.push("dimensions");
  if (!has("Matériau", "Matériaux", "Matière")) out.push("matériau");
  return out;
};
