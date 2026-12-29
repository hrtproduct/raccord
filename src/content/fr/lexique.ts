import type { Term, ThemeId } from '../../lib/types';

const raw: Record<ThemeId, [string, string][]> = {
  plomberie: [
    ['Bonde', 'Pièce au fond d’un lavabo ou d’une douche, par où l’eau s’en va.'],
    ['Brasure', 'Assembler deux pièces de métal avec un autre métal qui fond.'],
    ['Capillarité', 'L’effet qui aspire la brasure liquide dans un espace très fin.'],
    ['Cintrer', 'Plier un tube sans l’écraser.'],
    ['Colonne de chute', 'Le gros tuyau vertical qui descend les eaux sales.'],
    ['Ébavurer', 'Enlever les petits bords coupants après une coupe.'],
    ['Écroui', 'Cuivre dur, vendu en barres droites. Le contraire : recuit.'],
    ['Femelle', 'Raccord avec le filetage à l’intérieur.'],
    ['Filasse', 'Fibre enroulée sur un filetage pour qu’il ne fuie pas.'],
    ['Garde d’eau', 'L’eau qui reste dans le siphon et bloque les odeurs.'],
    ['Groupe de sécurité', 'Pièce du chauffe-eau qui laisse sortir l’eau si la pression passe 7 bar.'],
    ['Mâle', 'Raccord avec le filetage à l’extérieur.'],
    ['Mamelon', 'Petit raccord mâle des deux côtés.'],
    ['Multicouche', 'Tube avec de l’aluminium entre deux couches de plastique.'],
    ['PER', 'Tube en plastique souple pour l’eau froide et chaude.'],
    ['Recuit', 'Cuivre mou, vendu en couronne, facile à cintrer.'],
    ['Siphon', 'Coude rempli d’eau qui bloque les odeurs.'],
  ],
  chauffage: [
    ['Bar', 'Unité de pression. Un chauffage de maison tourne entre 1 et 2 bar.'],
    ['Circulateur', 'La pompe qui fait tourner l’eau du chauffage.'],
    ['Condensats', 'L’eau acide qui se forme quand les fumées refroidissent.'],
    ['Désembouage', 'Nettoyage des boues dans un circuit de chauffage.'],
    ['Disconnecteur', 'Pièce qui empêche l’eau du chauffage de revenir dans l’eau potable.'],
    ['Départ', 'Le tuyau d’eau chaude qui part vers les radiateurs.'],
    ['ECS', 'Eau chaude sanitaire : celle des robinets et de la douche.'],
    ['Équilibrage', 'Régler le débit de chaque radiateur pour qu’ils chauffent tous.'],
    ['Purgeur', 'Petite vis en haut du radiateur pour faire sortir l’air.'],
    ['Retour', 'Le tuyau d’eau tiède qui revient à la chaudière.'],
    ['Soupape de sécurité', 'S’ouvre toute seule quand la pression est trop forte.'],
    ['Té de réglage', 'Robinet en bas du radiateur qui règle son débit.'],
    ['Vase d’expansion', 'Réservoir à membrane qui absorbe l’eau quand elle gonfle en chauffant.'],
    ['Ventouse', 'Double conduit : l’air entre, les fumées sortent.'],
  ],
  electricite: [
    ['Classe II', 'Appareil à double isolation. Symbole : un carré dans un carré.'],
    ['Consignation', 'Mettre un circuit hors tension de façon sûre.'],
    ['Différentiel', 'Coupe le courant s’il en manque au retour. Il protège les gens.'],
    ['Disjoncteur', 'Coupe le courant quand il y en a trop. Il protège les fils.'],
    ['Indice IP', 'Code qui dit si un appareil résiste à la poussière et à l’eau.'],
    ['Neutre', 'Le fil bleu, par où le courant revient.'],
    ['Phase', 'Le fil qui amène le courant : rouge, marron ou noir.'],
    ['VAT', 'Vérificateur d’absence de tension.'],
  ],
  pac: [
    ['COP', 'Chaleur donnée divisée par électricité consommée.'],
    ['Dégivrage', 'Moment où la pompe à chaleur fait fondre son givre.'],
    ['Loi d’eau', 'Réglage : plus il fait froid dehors, plus l’eau du chauffage est chaude.'],
    ['Plot antivibratile', 'Support en caoutchouc qui arrête les vibrations.'],
  ],
  clim: [
    ['Fluide frigorigène', 'Le fluide qui transporte la chaleur dans une clim ou une pompe à chaleur.'],
    ['Réversible', 'Appareil qui peut faire du froid et du chaud.'],
    ['Split', 'Climatiseur en deux parties, une dedans et une dehors.'],
    ['Tirage au vide', 'Enlever l’air et l’humidité des tubes avant de libérer le fluide.'],
  ],
};

export const terms: Term[] = (Object.entries(raw) as [ThemeId, [string, string][]][])
  .flatMap(([theme, list]) => list.map(([term, def]) => ({ term, def, theme })));
