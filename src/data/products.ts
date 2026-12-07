import type { CategorySlug } from "@/lib/config";

/**
 * Catalogue de DÉMONSTRATION issu du fichier « CacheZone_catalogue_20_produits.xlsx ».
 * - costUSD : prix fournisseur « évoqué » (non vérifié). null = « À vérifier » dans le fichier.
 * - priceTTC : prix de vente recommandé (voir docs/PRICING.md). null = prix à définir, produit non achetable.
 * - images : rendus conceptuels générés pour la maquette ; à remplacer par des photos fournisseur autorisées avant publication.
 * - specs : on n'affiche que des informations vérifiées. Aucune dimension/matériau n'est inventé.
 */

export type IconName =
  | "Book" | "Plug" | "Coffee" | "Lightbulb" | "BatteryCharging" | "Wallet" | "KeyRound" | "Brush"
  | "PenLine" | "Battery" | "Magnet" | "Lock" | "Cylinder" | "Clock" | "ShieldCheck" | "Package"
  | "GlassWater" | "PlugZap" | "HardDrive" | "Box";

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: CategorySlug;
  icon: IconName;
  tagline: string;
  description: string;
  usage: string[];
  costUSD: number | null;
  priceTTC: number | null;
  images: string[];
  /** Image générée pour la maquette ; à remplacer par une photo fournisseur autorisée avant publication. */
  imageStatus?: "concept" | "verified";
  /** Mis en avant sur la page d'accueil (choix éditorial, pas un chiffre de ventes). */
  featured?: boolean;
  isNew?: boolean;
  seoTitle: string;
  seoDescription: string;
}

const NOTE =
  "Le compartiment sert à ranger de petits objets personnels ; il ne remplace pas un coffre certifié et aucune inviolabilité n'est garantie.";

function mk(
  id: number, slug: string, name: string, category: CategorySlug, icon: IconName,
  tagline: string, what: string, usage: string[], costUSD: number | null, priceTTC: number | null,
  extra: Partial<Product> = {},
): Product {
  return {
    id, slug, name, category, icon, tagline,
    description: `${what} ${NOTE}`,
    usage, costUSD, priceTTC, images: [`/produits/cachezone-concept-${String(id).padStart(2, "0")}.webp`], imageStatus: "concept",
    seoTitle: `${name} – objet avec compartiment caché | CacheZone`,
    seoDescription: `${name} : ${tagline.toLowerCase()} Rangement discret pour petits objets personnels. Livraison payante affichée avant validation.`,
    ...extra,
  };
}

export const PRODUCTS: Product[] = [
  mk(1, "allume-cigare-cachette", "Allume-Cigare Cachette", "accessoires-discrets", "Package",
    "Un faux allume-cigare noir et chromé, avec un petit rangement à l'intérieur.",
    "L'Allume-Cigare Cachette imite un allume-cigare de voiture (bouchon noir, corps chromé) et s'ouvre pour révéler un petit compartiment. Il mesure environ 3,5 cm de long pour 1,8 cm de diamètre. Objet factice : il ne chauffe pas et ne fonctionne pas comme un allume-cigare.",
    ["Ranger une carte SIM, une petite clé ou quelques pièces", "Rangement de poche ou de voiture", "Idée cadeau originale"],
    10.86, 24.9,
    {
      isNew: true, imageStatus: "verified",
      images: [1, 2, 3, 5].map((n) => `/produits/allume-cigare-cachette-${n}.webp`),
    }),
  mk(2, "chargeur-cachette", "Chargeur Cachette", "maison-decoration", "Plug",
    "Un faux chargeur USB-C blanc, avec un petit compartiment à l'intérieur.",
    "Le Chargeur Cachette reprend l'aspect d'un chargeur de téléphone (boîtier blanc, prise européenne, port USB-C) et s'ouvre pour révéler un espace de rangement : le couvercle s'ajuste étroitement sur le conteneur. Objet factice : il ne charge aucun appareil et ne doit jamais être branché sur une prise secteur.",
    ["Ranger des bijoux, de la monnaie ou des billets pliés", "Voyage, hôtel, festivals et sorties", "Rangement discret à la maison ou au bureau"],
    4.95, 14.9,
    {
      isNew: true, imageStatus: "verified",
      images: [1, 2, 3, 4, 5, 6].map((n) => `/produits/chargeur-cachette-${n}.webp`),
    }),
  mk(3, "adaptateur-secteur-cachette", "Adaptateur Secteur Cachette", "maison-decoration", "PlugZap",
    "Un faux bloc d'alimentation noir, avec un compartiment caché à l'intérieur.",
    "L'Adaptateur Secteur Cachette imite un bloc d'alimentation (boîtier noir nervuré, prise européenne, câble avec fiche) et s'ouvre pour révéler un espace de rangement. Dimensions : environ 8,5 × 3,2 × 4,3 cm. Objet factice : il n'alimente aucun appareil et ne doit jamais être branché sur une prise secteur.",
    ["Ranger des clés de secours, des bijoux ou des billets pliés", "Voyage, hôtel, valise", "Rangement discret près d'une multiprise ou au bureau"],
    4.34, 17.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3, 4].map((n) => `/produits/adaptateur-cachette-${n}.webp`) }),
  mk(4, "cle-voiture-cachette", "Clé de Voiture Cachette", "accessoires-discrets", "KeyRound",
    "Une fausse clé de voiture à 3 boutons, avec un compartiment caché.",
    "La Clé de Voiture Cachette imite une clé télécommande de voiture (coque noire à 3 boutons, lame chromée) et s'ouvre pour révéler un petit espace de rangement. Objet factice : elle n'ouvre aucun véhicule et n'émet aucun signal. Deux styles de coque existent (style A ou B) et le fournisseur les expédie au hasard : le modèle reçu peut différer de la photo principale.",
    ["Ranger des bijoux, des billets pliés ou de petits objets", "Porte-clés discret, poche ou sac", "Voyage et sorties"],
    4.34, 15.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3].map((n) => `/produits/cle-voiture-cachette-${n}.webp`) }),
  mk(5, "ceinture-cache-billets", "Ceinture Cache-Billets", "accessoires-discrets", "Wallet",
    "Une ceinture en toile avec une poche zippée cachée à l'intérieur.",
    "La Ceinture Cache-Billets est une ceinture en toile noire à boucle plastique dont l'intérieur cache une poche zippée, pour glisser des billets pliés, une carte ou une petite clé lors de vos déplacements. Largeur : 3,8 cm. Longueur : jusqu'à 120 cm, la sangle peut être raccourcie à la taille voulue.",
    ["Voyage, festivals et sorties", "Garder des billets de secours sur soi", "Usage au quotidien, pour homme comme pour femme"],
    4.77, 16.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3, 4].map((n) => `/produits/ceinture-cache-billets-${n}.webp`) }),
  mk(6, "ampoule-cachette", "Ampoule Cachette", "maison-decoration", "Lightbulb",
    "Une fausse ampoule blanche qui cache un espace de rangement.",
    "L'Ampoule Cachette ressemble à une ampoule classique à culot E27 et se dévisse en deux parties pour révéler un espace de rangement. Environ 14,5 cm de haut pour 8 cm de diamètre, 100 g. Objet factice : elle n'éclaire pas et ne doit jamais être vissée dans une douille reliée au courant.",
    ["Ranger bijoux, bracelets ou billets pliés", "Rangement discret à la maison, au garage ou au bureau", "Idée cadeau originale"],
    4.01, 15.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3].map((n) => `/produits/ampoule-cachette-${n}.webp`) }),
  mk(7, "aerosol-cachette", "Bombe Aérosol Cachette", "objets-du-quotidien", "Package",
    "Une fausse bombe aérosol en acier, avec un compartiment caché.",
    "La Bombe Aérosol Cachette imite une bombe de lubrifiant : le fond se dévisse pour révéler un espace de rangement. Environ 16 cm de haut pour 6,5 cm de diamètre, 190 g, en acier. Objet factice : elle ne contient aucun produit, ne se vaporise pas et ne doit pas être chauffée ni jetée au feu.",
    ["Ranger cartes, bijoux, montre ou petite monnaie", "Rangement discret au garage, à l'atelier ou dans un placard", "Idée cadeau originale"],
    6.52, 19.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3].map((n) => `/produits/aerosol-cachette-${n}.webp`) }),
  mk(8, "arroseur-cachette", "Arroseur Cachette de Jardin", "objets-du-quotidien", "Cylinder",
    "Un faux arroseur noir à planter dans la pelouse, avec un compartiment caché.",
    "L'Arroseur Cachette de Jardin imite une tête d'arroseur enterrée : on le plante dans la terre ou la pelouse et on dévisse le haut pour accéder à un compartiment, pour y glisser une clé de secours ou des billets pliés. Environ 9,9 cm de haut pour 5,4 cm de diamètre, en plastique noir. Objet factice : il n'arrose rien et ne se raccorde à aucun tuyau.",
    ["Cachette de clé de secours dans le jardin", "Rangement discret à l'extérieur, en pleine terre", "Idée cadeau pour la maison"],
    1.95, 12.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3].map((n) => `/produits/arroseur-cachette-${n}.webp`) }),
  mk(9, "brosse-cachette", "Brosse Cachette", "accessoires-discrets", "Brush",
    "Une brosse ronde noire avec un compartiment caché dans le manche.",
    "La Brosse Cachette imite une brosse ronde à cheveux à poils noirs et blancs. Le dessous se dévisse pour révéler un compartiment de rangement dans le corps de la brosse. Environ 22,5 cm de long pour 8 cm de large ; compartiment d'environ 3 cm de diamètre pour 11 cm de profondeur.",
    ["Ranger bijoux, billets roulés ou petites clés", "Trousse de toilette, salle de bain, valise", "Idée cadeau originale"],
    5.42, 17.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3, 4].map((n) => `/produits/brosse-cachette-${n}.webp`) }),
  mk(10, "tournevis-cachette", "Tournevis Cachette", "objets-du-quotidien", "Cylinder",
    "Un tournevis cruciforme noir dont le bout du manche cache un petit rangement.",
    "Le Tournevis Cachette ressemble à un petit tournevis cruciforme à manche noir. Le bout du manche se dévisse pour révéler un compartiment cylindrique, pour glisser des billets roulés ou de très petits objets. Manche d'environ 14 mm de large. Il s'agit avant tout d'un objet de rangement : sa résistance en usage comme outil n'est pas garantie.",
    ["Ranger des billets roulés ou une petite clé", "Boîte à outils, garage, voiture", "Idée cadeau originale"],
    8.58, 22.9,
    { isNew: true, imageStatus: "verified", images: [1, 2].map((n) => `/produits/tournevis-cachette-${n}.webp`) }),
  mk(11, "batterie-externe-cachette", "Batterie Externe Cachette", "accessoires-discrets", "BatteryCharging",
    "Un boîtier de batterie externe cylindrique avec un espace de rangement à l'intérieur.",
    "La Batterie Externe Cachette est un boîtier cylindrique en alliage d'aluminium et plastique, avec port micro USB d'un côté et port USB de l'autre, qui se dévisse pour révéler un espace de rangement. Environ 9 cm de haut pour 2 cm de diamètre. Livré sans batterie ni câble : tel quel, ce n'est pas une batterie chargée et il ne stocke aucune énergie.",
    ["Ranger une carte SIM, des billets roulés ou de petits objets", "Sac à dos, voyage, bureau", "Idée cadeau originale"],
    3.16, 14.9,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3].map((n) => `/produits/batterie-cachette-${n}.webp`) }),
  mk(12, "gourde-cachette", "Gourde Isotherme Cachette", "objets-du-quotidien", "GlassWater",
    "Une gourde isotherme noire avec un compartiment caché dans le fond.",
    "La Gourde Isotherme Cachette est une bouteille en acier inoxydable noire avec mousqueton, dont le fond se dévisse pour révéler un compartiment séparé d'environ 7 cm, étanche au liquide du corps de la gourde. Environ 32 cm de haut pour 8 cm de large. Vérifier la contenance et la conformité alimentaire avant toute utilisation pour boire.",
    ["Ranger clés, cartes ou écouteurs à la plage ou en salle de sport", "Sport, voyage, bureau", "Idée cadeau originale"],
    12.27, 29.9,
    { isNew: true, featured: true, imageStatus: "verified", images: [1, 2].map((n) => `/produits/gourde-cachette-${n}.webp`) }),
  mk(13, "canettes-cachette", "Canettes Cachette (lot de 3)", "objets-du-quotidien", "GlassWater",
    "Un lot de 3 fausses canettes de soda, avec un compartiment caché dans chacune.",
    "Le lot Canettes Cachette contient 3 fausses canettes de soda en métal, chacune livrée dans son étui transparent. Le haut de la canette se dévisse pour révéler un espace de rangement. Objets factices : elles ne contiennent aucune boisson et ne se boivent pas.",
    ["Ranger des billets, des bijoux ou des clés", "Rangement discret à la maison, en voyage ou au bureau", "Idée cadeau originale"],
    9.45, 29.99, // coût fournisseur 8,69 € (converti au taux de config 0,92), à confirmer
   
    { isNew: true, imageStatus: "verified", images: [1, 2, 3, 4].map((n) => `/produits/canettes-cachette-${n}.webp`) }),
  mk(14, "montre-cachette", "Montre Cachette", "accessoires-discrets", "Clock",
    "Une montre à bracelet silicone noir, dont le cadran s'ouvre sur un compartiment caché.",
    "La Montre Cachette ressemble à une montre de sport (boîtier argenté, lunette noire, bracelet en silicone noir) et son cadran s'ouvre pour révéler un petit compartiment, assez grand pour des bijoux ou de petits objets. Vendue à l'unité.",
    ["Ranger des bijoux, une bague ou de petits objets", "Voyage, sorties, rangement discret", "Idée cadeau originale"],
    null, null, // prix de vente à fixer une fois le coût fournisseur connu
   
    { isNew: true, imageStatus: "verified", images: [1, 2, 3, 4].map((n) => `/produits/montre-cachette-${n}.webp`) }),
  mk(15, "horloge-cachette", "Horloge Cachette", "maison-decoration", "Clock",
    "Une horloge murale à quartz, dont le cadran s'ouvre sur un compartiment caché.",
    "L'Horloge Cachette est une horloge murale à quartz (cadran blanc, cadre argenté) qui fonctionne comme une vraie horloge. Le cadran s'ouvre sur une charnière pour révéler un compartiment divisé en plusieurs espaces, pour ranger billets, bijoux, clés ou papiers. Environ 25 cm de diamètre pour 7 cm d'épaisseur, avec un compartiment intérieur d'environ 21 cm de large. Elle s'accroche au mur grâce aux fixations au dos.",
    ["Ranger billets, bijoux, clés ou papiers importants", "Rangement discret au salon, au bureau ou dans une chambre", "Idée cadeau originale"],
    16.3, 39.99,
    { isNew: true, featured: true, imageStatus: "verified", images: [1, 2, 3, 4, 5, 6].map((n) => `/produits/horloge-cachette-${n}.webp`) }),
  mk(16, "etagere-cachette", "Étagère Murale Cachette", "maison-decoration", "Box",
    "Une petite étagère murale blanche avec un tiroir coulissant caché.",
    "L'Étagère Murale Cachette est une petite étagère murale en plastique (finition mate, bords arrondis) dont une partie coulisse pour révéler un compartiment caché. Elle mesure environ 17 x 7 cm (marge d'erreur de 1 à 3 cm) et se pose en décoration : bibelots, petites plantes ou cadres photo.",
    ["Ranger clés, bijoux, montre ou petits objets", "Décoration d'entrée, de chambre ou de bureau", "Idée cadeau originale"],
    7.6, 29.99,
    { isNew: true, featured: true, imageStatus: "verified", images: [1, 2, 3, 4].map((n) => `/produits/etagere-cachette-${n}.webp`) }),
  mk(17, "livre-coffre-fort", "Livre Coffre-Fort", "coffres-securite", "Book",
    "Un faux dictionnaire en métal, avec un compartiment qui se ferme à clé.",
    "Le Livre Coffre-Fort ressemble à un gros dictionnaire (couverture en papier texturé, tranche de pages blanches) mais il s'agit d'un boîtier en acier avec charnière, qui s'ouvre avec une clé. Environ 18 x 11,5 x 5,5 cm (marge d'erreur de 1 à 3 cm), livré avec 2 clés. Il sert à ranger monnaie, billets, documents, bijoux ou petits objets.",
    ["Ranger documents, bijoux, clés ou argent liquide", "Rangement discret sur une étagère ou une bibliothèque", "Idée cadeau originale"],
    14.34, 39.99,
    { isNew: true, featured: true, imageStatus: "verified", images: [1, 2, 3, 4, 5].map((n) => `/produits/livre-coffre-fort-${n}.webp`) }),
  mk(18, "marqueur-cachette", "Marqueur Cachette", "objets-du-quotidien", "PenLine",
    "Un faux marqueur permanent gris et noir, avec un tube caché sous la coque.",
    "Le Marqueur Cachette ressemble à un marqueur permanent ordinaire (coque grise, capuchon noir avec clip). La coque se dévisse pour révéler un tube creux où ranger billets pliés, boucles d'oreilles, bagues ou petits bijoux, et la pointe reste utilisable comme un vrai marqueur. Environ 15 cm de long pour 12 g, il se glisse dans une poche de chemise, une trousse ou un tiroir de bureau.",
    ["Ranger un billet plié, une bague ou de petits bijoux", "Poche, trousse, bureau ou voyage", "Idée cadeau originale"],
    3.58, 9.99,
    { isNew: true, imageStatus: "verified", images: [1, 2, 3].map((n) => `/produits/marqueur-cachette-${n}.webp`) }),
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const isPurchasable = (p: Product) => p.priceTTC !== null;
export const productsByCategory = (c: CategorySlug) => PRODUCTS.filter((p) => p.category === c);
export const similarProducts = (p: Product, n = 4) =>
  [...PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id),
   ...PRODUCTS.filter((x) => x.category !== p.category)].slice(0, n);
