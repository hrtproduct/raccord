import type { Lesson } from '../../lib/types';

const ELEC = 'Le courant peut tuer. Ici tu apprends la théorie. Pour intervenir en vrai, il faut une formation et une habilitation électrique donnée par ton employeur.';

export const electricite: Lesson[] = [
  {
    id: 'elec-couper', theme: 'electricite', family: 'Sécurité', reviewed: false, minutes: 5,
    title: 'Travailler hors tension : la consignation',
    intro: 'Quatre gestes, toujours dans le même ordre. Ils sauvent des vies.',
    safety: ELEC, sources: ['inrs', 'metier'],
    steps: [
      { title: 'Séparer', fig: 'tableau', hl: ['disjoncteur'], text: 'Ouvre le disjoncteur du circuit. Il doit couper tous les fils actifs : la phase et le neutre.', why: 'On coupe au disjoncteur parce qu’un interrupteur ne coupe souvent qu’un seul fil. L’autre peut rester dangereux.' },
      { title: 'Condamner', fig: 'tableau', hl: ['cadenas'], text: 'Bloque le disjoncteur avec un cadenas et une pancarte. Garde la clé sur toi.', why: 'On met un cadenas parce que quelqu’un pourrait rallumer sans savoir que tu travailles.' },
      { title: 'Identifier', fig: 'tableau', hl: ['disjoncteur'], text: 'Assure-toi que tu as coupé le bon circuit : repères, schéma, étiquettes.', why: 'On vérifie que c’est le bon circuit parce que les étiquettes du tableau sont parfois fausses.' },
      { title: 'Vérifier l’absence de tension', fig: 'tableau', hl: ['vat'], text: 'Mesure avec un VAT, à l’endroit où tu travailles, entre tous les fils. Teste l’appareil avant et après.', why: 'On teste le VAT avant et après parce qu’un VAT en panne n’affiche rien… exactement comme un circuit coupé.' },
      { title: 'Rallumer proprement', scene: 'bulle:Prévenir > cadenas:Retirer le cadenas > disjon:Remettre', text: 'Quand c’est fini : range, préviens tout le monde, retire le cadenas, puis remets le courant.', why: '+ Celui qui a posé le cadenas est celui qui l’enlève.' },
    ],
    exercises: [
      { id: 'el-1', type: 'ordre', q: 'Remets les quatre gestes dans l’ordre.', items: ['Séparer', 'Condamner', 'Identifier', 'Vérifier l’absence de tension'], explain: 'Séparer, condamner, identifier, vérifier : S-C-I-V.' },
      { id: 'el-2', type: 'qcm', q: 'Quel appareil prouve qu’il n’y a plus de tension ?', good: 'Le VAT', bad: ['Le tournevis testeur', 'Une ampoule', 'Le manomètre'], explain: 'VAT = vérificateur d’absence de tension. Le tournevis testeur n’est pas fiable.' },
      { id: 'el-3', type: 'vf', q: 'On teste le VAT avant et après la mesure.', good: true, explain: 'Oui : sinon tu ne sais pas s’il marche.' },
      { id: 'el-4', type: 'qcm', q: 'Pourquoi mettre un cadenas ?', good: 'Pour que personne ne rallume', bad: ['Pour éviter le vol', 'Pour garder le tableau propre', 'Pour baisser la tension'], explain: 'Le cadenas te protège des autres.' },
      { id: 'el-5', type: 'vf', q: 'Éteindre une lampe à l’interrupteur suffit pour travailler dessus.', good: false, explain: 'Non : il peut rester du courant. On coupe au tableau et on vérifie.' },
    ],
  },
  {
    id: 'elec-circuits', theme: 'electricite', family: 'Circuits', reviewed: false, minutes: 5,
    title: 'Fils, sections et disjoncteurs',
    intro: 'La couleur dit à quoi sert le fil. La section dit combien il peut porter.',
    safety: ELEC, sources: ['engie', 'legrand', 'metier'],
    steps: [
      { title: 'Les couleurs', fig: 'tableau', hl: ['terre', 'neutre', 'phase'], text: 'Vert et jaune : la terre, toujours.\nBleu : le neutre.\nRouge, marron ou noir : la phase.', why: '+ Dans une vieille maison, les couleurs peuvent mentir. On vérifie toujours.' },
      { title: 'La section', scene: 'filfin:1,5 mm² | filmoyen:2,5 mm² | filgros:6 mm²', text: 'C’est la surface de cuivre, en mm². Plus l’appareil est puissant, plus le fil est gros.', why: 'On grossit le fil parce qu’un fil trop fin chauffe et peut mettre le feu.' },
      { title: 'Trois couples à retenir', fig: 'tableau', hl: ['disjoncteur'], text: '1,5 mm² → 16 A maximum.\n2,5 mm² → 20 A maximum.\n6 mm² → 32 A maximum.', why: 'On respecte ces couples parce que le disjoncteur protège le fil. S’il est trop fort, le fil brûle avant qu’il coupe.' },
      { title: 'Le chauffe-eau', scene: 'disjon:20 A > filmoyen:2,5 mm² > ballon:Pour lui seul', text: 'Il a son propre circuit : 2,5 mm² et 20 A. On l’appelle un circuit dédié.', why: 'On lui donne son propre circuit parce qu’il consomme beaucoup, et longtemps.' },
      { title: 'Le différentiel 30 mA', fig: 'tableau', hl: ['ddr'], text: 'Il compare le courant qui part et celui qui revient. S’il en manque, il coupe.', why: 'S’il manque du courant au retour, il passe peut-être par quelqu’un : il faut couper tout de suite. Le disjoncteur protège les fils, le différentiel protège les gens.' },
    ],
    exercises: [
      { id: 'cc-1', type: 'paires', q: 'Relie chaque section à son disjoncteur maximum.', pairs: [['1,5 mm²', '16 A'], ['2,5 mm²', '20 A'], ['6 mm²', '32 A']], explain: '1,5 → 16 A, 2,5 → 20 A, 6 → 32 A.' },
      { id: 'cc-2', type: 'qcm', q: 'De quelle couleur est le fil de terre ?', good: 'Vert et jaune', bad: ['Bleu', 'Rouge', 'Noir'], explain: 'Vert et jaune : c’est toujours la terre, et rien d’autre.' },
      { id: 'cc-3', type: 'devinette', q: 'Qui suis-je ?', clues: ['Je compare ce qui part et ce qui revient.', 'Je coupe pour 30 milliampères.', 'Je protège les gens.'], good: 'Le différentiel', bad: ['Le fusible', 'Le compteur', 'Le contacteur'], explain: 'S’il manque du courant au retour, il coupe aussitôt.' },
      { id: 'cc-4', type: 'vf', q: 'Si un disjoncteur saute souvent, on peut en mettre un plus fort.', good: false, explain: 'Non : le fil ne serait plus protégé. On cherche la cause.' },
      { id: 'cc-5', type: 'qcm', q: 'Quel circuit pour un chauffe-eau électrique ?', good: '2,5 mm² et 20 A, pour lui seul', bad: ['1,5 mm² avec les lampes', '1,5 mm² et 32 A', 'Sur une prise de la cuisine'], explain: 'Un circuit dédié en 2,5 mm², protégé en 20 A.' },
    ],
  },
  {
    id: 'elec-sdb', theme: 'electricite', family: 'Salle de bains', reviewed: false, minutes: 5,
    title: 'Les volumes de la salle de bains',
    intro: 'L’eau et le courant ne vont pas ensemble. La norme découpe la pièce en volumes.',
    safety: ELEC, sources: ['chevrollier', 'legrand'],
    steps: [
      { title: 'Volume 0 : dans l’eau', fig: 'volumes', hl: ['v0'], text: 'C’est l’intérieur de la baignoire ou du receveur. Seulement de la très basse tension : 12 V.', why: 'On se limite à 12 V parce que dans l’eau, la peau conduit très bien le courant.' },
      { title: 'Volume 1 : au-dessus', fig: 'volumes', hl: ['v1'], text: 'Il monte à 2,25 m au-dessus du fond de la baignoire ou du receveur.' },
      { title: 'Volume 2 : 60 cm autour', fig: 'volumes', hl: ['v2'], text: 'C’est une bande de 60 cm autour du volume 1. On y met du matériel de classe II protégé par un différentiel 30 mA.', why: '+ Classe II = double isolation. Son symbole : un carré dans un carré.' },
      { title: 'Hors volumes', fig: 'volumes', hl: ['hv'], text: 'Plus loin, les prises sont permises, protégées par un différentiel 30 mA.', why: '+ Le chauffe-eau à ballon se place ici, hors volumes.' },
      { title: 'Le code IP', scene: 'ip4:IPX4 : gouttes | ip5:IPX5 : jets | ip7:IPX7 : sous l’eau', text: 'IPX4, IPX5, IPX7 : plus le dernier chiffre est grand, mieux l’appareil résiste à l’eau. Volume 0 : IPX7. Volume 2 : IPX4 au moins.' },
    ],
    exercises: [
      { id: 'sb-1', type: 'paires', q: 'Relie chaque volume à sa place.', pairs: [['Volume 0', 'Dans la baignoire'], ['Volume 1', 'Au-dessus, jusqu’à 2,25 m'], ['Volume 2', '60 cm autour'], ['Hors volumes', 'Plus loin']], explain: 'Du plus dangereux (0) au moins dangereux (hors volumes).' },
      { id: 'sb-2', type: 'qcm', q: 'Le client veut une prise à 40 cm de la baignoire. Tu réponds…', good: 'Non, c’est le volume 2', bad: ['Oui, avec un cache', 'Oui, si elle est blanche', 'Oui, en 1,5 mm²'], explain: 'Le volume 2 va jusqu’à 60 cm. Seul un socle spécial rasoir y est admis.' },
      { id: 'sb-3', type: 'vf', q: 'Un chauffe-eau à ballon se place hors volumes.', good: true, explain: 'Oui, c’est la règle pour un chauffe-eau à accumulation.' },
      { id: 'sb-4', type: 'qcm', q: 'Quel appareil résiste le mieux à l’eau ?', good: 'IPX7', bad: ['IPX1', 'IPX4', 'IPX5'], explain: 'Plus le chiffre est grand, mieux il résiste.' },
      { id: 'sb-5', type: 'devinette', q: 'Qui suis-je ?', clues: ['Mon symbole est un carré dans un carré.', 'Je n’ai pas besoin de fil de terre.', 'J’ai une double isolation.'], good: 'Un appareil de classe II', bad: ['Un appareil IPX7', 'Un appareil en 12 V', 'Un disjoncteur'], explain: 'La double isolation remplace la terre.' },
    ],
  },
];
