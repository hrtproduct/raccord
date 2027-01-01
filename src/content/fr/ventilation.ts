import { fiche, ordre, paires, q, qui, vf } from '../build';

export const ventilation = [
  fiche('air-interieur', 'ventilation', 'Comprendre', 'Pourquoi une maison doit respirer', 'Une famille rejette des litres d’eau dans l’air chaque jour. Il faut bien qu’elle sorte.', ['capmis', 'aqc', 'metier'], [
    ['Ce qu’il y a dans l’air', 'Vapeur d’eau, gaz de la respiration, odeurs, poussières, produits des meubles et des peintures, monoxyde de carbone si un appareil brûle mal.', undefined, '=vapeur:Vapeur | poumons:Respiration | poussieres:Poussières | peinture:Peintures'],
    ['Sans ventilation', 'Buée, peinture qui cloque, moisissures, maux de tête.', '+ Les moisissures abîment la maison et les poumons.', '=buee:Buée | moisi:Moisissures | maltete:Mal de tête'],
    ['Le balayage', 'L’air neuf entre par les pièces sèches (salon, chambres). Il sort par les pièces humides (cuisine, bains, WC).', '+ L’air propre va vers l’air sale, jamais l’inverse.', 'vmc', ['entree', 'bouche']],
    ['La ventilation naturelle', 'L’air chaud monte et sort par un conduit ou une grille haute. L’air frais entre par le bas.', '+ Elle dépend du vent et de la température : on ne la contrôle pas bien.', '=ventnat:Entre en bas, sort en haut'],
    ['Ne rien boucher', 'Une grille bouchée, c’est de l’humidité et un danger si un appareil à gaz ou à bois prend son air dans la pièce.', undefined, '=!grillebouchee:Ne bouche jamais une grille'],
  ], [
    q('Par où entre l’air neuf ?', 'Par les chambres et le salon', ['Par les WC', 'Par la cuisine', 'Par la salle de bains'], 'On amène l’air propre dans les pièces de vie.'),
    q('Des moisissures dans la salle de bains. Première piste ?', 'La ventilation', ['La pression de l’eau', 'Le chauffe-eau'], 'Les moisissures ont besoin d’humidité. Si la vapeur des douches ne sort pas, elles poussent.'),
    vf('En hiver, on peut boucher les grilles pour avoir moins froid.', false, 'Jamais : humidité, et danger d’intoxication avec un appareil à gaz ou à bois.'),
    paires('Relie chaque pièce à son rôle.', [['Chambre', 'Entrée d’air'], ['WC', 'Sortie d’air'], ['Couloir', 'Passage de l’air']], 'L’air propre entre par la chambre, traverse le couloir et sort par les WC. Il va toujours du plus propre au plus sale.'),
  ]),
  fiche('vmc-simple', 'ventilation', 'VMC', 'La VMC simple flux', 'Un seul ventilateur qui aspire. Simple et partout.', ['aqc', 'selectra-vmc', 'metier'], [
    ['Le principe', 'Un moteur, souvent dans les combles, aspire l’air de la cuisine, de la salle de bains et des WC. Il le rejette dehors.', '+ VMC = ventilation mécanique contrôlée.', 'vmc', ['caisson']],
    ['Les entrées d’air', 'Des petites grilles au-dessus des fenêtres du salon et des chambres. Jamais dans une pièce humide.', undefined, 'vmc', ['entree']],
    ['Autoréglable', 'Le débit est toujours à peu près le même, quel que soit le vent.', undefined, '=vent:Vent ou pas > bouche:Même débit'],
    ['Hygroréglable', 'Le débit change avec l’humidité. Tu prends une douche, la bouche s’ouvre.', 'On règle selon l’humidité pour rejeter moins d’air chaud quand ce n’est pas utile. On économise du chauffage.', 'vmc', ['bouche']],
    ['Les débits', 'Exemple, logement de 3 pièces, en vitesse forte : cuisine 105 m³/h, salle de bains 30, WC 15.', '+ Ils dépendent du nombre de pièces.', '=#105 m³/h:Cuisine | #30 m³/h:Salle de bains | #15 m³/h:WC'],
    ['Le passage sous les portes', 'Il faut un espace sous les portes intérieures, environ 1 à 2 cm.', 'On laisse cet espace parce que sans lui, l’air ne passe plus d’une pièce à l’autre.', 'vmc', ['porte']],
  ], [
    qui(['Je m’ouvre quand tu prends ta douche.', 'Je sens l’humidité.', 'Je suis au plafond.'], 'La bouche hygroréglable', ['La bouche autoréglable', 'L’entrée d’air', 'Le caisson'], '« Hygro » veut dire humidité. La bouche s’ouvre toute seule quand l’air devient humide.'),
    q('Où met-on les entrées d’air ?', 'Dans le salon et les chambres', ['Dans la cuisine', 'Dans les WC'], 'L’air neuf entre dans les pièces sèches.'),
    q('Quelle pièce demande le plus gros débit ?', 'La cuisine', ['Les WC', 'La chambre'], 'Vapeur, odeurs : jusqu’à 105 m³/h pour un 3 pièces.'),
    vf('On peut supprimer l’espace sous les portes si on a une VMC.', false, 'Non : l’air doit passer d’une pièce à l’autre.'),
  ]),
  fiche('vmc-double', 'ventilation', 'VMC', 'La VMC double flux', 'Elle récupère la chaleur de l’air qu’elle jette.', ['capmis', 'metier'], [
    ['Deux réseaux', 'Un ventilateur aspire l’air sale. Un autre souffle de l’air neuf dans les chambres et le salon.', undefined, 'doubleFlux', ['neuf', 'sale']],
    ['L’échangeur', 'Les deux airs se croisent sans se mélanger. L’air sortant chauffe l’air entrant.', '+ En hiver, l’air neuf arrive déjà tiède.', 'doubleFlux', ['echangeur']],
    ['Les filtres', 'L’air neuf est filtré : poussières et pollen restent dehors.', '+ Un filtre plein, c’est du bruit et moins d’air.', 'doubleFlux', ['filtre']],
    ['Les condensats', 'L’air humide refroidit dans l’échangeur et laisse de l’eau. Il faut une évacuation avec un siphon.', 'Il faut une évacuation parce que sans elle, l’eau déborde du caisson et coule dans le plafond.', 'doubleFlux', ['condensats']],
    ['Pas de grilles aux fenêtres', 'L’air neuf passe par la machine. On supprime les entrées d’air.', '+ Elle a surtout de l’intérêt dans une maison bien isolée et bien étanche.', '=!grille:Pas de grille aux fenêtres'],
  ], [
    q('À quoi sert l’échangeur ?', 'À récupérer la chaleur', ['À filtrer l’eau', 'À faire du froid'], 'L’air sortant donne sa chaleur à l’air entrant.'),
    vf('Dans l’échangeur, l’air sale et l’air neuf se mélangent.', false, 'Non : ils se croisent dans des canaux séparés.'),
    paires('Relie chaque système à sa phrase.', [['Simple flux', 'Aspire seulement'], ['Double flux', 'Aspire et souffle'], ['Naturelle', 'Sans moteur']], 'Simple flux : un ventilateur qui aspire. Double flux : un qui aspire, un qui souffle. Naturelle : l’air bouge seul, sans moteur.'),
    q('De l’eau coule du caisson double flux. Tu regardes…', 'L’évacuation des condensats', ['Le compteur d’eau', 'La chasse d’eau'], 'L’air humide laisse de l’eau en refroidissant.'),
  ]),
  fiche('vmc-pose', 'ventilation', 'VMC', 'Poser une VMC simple flux', 'Des gaines courtes, bien tendues, et un moteur qui ne vibre pas.', ['aqc', 'metier'], [
    ['Placer le caisson', 'Dans les combles, au plus près des pièces humides, suspendu ou sur un support souple. Garde un accès.', 'On le suspend pour que ses vibrations ne passent pas dans le plafond.', 'vmc', ['caisson']],
    ['Tirer les gaines', 'Le plus court possible, bien tendues, sans pli ni écrasement. En combles froids, gaine isolée.', 'On isole en combles froids parce que dans une gaine froide, la vapeur redevient de l’eau et coule par la bouche.', 'vmc', ['gaine']],
    ['Les bons diamètres', 'Souvent 125 mm pour la cuisine et 80 mm pour la salle de bains et les WC. La notice décide.', undefined, '=gainegrosse:125 mm : cuisine | gainepetite:80 mm : bains et WC'],
    ['Rejeter dehors', 'La sortie va en toiture ou en façade. Jamais dans les combles.', 'On rejette dehors parce que dans les combles, l’humidité mouillerait le bois et l’isolant.', 'vmc', ['rejet']],
    ['Brancher', 'Circuit à part dans le tableau, courant coupé. La cuisine a en général deux vitesses.', undefined, '=disjoff:Courant coupé > caisson:Brancher > #1 et 2:Deux vitesses'],
    ['Contrôler', 'Mesure les débits aux bouches, ou au moins vérifie qu’une feuille de papier reste collée.', '+ Le papier montre que ça aspire, pas combien.', 'vmc', ['bouche']],
  ], [
    ordre('Remets la pose dans l’ordre.', ['Placer le caisson', 'Tirer et raccorder les gaines', 'Poser la sortie en toiture', 'Brancher, courant coupé', 'Mesurer aux bouches'], 'On pose le caisson, les gaines et la sortie, puis on branche, courant coupé. On mesure à la fin, quand l’air circule vraiment.'),
    vf('L’air de la VMC peut être rejeté dans les combles.', false, 'Jamais : l’humidité abîme le bois et l’isolant.'),
    q('De l’eau goutte par la bouche en hiver. Pourquoi ?', 'La gaine n’est pas isolée', ['Il pleut dans le caisson', 'Le moteur tourne trop'], 'La vapeur refroidit dans la gaine et redevient de l’eau.'),
    q('Pourquoi suspendre le caisson ?', 'Pour éviter le bruit', ['Pour gagner de la chaleur', 'Pour l’éloigner du gaz'], 'Les vibrations ne passent plus dans le plafond.'),
  ]),
  fiche('vmc-panne', 'ventilation', 'Entretien et pannes', 'Entretenir et dépanner une VMC', 'Neuf problèmes sur dix viennent de la saleté.', ['metier'], [
    ['Tous les trois mois', 'Nettoie les bouches à l’eau savonneuse et dépoussière les entrées d’air.', 'On nettoie souvent parce que la graisse et la poussière bouchent vite les bouches.', 'vmc', ['bouche']],
    ['Tous les ans', 'Courant coupé : dépoussière le caisson et la turbine. En double flux, change les filtres selon la notice.', undefined, 'vmc', ['caisson']],
    ['Tous les trois ans environ', 'Fais nettoyer tout le réseau par un professionnel.', undefined, '=calendrier:Tous les trois ans > technicien:Nettoyage du réseau'],
    ['Elle n’aspire plus', 'Dans l’ordre : disjoncteur, bouche bouchée, gaine débranchée ou écrasée, moteur.', '+ On commence toujours par le plus simple.', '=disjon:Courant > bouche:Bouche > gaineecrasee:Gaine > caisson:Moteur'],
    ['Elle fait du bruit', 'Bouche sale, gaine pliée, caisson qui touche le bois, roulement usé.', undefined, '=bouchesale:Sale | gaineecrasee:Pliée | caissontouche:Il touche le bois | roulement:Usé'],
    ['VMC gaz', 'Dans certains immeubles, la VMC évacue aussi les fumées des chaudières. On n’y touche pas sans être qualifié.', '+ Si elle s’arrête, les chaudières doivent s’arrêter.', '=chaudiere:Fumées > bouche:VMC gaz > technicien:Qualifié seulement'],
  ], [
    ordre('La VMC n’aspire plus. Dans quel ordre chercher ?', ['Regarder le disjoncteur', 'Nettoyer la bouche', 'Contrôler la gaine', 'Contrôler le moteur'], 'On vérifie d’abord le courant et les bouches, sans démonter. On ouvre le caisson seulement si tout le reste est bon.'),
    q('Que fais-tu avant d’ouvrir le caisson ?', 'Je coupe le courant', ['Je mets la grande vitesse', 'Je bouche les entrées d’air'], 'La turbine peut démarrer d’un coup.'),
    vf('Une bouche de cuisine se nettoie tous les dix ans.', false, 'Tous les trois mois environ : la graisse la bouche.'),
    q('Dans un immeuble en VMC gaz, tu dois…', 'Laisser faire un professionnel qualifié', ['Boucher la bouche', 'Changer le moteur seul'], 'Elle évacue des fumées : danger de mort.'),
  ]),
  fiche('ventilation-gaz', 'ventilation', 'Entretien et pannes', 'Ventilation et appareils à combustion', 'Une flamme mange de l’air. Sans air, elle fabrique un poison.', ['cegibat', 'sp-entretien', 'metier'], [
    ['Ce qu’il faut à une flamme', 'De l’air. S’il en manque, elle produit du monoxyde de carbone, le CO.', '+ Le CO n’a ni odeur ni couleur. Il tue.', '=^flammebleue:Assez d’air | !flammejaune:Manque d’air : CO'],
    ['Appareil non étanche', 'Il prend l’air dans la pièce. Il faut une entrée d’air en bas et une sortie en haut, toujours ouvertes.', '+ Type B, avec conduit de fumée.', '=ventnat:Entrée en bas, sortie en haut'],
    ['Appareil étanche', 'Il prend l’air dehors par la ventouse. Il peut aller dans une pièce sans grille.', '+ Type C.', 'ventouse', ['pente']],
    ['Les signes de danger', 'Flamme jaune, traces noires, buée, mal de tête, nausée. Aère, arrête l’appareil, sors, appelle les secours.', undefined, '=flammejaune:Flamme jaune > fenetre:Aérer > gazferme:Arrêter l’appareil > telephone:Sortir, appeler'],
    ['Attention aux travaux', 'Fenêtres neuves, hotte puissante, grille bouchée : elles peuvent changer le tirage d’un vieil appareil.', 'Une hotte puissante ou des fenêtres étanches peuvent faire revenir les fumées dans la pièce.', '=fenetrefermee:Fenêtre neuve | hotte:Hotte puissante | grillebouchee:Grille bouchée'],
  ], [
    qui(['Je n’ai pas d’odeur.', 'Je viens d’une flamme qui manque d’air.', 'Je donne mal à la tête, puis je tue.'], 'Le monoxyde de carbone', ['Le gaz naturel', 'La vapeur d’eau', 'Le propane'], 'Une flamme qui manque d’air brûle mal et fabrique ce gaz. Comme il est sans odeur, seul un détecteur le signale.'),
    q('De quelle couleur est une bonne flamme de gaz ?', 'Bleue', ['Jaune', 'Orange', 'Rouge'], 'Une flamme jaune manque d’air.'),
    vf('Une chaudière étanche a besoin d’une grille dans la pièce.', false, 'Non : elle prend son air dehors.'),
    ordre('Tu as mal à la tête près d’une vieille chaudière.', ['Ouvrir les fenêtres', 'Arrêter l’appareil', 'Sortir tout le monde', 'Appeler les secours'], 'On aère et on sort avant tout.'),
  ], 'Le monoxyde de carbone tue chaque année. Au moindre doute, aère, arrête l’appareil, sors et appelle le 15, le 18 ou le 112.'),
];
