import type { LiveName } from '../../lib/types';
import { typo } from '../../i18n/typo';

/** Textes des schémas à manipuler : ce qu'on voit, et le rôle de chaque pièce qu'on touche. */
export const live: Record<LiveName, { alt: string; parts: Record<string, [name: string, role: string]>; w: Record<string, string> }> = typo({
  vase: { alt: 'Vase d’expansion coupé en deux : l’eau en haut, le gaz en bas, la membrane entre les deux, avec un manomètre.',
    parts: { eau: ['Eau', 'L’eau en trop entre ici quand le circuit chauffe.'], membrane: ['Membrane', 'Un caoutchouc souple. Il sépare l’eau du gaz.'], gaz: ['Gaz', 'Il se laisse écraser comme un ressort, puis repousse l’eau.'], valve: ['Valve', 'Comme sur un pneu. On y contrôle le gaz, côté eau vidé.'], soupape: ['Soupape', 'Elle s’ouvre à 3 bar pour protéger l’installation.'] },
    w: { temp: 'Température de l’eau', state: 'État du vase', ok: 'Bien gonflé', plat: 'Dégonflé', petit: 'Trop petit', extra: 'Eau en plus : {x} litres sur 100.', press: 'Pression : {x} bar.', open: 'La soupape s’ouvre : le vase ne peut plus prendre l’eau.', fine: 'Le gaz s’écrase, la pression reste sous 3 bar.' } },
  frigo: { alt: 'Le cycle du froid : compresseur, condenseur, détendeur et évaporateur reliés en boucle.',
    parts: { compresseur: ['1. Compresseur', 'Il aspire un gaz froid et le serre. Le gaz sort à haute pression et très chaud.'], condenseur: ['2. Condenseur', 'Le gaz chaud donne sa chaleur et redevient liquide.'], detendeur: ['3. Détendeur', 'Un passage étroit : la pression tombe d’un coup, et la température aussi.'], evaporateur: ['4. Évaporateur', 'Le liquide froid bout en prenant la chaleur de l’air, même si l’air est frais.'] },
    w: { state: 'Situation', ok: 'Normal', manque: 'Manque de fluide', sale: 'Condenseur sale', next: 'Pièce suivante', prev: 'Pièce précédente', bp: 'Basse pression', hp: 'Haute pression', sh: 'Surchauffe', sc: 'Sous-refroidissement', note: 'Exemple avec du R32, en climatisation. Pressions lues au manomètre.' } },
  pompe: { alt: 'Graphique : la courbe du circulateur descend, celle du réseau monte. Elles se croisent au point de fonctionnement.',
    parts: { pompe: ['Courbe du circulateur', 'Plus le débit est grand, moins il reste de force pour pousser.'], reseau: ['Courbe du réseau', 'Deux fois plus de débit : quatre fois plus de frottement.'], point: ['Point de fonctionnement', 'Là où les deux courbes se croisent. C’est le vrai débit.'] },
    w: { speed: 'Réglage du circulateur', close: 'Fermeture des robinets', q: 'Débit', h: 'Hauteur', res: 'Débit : {q} m³/h. Hauteur : {h} m.' } },
  v3v: { alt: 'Vanne trois voies : une entrée chaude, une entrée de retour, une sortie mélangée.',
    parts: { chaud: ['Arrivée chaude', 'L’eau vient de la chaudière à 60 °C.'], retour: ['Retour', 'L’eau revient du plancher à 30 °C.'], sortie: ['Sortie', 'Le mélange part vers le plancher.'] },
    w: { open: 'Part d’eau chaude', res: 'Départ plancher : {t} °C.', hot: 'Trop chaud pour un plancher : la sécurité doit couper.', fine: 'Température possible pour un plancher.' } },
  decouplage: { alt: 'Bouteille de découplage entre le circuit de la chaudière à gauche et celui des radiateurs à droite.',
    parts: { primaire: ['Circuit primaire', 'Il va de la chaudière à la bouteille, avec son propre circulateur.'], bouteille: ['Bouteille', 'Un gros tube où l’eau ralentit. Les deux circuits ne se gênent plus.'], secondaire: ['Circuit secondaire', 'Il va de la bouteille aux radiateurs.'] },
    w: { p: 'Débit primaire', s: 'Débit secondaire', dep: 'Départ radiateurs : {a} °C. Retour chaudière : {b} °C.', eq: 'Débits égaux : l’eau traverse sans se mélanger.', more: 'Plus de débit côté chaudière : de l’eau chaude redescend et réchauffe le retour.', less: 'Plus de débit côté radiateurs : de l’eau froide remonte et refroidit le départ.' } },
  branchement: { alt: 'Deux lampes branchées en série ou en parallèle sur 230 volts.',
    parts: { serie: ['En série', 'Un seul chemin : le même courant passe partout et la tension se partage.'], parallele: ['En parallèle', 'Chaque appareil a son chemin : chacun reçoit 230 V et les courants s’ajoutent.'] },
    w: { kind: 'Branchement', serie: 'Série', parallele: 'Parallèle', burnt: 'Une lampe est coupée', each: 'Chaque lampe reçoit {u} V. Courant total : {i} A.', none: 'Le chemin est coupé : plus rien ne marche.', one: 'L’autre lampe reçoit toujours 230 V : elle marche.' } },
});
