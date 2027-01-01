import type { Action, Case, Cause, Kind } from '../../lib/diag';
import type { ThemeId } from '../../lib/types';
import { typo } from '../../i18n/typo';

type Row = [kind: Kind | 'm!' | 'o!', label: string, min: number, cost: number, found: string | Record<string, string>, proof?: string[]];
/** « ! » : contrôle dangereux sans mise en sécurité avant. Une cause avec un 5e élément n'arrive jamais : c'est un piège. */
const cas = (id: string, theme: ThemeId, title: string, call: string, lesson: string, causes: Record<string, [label: string, why: string, fix: string, cost: number, decoy?: 1]>, rows: Row[], after: [good: string, bad: string[], why: string], fixRisky = false): Case => ({
  id, theme, title, call, lesson, fixRisky, after: { good: after[0], bad: after[1], why: after[2] },
  causes: Object.fromEntries(Object.entries(causes).map(([k, [label, why, fix, cost, d]]): [string, Cause] => [k, { label, why, fix, cost, ...(d && { decoy: true }) }])),
  actions: rows.map(([k, label, min, cost, found, proof = []], i): Action => ({ id: `a${i + 1}`, kind: k[0] as Kind, risky: k.endsWith('!'), label, min, cost, found, proof })),
});

export const pannes: Case[] = typo([
  cas('radiateur-froid', 'chauffage', 'Un radiateur reste froid', 'Le radiateur de la chambre est froid. Tous les autres chauffent bien.', 'panne-chauffage', {
    air: ['De l’air dans le radiateur', 'L’air monte en haut et prend la place de l’eau chaude.', 'Purger, puis remettre la pression', 20],
    pointeau: ['Le pointeau du robinet est collé', 'La petite tige est restée enfoncée après l’été : l’eau ne passe plus.', 'Débloquer ou changer le mécanisme du robinet', 45],
    te: ['Le té de réglage est trop fermé', 'L’eau passe à peine : le radiateur n’a pas son débit.', 'Rouvrir le té à son réglage d’origine', 20],
    circulateur: ['Le circulateur est en panne', 'Faux : tous les radiateurs seraient froids.', 'Changer le circulateur', 280, 1],
  }, [
    ['q', 'Demander depuis quand', 2, 0, { air: 'Depuis la remise en route, en octobre.', pointeau: 'Depuis l’automne. Le robinet était fermé tout l’été.', te: 'Depuis qu’on l’a déposé pour peindre le mur.' }],
    ['o', 'Toucher le haut, le bas et les deux tuyaux', 3, 0, { air: 'Le bas est chaud, le haut est froid.', pointeau: 'Tout est froid. Seul le tuyau avant le robinet est chaud.', te: 'L’arrivée est chaude, le haut est à peine tiède, le retour est froid.' }, ['air', 'pointeau', 'te']],
    ['m', 'Lire le manomètre', 2, 0, 'L’aiguille est à 1,4 bar : c’est normal ici.'],
    ['o', 'Ouvrir un peu le purgeur', 4, 0, { air: 'L’air siffle longtemps, puis l’eau arrive.', pointeau: 'L’eau sort tout de suite.', te: 'L’eau sort tout de suite.' }, ['air']],
    ['o', 'Retirer la tête et pousser la tige', 5, 0, { air: 'La tige s’enfonce et remonte bien.', pointeau: 'La tige reste enfoncée.', te: 'La tige s’enfonce et remonte bien.' }, ['pointeau']],
    ['m', 'Compter les tours du té de réglage', 5, 0, { air: '2 tours, comme sur la fiche de réglage.', pointeau: '2 tours, comme sur la fiche de réglage.', te: 'Un quart de tour. La fiche de réglage dit 2 tours.' }, ['te']],
    ['x', 'Changer le circulateur', 90, 280, 'Rien ne change. Les autres radiateurs chauffaient : il marchait.'],
  ], ['Attendre la chauffe et toucher tout le radiateur', ['Partir dès que l’eau passe', 'Monter la chaudière à 80 °C'], 'On contrôle le résultat : chaud partout, et pression correcte.']),

  cas('chaudiere-pression', 'chauffage', 'La chaudière perd sa pression', 'Je dois remettre de l’eau toutes les semaines.', 'vase-expansion', {
    vase: ['Le vase est dégonflé', 'Sans gaz, l’eau qui gonfle n’a plus de place. La soupape s’ouvre à chaud, et la pression est trop basse à froid.', 'Regonfler le vase circuit vidé, ou le changer', 120],
    fuite: ['Une fuite sur le réseau', 'L’eau sort doucement du circuit, à chaud comme à froid.', 'Réparer le raccord qui fuit', 60],
    soupape: ['La soupape ne ferme plus bien', 'Une saleté tient le clapet ouvert : l’eau coule même à basse pression.', 'Changer la soupape', 90],
    pompe: ['Le circulateur est trop faible', 'Faux : un circulateur ne fait pas disparaître l’eau.', 'Changer le circulateur', 280, 1],
  }, [
    ['q', 'Demander quand la pression baisse', 2, 0, { vase: 'Elle monte fort quand ça chauffe, puis elle est très basse le matin.', fuite: 'Elle baisse un peu chaque jour, été comme hiver.', soupape: 'Elle baisse tout le temps. Il y a toujours de l’eau au tuyau de vidange.' }],
    ['m', 'Lire la pression à froid, puis à chaud', 20, 0, { vase: '0,6 bar à froid, 2,9 bar à chaud.', fuite: '0,7 bar à froid, 1 bar à chaud.', soupape: '0,7 bar à froid, 1 bar à chaud.' }, ['vase', 'fuite', 'soupape']],
    ['o', 'Regarder l’évacuation de la soupape', 3, 0, { vase: 'Sèche à froid. Elle coule quand la chaudière est chaude.', fuite: 'Sèche, à froid et à chaud.', soupape: 'Elle goutte sans arrêt, même à 0,7 bar.' }, ['vase', 'soupape']],
    ['o', 'Suivre les tuyaux avec un papier sec', 15, 0, { vase: 'Tout est sec.', fuite: 'Le papier est mouillé sous un raccord, avec une trace verte.', soupape: 'Tous les raccords sont secs.' }, ['fuite']],
    ['s', 'Couper la chaudière, laisser refroidir, isoler et vider la partie du vase', 20, 0, 'La pression est à zéro côté eau. Tu peux travailler sur le vase sans risque de brûlure.'],
    ['m!', 'Mesurer le gaz du vase à la valve', 5, 0, { vase: '0,1 bar. La plaque dit 1 bar.', fuite: '1 bar, comme sur la plaque.', soupape: '1 bar, comme sur la plaque.' }, ['vase']],
    ['x', 'Changer la carte électronique', 60, 320, 'La pression baisse toujours : la carte n’avait rien.'],
  ], ['Remplir, chauffer et relire la pression à froid puis à chaud', ['Remplir à 3 bar pour être tranquille', 'Fermer la vanne sous la soupape'], 'On compare avant et après. On ne ferme jamais une soupape : c’est une sécurité.'], true),

  cas('soupape-coule', 'chauffage', 'La soupape coule quand ça chauffe', 'Dès que la chaudière tourne, de l’eau coule du petit tuyau.', 'vase-expansion', {
    vase: ['Le vase est dégonflé', 'L’eau gonfle mais le vase ne l’absorbe plus.', 'Regonfler le vase circuit vidé, ou le changer', 120],
    petit: ['Le vase est trop petit', 'On a ajouté un plancher chauffant : il y a plus d’eau, donc plus d’eau en trop.', 'Ajouter un vase, après calcul', 150],
    remplissage: ['Le robinet de remplissage fuit', 'L’eau de ville entre tout le temps dans le circuit.', 'Changer le robinet de remplissage', 70],
    thermostat: ['Le thermostat de la pièce est mal réglé', 'Faux : il change la chaleur, pas la place pour l’eau.', 'Changer le thermostat', 110, 1],
  }, [
    ['q', 'Demander ce qui a changé', 2, 0, { vase: 'Rien. C’est venu petit à petit.', petit: 'On a ajouté un plancher chauffant cet été.', remplissage: 'On a remis de l’eau la semaine dernière.' }, ['petit']],
    ['m', 'Lire la pression à froid, puis à chaud', 20, 0, { vase: '1 bar à froid, 3 bar à chaud.', petit: '1,2 bar à froid, 3 bar à chaud.', remplissage: 'Elle monte seule à 3 bar, même chaudière éteinte.' }, ['vase', 'petit', 'remplissage']],
    ['o', 'Fermer l’arrivée d’eau en amont et attendre', 30, 0, { vase: 'À froid, la pression ne bouge pas.', petit: 'À froid, la pression ne bouge pas.', remplissage: 'La pression arrête de monter.' }, ['remplissage']],
    ['s', 'Couper, laisser refroidir, isoler et vider la partie du vase', 20, 0, 'Plus de pression côté eau.'],
    ['m!', 'Mesurer le gaz du vase', 5, 0, { vase: '0 bar. De l’eau sort par la valve : la membrane est percée.', petit: '1 bar, comme sur la plaque.', remplissage: '1 bar, comme sur la plaque.' }, ['vase', 'petit']],
    ['m', 'Calculer le vase avec le volume d’eau', 10, 0, { vase: 'Il faut 9 litres. Il y en a 12 : la taille va bien.', petit: 'Il faut 21 litres. Il y en a 12.', remplissage: 'Il faut 9 litres. Il y en a 12 : la taille va bien.' }, ['petit']],
    ['x', 'Changer seulement la soupape', 40, 90, 'La soupape neuve coule aussi. Elle faisait son travail.'],
  ], ['Faire une chauffe complète et surveiller le manomètre', ['Mettre un bouchon sur l’évacuation', 'Partir après le remplissage'], 'La pression doit rester loin du réglage de la soupape. Boucher une soupape peut faire exploser l’installation.'], true),

  cas('pac-consomme', 'pac', 'La pompe à chaleur consomme trop', 'Ma facture a doublé depuis l’année dernière.', 'pac-entretien', {
    loi: ['L’eau est réglée trop chaude', 'Plus l’eau est chaude, plus la machine travaille.', 'Baisser la loi d’eau par petites étapes', 40],
    filtre: ['Le filtre à eau est bouché', 'Le débit baisse, l’eau part trop chaude et le rendement chute.', 'Nettoyer le filtre et chercher d’où vient la boue', 60],
    appoint: ['L’appoint électrique tourne tout le temps', 'Une résistance donne 1 kWh pour 1 kWh payé.', 'Corriger le réglage de l’appoint', 40],
    fluide: ['Il manque du fluide', 'Faux ici : les relevés de la machine sont normaux. On ne remet jamais de fluide au hasard.', 'Ajouter du fluide', 250, 1],
  }, [
    ['q', 'Demander ce qui a changé', 3, 0, { loi: 'Le chauffage a été monté pendant le grand froid.', filtre: 'Rien. On n’a jamais fait l’entretien.', appoint: 'Il y a eu une coupure, puis quelqu’un a touché aux réglages.' }],
    ['m', 'Lire la température de départ et la loi d’eau', 5, 0, { loi: '55 °C alors qu’il fait 7 °C dehors. Le plancher demande 35 °C.', filtre: '35 °C demandés, 35 °C obtenus.', appoint: '35 °C demandés, 35 °C obtenus.' }, ['loi', 'appoint']],
    ['m', 'Mesurer l’écart départ-retour', 10, 0, { loi: '5 °C : normal.', filtre: '11 °C. La notice demande 5 °C.', appoint: '5 °C : normal.' }, ['filtre', 'loi']],
    ['o', 'Lire le compteur d’heures de l’appoint', 5, 0, { loi: '12 heures en un an.', filtre: '40 heures en un an.', appoint: '1 900 heures en un an.' }, ['appoint']],
    ['s', 'Arrêter la machine, couper le courant et vérifier', 8, 0, 'Absence de tension vérifiée. L’eau peut être isolée.'],
    ['o!', 'Ouvrir le filtre à eau', 10, 0, { loi: 'Propre.', filtre: 'Plein de boue noire.', appoint: 'Propre.' }, ['filtre']],
    ['x', 'Changer le compresseur', 240, 1800, 'La facture reste haute. Le compresseur n’avait rien.'],
  ], ['Relever le compteur et comparer après quelques semaines froides', ['Regarder la facture le lendemain', 'Couper l’appoint pour toujours'], 'Il faut une durée et un temps froid comparables. L’appoint protège aussi la machine.'], true),

  cas('pac-cycles', 'pac', 'La pompe à chaleur s’arrête et repart sans cesse', 'Elle démarre toutes les cinq minutes.', 'pac-dimension', {
    volume: ['Il n’y a pas assez d’eau en circulation', 'Le peu d’eau ouvert chauffe trop vite : la machine s’arrête.', 'Garder des circuits ouverts ou ajouter un volume tampon', 350],
    grosse: ['La machine est trop puissante', 'Même au minimum, elle donne plus de chaleur que la maison n’en perd.', 'Limiter la puissance si la notice le permet, et refaire le bilan', 150],
    sonde: ['La sonde de départ est décollée', 'Elle lit une fausse température et arrête la machine.', 'Refixer la sonde avec son isolant', 30],
    gaz: ['Le vase est dégonflé', 'Faux : cela change la pression, pas le rythme des démarrages.', 'Changer le vase', 120, 1],
  }, [
    ['q', 'Demander quand ça arrive', 2, 0, { volume: 'Surtout quand les chambres sont fermées.', grosse: 'Tout le temps, sauf quand il gèle fort.', sonde: 'Depuis la visite d’entretien.' }],
    ['o', 'Compter les circuits ouverts', 5, 0, { volume: '1 circuit ouvert sur 6.', grosse: '6 circuits ouverts sur 6.', sonde: '6 circuits ouverts sur 6.' }, ['volume']],
    ['m', 'Comparer l’afficheur et un thermomètre sur le tuyau', 8, 0, { volume: '35 °C des deux côtés.', grosse: '35 °C des deux côtés.', sonde: 'L’afficheur saute de 20 à 45 °C. Le tuyau est à 33 °C.' }, ['sonde']],
    ['m', 'Calculer le volume d’eau qui reste ouvert', 10, 0, { volume: '9 litres. La notice en demande 40.', grosse: '70 litres. La notice en demande 40.', sonde: '70 litres. La notice en demande 40.' }, ['volume', 'grosse', 'sonde']],
    ['m', 'Comparer la puissance et les pertes de la maison', 15, 0, { volume: 'Machine 6 kW, maison 6 kW.', grosse: 'Machine 14 kW, maison 6 kW.', sonde: 'Machine 6 kW, maison 6 kW.' }, ['grosse']],
    ['x', 'Ajouter du fluide', 60, 250, 'Rien ne change. Ajouter du fluide sans mesure est une faute.'],
  ], ['Chronométrer plusieurs démarrages pendant une heure', ['Écouter une minute', 'Augmenter la température'], 'On compte les démarrages avant et après : c’est une preuve.']),

  cas('clim-froid', 'clim', 'La climatisation ne refroidit presque plus', 'Elle souffle, mais l’air est à peine frais.', 'surchauffe', {
    filtre: ['Les filtres intérieurs sont sales', 'L’air ne passe plus dans l’échangeur.', 'Nettoyer les filtres et l’échangeur', 40],
    fuite: ['Il manque du fluide à cause d’une fuite', 'L’évaporateur n’est plus bien rempli. La fuite doit être trouvée avant toute recharge.', 'Trouver et réparer la fuite, tirer au vide, puis charger au poids', 300],
    exterieur: ['L’unité extérieure est encrassée', 'La chaleur ne part plus dehors : la haute pression monte.', 'Nettoyer l’échangeur extérieur et dégager autour', 70],
    telecommande: ['La télécommande est en panne', 'Faux : la machine reçoit les ordres et tourne.', 'Changer la télécommande', 50, 1],
  }, [
    ['o', 'Regarder les filtres et le débit d’air', 4, 0, { filtre: 'Les filtres sont gris de poussière. L’air sort faiblement.', fuite: 'Filtres propres, bon débit d’air.', exterieur: 'Filtres propres, bon débit d’air.' }, ['filtre', 'fuite']],
    ['o', 'Regarder l’unité dehors', 4, 0, { filtre: 'Propre et dégagée.', fuite: 'Propre. Trace d’huile sur un raccord.', exterieur: 'Couverte de feuilles et de poussière.' }, ['exterieur', 'fuite']],
    ['m', 'Mesurer l’air qui entre et l’air qui sort', 8, 0, { filtre: '26 °C, puis 10 °C, mais très peu d’air.', fuite: '26 °C, puis 22 °C.', exterieur: '26 °C, puis 19 °C.' }, ['filtre']],
    ['m', 'Brancher les manomètres (tu as l’attestation)', 15, 0, { filtre: 'R32 : basse pression 6,5 bar, un peu basse. Haute pression 22 bar.', fuite: 'R32 : basse pression 4,9 bar, très basse. Haute pression 19 bar.', exterieur: 'R32 : basse pression 9,5 bar. Haute pression 37 bar, très haute.' }, ['fuite', 'exterieur']],
    ['m', 'Calculer la surchauffe et le sous-refroidissement', 10, 0, { filtre: 'Surchauffe 3 °C, sous-refroidissement 6 °C.', fuite: 'Surchauffe 18 °C, sous-refroidissement 1 °C.', exterieur: 'Surchauffe 6 °C, sous-refroidissement 5 °C.' }, ['fuite']],
    ['s', 'Arrêter, couper le courant et vérifier', 6, 0, 'Absence de tension vérifiée. Les ventilateurs ne peuvent plus démarrer.'],
    ['x', 'Ajouter du fluide sans chercher', 30, 200, 'Un peu mieux, puis la panne revient. Recharger une machine qui fuit est interdit.'],
  ], ['Mesurer de nouveau l’air et les pressions en marche stable', ['Mettre la main devant', 'Baisser la consigne à 16 °C'], 'On compare des mesures. Une impression ne suffit pas.'], true),

  cas('condensats', 'clim', 'De l’eau coule sous l’unité intérieure', 'Il y a une flaque sous la climatisation.', 'clim-panne', {
    bouchon: ['L’évacuation est bouchée', 'L’eau remplit le bac et déborde.', 'Déboucher et nettoyer le bac', 50],
    pente: ['Le tuyau remonte', 'L’eau ne peut pas monter toute seule.', 'Refaire la pente jusqu’à la sortie', 80],
    isolant: ['Le tuyau froid n’est pas isolé', 'L’air humide mouille le tuyau froid, hors du bac.', 'Refaire l’isolation sans trou', 40],
    fluide: ['La machine perd son fluide', 'Faux : un fluide qui fuit ne fait pas de flaque d’eau.', 'Recharger la machine', 250, 1],
  }, [
    ['q', 'Demander depuis quand', 2, 0, { bouchon: 'Depuis cet été. Avant, tout allait bien.', pente: 'Depuis la pose.', isolant: 'Les jours lourds et humides seulement.' }],
    ['s', 'Arrêter, couper le courant et vérifier', 6, 0, 'Absence de tension vérifiée.'],
    ['o!', 'Ouvrir et regarder le bac', 8, 0, { bouchon: 'Le bac est plein, avec un dépôt gluant.', pente: 'Le bac est plein d’eau claire.', isolant: 'Le bac est presque vide.' }, ['bouchon', 'pente', 'isolant']],
    ['o', 'Verser un peu d’eau dans le bac', 5, 0, { bouchon: 'Elle ne descend pas.', pente: 'Elle descend un peu, puis s’arrête.', isolant: 'Elle s’écoule bien.' }, ['bouchon']],
    ['m', 'Poser un niveau sur l’évacuation', 5, 0, { bouchon: 'La pente descend bien.', pente: 'Le tuyau remonte de 3 cm avant la sortie.', isolant: 'La pente descend bien.' }, ['pente']],
    ['o', 'Toucher les tuyaux froids', 4, 0, { bouchon: 'Isolés et secs.', pente: 'Isolés et secs.', isolant: 'L’isolant est ouvert sur 20 cm et le tuyau est trempé.' }, ['isolant']],
    ['x', 'Changer l’unité intérieure', 180, 700, 'L’eau revient : le défaut était sur l’évacuation ou l’isolant.'],
  ], ['Verser de l’eau, faire tourner et contrôler que tout reste sec', ['Essuyer et partir', 'Poser une bassine'], 'On reproduit la situation : de l’eau dans le bac, machine en marche.'], true),

  cas('circulateur-bruit', 'chauffage', 'Le circulateur fait du bruit', 'Ça vibre et ça siffle dans la chaufferie.', 'hmt-circulateur', {
    air: ['De l’air dans le circulateur', 'Les bulles font des glouglous et gênent la roue.', 'Purger et contrôler la pression', 30],
    vitesse: ['Le réglage est trop fort', 'L’eau est poussée trop vite : les vannes sifflent.', 'Baisser le réglage et contrôler l’écart de température', 30],
    roulement: ['L’axe est usé', 'Le métal frotte : le bruit reste, quel que soit le réglage.', 'Changer le circulateur', 280],
    chaudiere: ['Le brûleur est mal réglé', 'Faux : le bruit vient du circulateur, même brûleur éteint.', 'Régler le brûleur', 120, 1],
  }, [
    ['o', 'Écouter le type de bruit', 3, 0, { air: 'Des glouglous irréguliers.', vitesse: 'Un sifflement aux robinets des radiateurs.', roulement: 'Un grincement de métal, très régulier.' }, ['air', 'vitesse', 'roulement']],
    ['m', 'Lire la pression à froid', 2, 0, { air: '0,4 bar : trop bas pour cette maison.', vitesse: '1,3 bar : normal.', roulement: '1,3 bar : normal.' }, ['air']],
    ['o', 'Ouvrir un purgeur', 5, 0, { air: 'Beaucoup d’air sort.', vitesse: 'L’eau sort tout de suite.', roulement: 'L’eau sort tout de suite.' }, ['air']],
    ['m', 'Baisser d’une vitesse et écouter', 5, 0, { air: 'Les glouglous restent.', vitesse: 'Le sifflement disparaît.', roulement: 'Le grincement reste.' }, ['vitesse', 'roulement']],
    ['s', 'Couper le courant, vérifier, fermer les deux vannes', 8, 0, 'Absence de tension vérifiée. Le circulateur est isolé.'],
    ['x', 'Changer tous les robinets', 240, 600, 'Le bruit est toujours là.'],
  ], ['Écouter à froid et à chaud, puis noter la pression', ['Fermer la porte de la chaufferie', 'Mettre la vitesse maximale'], 'Le bruit peut revenir à chaud : on contrôle dans les deux cas.'], true),

  cas('plancher-irregulier', 'chauffage', 'Le plancher chauffe mal par endroits', 'Le salon est bon, la cuisine reste froide.', 'plancher-chauffant', {
    debit: ['La boucle n’a pas son débit', 'L’eau choisit la boucle la plus courte. La longue en reçoit trop peu.', 'Régler les débits boucle par boucle', 60],
    moteur: ['La petite tête électrique est bloquée', 'Elle n’ouvre pas la boucle quand la pièce a froid.', 'Changer la tête électrique', 50],
    air: ['De l’air bloque la boucle', 'L’eau ne pousse pas la bulle.', 'Rincer la boucle seule jusqu’à chasser l’air', 60],
    isolant: ['Il n’y a pas d’isolant sous la dalle', 'Faux ici : la cuisine chauffait bien avant.', 'Refaire le sol', 4000, 1],
  }, [
    ['q', 'Demander si ça a déjà marché', 2, 0, { debit: 'C’est moyen depuis la pose.', moteur: 'Oui, jusqu’à la semaine dernière.', air: 'Oui, avant la vidange du circuit.' }],
    ['m', 'Lire les débits au collecteur', 5, 0, { debit: 'Salon 3 L/min, cuisine 0,5 L/min.', moteur: 'Salon 2 L/min, cuisine 0.', air: 'Salon 2 L/min, cuisine 0.' }, ['debit', 'moteur', 'air']],
    ['m', 'Mesurer le départ et le retour de la boucle', 5, 0, { debit: 'Départ 35 °C, retour 22 °C.', moteur: 'Départ 35 °C, retour 19 °C.', air: 'Départ 35 °C, retour 19 °C.' }, ['debit']],
    ['o', 'Dévisser la tête électrique de la boucle', 5, 0, { debit: 'Aucun changement.', moteur: 'Le débit monte à 2 L/min.', air: 'Toujours 0.' }, ['moteur', 'air']],
    ['o', 'Ouvrir la purge du collecteur', 8, 0, { debit: 'Pas d’air.', moteur: 'Pas d’air.', air: 'L’air sort par à-coups.' }, ['air']],
    ['s', 'Couper le courant de la régulation et vérifier', 5, 0, 'Absence de tension vérifiée.'],
    ['x', 'Monter l’eau à 55 °C', 5, 150, 'Dangereux pour le sol et les pieds. La cuisine reste froide.'],
  ], ['Attendre plusieurs heures et relire débits et retours', ['Toucher le sol après dix minutes', 'Ouvrir toutes les boucles à fond'], 'Une dalle est lente. On juge après plusieurs heures.'], true),

  cas('ecs-lente', 'plomberie', 'L’eau chaude met longtemps à venir', 'J’attends deux minutes avant la douche.', 'ecs-types', {
    distance: ['Le tuyau est trop long', 'Il faut d’abord vider toute l’eau froide du tuyau.', 'Proposer un tracé plus court, une boucle ou un appareil proche', 400],
    boucle: ['La pompe de bouclage est arrêtée', 'L’eau de la boucle refroidit entre deux usages.', 'Remettre la pompe de bouclage en marche', 180],
    debit: ['La douche a trop peu de débit', 'L’eau avance lentement : le filtre est bouché.', 'Nettoyer le filtre et le pommeau', 20],
    ballon: ['Le ballon est trop petit', 'Faux : il manquerait d’eau chaude à la fin, pas au début.', 'Changer le ballon', 900, 1],
  }, [
    ['q', 'Demander si ça a changé', 2, 0, { distance: 'Ça a toujours été comme ça.', boucle: 'Avant, c’était immédiat.', debit: 'Ça empire depuis quelques mois.' }, ['distance']],
    ['m', 'Mesurer le débit de la douche', 4, 0, { distance: '8 L/min : normal.', boucle: '8 L/min : normal.', debit: '3 L/min : faible.' }, ['debit', 'distance']],
    ['m', 'Mesurer la longueur et le diamètre du tuyau', 10, 0, { distance: '45 m de tube large : environ 14 litres à vider.', boucle: '45 m, mais avec une boucle.', debit: '25 m de tube fin : environ 5 litres à vider.' }, ['distance']],
    ['o', 'Toucher le retour de boucle', 4, 0, { distance: 'Il n’y a pas de boucle.', boucle: 'Le retour est froid.', debit: 'Il n’y a pas de boucle.' }, ['boucle']],
    ['m', 'Contrôler la pompe de bouclage', 6, 0, { distance: 'Il n’y a pas de pompe.', boucle: 'Elle ne vibre pas. Son horloge est sur arrêt.', debit: 'Il n’y a pas de pompe.' }, ['boucle']],
    ['o', 'Démonter le pommeau et le filtre', 5, 0, { distance: 'Propres.', boucle: 'Propres.', debit: 'Pleins de calcaire.' }, ['debit']],
    ['x', 'Changer le ballon', 180, 900, 'L’attente est la même.'],
  ], ['Chronométrer l’arrivée de l’eau chaude après une longue pause', ['Essayer juste après une douche', 'Monter le ballon à 75 °C'], 'Juste après une douche, le tuyau est encore chaud : l’essai serait faux.']),

  cas('baisse-debit', 'plomberie', 'Il n’y a presque plus d’eau au robinet', 'L’eau coule en petit filet.', 'arrivee-eau', {
    mousseur: ['Le mousseur est bouché', 'Un seul robinet est touché : le défaut est au bout.', 'Nettoyer ou changer le mousseur', 10],
    reducteur: ['Le réducteur de pression est encrassé', 'Toute la maison manque d’eau dès qu’on ouvre.', 'Nettoyer ou changer le réducteur', 90],
    vanne: ['Un robinet d’arrêt est à moitié fermé', 'Il a été mal rouvert après des travaux.', 'Ouvrir le robinet en entier', 10],
    tuyau: ['Il faut refaire tous les tuyaux', 'Faux : on ne casse rien avant d’avoir mesuré.', 'Refaire les tuyaux', 2500, 1],
  }, [
    ['o', 'Essayer les autres robinets', 4, 0, { mousseur: 'Tous les autres coulent bien.', reducteur: 'Tous coulent mal, chaud et froid.', vanne: 'Tous coulent mal, chaud et froid.' }, ['mousseur', 'reducteur', 'vanne']],
    ['q', 'Demander s’il y a eu des travaux', 2, 0, { mousseur: 'Non.', reducteur: 'Non. C’est venu petit à petit.', vanne: 'Oui, le compteur a été changé hier.' }, ['vanne']],
    ['o', 'Dévisser le mousseur', 3, 0, { mousseur: 'Il est plein de calcaire. Sans lui, l’eau coule fort.', reducteur: 'Propre. Aucun changement.', vanne: 'Propre. Aucun changement.' }, ['mousseur']],
    ['m', 'Lire la pression fermée, puis un robinet ouvert', 8, 0, { mousseur: '3 bar, puis 2,7 bar.', reducteur: '3 bar, puis 0,6 bar.', vanne: '3 bar, puis 0,8 bar.' }, ['reducteur']],
    ['o', 'Contrôler les robinets d’arrêt', 4, 0, { mousseur: 'Ouverts.', reducteur: 'Ouverts.', vanne: 'Le robinet après compteur est à moitié fermé.' }, ['vanne', 'reducteur']],
    ['x', 'Poser un surpresseur', 120, 600, 'Inutile : la pression de la rue est bonne.'],
  ], ['Mesurer les litres par minute avec un seau', ['Regarder le jet de loin', 'Monter la pression à 6 bar'], 'Seau et chronomètre : on a un chiffre avant et après.']),

  cas('coups-belier', 'plomberie', 'Un grand coup dans les tuyaux', 'Ça cogne quand la machine à laver s’arrête.', 'coup-belier', {
    pression: ['La pression est trop forte', 'Plus l’eau va vite, plus elle cogne quand on la coupe.', 'Régler ou poser un réducteur de pression', 90],
    colliers: ['Le tuyau est mal fixé', 'Le tuyau bouge et tape le mur à chaque arrêt.', 'Ajouter des colliers adaptés', 30],
    antibelier: ['La machine ferme trop vite', 'Son robinet électrique coupe l’eau d’un coup.', 'Poser un anti-bélier près de la machine', 35],
    chaudiere: ['La chaudière est en panne', 'Faux : le bruit arrive aussi sur l’eau froide.', 'Changer la chaudière', 3000, 1],
  }, [
    ['q', 'Demander quand ça cogne', 2, 0, { pression: 'À chaque robinet fermé vite.', colliers: 'À chaque arrêt, derrière le placard.', antibelier: 'Seulement avec la machine à laver.' }, ['antibelier', 'pression']],
    ['m', 'Lire la pression', 5, 0, { pression: '6,5 bar : trop fort.', colliers: '3 bar.', antibelier: '3 bar.' }, ['pression', 'antibelier', 'colliers']],
    ['o', 'Tenir le tuyau pendant un arrêt', 5, 0, { pression: 'Bien fixé, mais il vibre fort.', colliers: 'Il bouge de 2 cm et tape le mur.', antibelier: 'Bien fixé, petite secousse.' }, ['colliers']],
    ['o', 'Fermer un robinet doucement, puis vite', 4, 0, { pression: 'Le coup est fort dès qu’on ferme vite.', colliers: 'Le tuyau tape dans les deux cas.', antibelier: 'Aucun coup avec les robinets.' }, ['antibelier']],
    ['x', 'Changer la machine à laver', 60, 450, 'La machine neuve fait pareil.'],
  ], ['Refaire le même arrêt et relire la pression', ['Écouter sans rien ouvrir', 'Remplir le mur de mousse'], 'On refait l’action qui cognait.']),

  cas('embouage', 'chauffage', 'Les radiateurs sont froids en bas', 'Tous chauffent en haut, mais pas en bas.', 'desembouage', {
    boue: ['Le circuit est plein de boue', 'La boue est lourde : elle se pose en bas des radiateurs.', 'Désembouer, puis protéger l’eau du circuit', 600],
    debit: ['Le débit général est trop faible', 'L’eau refroidit avant d’arriver en bas.', 'Corriger le réglage du circulateur et l’équilibrage', 80],
    air: ['Il y a de l’air dans les radiateurs', 'Faux : l’air monte, donc c’est le haut qui serait froid.', 'Purger tous les radiateurs', 40, 1],
  }, [
    ['o', 'Toucher plusieurs radiateurs', 5, 0, { boue: 'Haut chaud. Bas froid au milieu, avec une limite nette.', debit: 'De plus en plus froid vers le bas, sans limite nette.' }, ['boue', 'debit']],
    ['o', 'Prélever un peu d’eau du circuit', 5, 0, { boue: 'L’eau est noire.', debit: 'L’eau est claire.' }, ['boue', 'debit']],
    ['o', 'Passer un aimant dans l’échantillon', 2, 0, { boue: 'Des particules noires collent à l’aimant.', debit: 'Rien ne colle.' }, ['boue']],
    ['m', 'Mesurer le départ et le retour', 8, 0, { boue: '60 et 45 °C.', debit: '60 et 32 °C.' }, ['debit']],
    ['m', 'Regarder le réglage du circulateur', 3, 0, { boue: 'Réglage conforme.', debit: 'Il est au minimum. La fiche demande le niveau 2.' }, ['debit']],
    ['x', 'Changer tous les radiateurs', 480, 3500, 'Les neufs s’encrassent aussi : la cause est restée.'],
  ], ['Toucher les radiateurs en chauffe et garder un échantillon d’eau', ['Regarder l’eau une seule fois', 'Remplir avec l’eau du puits'], 'L’eau doit rester claire, et les radiateurs chauds en bas.']),

  cas('chauffe-eau', 'plomberie', 'Plus d’eau chaude', 'Le chauffe-eau électrique ne chauffe plus. Il fait 200 litres, 2 200 W, 230 V.', 'panne-chauffe-eau', {
    resistance: ['La résistance est coupée', 'Le courant arrive, mais le fil est cassé : il ne chauffe plus.', 'Changer la résistance et le joint', 90],
    contacteur: ['Le contacteur heures creuses ne colle plus', 'Il ne laisse plus passer le courant vers le ballon.', 'Changer le contacteur', 60],
    securite: ['La sécurité du thermostat a sauté', 'L’eau est montée trop chaude : le thermostat ne coupe plus bien.', 'Changer le thermostat', 70],
    cuve: ['La cuve est percée', 'Faux : il y aurait une fuite, pas juste de l’eau froide.', 'Changer le ballon', 900, 1],
  }, [
    ['q', 'Demander ce qui s’est passé', 2, 0, { resistance: 'L’eau était froide ce matin, sans rien d’autre.', contacteur: 'C’est froid depuis deux jours.', securite: 'La veille, l’eau était brûlante.' }, ['securite']],
    ['o', 'Regarder le disjoncteur', 2, 0, 'Il est en haut : enclenché.'],
    ['o', 'Mettre le contacteur en marche forcée', 3, 0, { resistance: 'On l’entend cliquer. Le compteur ne bouge pas.', contacteur: 'Aucun bruit. Le ballon ne démarre pas.', securite: 'On l’entend cliquer. Le compteur ne bouge pas.' }, ['contacteur', 'resistance']],
    ['s', 'Couper, condamner et vérifier l’absence de tension', 8, 0, 'Testeur contrôlé avant et après : pas de tension. Tu es habilité pour cette opération.'],
    ['o!', 'Ouvrir le capot et regarder le thermostat', 6, 0, { resistance: 'Le bouton de sécurité est enfoncé : normal.', contacteur: 'Le bouton de sécurité est enfoncé : normal.', securite: 'Le bouton de sécurité est sorti.' }, ['securite']],
    ['m!', 'Mesurer la résistance à l’ohmmètre', 6, 0, { resistance: 'Valeur infinie. On attendait 24 Ω.', contacteur: '24 Ω : c’est bon.', securite: '24 Ω : c’est bon.' }, ['resistance', 'securite']],
    ['m!', 'Contrôler les contacts du contacteur', 8, 0, { resistance: 'Les contacts se ferment bien.', contacteur: 'Les contacts restent ouverts en marche forcée.', securite: 'Les contacts se ferment bien.' }, ['contacteur']],
    ['x', 'Changer le ballon entier', 240, 900, 'Cher et inutile : une seule pièce était en cause.'],
  ], ['Remplir, remettre le courant et contrôler qu’il chauffe', ['Remettre le courant avant l’eau', 'Partir sans essai'], 'L’eau d’abord : une résistance à sec grille. Ensuite on contrôle la chauffe et la température.'], true),
]);
