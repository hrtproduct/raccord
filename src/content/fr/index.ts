import type { Content } from '../../lib/types';
import { typo } from '../../i18n/typo';
import { plomberie } from './plomberie';
import { chauffage } from './chauffage';
import { electricite } from './electricite';
import { froid } from './froid';
import { figs } from './figs';
import { terms } from './lexique';

export const content: Content = typo({
  themes: [
    { id: 'plomberie', title: 'Plomberie', blurb: 'Tubes, raccords, évacuations, sanitaires' },
    { id: 'chauffage', title: 'Chauffage', blurb: 'Radiateurs, chaudière murale, chaufferie' },
    { id: 'electricite', title: 'Électricité', blurb: 'Sécurité, circuits, salle de bains' },
    { id: 'pac', title: 'Pompe à chaleur', blurb: 'Le cycle, la pose, la mise en service' },
    { id: 'clim', title: 'Climatisation', blurb: 'Le split, de la pose au premier froid' },
  ],
  lessons: [...plomberie, ...chauffage, ...electricite, ...froid],
  terms,
  figs,
  sources: {
    capmis: { title: 'Référentiel du CAP Monteur en installations sanitaires (Éduscol)', url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/seminaires/10635/10635-referentiel-cap-mis.docx' },
    capmit: { title: 'Référentiel du CAP Monteur en installations thermiques (Éduscol)', url: 'https://referentiels-professionnels.eduscol.education.fr/CAP_mit/Annexes_CAP_mit.pdf' },
    calepin: { title: 'Calepin de chantier « Plomberie » (CAPEB, FFB, CSTB, 2021)', url: 'https://www.capeb.fr/www/capeb/media//herault/document/Calepin%20-%20plomberie.pdf' },
    cegibat: { title: 'Règles d’installation n° 6 : chaudière étanche à condensation (Cegibat, GRDF, 2020)', url: 'https://renov.toulouse-metropole.fr/wp-content/uploads/sites/15/2025/02/CEGIBAT_Installer-une-chaudiere-au-gaz-naturel-etanche-et-a-condensation.pdf' },
    rage: { title: 'Pompes à chaleur air extérieur / eau : installation et mise en service (programme RAGE)', url: 'https://media.xpair.com/pdf/pompe-a-chaleur/RAGE-pac-air-eau-habitat-individuel-install-MES-renovation.pdf' },
    chevrollier: { title: 'Fiche technique salle de bain NF C 15-100 (lycée Chevrollier, Éduscol, 2018)', url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/9930/9930-salle-de-bain-nfc-15100-2018-05-22.pdf' },
    legrand: { title: 'Guide de la norme NF C 15-100 pour la salle de bains (Legrand)', url: 'https://www.legrand.fr/actualites/nf-c-15-100-ce-quil-faut-savoir-pour-linstallation-electrique-dune-salle-de-bains' },
    engie: { title: 'Sections de câble et disjoncteurs (Engie)', url: 'https://particuliers.engie.fr/electricite/conseils-electricite/conseils-installation-electrique/section-cable-electrique.html' },
    inrs: { title: 'Consignations et déconsignations, brochure ED 6109 (INRS)', url: 'https://esst.enseigne.ac-lyon.fr/spip/IMG/pdf/ed6109_consignation.pdf' },
    christaud: { title: 'Guide des équivalences de dimensions (Christaud)', url: 'https://www.christaud.com/media/pages/Catalogues/Guide_E_quivalences_de_dimensions_XS.pdf' },
    castorama: { title: 'Démonter un radiateur à eau chaude (Castorama)', url: 'https://www.castorama.fr/idees-et-conseils/comment-deplacer-un-radiateur-eau-chaude/CF_CPRD_npcart_100462.art' },
    mines: { title: 'Principe de la pompe à chaleur (Mines Paris)', url: 'https://direns.minesparis.psl.eu/Sites/Thopt/fr/res/PresPAC2.pdf' },
    metier: { title: 'Pratique courante du métier : à confirmer avec ton formateur et la notice du fabricant' },
  },
});
