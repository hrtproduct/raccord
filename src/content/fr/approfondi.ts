import type { Lesson } from '../../lib/types';
import { fiche, multi, nombre, ordre, paires, q, vf } from '../build';
import * as c from '../../lib/calc';

/** Fiches de fond : chauffage, hydraulique et eau. */
export const approfondi: Lesson[] = [
  fiche('vase-expansion', 'chauffage', 'Comprendre le circuit', 'Le vase d’expansion en entier', 'Un ballon en métal, du gaz, une membrane. Sans lui, la soupape coule à chaque chauffe.', ['xpair-vase', 'calculs', 'metier'], [
    ['Pourquoi l’eau a besoin de place', 'Chauffée, l’eau gonfle. De 10 à 80 °C, 100 litres deviennent presque 103 litres. Le circuit est fermé : ces 3 litres doivent aller quelque part.', 'L’eau gonfle parce que ses molécules bougent plus et s’écartent. Et on ne peut presque pas l’écraser.', '=#100 L:Eau à 10 °C > flamme:On chauffe > #103 L:Eau à 80 °C'],
    ['Ce qu’il y a dedans', 'Une cuve en acier coupée en deux par une membrane en caoutchouc. D’un côté l’eau du circuit, de l’autre un gaz : de l’air ou de l’azote.', '+ Touche les pièces du schéma pour voir leur rôle.', '~vase'],
    ['Le gaz travaille comme un ressort', 'L’eau en trop pousse la membrane. Le gaz s’écrase et la pression monte doucement. Quand l’eau refroidit, le gaz la repousse dans le circuit.', 'Il faut un gaz parce qu’il s’écrase facilement. L’eau, elle, ferait monter la pression d’un coup.', '=vase:À froid > flamme:L’eau gonfle > vase:Le gaz s’écrase'],
    ['Deux pressions à ne pas confondre', 'Le gonflage est la pression du gaz, circuit vide. Le remplissage est la pression de l’eau, circuit froid. On remplit en général 0,2 bar au-dessus du gonflage.', 'On remplit un peu plus pour garder une réserve d’eau dans le vase quand le circuit est froid.', '=vase:Gonflage : gaz | mano:Remplissage : eau'],
    ['Trouver la pression de gonflage', 'Compte la hauteur d’eau entre le vase et le point le plus haut : 10 mètres font 1 bar. On ne descend pas sous 0,5 bar. La notice peut demander plus.', 'Le gaz doit porter toute l’eau au-dessus de lui. Sinon, la membrane est écrasée avant même la chauffe.', '=maison:Hauteur : 8 m > #8÷10:Calcul > mano:0,8 bar'],
    ['Calculer sa taille', 'Exemple : 100 litres d’eau, 70 °C en moyenne, 5 m de haut, soupape 3 bar. L’eau en plus fait 2,2 litres. Il faut un vase d’au moins 4,7 litres. On prend la taille au-dessus.', '+ Le vase n’est jamais rempli entièrement par l’eau : il est toujours bien plus gros que l’eau en plus.', '=#2,2 L:Eau en plus > #4,7 L:Vase minimum > vase:Taille au-dessus'],
    ['Où le poser', 'En général sur le retour, du côté où l’eau arrive au circulateur. Aucune vanne ordinaire entre la chaudière et le vase : il ne doit pas pouvoir être fermé par erreur.', 'Sur le retour, l’eau est moins chaude : la membrane vieillit moins vite. Et le circulateur aspire mieux.', 'circuit', ['vase', 'circulateur']],
    ['Vase et soupape : deux rôles', 'Le vase absorbe l’eau tous les jours. La soupape s’ouvre seulement si tout va mal. Une soupape qui coule à chaque chauffe montre souvent un vase en panne.', '+ Ne bouche jamais une soupape : le circuit pourrait éclater.', 'circuit', ['vase', 'soupape']],
    ['Contrôler le gonflage', 'Chaudière arrêtée et froide, isole et vide la partie du vase : 0 bar côté eau. Mesure à la valve, regonfle si besoin, puis remplis le circuit.', 'On vide l’eau d’abord parce qu’elle pousse sur la membrane : ta mesure serait fausse.', '=disjoff:Arrêter, refroidir > vidange:Vider côté eau > mano:Mesurer à la valve'],
    ['Membrane percée ou vase trop petit', 'De l’eau sort par la valve ? La membrane est percée : change le vase. Le gaz est bon mais la soupape coule ? Recalcule la taille, surtout si le circuit a été agrandi.', undefined, '=gouttedure:Eau à la valve > vase:Vase à changer'],
    ['Chauffage et eau sanitaire : pas le même vase', 'Le vase sanitaire a une membrane faite pour l’eau potable. Il se gonfle selon la pression de la maison. N’échange jamais les deux.', 'L’eau potable ne doit toucher que des matériaux prévus pour elle.', '=radiateur:Vase chauffage | robinet:Vase sanitaire'],
  ], [
    q('La pression est à 0,6 bar à froid et 2,9 bar à chaud. Que soupçonnes-tu ?', 'Un vase dégonflé', ['Une fuite au radiateur', 'Un circulateur trop faible', 'Un thermostat cassé'], 'L’écart est énorme : l’eau en trop n’a plus de place. Une fuite ferait baisser la pression, sans la faire monter à chaud.'),
    nombre('Il y a {h} m d’eau au-dessus du vase. Quelle pression de gonflage au minimum ?', { h: [6, 7, 8, 9, 12, 15] }, 'bar', v => Math.max(0.5, v.h! / 10), '10 mètres d’eau font 1 bar : {h} ÷ 10 = {r} bar.', 1),
    nombre('Un circuit contient {v} litres. L’eau gonfle de 2,9 %. Combien de litres en plus ?', { v: [80, 100, 150, 200, 300] }, 'litres', v => v.v! * 0.029, '{v} × 2,9 ÷ 100 = {r} litres.', 1),
    ordre('Contrôler le gonflage, dans l’ordre.', ['Arrêter et laisser refroidir', 'Isoler et vider le côté eau', 'Mesurer le gaz à la valve', 'Regonfler à la bonne pression', 'Remplir et contrôler à chaud'], 'Le côté eau doit être à 0 bar avant la mesure. Sinon on lit la pression de l’eau.'),
    multi('La soupape coule à chaque chauffe. Quelles causes sont possibles ?', ['Vase dégonflé', 'Vase trop petit', 'Robinet de remplissage qui fuit'], ['Pièce trop froide', 'Radiateur mal purgé'], 'Ces trois causes ajoutent de l’eau ou enlèvent de la place. Les deux autres ne changent pas le volume.'),
    vf('De l’eau sort par la valve : il suffit de regonfler.', false, 'Non : la membrane est percée. L’eau passe du côté du gaz. Il faut changer le vase.'),
    q('On ajoute un plancher chauffant à une vieille installation. Que vérifies-tu ?', 'La taille du vase', ['La couleur du vase', 'Le sens de la valve'], 'Plus d’eau dans le circuit, donc plus d’eau en trop à absorber.'),
    q('Pourquoi ne pas monter un vase de chauffage sur l’eau sanitaire ?', 'Sa membrane n’est pas faite pour l’eau potable', ['Il est trop lourd', 'Il gonfle trop vite'], 'L’eau potable ne touche que des matériaux prévus pour elle.'),
  ], 'Eau chaude sous pression : travaille circuit froid et vidé côté vase. Ne démonte jamais un vase sous pression.'),

  fiche('hmt-circulateur', 'chauffage', 'Comprendre le circuit', 'Choisir et régler un circulateur', 'Un circulateur ne monte pas l’eau. Il combat le frottement.', ['caleffi-h2', 'calculs', 'metier'], [
    ['Le frottement freine l’eau', 'L’eau frotte contre les tuyaux, les coudes et les vannes. Elle perd de la pression : c’est la perte de charge.', '+ Tuyau plus long ou plus fin : plus de pertes.', '=tuyaucourt:Court : peu de pertes | tuyaulong:Long : plus de pertes'],
    ['Deux fois plus vite, quatre fois plus de pertes', 'Double le débit dans le même tuyau : le frottement est presque multiplié par quatre. C’est pour ça qu’un tuyau trop fin coûte cher en électricité.', undefined, '=#* 2:Débit > #* 4:Frottement'],
    ['La hauteur manométrique', 'On l’écrit HMT. C’est la force que donne le circulateur, comptée en mètres d’eau. 1 mètre fait environ 0,1 bar, soit 10 kPa.', undefined, '=#1 m:Hauteur > #0,1 bar:Pression > #10 kPa:Même chose'],
    ['La hauteur de la maison ne compte pas', 'Dans un circuit fermé et plein, l’eau qui descend aide celle qui monte. Le circulateur ne combat que le frottement.', '+ Pour une pompe de puits, c’est différent : il faut vraiment monter l’eau.', 'circuit', ['circulateur']],
    ['Le point de fonctionnement', 'La courbe du circulateur descend. Celle du réseau monte. Elles se croisent à un seul endroit : ton vrai débit. Change les réglages et regarde le point bouger.', undefined, '~pompe'],
    ['Pression constante ou variable', 'Un circulateur moderne s’adapte quand les robinets se ferment. Plancher : on choisit souvent pression constante. Radiateurs avec têtes : souvent pression variable.', 'Il baisse sa vitesse parce que moins de radiateurs ouverts demandent moins de débit.', '=plancher:Souvent constante | tete:Souvent variable'],
    ['La cavitation', 'Si la pression est trop basse à l’entrée de la pompe, des bulles de vapeur se forment, puis éclatent. On entend comme du gravier. La roue s’abîme.', 'On garde assez de pression à l’entrée pour que l’eau ne se mette pas à bouillir sur place.', '=manobas:Pression basse > bulles:Bulles > rouille:Roue abîmée'],
    ['Régler sans se tromper', 'Commence bas. Mesure l’écart départ-retour. Écart trop grand : monte un peu. Radiateurs qui sifflent : descends. Note le réglage final.', undefined, '=thermo:Mesurer l’écart > cadran:Ajuster > crayon:Noter'],
  ], [
    nombre('Il faut {p} W avec un écart de {d} °C. Quel débit ?', { p: [5000, 8000, 10000, 12000], d: [5, 10, 20] }, 'L/h', v => c.waterFlow(v.p!, v.d!), 'Débit = {p} ÷ (1,163 × {d}) = {r} L/h.', 0),
    nombre('Un circuit perd {p} kPa. Quelle hauteur faut-il au circulateur ?', { p: [15, 20, 25, 30, 40] }, 'm', v => v.p! / 9.81, '1 mètre d’eau fait près de 10 kPa : {p} ÷ 9,81 = {r} m.', 1, 0.04),
    q('Une maison de trois étages, circuit fermé. Le circulateur doit vaincre…', 'Le frottement du circuit le plus difficile', ['La hauteur des trois étages', 'Le poids des radiateurs'], 'L’eau qui descend équilibre celle qui monte. Il reste le frottement.'),
    q('On double le débit dans un tuyau. Les pertes sont environ…', 'Quatre fois plus grandes', ['Deux fois plus grandes', 'Les mêmes', 'Dix fois plus grandes'], 'Le frottement suit presque le carré de la vitesse : 2 × 2 = 4.'),
    multi('Les radiateurs sifflent. Que peux-tu faire ?', ['Baisser le réglage du circulateur', 'Vérifier l’équilibrage'], ['Monter le circulateur au maximum', 'Boucher la soupape'], 'Le sifflement vient d’une eau trop poussée. On réduit, puis on répartit.'),
    q('La pompe fait un bruit de gravier. Que contrôles-tu d’abord ?', 'La pression à son entrée', ['La couleur du tuyau', 'Le thermostat'], 'Une pression trop basse fait naître des bulles : c’est la cavitation.'),
  ], 'Avant d’ouvrir ou de changer un circulateur : courant coupé et vérifié, circuit refroidi, vannes fermées.'),

  fiche('melange-trois-voies', 'chauffage', 'Régulation', 'La vanne trois voies mélangeuse', 'Elle fabrique une eau tiède avec une eau chaude et une eau de retour.', ['calculs', 'metier'], [
    ['À quoi elle sert', 'La chaudière envoie de l’eau à 60 °C. Le plancher en veut 35. La vanne mélange l’eau chaude avec l’eau qui revient du plancher.', 'On mélange parce qu’un plancher trop chaud abîme le sol et fait mal aux jambes.', '=chaudiere:60 °C > troisvoies:Mélange > plancher:35 °C'],
    ['Les trois voies', 'Une entrée chaude, une entrée de retour, une sortie mélangée. Quand l’une s’ouvre, l’autre se ferme. Bouge le réglage et lis la température.', undefined, '~v3v'],
    ['Mélange ou répartition', 'Deux entrées et une sortie : elle mélange. Une entrée et deux sorties : elle répartit, par exemple entre le chauffage et le ballon.', '+ Les flèches sur le corps montrent le sens. Une vanne montée à l’envers règle mal.', '=troisvoies:Mélange : 2 entrées | troisvoies:Répartition : 2 sorties'],
    ['Le moteur et la sonde', 'La régulation lit la sonde de départ et fait tourner la vanne par petits coups. Le circulateur du plancher se place après la vanne.', 'Il est après la vanne pour que l’eau tourne toujours dans le plancher, même vanne presque fermée.', '=sondenord:Sondes > thermostat:Régulation > troisvoies:Moteur'],
    ['La sécurité en plus', 'Un thermostat de sécurité coupe tout si le départ du plancher est trop chaud. Il reste nécessaire même avec une bonne régulation.', 'Une vanne peut se bloquer ouverte. La sécurité ne dépend pas d’elle.', '=thermo:Trop chaud > disjoff:Coupure'],
    ['Dépanner', 'Débraye le moteur et tourne à la main. La température change ? Cherche côté moteur, sonde ou régulation. Rien ne change ? Vanne grippée ou mauvais sens.', undefined, '=manche:Tourner à la main > thermo:Regarder le départ'],
  ], [
    nombre('On mélange {a} % d’eau à 60 °C et le reste à 30 °C. Quelle température ?', { a: [10, 20, 30, 40, 50] }, '°C', v => 30 + 0.3 * v.a!, 'L’écart fait 30 °C. On ajoute {a} % de 30 à l’eau du retour : on arrive à {r} °C.', 0),
    q('Le moteur tourne mais la température ne change pas. À la main non plus. Que soupçonnes-tu ?', 'La vanne', ['La sonde', 'Le thermostat de la pièce'], 'À la main, tu as écarté la sonde et la régulation. Il reste la vanne ou son montage.'),
    paires('Relie la pièce à son rôle.', [['Sonde de départ', 'Lit la température'], ['Moteur', 'Tourne la vanne'], ['Thermostat de sécurité', 'Coupe si c’est trop chaud'], ['Circulateur', 'Fait avancer l’eau']], 'Lire, décider, agir, protéger : chaque pièce a un seul travail.'),
    vf('Avec une bonne régulation, la sécurité du plancher est inutile.', false, 'Non : une vanne peut rester bloquée ouverte. La sécurité protège dans ce cas.'),
    q('Deux entrées, une sortie : la vanne…', 'Mélange', ['Répartit', 'Ferme le circuit'], 'Deux eaux entrent, une seule sort : c’est un mélange.'),
  ], 'Le moteur est électrique : courant coupé et vérifié avant d’ouvrir un capot.'),

  fiche('bouteille-decouplage', 'chauffage', 'Chaufferie', 'La bouteille de découplage', 'Plusieurs circulateurs sur une chaudière, sans qu’ils se gênent.', ['caleffi-h3', 'calculs', 'metier'], [
    ['Le problème', 'Chaudière, radiateurs, plancher : chacun a son circulateur et son débit. Branchés bout à bout, ils se poussent et se freinent.', undefined, '=chaudiere:Chaudière | radiateur:Radiateurs | plancher:Plancher'],
    ['L’idée', 'On met un gros tube vertical entre les deux côtés. L’eau y va très lentement. Chaque circuit prend le débit qu’il veut.', 'Elle est large pour que la pression soit presque la même partout dedans. Un circulateur ne sent donc plus l’autre.', '~decouplage'],
    ['Débits égaux', 'L’eau chaude traverse en haut, l’eau froide revient en bas. Rien ne se mélange : c’est le cas idéal.', undefined, '=#1 000:Primaire = #1 000:Secondaire'],
    ['Trop de débit côté chaudière', 'L’eau chaude en trop redescend dans la bouteille et réchauffe le retour. Une chaudière à condensation condense moins.', 'Le retour doit rester tiède pour que la vapeur des fumées se change en eau et donne sa chaleur.', '=#60 °C:Départ > thermotiede:Retour réchauffé'],
    ['Trop de débit côté radiateurs', 'L’eau du retour remonte et se mélange au départ. Les radiateurs reçoivent une eau moins chaude que prévu.', undefined, '=#60 °C:Chaudière > thermofroid:Retour mêlé > #53 °C:Radiateurs'],
    ['Elle aide aussi à nettoyer', 'L’eau ralentit : les bulles montent vers le purgeur, les boues tombent vers la vidange. On s’en sert à chaque entretien.', undefined, '=purgeur:Air en haut | vidange:Boues en bas'],
    ['En faut-il toujours une ?', 'Non. Un seul circuit et le bon circulateur ? Elle ne sert à rien. Suis le schéma du fabricant de la chaudière ou de la pompe à chaleur.', '+ Inutile, elle mélange les températures et fait perdre du rendement.', 'circuit', ['circulateur']],
  ], [
    q('À quoi sert la bouteille ?', 'À séparer les débits de deux circuits', ['À stocker l’eau chaude sanitaire', 'À remplacer le vase'], 'Chaque côté garde son débit. Ce n’est ni un ballon, ni un vase.'),
    nombre('Primaire : {p} L/h à 60 °C. Secondaire : 2 000 L/h, retour à 40 °C. Quelle température au départ des radiateurs ?', { p: [500, 1000, 1500] }, '°C', v => (v.p! * 60 + (2000 - v.p!) * 40) / 2000, 'Il manque 2 000 − {p} L/h : ils viennent du retour à 40 °C. Le mélange donne {r} °C.', 0),
    q('Le retour chaudière est trop chaud et les radiateurs vont bien. Que soupçonnes-tu ?', 'Trop de débit au primaire', ['Trop de débit au secondaire', 'Un vase dégonflé'], 'L’eau chaude en trop redescend dans la bouteille et part dans le retour.'),
    vf('On pose une bouteille dans toutes les installations.', false, 'Non : avec un seul circuit bien calculé, elle est inutile et peut faire perdre du rendement.'),
    multi('Que trouve-t-on souvent sur une bouteille ?', ['Un purgeur en haut', 'Une vidange en bas'], ['Un brûleur', 'Un siphon de lavabo'], 'L’eau ralentit : l’air monte et la boue descend.'),
  ]),

  fiche('coup-belier', 'plomberie', 'Réseau d’eau', 'Le coup de bélier', 'Un grand coup dans le mur quand on ferme vite : l’eau ne sait pas s’arrêter d’un coup.', ['calculs', 'metier'], [
    ['Ce qui se passe', 'L’eau avance. On ferme d’un coup. Elle continue sur sa lancée et tape contre le robinet fermé. Le choc repart dans le tuyau.', 'L’eau ne s’écrase presque pas : toute sa vitesse devient de la pression.', '=robinet:L’eau avance > robinetsec:On ferme > belier:Elle tape'],
    ['Un choc très fort', 'Dans du cuivre, arrêter net une eau à 1 m/s peut ajouter plus de 10 bar pendant un très court instant. Les joints et les soudures souffrent.', undefined, '=#1 m/s:Vitesse de l’eau > robinetsec:Arrêt net > #+10 bar:Choc'],
    ['Ce qui l’aggrave', 'Une pression trop forte, une eau trop rapide, un tuyau long et mal fixé, un robinet qui ferme vite : machine à laver, mitigeur, chasse.', undefined, '=manohaut:Trop de pression | machine:Arrêt rapide | collierloin:Mal fixé'],
    ['Chercher dans l’ordre', 'Demande quand ça cogne. Lis la pression. Tiens le tuyau pendant l’arrêt. Ferme doucement, puis vite. Tu sauras si c’est la vitesse, la pression ou la fixation.', undefined, '=mano:Lire la pression > tige:Tenir le tuyau > horloge:Fermer vite'],
    ['Corriger', 'Plus de 3 bar : règle ou pose un réducteur. Tuyau qui bouge : ajoute des colliers. Un appareil coupe trop vite : pose un anti-bélier tout près de lui.', 'L’anti-bélier contient un gaz ou un ressort qui s’écrase à la place du tuyau. Loin de l’appareil, il ne sert presque plus.', '=reducteur:Réducteur | collierpres:Colliers | antibelier:Anti-bélier'],
  ], [
    q('Ça cogne seulement avec la machine à laver, pression 3 bar, tuyaux bien fixés. Tu poses…', 'Un anti-bélier près de la machine', ['Un surpresseur', 'Un anti-bélier à la cave'], 'La machine coupe l’eau d’un coup. L’anti-bélier doit être tout près pour prendre le choc.'),
    q('La pression est à 6,5 bar et ça cogne partout. D’abord ?', 'Le réducteur de pression', ['Un collier de plus', 'Un mousseur neuf'], 'Trop de pression donne une eau trop rapide. On traite la cause générale avant les détails.'),
    vf('L’eau s’écrase facilement et amortit le choc.', false, 'Non : l’eau ne s’écrase presque pas. C’est pour ça que le choc est si fort.'),
    ordre('Cherche la cause dans l’ordre.', ['Demander quand ça cogne', 'Lire la pression', 'Tenir le tuyau pendant un arrêt', 'Choisir la réparation'], 'Les questions et la mesure d’abord : elles ne coûtent rien et évitent de poser une pièce inutile.'),
    multi('Qu’est-ce qui rend le choc plus fort ?', ['Une eau plus rapide', 'Une fermeture brusque', 'Une pression trop haute'], ['Un robinet fermé doucement'], 'Le choc dépend de la vitesse de l’eau et de la façon de l’arrêter.'),
  ]),

  fiche('methode-depannage', 'bases', 'Entreprise et client', 'La méthode pour dépanner', 'Un bon dépanneur ne devine pas. Il élimine.', ['iccer', 'metier'], [
    ['Écouter', 'Pose des questions simples : depuis quand, à quel moment, qu’est-ce qui a changé ? Laisse parler le client.', 'Le client voit l’appareil tous les jours. Ses réponses enlèvent déjà la moitié des causes.', 'client'],
    ['Se mettre en sécurité', 'Odeur de gaz, eau près du courant, fumées ? On protège les gens avant de chercher la panne.', undefined, '=eclair:Courant | gazouvert:Gaz | flamme:Chaleur'],
    ['Constater soi-même', 'Reproduis le défaut. Regarde, touche avec prudence, écoute. Note les pressions et les températures avant de toucher aux réglages.', 'On note avant parce qu’après un réglage, l’indice a disparu.', '=loupe:Regarder > thermo:Mesurer > crayon:Noter'],
    ['Faire des hypothèses', 'Écris deux ou trois causes possibles. Pour chacune, demande-toi : si c’est vrai, qu’est-ce que je devrais mesurer ?', undefined, '=#1 ?:Cause A | #2 ?:Cause B | #3 ?:Cause C'],
    ['Éliminer, du simple au compliqué', 'Commence par le contrôle rapide, gratuit et sans démontage. Choisis celui qui sépare le mieux deux causes.', 'Un bon contrôle répond à une question. S’il ne change pas ton avis, il ne sert à rien.', '=papiersec:Simple d’abord > mano:Mesure ensuite > cles:Démonter à la fin'],
    ['Changer une seule chose à la fois', 'Un réglage, un essai, une note. Si tu changes trois pièces, tu ne sauras jamais laquelle était en cause.', undefined, '=cles:Un réglage > horloge:Un essai > crayon:Une note'],
    ['Chercher la cause de la cause', 'Un filtre bouché se nettoie. Mais d’où vient la boue ? Un fusible saute. Pourquoi ? Sans la vraie cause, la panne revient.', undefined, '=filtre:Filtre bouché < boue:Boue < bulles:Air qui entre'],
    ['Vérifier et expliquer', 'Refais l’essai qui montrait le défaut. Compare les mesures avant et après. Explique au client avec des mots simples et laisse un compte rendu.', undefined, 'client'],
  ], [
    ordre('Remets la méthode dans l’ordre.', ['Écouter le client', 'Mettre en sécurité', 'Constater et mesurer', 'Éliminer les causes', 'Réparer', 'Vérifier et expliquer'], 'On répare tard, quand on sait. Vérifier fait partie du dépannage.'),
    q('Tu as deux causes possibles. Quel contrôle fais-tu d’abord ?', 'Le rapide qui sépare les deux causes', ['Le plus long', 'Le changement de la pièce la plus chère'], 'Un contrôle utile donne un résultat différent pour chaque cause.'),
    q('Tu changes la carte, la sonde et la pompe. Ça marche. Quel est le problème ?', 'On ne sait pas ce qui était en panne', ['Aucun, ça marche', 'Il fallait aussi changer le vase'], 'Le client paie des pièces bonnes, et la vraie cause peut revenir.'),
    multi('Que notes-tu avant de toucher aux réglages ?', ['La pression', 'Les températures', 'Le code affiché'], ['La couleur des murs'], 'Après un réglage, ces indices disparaissent.'),
    vf('Un filtre bouché est nettoyé : le dépannage est fini.', false, 'Pas encore : il faut trouver d’où vient la saleté, puis vérifier le résultat.'),
  ]),

  fiche('deperditions', 'chauffage', 'Comprendre le circuit', 'Combien de chaleur perd une maison ?', 'Avant de choisir un appareil, on calcule ce que la maison laisse partir.', ['calculs', 'metier'], [
    ['La chaleur va vers le froid', 'L’hiver, elle sort par les murs, le toit, les fenêtres, le sol et l’air renouvelé. Le chauffage remplace ce qui part.', undefined, '=maison:20 °C dedans > thermofroid:−5 °C dehors'],
    ['Trois choses comptent', 'La surface, l’isolation et l’écart de température. Deux fois plus d’écart : deux fois plus de pertes.', undefined, '=metre:Surface * isolant:Isolation * thermo:Écart'],
    ['R et U', 'R dit combien une paroi résiste à la chaleur : plus il est grand, mieux c’est. U est l’inverse : U = 1 ÷ R. Plus U est petit, mieux c’est.', undefined, '=isolant:R vaut 4 > #1÷4:Calcul > #0,25:C’est U'],
    ['Calculer un mur', 'Pertes = U × surface × écart. Exemple : U 0,25, mur de 40 m², écart de 25 °C. 0,25 × 40 × 25 = 250 W.', undefined, '=#0,25:U * #40 m²:Surface * #25 °C:Écart'],
    ['L’air aussi', 'L’air neuf arrive froid. On compte 0,34 × débit × écart. Pour 100 m³/h et 25 °C : 850 W. On ne bouche pas les entrées pour autant.', 'Sans air neuf, l’humidité reste et les gaz brûlés peuvent s’accumuler.', '=#0,34:Air * #100 m³:Par heure * #25 °C:Écart'],
    ['L’estimation rapide', 'Volume × G × écart. G vaut environ 0,6 dans une maison très isolée et 1,6 ou plus dans une vieille. C’est pour vérifier un chiffre, pas pour commander.', '+ Une vraie étude compte pièce par pièce.', '=#250 m³:Volume * #1,1:G * #25 °C:Écart'],
    ['Trop gros, c’est mauvais aussi', 'Un appareil trop puissant s’allume et s’éteint sans arrêt. Il s’use, fait du bruit et consomme plus.', undefined, 'pacTaille'],
  ], [
    nombre('Mur de {s} m², U = {u}, écart de {d} °C. Quelles pertes ?', { s: [20, 30, 40, 50], u: [0.2, 0.5, 1, 2], d: [20, 25] }, 'W', v => v.s! * v.u! * v.d!, '{u} × {s} × {d} = {r} W.', 0),
    nombre('Une paroi a R = {r0}. Que vaut U ?', { r0: [2, 2.5, 4, 5] }, 'W/(m²·°C)', v => 1 / v.r0!, 'U = 1 ÷ {r0} = {r}.', 2),
    q('Quelle fenêtre garde le mieux la chaleur ?', 'U = 1,2', ['U = 2,8', 'U = 5'], 'U compte les pertes : le plus petit est le meilleur.'),
    q('La maison perd 6 kW. On propose une pompe à chaleur de 14 kW. Le risque ?', 'Des démarrages trop nombreux', ['Une maison froide', 'Une fuite d’eau'], 'Elle donne trop vite trop de chaleur, s’arrête, puis repart.'),
    vf('Pour économiser, on bouche les entrées d’air.', false, 'Non : humidité, moisissures, et danger si un appareil brûle dans la maison.'),
  ]),

  fiche('bouclage-ecs', 'plomberie', 'Eau chaude', 'Le bouclage de l’eau chaude', 'Avoir l’eau chaude tout de suite, même loin du ballon.', ['ars', 'calculs', 'metier'], [
    ['L’attente', 'Entre deux douches, l’eau du tuyau refroidit. Il faut la vider avant de recevoir la chaude. Un tuyau long et large en contient beaucoup.', undefined, '=ballon:Ballon > tuyaulong:Eau refroidie > douche:Attente'],
    ['Calculer l’eau perdue', 'Un tuyau de 20 mm à l’intérieur contient environ 0,3 litre par mètre. Sur 30 mètres : plus de 9 litres à chaque fois.', undefined, '=#0,31 L:Par mètre * #30 m:Longueur = #9,4 L:Perdus'],
    ['La boucle', 'Un deuxième tuyau ramène l’eau au ballon. Une petite pompe la fait tourner sans arrêt : l’eau près de la douche reste chaude.', undefined, '=ballon:Ballon > douche:Douche > pompe:Retour au ballon'],
    ['Garder la boucle chaude', 'La boucle ne doit pas tiédir : les légionelles aiment l’eau tiède qui stagne. Dans les bâtiments visés par la règle, l’eau y reste à 50 °C au moins.', '+ Arrêter la pompe la nuit dans un immeuble peut créer un danger. Vérifie la règle avant.', '=bacterie:Tiède : danger | thermo:50 °C au moins'],
    ['Isoler, toujours', 'Une boucle perd de la chaleur jour et nuit. Sans isolant, elle coûte cher et chauffe aussi l’eau froide à côté.', undefined, '=isolant:Isoler la boucle | !tuyauneuf:Tuyau nu'],
    ['Équilibrer', 'Dans un immeuble, chaque colonne doit recevoir son débit. Sinon, l’eau passe par la plus courte et la plus lointaine refroidit.', undefined, '=immeuble:Plusieurs colonnes > te:Régler chaque retour > thermo:Contrôler'],
  ], [
    nombre('Un tuyau contient 0,31 litre par mètre. Il fait {l} m. Combien d’eau à vider ?', { l: [10, 20, 30, 40] }, 'litres', v => 0.31 * v.l!, '0,31 × {l} = {r} litres.', 1),
    nombre('Il y a {v} litres d’eau froide à vider, à 8 litres par minute. Combien de secondes ?', { v: [4, 8, 12, 16] }, 's', v => v.v! / 8 * 60, '{v} ÷ 8 × 60 = {r} secondes.', 0),
    q('La boucle est à 38 °C dans un immeuble. Pourquoi est-ce grave ?', 'Les légionelles peuvent se multiplier', ['Le tuyau peut geler', 'La pression monte trop'], 'Elles aiment l’eau tiède. On garde la boucle bien chaude.'),
    q('L’eau chaude arrivait vite. Maintenant il faut attendre. Le retour de boucle est froid. Tu contrôles…', 'La pompe de bouclage', ['Le mousseur', 'Le siphon'], 'Un retour froid montre que l’eau ne tourne plus.'),
    vf('Une boucle bien chaude n’a pas besoin d’isolant.', false, 'Au contraire : plus elle est chaude, plus elle perd. L’isolant est indispensable.'),
  ], 'Eau tiède qui stagne : risque de légionelles. Dans un immeuble ou un lieu public, ne change pas les températures sans vérifier la règle.'),
];
