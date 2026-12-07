/**
 * Avis clients RÉELS uniquement. Laissez vide tant qu'il n'y a pas de vraies commandes.
 * Ne jamais y mettre d'avis inventés ou d'avis recopiés des maquettes.
 */
export interface Review { id: string; productSlug: string; author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date: string }
export const REVIEWS: Review[] = [];
