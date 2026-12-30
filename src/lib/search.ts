/** Texte sans accents ni majuscules, apostrophes et espaces simplifiés, pour chercher « equilibrage » ou « l'eau ». */
export const plain = (x: string) => x.normalize('NFKD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').toLowerCase().trim();
