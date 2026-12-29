import type { Fig, FigName } from '../../lib/types';

export const figs: Record<FigName, Fig> = {
  tubes: { alt: 'Trois tubes : un raccord fileté, un tube de cuivre 14×1 et un tube PER 16×1,5.', labels: { filete: '15/21 = 1/2"', cuivre: 'Cuivre 14×1', per: 'PER 16×1,5', int: '12 dedans', int2: '13 dedans' } },
  brasure: { alt: 'Un tube de cuivre emboîté dans un raccord, chauffé par une flamme, avec la baguette de brasure.', labels: { tube: 'Tube', raccord: 'Raccord', flamme: 'Flamme', baguette: 'Baguette' } },
  evacuation: { alt: 'Un lavabo, son siphon, le tuyau en pente et la colonne de chute qui monte à l’air libre.', labels: { siphon: 'Siphon', tuyau: 'Ø 32', pente: 'Pente 1 cm/m', chute: 'Chute', event: 'Air libre' } },
  receveur: { alt: 'Coupe d’une douche : receveur, support, bonde, évacuation et joint.', labels: { receveur: 'Receveur', support: 'Support plat', bonde: 'Bonde', evac: 'Ø 40 en pente', joint: 'Étanchéité' } },
  radiateur: { alt: 'Un radiateur avec son robinet, son té de réglage, son purgeur et ses écrous.', labels: { corps: 'Radiateur', robinet: 'Robinet', te: 'Té de réglage', purgeur: 'Purgeur', ecrou: 'Écrous' } },
  circuit: { alt: 'La boucle de chauffage : chaudière, départ, radiateur, retour et les organes du circuit.', labels: { depart: 'Départ', retour: 'Retour', circulateur: 'Circulateur', vase: 'Vase', soupape: 'Soupape', disconnecteur: 'Disconnecteur', filtre: 'Filtre' } },
  chaudiere: { alt: 'Une chaudière murale, sa ventouse et les tuyaux du dessous.', labels: { corps: 'Chaudière', support: 'Support', ventouse: 'Ventouse', depart: 'Départ', ecs: 'Eau chaude', gaz: 'Gaz', ef: 'Eau froide', retour: 'Retour', condensats: 'Condensats' } },
  ventouse: { alt: 'La ventouse vue en façade, avec les distances à la fenêtre et à l’entrée d’air, et sa pente vers la chaudière.', labels: { fenetre: '0,40 m', air: '0,60 m', pente: 'Pente 3 % vers la chaudière', fen: 'Fenêtre', ent: 'Entrée d’air' } },
  mano: { alt: 'Un manomètre dont l’aiguille est entre 1 et 1,5 bar.', labels: { bon: 'Entre 1 et 1,5 bar', unite: 'bar' } },
  volumes: { alt: 'Une baignoire et les volumes 0, 1 et 2 de la salle de bains.', labels: { v0: 'Volume 0', v1: 'Volume 1', v2: 'Volume 2', hv: 'Hors volumes', h: 'Haut. 2,25 m', l: '60 cm' } },
  tableau: { alt: 'Un tableau électrique avec différentiel, disjoncteurs, cadenas, trois fils et un VAT.', labels: { ddr: 'Différentiel', disjoncteur: 'Disjoncteur', cadenas: 'Cadenas', vat: 'VAT', terre: 'Terre', neutre: 'Neutre', phase: 'Phase' } },
  cycle: { alt: 'Le cycle de la pompe à chaleur : évaporateur, compresseur, condenseur et détendeur, en boucle.', labels: { evaporateur: 'Évaporateur', compresseur: 'Compresseur', condenseur: 'Condenseur', detendeur: 'Détendeur', dehors: 'Dehors', dedans: 'Dedans' } },
  pac: { alt: 'Une unité extérieure sur plots, avec son lit de cailloux et sa liaison vers la maison.', labels: { unite: 'Unité extérieure', support: 'Support', plots: 'Plots', condensats: 'Lit de cailloux', liaison: 'Liaisons' } },
  split: { alt: 'Un climatiseur split : unité intérieure, liaisons à travers le mur, unité extérieure et tuyau de condensats.', labels: { interieure: 'Unité intérieure', exterieure: 'Unité extérieure', liaisons: 'Liaisons', condensats: 'Condensats' } },
};
