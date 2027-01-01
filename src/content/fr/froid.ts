import type { Lesson } from '../../lib/types';

const FLUIDE = 'Manipuler un fluide frigorigène demande une attestation d’aptitude pour la personne et une attestation de capacité pour l’entreprise. Ces règles changent : vérifie les textes du moment.';

export const froid: Lesson[] = [
  {
    id: 'pac-cycle', theme: 'pac', family: 'Comprendre', reviewed: false, minutes: 6,
    title: 'Comment une pompe à chaleur prend la chaleur dehors',
    intro: 'Quatre pièces, un fluide qui tourne. Le même principe que ton frigo.',
    sources: ['mines', 'capmit', 'metier'],
    steps: [
      { title: 'L’idée', fig: 'cycle', text: 'Même quand il fait froid, l’air contient de la chaleur. La pompe à chaleur la prend dehors et la pousse dans la maison.', why: 'Elle consomme peu parce qu’elle ne fabrique pas la chaleur : elle la déplace.' },
      { title: '1. L’évaporateur', fig: 'cycle', hl: ['evaporateur'], text: 'Il est dehors. Le fluide, très froid et à basse pression, prend la chaleur de l’air et devient du gaz.', why: 'Ça marche même l’hiver parce que le fluide bout à très basse température. L’air froid suffit à le faire bouillir.' },
      { title: '2. Le compresseur', fig: 'cycle', hl: ['compresseur'], text: 'Il écrase le gaz. La pression monte, la température aussi.', why: '+ Comme une pompe à vélo qui chauffe. C’est lui qui consomme le plus d’électricité.' },
      { title: '3. Le condenseur', fig: 'cycle', hl: ['condenseur'], text: 'Le gaz très chaud donne sa chaleur à l’eau du chauffage. Il redevient liquide.' },
      { title: '4. Le détendeur', fig: 'cycle', hl: ['detendeur'], text: 'Il fait chuter la pression. Le fluide redevient très froid, et ça recommence.' },
      { title: 'Le COP', scene: '#3 kWh:Chaleur donnée ÷ #1 kWh:Électricité = #COP 3:Résultat', text: 'COP = chaleur donnée ÷ électricité consommée.\nAvec 1 kWh d’électricité et 3 kWh de chaleur, le COP est de 3.', why: '+ Plus il fait froid dehors, plus le COP baisse.' },
    ],
    exercises: [
      { id: 'pc-1', type: 'ordre', q: 'Suis le fluide, en partant de dehors.', items: ['Évaporateur', 'Compresseur', 'Condenseur', 'Détendeur'], explain: 'Évaporateur, compresseur, condenseur, détendeur, et on recommence.' },
      { id: 'pc-2', type: 'paires', q: 'Relie chaque pièce à son travail.', pairs: [['Évaporateur', 'Prend la chaleur dehors'], ['Compresseur', 'Fait monter la pression'], ['Condenseur', 'Donne la chaleur à l’eau'], ['Détendeur', 'Fait chuter la pression']], explain: 'L’évaporateur prend la chaleur, le compresseur monte la pression, le condenseur donne la chaleur, le détendeur fait chuter la pression.' },
      { id: 'pc-3', type: 'qcm', q: 'Une PAC consomme 2 kWh et donne 8 kWh de chaleur. Son COP ?', good: '4', bad: ['2', '6', '16'], explain: 'On divise la chaleur par l’électricité : 8 ÷ 2 = 4.' },
      { id: 'pc-4', type: 'vf', q: 'À 0 °C dehors, il n’y a plus de chaleur à prendre dans l’air.', good: false, explain: 'Il y en a encore. Mais plus il fait froid, plus la machine travaille.' },
      { id: 'pc-5', type: 'devinette', q: 'Qui suis-je ?', clues: ['Je suis le muscle de la machine.', 'J’écrase le gaz et il devient très chaud.', 'C’est moi qui consomme le plus.'], good: 'Le compresseur', bad: ['Le détendeur', 'Le ventilateur', 'Le condenseur'], explain: 'Le compresseur fait monter la pression et la température.' },
    ],
  },
  {
    id: 'pac-pose', theme: 'pac', family: 'Installer', reviewed: false, minutes: 6,
    title: 'Poser une pompe à chaleur air/eau',
    intro: 'L’unité dehors, le module dedans, l’eau du chauffage entre les deux.',
    safety: FLUIDE, sources: ['rage', 'capmit'],
    steps: [
      { title: 'Placer l’unité extérieure', fig: 'pac', hl: ['unite'], text: 'Choisis un endroit dégagé, pas sous la chambre du voisin. L’air doit entrer et sortir librement.', why: 'On laisse de la place parce que si l’unité avale l’air froid qu’elle vient de rejeter, elle marche mal.' },
      { title: 'Le support', fig: 'pac', hl: ['support', 'plots'], text: 'Support plat et de niveau, sans lien rigide avec la maison. Mets des plots antivibratiles et garde 10 à 15 cm au-dessus du sol. Plus haut dans les régions à neige.', why: 'On met des plots, sinon les vibrations passent dans les murs et on les entend dans la chambre.' },
      { title: 'Les condensats', fig: 'pac', hl: ['condensats'], text: 'En dégivrant, l’unité rejette de l’eau. Fais-la couler dans un lit de cailloux ou vers une évacuation, jamais sur un passage.', why: 'On évite les passages parce qu’en hiver, cette eau gèle : quelqu’un peut glisser.' },
      { title: 'Côté eau', fig: 'circuit', hl: ['filtre', 'soupape', 'vase', 'disconnecteur'], text: 'On retrouve les pièces du chauffage : filtre, soupape, vase sur le retour, disconnecteur. Aucune vanne entre la soupape et la machine.', why: 'On met un filtre parce que la PAC craint la boue encore plus qu’une chaudière.' },
      { title: 'Côté fluide', fig: 'pac', hl: ['liaison'], text: 'Si l’unité est en deux parties, une personne attestée fait les liaisons frigorifiques, le tirage au vide, le contrôle d’étanchéité et la charge.', why: 'On tire au vide pour enlever l’air et l’humidité : ils abîment la machine.' },
      { title: 'Mettre en eau et en service', fig: 'mano', hl: ['bon'], text: 'Nettoie, rince, remplis. La pression de remplissage est en général 0,2 bar au-dessus de celle du vase. Puis essais, réglages et explications au client.' },
    ],
    exercises: [
      { id: 'pp-1', type: 'qcm', q: 'À quoi servent les plots sous l’unité extérieure ?', good: 'À arrêter les vibrations', bad: ['À chauffer l’eau', 'À faire la terre', 'À filtrer l’air'], explain: 'Sans eux, le bruit passe dans la maison.' },
      { id: 'pp-2', type: 'ordre', q: 'Remets la pose dans l’ordre.', items: ['Choisir l’emplacement', 'Poser le support et l’unité', 'Raccorder l’eau et le fluide', 'Rincer et remplir', 'Faire les essais et les réglages', 'Expliquer au client'], explain: 'On finit toujours par les essais, puis la remise au client.' },
      { id: 'pp-3', type: 'vf', q: 'L’eau de dégivrage peut couler sur le trottoir.', good: false, explain: 'Non : en hiver elle gèle et c’est dangereux.' },
      { id: 'pp-4', type: 'qcm', q: 'Vase gonflé à 1 bar. Tu remplis le circuit à environ…', good: '1,2 bar', bad: ['0,5 bar', '1 bar', '3 bar'], explain: 'En général, 0,2 bar de plus que le vase : 1 + 0,2 = 1,2 bar.' },
      { id: 'pp-5', type: 'qcm', q: 'Qui peut faire le tirage au vide ?', good: 'Une personne attestée « fluides »', bad: ['Tout le monde', 'Le client', 'Le carreleur'], explain: 'Il faut une attestation d’aptitude, dans une entreprise attestée.' },
    ],
  },
  {
    id: 'clim-split', theme: 'clim', family: 'Le split', reviewed: false, minutes: 6,
    title: 'Le climatiseur split, du mur au premier froid',
    intro: 'Une unité dedans, une dehors, deux tubes de cuivre. C’est une pompe à chaleur qui travaille à l’envers.',
    safety: FLUIDE, sources: ['mines', 'rage', 'metier'],
    steps: [
      { title: 'Le principe', fig: 'split', hl: ['interieure', 'exterieure'], text: 'En été, l’évaporateur est dedans : il prend la chaleur de la pièce. Le condenseur est dehors : il la rejette.', why: '+ Un appareil réversible inverse le sens en hiver et chauffe.' },
      { title: 'Poser l’unité intérieure', fig: 'split', hl: ['interieure'], text: 'En hauteur, de niveau, sur un mur solide. L’air ne doit pas souffler droit sur un lit ou un bureau.', why: '+ Laisse la place d’ouvrir la façade pour laver les filtres.' },
      { title: 'Percer et évacuer l’eau', fig: 'split', hl: ['condensats'], text: 'Perce le mur en penchant un peu vers dehors. Le tuyau des condensats descend tout du long, environ 2 cm par mètre.', why: 'Il faut une pente parce que l’air chaud laisse de l’eau sur l’évaporateur froid. Sans pente, cette eau coule dans la pièce.' },
      { title: 'Les liaisons frigorifiques', fig: 'split', hl: ['liaisons'], text: 'Deux tubes de cuivre « qualité froid », isolés chacun. On ne les plie pas trop court et on garde les bouts bouchés.', why: 'On garde les bouts bouchés parce que la poussière et l’humidité cassent le compresseur.' },
      { title: 'Tirage au vide', fig: 'split', hl: ['exterieure'], text: 'La personne attestée tire au vide, contrôle que le vide tient, puis ouvre les vannes pour libérer le fluide.', why: '+ Si le vide ne tient pas, il y a une fuite.' },
      { title: 'Essai et entretien', scene: 'climmur:Lancer le froid > siphon:L’eau s’écoule ? > filtreair:Montrer les filtres', text: 'Lance le froid, contrôle l’écoulement de l’eau et le bruit. Montre au client comment laver les filtres.', why: 'On lave les filtres parce qu’un filtre sale donne moins de froid et consomme plus d’électricité.' },
    ],
    exercises: [
      { id: 'cl-1', type: 'qcm', q: 'En été, où est l’évaporateur ?', good: 'Dans la pièce', bad: ['Dehors', 'Dans le tableau', 'Dans la chaudière'], explain: 'Il prend la chaleur là où on veut du froid : dans la pièce.' },
      { id: 'cl-2', type: 'ordre', q: 'Remets la pose d’un split dans l’ordre.', items: ['Fixer le support intérieur', 'Percer le mur en pente vers dehors', 'Passer et raccorder les liaisons', 'Tirer au vide et contrôler', 'Ouvrir les vannes du fluide', 'Tester le froid'], explain: 'Le fluide n’est libéré que si le vide tient.' },
      { id: 'cl-3', type: 'qcm', q: 'De l’eau goutte dans la pièce. Tu regardes d’abord…', good: 'L’écoulement des condensats', bad: ['Le disjoncteur', 'La télécommande', 'Le compteur d’eau'], explain: 'Tuyau bouché ou sans pente : l’eau déborde du bac.' },
      { id: 'cl-4', type: 'vf', q: 'On peut utiliser du cuivre de plomberie pour les liaisons frigorifiques.', good: false, explain: 'Non : il faut du cuivre « qualité froid », propre, sec et bouché.' },
      { id: 'cl-5', type: 'devinette', q: 'Qui suis-je ?', clues: ['Je me fais juste avant de libérer le fluide.', 'J’enlève l’air et l’humidité.', 'Si je ne tiens pas, il y a une fuite.'], good: 'Le tirage au vide', bad: ['La purge', 'Le rinçage', 'Le détartrage'], explain: 'Une pompe à vide aspire tout ce qu’il y a dans les tubes.' },
    ],
  },
];
