import type { Lesson } from '../../lib/types';
import { fiche, multi, nombre, ordre, paires, q, vf } from '../build';
import * as c from '../../lib/calc';

const FROID = 'Ouvrir un circuit frigorifique est réservé aux personnes qui ont l’attestation d’aptitude. Fluide sous pression : gants et lunettes.';
const ELEC = 'Danger de mort. Couper, condamner, vérifier l’absence de tension. Travaux réservés aux personnes formées et habilitées.';

/** Fiches de fond : froid, électricité, air, calculs de base et vie professionnelle. */
export const approfondi2: Lesson[] = [
  fiche('changement-etat', 'bases', 'Calculs et physique', 'Chauffer ou changer d’état', 'Faire bouillir de l’eau demande bien plus d’énergie que la chauffer.', ['calculs', 'clim-eduscol'], [
    ['La chaleur qui se voit', 'Tu chauffes de l’eau de 20 à 60 °C : le thermomètre monte. On parle de chaleur sensible.', undefined, '=thermofroid:20 °C > flamme:On chauffe > thermo:60 °C'],
    ['La chaleur cachée', 'À 100 °C, l’eau bout. Tu chauffes toujours, mais le thermomètre ne bouge plus : l’énergie sert à fabriquer la vapeur. C’est la chaleur latente.', undefined, '=thermo:100 °C > flamme:On chauffe encore > vapeur:100 °C aussi'],
    ['Cinq fois plus d’énergie', 'Chauffer 1 litre de 0 à 100 °C : environ 116 Wh. Le transformer en vapeur : environ 627 Wh de plus.', undefined, '=#116 Wh:De 0 à 100 °C | #627 Wh:Tout en vapeur'],
    ['La pression change tout', 'Sous pression, un liquide bout plus chaud. Avec moins de pression, il bout plus froid. En haute montagne, l’eau bout avant 100 °C.', 'La pression appuie sur le liquide et empêche ses molécules de s’échapper.', '=manohaut:Bout plus chaud | manobas:Bout plus froid'],
    ['C’est le secret du froid', 'Un fluide frigorigène bout à une température très basse. En bouillant, il prend beaucoup de chaleur à l’air. On le serre ensuite pour qu’il la rende ailleurs.', undefined, 'cycle'],
    ['Et dans la chaudière', 'Les fumées contiennent de la vapeur d’eau. Refroidie sous 55 °C environ, elle redevient de l’eau et rend sa chaleur cachée : c’est la condensation.', undefined, 'condensation'],
  ], [
    nombre('Chauffer {l} litres de {a} °C en plus. Combien d’énergie ?', { l: [50, 100, 200], a: [10, 30, 45] }, 'Wh', v => c.C_EAU * v.l! * v.a!, '1,163 × {l} × {a} = {r} Wh.', 0),
    q('L’eau bout dans la casserole. Tu augmentes le feu. Sa température…', 'Reste à 100 °C', ['Monte à 120 °C', 'Baisse'], 'Elle bout plus vite, mais l’énergie part dans la vapeur.'),
    q('On baisse la pression d’un liquide. Il bout…', 'Plus froid', ['Plus chaud', 'À la même température'], 'Moins de pression : les molécules s’échappent plus facilement.'),
    paires('Relie le mot à l’exemple.', [['Chaleur sensible', 'Eau qui passe de 20 à 60 °C'], ['Chaleur latente', 'Eau qui devient vapeur à 100 °C'], ['Condensation', 'Vapeur qui redevient de l’eau']], 'Le thermomètre bouge : sensible. L’état change : latente.'),
    vf('Une buée sur une vitre donne un peu de chaleur à la vitre.', true, 'Oui : en redevenant de l’eau, la vapeur rend sa chaleur cachée.'),
  ]),

  fiche('transferts-chaleur', 'bases', 'Calculs et physique', 'Trois façons de faire passer la chaleur', 'Par contact, par l’air ou l’eau qui bouge, ou par rayons.', ['metier', 'calculs'], [
    ['La conduction', 'La chaleur traverse la matière par contact. Le cuivre la laisse filer, l’isolant la freine. Une cuillère en métal brûle dans la soupe.', undefined, '=barre:Métal : ça passe | isolant:Isolant : ça freine'],
    ['La convection', 'Un fluide chaud se déplace et emporte la chaleur. L’air chauffé par un radiateur monte, l’air froid prend sa place.', undefined, '=convection:L’air tourne'],
    ['Le rayonnement', 'Un objet chaud envoie des rayons, même sans air. Tu le sens face au soleil ou près d’un plancher chaud.', undefined, '=rayonnement:Rayons du plancher'],
    ['Les trois ensemble', 'Un radiateur chauffe l’air et envoie aussi des rayons. Un plancher chauffe surtout par rayons. Un rideau devant le radiateur bloque les deux.', undefined, '=radiateur:Air et rayons | plancher:Surtout rayons | !rideau:Tout est bloqué'],
    ['L’inertie', 'Une dalle lourde met des heures à chauffer, puis reste chaude longtemps. Une fonte fait pareil, en plus petit. L’alu réagit vite.', 'Une matière lourde garde plus de chaleur : il faut plus de temps pour la remplir et la vider.', '=chape:Lent | fonte:Moyen | alu:Rapide'],
    ['Sur le terrain', 'Un tuyau non isolé perd par l’air et par rayons. Un échangeur entartré conduit mal : l’appareil chauffe plus pour le même résultat.', undefined, '=tuyauneuf:Nu : pertes | isolant:Isolé | tuyautartre:Tartre : freine'],
  ], [
    paires('Relie chaque exemple.', [['Cuillère chaude dans la soupe', 'Conduction'], ['Air qui monte au-dessus du radiateur', 'Convection'], ['Chaleur du soleil', 'Rayonnement']], 'Contact, fluide qui bouge, ou rayons.'),
    q('Pourquoi un plancher chauffant réagit-il lentement ?', 'La dalle est lourde', ['L’eau est trop chaude', 'Il n’y a pas d’air'], 'C’est l’inertie : il faut chauffer toute la dalle.'),
    q('Le tartre sur une résistance…', 'Freine la chaleur', ['Aide la chaleur', 'Ne change rien'], 'Le tartre conduit mal. La résistance surchauffe et s’use.'),
    vf('Le rayonnement a besoin d’air pour passer.', false, 'Non : le soleil nous chauffe à travers le vide.'),
    q('On baisse un plancher chauffant d’un coup le soir. Que se passe-t-il ?', 'La pièce reste chaude longtemps', ['Elle refroidit tout de suite', 'Le sol gèle'], 'La dalle rend doucement la chaleur gardée.'),
  ]),

  fiche('proportions', 'bases', 'Calculs et physique', 'Fractions, pourcentages et règle de trois', 'Trois petits calculs qui servent tous les jours.', ['calculs'], [
    ['Une fraction est un partage', '3/4, c’est 3 parts sur 4. En nombre : 3 ÷ 4 = 0,75. Un raccord 3/4 pouce est donc plus petit qu’un raccord 1 pouce.', undefined, '=#3/4:Trois parts sur quatre > #0,75:En nombre'],
    ['Comparer', '1/2, 3/8, 3/4 : mets tout sur 8. Cela donne 4/8, 3/8 et 6/8. Le plus petit est donc 3/8.', undefined, '=#3/8:Petit > #4/8:Le même que 1/2 > #6/8:Le même que 3/4'],
    ['Un pourcentage', '10 % de 320 € : 320 × 10 ÷ 100 = 32 €. Une pente de 2 % veut dire 2 cm de chute pour 100 cm.', undefined, '=#320:Prix * #10 %:Part = #32:Résultat'],
    ['La règle de trois', '3 mètres de tube coûtent 12 €. Combien pour 7 mètres ? D’abord le prix d’un mètre : 12 ÷ 3 = 4 €. Puis 4 × 7 = 28 €.', 'On passe par une seule unité parce que c’est la façon la plus sûre de ne pas se tromper de sens.', '=#12÷3:Prix d’un mètre > #4 * 7:Pour sept mètres > #28 €:Résultat'],
    ['Changer d’unité', '1 m³ = 1 000 litres. 1 heure = 60 minutes. Donc 1,2 m³/h = 1 200 L/h = 20 L/min.', undefined, '=#1,2:m³ par heure > #1 200:litres par heure > #20:litres par minute'],
    ['Vérifier avec sa tête', 'Avant de noter, demande-toi : est-ce possible ? Un lavabo à 300 litres par minute, non. Une virgule s’est déplacée.', undefined, '=lavabo:Un lavabo | !compteur:300 L par minute'],
  ], [
    nombre('{a} m de tube coûtent {b} €. Combien coûtent 10 m ?', { a: [2, 4, 5], b: [20, 30, 40] }, '€', v => v.b! / v.a! * 10, '{b} ÷ {a}, puis × 10 : {r} €.', 1),
    nombre('Combien font {p} % de {x} € ?', { p: [5, 10, 20], x: [120, 250, 480] }, '€', v => v.p! * v.x! / 100, '{x} × {p} ÷ 100 = {r} €.', 1),
    nombre('Un débit de {d} m³/h. Combien de litres par minute ?', { d: [0.6, 1.2, 1.8, 3] }, 'L/min', v => v.d! * 1000 / 60, '{d} × 1 000 ÷ 60 = {r} L/min.', 0),
    ordre('Range du plus petit au plus grand.', ['3/8', '1/2', '3/4', '1'], 'Sur 8 : 3/8, 4/8, 6/8 et 8/8.'),
    q('Tu trouves 450 bar dans une maison. Tu…', 'Cherches ton erreur', ['Notes le résultat', 'Changes la tuyauterie'], 'Une maison est à environ 3 bar. Le calcul ou l’unité est faux.'),
  ]),

  fiche('pythagore-trigo', 'bases', 'Calculs et physique', 'Pythagore et les angles', 'Pour tracer d’équerre et trouver la longueur d’un tuyau en biais.', ['calculs'], [
    ['Le triangle rectangle', 'Il a un angle droit. Le grand côté, en face de l’angle droit, s’appelle l’hypoténuse. Sur un chantier, c’est souvent ton tuyau en biais.', undefined, '=equerre:Angle droit | tuyaulong:Le grand côté'],
    ['Pythagore', 'Côté × côté + autre côté × autre côté = grand côté × grand côté. Avec 3 et 4 : 9 + 16 = 25, donc 5.', undefined, '=#9:3 * 3 + #16:4 * 4 = #25:5 * 5'],
    ['Vérifier une équerre : 3-4-5', 'Marque 60 cm sur un mur et 80 cm sur l’autre. Entre les deux marques, tu dois lire 100 cm. Sinon, l’angle n’est pas droit.', 'Ça marche parce que 60, 80 et 100, c’est 3, 4 et 5 multipliés par 20.', '=#60:Un côté | #80:L’autre | #100:En biais'],
    ['Un tuyau en biais', 'Il avance de 80 cm et monte de 60 cm. Longueur : 80 × 80 + 60 × 60 = 10 000. La racine de 10 000 est 100 : il mesure 100 cm.', undefined, '=metre:80 et 60 cm > #√10000:Racine > #100 cm:Longueur'],
    ['Le sinus', 'Dans une baïonnette, sinus = écart ÷ longueur en biais. Donc longueur = écart ÷ sinus. Sinus de 45° : 0,707. Sinus de 30° : 0,5.', undefined, 'coteBaio'],
    ['D’où vient 1,41 ?', 'À 45°, 1 ÷ 0,707 = 1,41. À 30°, 1 ÷ 0,5 = 2. Ce sont les nombres de la fiche sur la baïonnette. Maintenant, tu sais les retrouver.', undefined, '=#1÷0,707:À 45° > #1,41:On multiplie'],
  ], [
    nombre('Un tuyau avance de {a} cm et monte de {b} cm. Quelle longueur ?', { a: [30, 40, 60, 80], b: [30, 40, 60] }, 'cm', v => Math.hypot(v.a!, v.b!), 'Racine de {a} × {a} + {b} × {b} = {r} cm.', 1),
    nombre('Écart de {e} mm avec des coudes à 45°. Longueur entre les coudes ?', { e: [50, 80, 100, 120] }, 'mm', v => c.offset(v.e!, 45).between, '{e} ÷ 0,707 = {r} mm.', 0),
    nombre('Écart de {e} mm avec des coudes à 30°. Longueur entre les coudes ?', { e: [40, 60, 90] }, 'mm', v => c.offset(v.e!, 30).between, '{e} ÷ 0,5 = {r} mm.', 0),
    q('Tu marques 60 et 80 cm. En biais, tu lis 103 cm. L’angle est…', 'Trop ouvert', ['Droit', 'Trop fermé'], 'À angle droit, on lit 100. Plus grand : l’angle est plus ouvert que 90°.'),
    vf('À 30°, le tuyau entre les coudes est plus long qu’à 45° pour le même écart.', true, 'Oui : 2 fois l’écart au lieu de 1,41 fois.'),
  ]),

  fiche('perspective', 'bases', 'Plans et chantier', 'Dessiner un réseau en perspective', 'Un seul dessin pour voir la hauteur, la largeur et la profondeur.', ['capmis', 'metier'], [
    ['Pourquoi ce dessin', 'Un plan montre de dessus. Il cache les montées. La perspective montre tout le réseau d’un coup, coudes compris.', undefined, 'plan'],
    ['L’isométrie', 'Les tuyaux verticaux restent verticaux. Les deux autres directions se dessinent à 30° de l’horizontale, une vers la droite, une vers la gauche.', '+ Une feuille quadrillée en triangles aide beaucoup.', '=#30°:À gauche | #90°:Debout | #30°:À droite'],
    ['La perspective cavalière', 'On dessine une face normalement, puis la profondeur en biais, souvent à 45° et raccourcie de moitié.', undefined, '=#1:Face normale | #45°:Profondeur | #÷ 2:Raccourcie'],
    ['Les longueurs', 'En isométrie, chaque tuyau garde son échelle dans les trois directions. Écris quand même la cote : c’est elle qui compte.', undefined, '=regle:Même échelle > crayon:Écrire la cote'],
    ['Montrer un tuyau qui passe derrière', 'Coupe le trait du tuyau caché, là où l’autre passe devant. Sinon, on croit à un té.', undefined, '=tuyaulong:Devant, entier | tuyaucourt:Derrière, coupé'],
    ['Du dessin à la liste', 'Suis le tuyau avec le doigt. Compte les mètres, les coudes, les tés et les vannes. Tu as ta commande.', undefined, '=crayon:Suivre le tracé > regle:Compter > certificat:Commander'],
  ], [
    q('En isométrie, un tuyau vertical se dessine…', 'Vertical', ['À 30°', 'À 45°'], 'Seules les deux directions horizontales partent à 30°.'),
    paires('Relie la vue à ce qu’elle montre bien.', [['Vue de dessus', 'La place au sol'], ['Vue de face', 'Les hauteurs'], ['Isométrie', 'Tout le réseau d’un coup']], 'Chaque vue répond à une question.'),
    q('Deux traits se croisent et aucun n’est coupé. On comprend…', 'Qu’ils sont reliés', ['Que l’un passe derrière', 'Que le tuyau est isolé'], 'Pour montrer un passage derrière, on coupe le trait caché.'),
    vf('En isométrie, on mesure la cote sur le dessin et on coupe.', false, 'Non : on lit la cote écrite. Un dessin peut être faux ou mal imprimé.'),
    nombre('Un tuyau monte de {a} m, avance de {b} m, puis tourne à droite sur {d} m. Quelle longueur en tout ?', { a: [1, 2, 2.5], b: [1.5, 3], d: [0.5, 1] }, 'm', v => v.a! + v.b! + v.d!, '{a} + {b} + {d} = {r} m, sans compter les coudes.', 1),
  ]),

  fiche('metre-tva', 'bases', 'Entreprise et client', 'Métré, prix et TVA', 'Compter juste, c’est gagner sa vie sans tromper le client.', ['capmis', 'metier', 'capeb-tva', 'calculs'], [
    ['Le métré', 'C’est la liste complète : mètres de tube, raccords, colliers, appareils. On la fait sur le plan, puis on la contrôle sur place.', undefined, 'plan'],
    ['La marge de coupe', 'Ajoute un peu de tube pour les chutes, souvent 5 à 10 %. 40 mètres avec 10 % : on commande 44 mètres.', undefined, '=#40 m:Mesuré + #4 m:Chutes = #44 m:Commandé'],
    ['Le prix HT', 'Main-d’œuvre + fournitures + déplacement + frais de l’entreprise. Le taux horaire paie aussi le camion, l’assurance et les outils.', undefined, '=technicien:Temps + tuyauneuf:Fournitures + maison:Frais'],
    ['Marge et bénéfice', 'Tu achètes 100 €, tu vends 130 €. Les 30 € ne sont pas tous du bénéfice : ils paient d’abord les frais.', undefined, '=#100 €:Achat > #130 €:Vente'],
    ['La TVA', 'L’entreprise la reçoit puis la reverse à l’État. Le client paie le prix TTC : ton prix HT plus la TVA.', undefined, '=#HT:Ton prix + #TVA:Pour l’État = #TTC:Le client paie'],
    ['Les trois taux', 'Logement de plus de 2 ans : 10 % pour la rénovation, 5,5 % pour certains travaux d’énergie. Logement neuf, local professionnel ou chaudière gaz ou fioul posée : 20 %.', '+ Règles de 2026, d’après une note de la CAPEB. Il y a des exceptions, et les taux changent : vérifie avant chaque devis.', '=#5,5 %:Énergie | #10 %:Rénovation | #20 %:Neuf, chaudière gaz'],
    ['Le stock', 'Note ce qui sort. Recommande avant d’être à zéro. Une pièce oubliée coûte un aller-retour, donc une heure de travail.', undefined, '=crayon:Noter > cible:Seuil bas > certificat:Commander'],
    ['Les déchets', 'Cuivre, gravats, emballages et appareils se trient. Le devis dit qui les enlève et à quel prix.', undefined, '=cube:Gravats | tuyauneuf:Métaux | produits:Produits à part'],
  ], [
    nombre('Il faut {m} m de tube, plus 10 % de chutes. Combien commander ?', { m: [20, 30, 50, 80] }, 'm', v => v.m! * 1.1, '{m} × 1,10 = {r} m.', 0),
    nombre('{h} heures à 50 € et {f} € de fournitures. Quel prix HT ?', { h: [3, 5, 8], f: [120, 200, 350] }, '€', v => v.h! * 50 + v.f!, '{h} × 50 + {f} = {r} €.', 0, 0.001),
    nombre('Un devis de {x} € HT avec 10 % de TVA. Quel prix TTC ?', { x: [300, 500, 850, 1200] }, '€', v => v.x! * 1.1, '{x} + 10 % = {r} €.', 0, 0.001),
    q('Tu fournis et poses une chaudière gaz dans une maison de 30 ans. Quel taux de TVA, en 2026 ?', '20 %', ['5,5 %', '10 %', '0 %'], 'Depuis 2025, la pose d’une chaudière gaz ou fioul est au taux normal, même dans un logement ancien.'), q('À qui va la TVA ?', 'À l’État', ['Au patron', 'Au fournisseur de tubes'], 'L’entreprise la garde un moment, puis la reverse.'),
    multi('Que paie le taux horaire ?', ['Le salaire', 'L’assurance', 'Le camion et les outils'], ['Les achats personnels du client'], 'Une heure vendue doit couvrir tous les frais de l’entreprise.'),
  ]),

  fiche('dechets-environnement', 'bases', 'Entreprise et client', 'Chantier propre et déchets', 'Trier, économiser l’eau et ne rien rejeter : ça fait partie du métier.', ['iccer', 'metier'], [
    ['Trier sur place', 'Métaux, gravats, bois, plastiques, cartons : chacun son sac. Un tri fait le jour même prend quelques minutes.', undefined, '=tuyauneuf:Métaux | cube:Gravats | certificat:Cartons'],
    ['Les déchets dangereux', 'Amiante, colles, solvants, huiles : jamais avec le reste. Ils ont leur filière et leurs papiers.', undefined, '=produits:Produits à part > certificat:Papiers de suivi'],
    ['Les appareils électriques', 'Chauffe-eau, circulateur, climatisation : on les rend dans une filière de reprise. Un appareil avec du fluide se vide d’abord.', 'Le fluide relâché réchauffe beaucoup plus le climat que le gaz d’une voiture. C’est aussi interdit.', 'prg'],
    ['L’eau du chauffage', 'L’eau noire d’un désembouage contient des métaux et des produits. Demande où la vider. Pas dans un fossé, ni dans la pluie.', undefined, '=boue:Eau noire > eprouvette:Demander la filière | !egout:Réseau de pluie'],
    ['Consommer moins', 'Isoler un tuyau, régler une loi d’eau, réparer une fuite : ce sont souvent les économies les moins chères pour le client.', undefined, '=isolant:Isoler | thermostat:Régler | goutte:Réparer'],
  ], [
    paires('Relie le déchet à sa place.', [['Chute de cuivre', 'Bac des métaux'], ['Vieux chauffe-eau', 'Reprise des appareils'], ['Reste de colle', 'Déchets dangereux'], ['Brique cassée', 'Gravats']], 'Chaque déchet a sa filière.'),
    q('Tu déposes une climatisation. Avant de la jeter ?', 'Une personne attestée récupère le fluide', ['Tu coupes les tuyaux', 'Tu la laisses dehors une semaine'], 'Laisser partir le fluide est interdit et pollue beaucoup.'),
    vf('L’eau d’un désembouage peut aller dans le réseau de pluie.', false, 'Non : ce réseau va souvent droit à la rivière.'),
    multi('Qu’est-ce qui fait baisser la facture du client ?', ['Isoler les tuyaux', 'Bien régler la loi d’eau', 'Réparer une fuite'], ['Monter la chaudière au maximum'], 'De petits gestes, des effets tous les jours.'),
  ], 'Amiante : on ne touche pas, on arrête et on prévient. Fluides et produits : jamais dans la nature.'),

  fiche('serie-parallele', 'electricite', 'Circuits', 'Série ou parallèle ?', 'Deux façons de brancher, et deux résultats très différents.', ['calculs', 'metier'], [
    ['En série', 'Un seul chemin. Le courant passe dans un appareil, puis dans l’autre. La tension se partage entre eux.', undefined, '~branchement'],
    ['En parallèle', 'Chaque appareil a son propre chemin entre la phase et le neutre. Chacun reçoit 230 V. Les courants s’ajoutent.', 'Les prises d’une maison sont en parallèle pour que chaque appareil marche seul.', 'triangle'],
    ['Où mettre une sécurité ?', 'Toujours en série avec ce qu’elle protège : thermostat, fusible, pressostat. Si elle s’ouvre, tout s’arrête.', undefined, '=disjoff:Sécurité ouverte > eclair:Plus de courant > ballon:Chauffe arrêtée'],
    ['Les résistances', 'En série, elles s’ajoutent : 20 + 30 = 50 Ω. En parallèle, le courant a plus de chemins : le total est plus petit que la plus petite.', undefined, '=#20@30:En série > #50 Ω:Total'],
    ['Trop d’appareils en parallèle', 'Chaque appareil ajoute son courant. Une multiprise avec un chauffage et une bouilloire peut chauffer et brûler.', undefined, '=multiprise:Trop d’appareils > filbrule:Le fil chauffe'],
  ], [
    nombre('Deux résistances de {a} et {b} Ω en série. Total ?', { a: [10, 20, 30], b: [15, 25, 40] }, 'Ω', v => v.a! + v.b!, '{a} + {b} = {r} Ω.', 0),
    nombre('Deux résistances de {a} Ω en parallèle. Total ?', { a: [20, 40, 50, 60] }, 'Ω', v => v.a! / 2, 'Deux chemins pareils : on divise par deux, {r} Ω.', 0),
    q('Un thermostat de sécurité se branche…', 'En série', ['En parallèle', 'Sur la terre'], 'S’il s’ouvre, il doit couper le courant de l’appareil.'),
    q('Deux appareils prennent 6 A et 8 A en parallèle. Le câble commun porte…', '14 A', ['2 A', '7 A', '48 A'], 'En parallèle, les courants s’ajoutent.'),
    vf('En parallèle, si une lampe grille, l’autre s’éteint.', false, 'Non : elle a son propre chemin.'),
  ], ELEC),

  fiche('relais-schema', 'electricite', 'Raccorder un équipement', 'Relais, contacteurs et lecture de schéma', 'Un petit courant commande un gros. Et le schéma raconte tout.', ['calculs', 'metier'], [
    ['La bobine et les contacts', 'Le courant passe dans la bobine : elle devient un aimant et tire les contacts. Plus de courant : un ressort les relâche.', undefined, '=bobine:Bobine alimentée > contactgros:Contacts fermés'],
    ['Deux circuits séparés', 'La commande fait peu de courant : thermostat, horloge. La puissance nourrit la machine. Un même contacteur relie les deux.', 'On les sépare pour ne pas faire passer le gros courant dans un petit thermostat.', '=thermostat:Commande > contacteur:Contacteur > ballon:Puissance'],
    ['NO et NF', 'NO : contact ouvert au repos. NF : contact fermé au repos. Le repos, c’est quand la bobine n’a pas de courant.', undefined, '=#NO:Ouvert au repos | #NF:Fermé au repos'],
    ['Les repères', 'A1 et A2 : la bobine. Chiffres 1 à 6 : la puissance. 13-14 : un contact NO. 21-22 : un contact NF.', undefined, 'bornes'],
    ['Lire le schéma', 'Il est dessiné au repos, sans courant. Suis le chemin avec le doigt : phase, sécurités, commande, bobine, neutre. Un contact ouvert arrête tout.', undefined, '=crayon:Suivre le chemin > filcoupe:Où ça s’arrête ?'],
    ['Chercher la panne', 'La bobine reçoit sa tension mais ne colle pas : bobine ou mécanique. Elle ne reçoit rien : cherche avant, sécurité par sécurité.', undefined, '=bobine:Tension à la bobine ? > cordons:Oui : contacteur > loupe:Non : avant'],
  ], [
    paires('Relie le repère.', [['A1 et A2', 'Bobine'], ['13-14', 'Contact ouvert au repos'], ['21-22', 'Contact fermé au repos'], ['1-2, 3-4, 5-6', 'Puissance']], 'Ces repères sont les mêmes sur presque tous les contacteurs.'),
    q('La bobine reçoit 230 V mais rien ne colle. Tu soupçonnes…', 'Le contacteur', ['Le thermostat', 'L’horloge'], 'La commande fait son travail puisque la tension arrive.'),
    q('Un schéma électrique est dessiné…', 'Au repos, sans courant', ['En marche', 'Selon l’humeur du dessinateur'], 'C’est la règle : chaque contact est montré sans action sur lui.'),
    vf('On peut faire passer le courant d’un gros ballon dans le thermostat d’ambiance.', false, 'Non : ses petits contacts fondraient. On passe par un contacteur.'),
    ordre('Suis la commande dans l’ordre.', ['Phase', 'Sécurités', 'Thermostat', 'Bobine', 'Neutre'], 'Tout est en série : un seul contact ouvert arrête la bobine.'),
  ], ELEC),

  fiche('triphase-moteurs', 'electricite', 'Circuits', 'Triphasé, moteurs et condensateurs', 'Chaufferies, grosses pompes à chaleur : trois phases au lieu d’une.', ['calculs', 'metier'], [
    ['Trois phases', 'Trois fils apportent le courant, chacun son tour. Entre deux phases : 400 V. Entre une phase et le neutre : 230 V.', undefined, '=#400 V:Entre phases | #230 V:Phase et neutre'],
    ['Pourquoi trois ?', 'Le courant se partage entre les fils : il est plus petit pour la même puissance. Et trois phases font tourner un moteur toutes seules.', undefined, '=#9 kW:Puissance > #39 A:En 230 V | #13 A:En 400 V'],
    ['Le sens de rotation', 'Inverse deux phases : le moteur tourne à l’envers. Un ventilateur souffle mal, une pompe pousse peu, un compresseur peut casser.', '+ On contrôle l’ordre des phases avant la première mise en route.', '=ventilateur:Bon sens | !ventilateur:Deux phases inversées'],
    ['Le moteur monophasé', 'Avec une seule phase, il ne sait pas dans quel sens partir. Un condensateur lui donne un petit décalage : il démarre.', undefined, '=pile:Condensateur > ventilateur:Le moteur part'],
    ['Condensateur fatigué', 'Le moteur ronfle mais ne tourne pas, ou chauffe. On mesure sa valeur en µF et on compare avec l’étiquette.', undefined, '=bip:Il ronfle > ohm:Mesurer en µF'],
    ['Attention : il garde du courant', 'Courant coupé, un condensateur peut rester chargé. On attend, on le décharge avec la méthode prévue, puis on vérifie.', 'Il stocke l’électricité comme un petit réservoir. Couper le disjoncteur ne le vide pas.', '=disjoff:Couper > horloge:Attendre > eclair:Décharger, vérifier'],
    ['L’inverter', 'Il change la vitesse du moteur au lieu de l’arrêter. La machine suit le besoin, démarre en douceur et consomme moins. Sa carte garde aussi du courant après coupure.', undefined, '=cadran:Vitesse variable > thermo:Température stable'],
  ], [
    nombre('Une résistance triphasée de {p} W sous 400 V. Quel courant par phase ?', { p: [6000, 9000, 12000] }, 'A', v => c.threePhase(v.p!, 400, 1), '{p} ÷ (1,732 × 400) = {r} A.', 1),
    q('Après un branchement, le ventilateur triphasé souffle à l’envers. Tu…', 'Inverses deux phases, hors tension', ['Inverses une phase et la terre', 'Changes le moteur'], 'Échanger deux phases change le sens. On ne touche jamais à la terre.'),
    q('Un moteur ronfle mais ne part pas. Première piste ?', 'Le condensateur', ['Le mousseur', 'Le différentiel'], 'Sans son décalage, le moteur monophasé ne sait pas démarrer.'),
    vf('Disjoncteur coupé : un condensateur est vide.', false, 'Non : il peut garder sa charge. On attend, on décharge et on vérifie.'),
    q('Entre deux phases, on mesure en France…', '400 V', ['230 V', '12 V'], '230 V, c’est entre une phase et le neutre.'),
  ], ELEC),

  fiche('pression-temperature', 'clim', 'Comprendre', 'Pression et température : le même langage', 'Lire un manomètre, c’est lire la température du fluide.', ['clim-eduscol', 'tp-froid', 'calculs'], [
    ['Un lien fixe', 'Quand un fluide bout ou se condense, sa pression donne sa température. C’est vrai pour chaque fluide, avec ses propres nombres.', undefined, '=mano:Pression > thermo:Température'],
    ['Exemple avec le R32', 'Au manomètre, 8,5 bar : il bout à 5 °C. À 27 bar : il se condense à 45 °C.', undefined, '=#8,5 bar:Évapore à 5 °C | #27 bar:Condense à 45 °C'],
    ['Relative ou absolue ?', 'Le manomètre montre la pression au-dessus de l’air : c’est la pression relative. Les tables utilisent souvent l’absolue : ajoute 1 bar.', 'L’air autour de nous appuie déjà d’environ 1 bar. Le manomètre ne le compte pas.', '=#8,5:Manomètre + #1:Air = #9,5:Absolue'],
    ['Le tour complet', 'Passe d’une pièce à l’autre. Regarde où la pression est haute, où elle est basse, et ce que devient le fluide.', undefined, '~frigo'],
    ['Le diagramme pression-énergie', 'Les frigoristes dessinent ce tour sur un graphique. En haut : haute pression. En bas : basse pression. Une cloche montre où liquide et gaz sont mélangés.', undefined, '=#HP:Trait du haut | #BP:Trait du bas'],
    ['Lire le tour', 'En bas vers la droite, il bout et prend la chaleur. Puis le compresseur le monte. En haut vers la gauche, il rend la chaleur. Enfin, il redescend tout droit.', 'La descente est droite parce que le détendeur ne prend ni ne donne de chaleur.', 'cycle'],
    ['Une règle utile', 'Plus les deux pressions sont loin, plus le compresseur travaille. Une eau moins chaude ou un échangeur propre les rapprochent : on consomme moins.', undefined, '=manobas:BP trop basse | manohaut:HP trop haute > compteurelec:Facture'],
  ], [
    nombre('Le manomètre montre {p} bar. Quelle est la pression absolue ?', { p: [6, 8.5, 12, 27] }, 'bar', v => v.p! + 1, '{p} + 1 = {r} bar.', 1, 0.005),
    ordre('Suis le fluide depuis le compresseur.', ['Compresseur', 'Condenseur', 'Détendeur', 'Évaporateur'], 'On serre, on rend la chaleur, on détend, on prend la chaleur.'),
    q('La haute pression monte trop en été. Première chose à regarder ?', 'La propreté de l’échangeur extérieur', ['La télécommande', 'La couleur du fluide'], 'Si la chaleur sort mal, le fluide reste chaud et sa pression monte.'),
    vf('La même pression donne la même température avec tous les fluides.', false, 'Non : chaque fluide a sa table. Regarde toujours la plaque.'),
    q('Où le fluide prend-il la chaleur de la pièce en été ?', 'Dans l’évaporateur', ['Dans le condenseur', 'Dans le détendeur'], 'Il bout en prenant la chaleur de l’air.'),
  ], FROID),

  fiche('surchauffe', 'clim', 'Entretien et pannes', 'Surchauffe et sous-refroidissement', 'Deux petits calculs qui disent si la machine va bien.', ['clim-eduscol', 'tp-froid', 'calculs'], [
    ['L’idée', 'À la sortie de l’évaporateur, tout le liquide doit être devenu gaz. La surchauffe mesure de combien ce gaz a continué à chauffer.', 'Un compresseur est fait pour du gaz. Une goutte de liquide peut le casser.', '=goutte:Liquide > bulles:Il bout > vapeur:Gaz, un peu plus chaud'],
    ['Calculer la surchauffe', 'Température du tuyau d’aspiration − température lue avec la basse pression. Exemple : 11 − 5 = 6 °C.', undefined, '=#11 °C:Tuyau > #− 5 °C:Basse pression > #6 °C:Surchauffe'],
    ['Calculer le sous-refroidissement', 'Température lue avec la haute pression − température du tuyau de liquide. Exemple : 45 − 40 = 5 °C.', 'Il montre que tout est bien redevenu liquide avant le détendeur.', '=#45 °C:Haute pression > #− 40 °C:Tuyau > #5 °C:Résultat'],
    ['Quelles valeurs ?', 'Souvent 5 à 8 °C de surchauffe et 4 à 7 °C de sous-refroidissement. Ce sont des repères. Seule la notice de la machine décide.', '+ Attends que la machine soit stable : au démarrage, les chiffres bougent sans cesse.', '=#5 à 8:Surchauffe | #4 à 7:Sous-refroidi'],
    ['Lire les deux ensemble', 'Surchauffe haute et sous-refroidissement bas : souvent un manque de fluide. Surchauffe haute et sous-refroidissement normal ou haut : plutôt un passage bouché.', 'Un seul chiffre ne suffit pas : plusieurs pannes donnent la même surchauffe.', '~frigo'],
    ['Surchauffe trop basse', 'Filtre sale, ventilateur lent, détendeur trop ouvert ou trop de fluide : le liquide ne bout pas entièrement.', undefined, '=filtreair:Filtre sale | ventilateur:Ventilateur lent | fluide:Trop de fluide'],
    ['Avant de conclure', 'Contrôle l’air d’abord : filtres et échangeurs propres. Puis tes sondes. Un manque de fluide veut dire une fuite : on la trouve et on la répare avant de recharger.', undefined, '=filtreair:Air d’abord > thermo:Sondes ensuite > loupe:Fuite enfin'],
  ], [
    nombre('Le tuyau d’aspiration est à {t} °C. Le fluide bout à {e} °C. Quelle surchauffe ?', { t: [10, 12, 14, 18], e: [2, 4, 5] }, '°C', v => v.t! - v.e!, '{t} − {e} = {r} °C.', 0),
    nombre('Le fluide se condense à {k} °C. Le tuyau de liquide est à {l} °C. Quel sous-refroidissement ?', { k: [44, 46, 48], l: [38, 40, 42] }, '°C', v => v.k! - v.l!, '{k} − {l} = {r} °C.', 0),
    q('Surchauffe 18 °C, sous-refroidissement 1 °C. Tu soupçonnes d’abord…', 'Un manque de fluide', ['Trop de fluide', 'Un thermostat cassé'], 'Peu de liquide partout : l’évaporateur est mal rempli et rien ne reste avant le détendeur.'),
    q('Surchauffe 18 °C, sous-refroidissement 9 °C. Tu soupçonnes…', 'Un passage bouché avant l’évaporateur', ['Un manque de fluide', 'Un filtre à air propre'], 'Il y a du liquide en réserve, mais il passe mal.'),
    ordre('Avant de parler de fuite, dans l’ordre.', ['Contrôler filtres et échangeurs', 'Attendre une marche stable', 'Mesurer pressions et températures', 'Calculer les deux valeurs', 'Chercher la fuite'], 'L’air d’abord : c’est la cause la plus simple, et elle fausse toutes les mesures.'),
    vf('Il manque du fluide : on complète et on part.', false, 'Non : il y a une fuite. On la répare d’abord, c’est la règle.'),
  ], FROID),

  fiche('point-rosee', 'ventilation', 'Comprendre', 'Humidité et point de rosée', 'Pourquoi un tuyau froid transpire et un mur moisit.', ['calculs', 'metier'], [
    ['L’air porte de l’eau', 'L’air contient de la vapeur invisible. Plus il est chaud, plus il peut en porter.', undefined, '=thermofroid:Froid : peu | thermo:Chaud : beaucoup'],
    ['L’humidité relative', '50 % veut dire : l’air porte la moitié de ce qu’il pourrait porter à cette température. À 100 %, il est plein.', undefined, '=#50 %:À moitié | #100 %:Plein : eau'],
    ['Le point de rosée', 'Refroidis cet air : il finit par être plein, et l’eau apparaît. À 20 °C et 50 %, cela arrive vers 9 °C.', undefined, '=#20 °C:Air à 50 % > #9 °C:Point de rosée > buee:Eau visible'],
    ['Sur les tuyaux', 'Un tuyau à 7 °C dans cet air se couvre d’eau. Il faut un isolant continu, collé et sans trou, même sur les raccords.', 'Par un petit trou, l’air humide entre et mouille le tuyau sous l’isolant.', '=tuyauseau:Nu : il goutte | isolant:Isolé : il reste sec'],
    ['Sur les murs', 'Un coin mal isolé est plus froid que le reste. L’eau s’y pose, puis la moisissure. On aère, on chauffe un peu et on traite le point froid.', undefined, '=buee:Eau sur le froid > moisi:Moisissure'],
    ['Rafraîchir par le sol', 'De l’eau trop froide dans un plancher ferait mouiller le sol. La régulation garde l’eau au-dessus du point de rosée.', undefined, '=plancher:Sol frais > thermostat:Limite > !goutte:Sol mouillé'],
  ], [
    q('L’air a un point de rosée de 14 °C. Quel tuyau goutte ?', 'Celui à 10 °C', ['Celui à 16 °C', 'Celui à 20 °C'], 'Il est plus froid que 14 °C : l’eau de l’air se pose dessus.'),
    q('On chauffe une pièce sans ajouter d’eau. L’humidité relative…', 'Baisse', ['Monte', 'Ne change pas'], 'L’air chaud peut porter plus : la même eau fait un plus petit pourcentage.'),
    vf('Un petit trou dans l’isolant d’un tuyau froid est sans importance.', false, 'Non : l’air humide entre et l’eau coule sous l’isolant.'),
    multi('Que fais-tu contre la moisissure dans un coin froid ?', ['Vérifier la ventilation', 'Traiter le point froid du mur'], ['Boucher les entrées d’air', 'Faire sécher le linge dedans'], 'On enlève l’eau de l’air et on réchauffe la surface.'),
    q('Pourquoi limite-t-on le froid d’un plancher en été ?', 'Pour que le sol reste sec', ['Pour protéger la chaudière', 'Pour faire du bruit'], 'Sous le point de rosée, l’eau apparaît sur le sol : on glisse.'),
  ]),

  fiche('cta', 'ventilation', 'VMC', 'La centrale de traitement d’air', 'Dans les bureaux et les écoles, une grosse machine prépare l’air.', ['metier', 'calculs'], [
    ['Son rôle', 'On l’appelle CTA. Elle prend l’air neuf, le filtre, le chauffe ou le refroidit, puis l’envoie dans les pièces.', undefined, '=vent:Air neuf > filtreair:Filtrer > caisson:Chauffer, souffler'],
    ['Le chemin de l’air', 'Volet, filtre, récupérateur, batterie chaude, batterie froide, ventilateur. L’ordre peut changer : lis le schéma de la machine.', undefined, '=filtreair:Filtre > serpentin:Batterie > ventilateur:Ventilateur'],
    ['Les batteries', 'Une batterie est un radiateur traversé par l’air. Eau chaude en hiver, eau froide en été. La batterie froide a un bac et un siphon pour l’eau.', 'En passant sur le froid, l’air perd de l’eau : il descend sous son point de rosée.', '=serpentin:Batterie froide > goutte:Eau > siphon:Siphon'],
    ['Le filtre qui se bouche', 'On mesure la pression avant et après le filtre. L’écart grandit quand il se salit. Au seuil noté, on le change.', undefined, '=manobas:Propre : petit écart | manohaut:Sale : grand écart'],
    ['Le gel', 'L’air glacé peut geler l’eau de la batterie et la percer. Un thermostat antigel ferme le volet, arrête le ventilateur et envoie de l’eau chaude.', undefined, '=flocon:Air glacé > thermostat:Antigel > porte:Volet fermé'],
    ['Avant d’ouvrir', 'Coupe, condamne et vérifie. Attends l’arrêt complet du ventilateur. Masque et gants pour les filtres sales.', undefined, '=cadenas:Condamner > ventilateur:Attendre l’arrêt > gant:Se protéger'],
  ], [
    ordre('Suis l’air neuf.', ['Volet d’air neuf', 'Filtre', 'Batterie', 'Ventilateur', 'Gaines vers les pièces'], 'On filtre d’abord pour garder la batterie propre. L’ordre exact dépend de la machine.'),
    nombre('Chauffer {q} m³/h d’air de {d} °C. Quelle puissance ?', { q: [500, 1000, 2000], d: [10, 15, 20] }, 'W', v => c.airPower(v.q!, v.d!), '0,34 × {q} × {d} = {r} W.', 0),
    q('L’écart de pression du filtre a doublé. Le filtre est…', 'Sale', ['Neuf', 'Mal peint'], 'L’air a plus de mal à passer : l’écart grandit.'),
    q('À quoi sert le thermostat antigel ?', 'À protéger la batterie', ['À chauffer les bureaux', 'À mesurer le bruit'], 'L’eau qui gèle gonfle et perce les tubes.'),
    vf('Machine coupée, on peut ouvrir tout de suite.', false, 'Non : le ventilateur tourne encore par son élan. On attend l’arrêt.'),
  ], 'Ventilateur, électricité et poussières : couper, condamner, vérifier, attendre l’arrêt complet.'),
];
