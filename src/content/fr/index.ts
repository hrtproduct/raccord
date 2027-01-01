import type { Content, Theme } from '../../lib/types';
import { typo } from '../../i18n/typo';
import { plomberie } from './plomberie';
import { chauffage } from './chauffage';
import { electricite } from './electricite';
import { froid } from './froid';
import { plomberie2 } from './plomberie2';
import { chauffage2 } from './chauffage2';
import { energie2 } from './energie2';
import { ventilation } from './ventilation';
import { bases } from './bases';
import { completer } from '../build';
import { complements } from './complements';
import { approfondi } from './approfondi';
import { approfondi2 } from './approfondi2';
import { memos } from './memos';
import { figs } from './figs';
import { terms } from './lexique';

const plus = new Map(complements.map(([id, ...x]) => [id, x]));
export const all = [...plomberie, ...plomberie2, ...chauffage, ...chauffage2, ...electricite, ...froid, ...energie2, ...ventilation, ...bases, ...approfondi, ...approfondi2].map(l => { const x = plus.get(l.id); return x ? completer(l, ...x) : l; });

const themes: Theme[] = [
  { id: 'plomberie', title: 'Plomberie', blurb: 'Tubes, évacuations, sanitaires, eau chaude', families: ['Tubes et raccords', 'Réseau d’eau', 'Évacuations', 'Sanitaire', 'Eau chaude', 'Traitement et pompage', 'Dépannage'] },
  { id: 'chauffage', title: 'Chauffage', blurb: 'Radiateurs, chaudière, plancher, bois, solaire', families: ['Comprendre le circuit', 'Radiateurs', 'Plancher chauffant', 'Régulation', 'Chaudière murale', 'Chaufferie', 'Énergies et combustion', 'Bois et solaire', 'Entretien et pannes'] },
  { id: 'electricite', title: 'Électricité', blurb: 'Sécurité, circuits, mesures, raccordements', families: ['Sécurité', 'Circuits', 'Salle de bains', 'Raccorder un équipement', 'Mesurer et dépanner'] },
  { id: 'pac', title: 'Pompe à chaleur', blurb: 'Le cycle, la pose, les réglages, les pannes', families: ['Comprendre', 'Installer', 'Entretien et pannes'] },
  { id: 'clim', title: 'Climatisation', blurb: 'Le split, les fluides, l’entretien', families: ['Comprendre', 'Le split', 'Entretien et pannes'] },
  { id: 'ventilation', title: 'Ventilation', blurb: 'Air intérieur, VMC simple et double flux', families: ['Comprendre', 'VMC', 'Entretien et pannes'] },
  { id: 'bases', title: 'Bases du métier', blurb: 'Sécurité, calculs, plans, outils, client', families: ['Sécurité', 'Calculs et physique', 'Plans et chantier', 'Entreprise et client'] },
];

export const content: Content = typo({
  themes,
  // Les fiches suivent l'ordre des rubriques : « Fiche suivante » reste logique.
  lessons: themes.flatMap(t => t.families.flatMap(f => all.filter(l => l.theme === t.id && l.family === f)))
    .map(l => ({ ...l, steps: l.steps.map(s => s.why?.startsWith('+ ') ? { ...s, why: undefined, tip: s.why.slice(2) } : s) })),
  terms,
  memos,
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
    'inrs-amiante': { title: 'Amiante et plombiers (DREETS Hauts-de-France)', url: 'https://hauts-de-france.dreets.gouv.fr/sites/hauts-de-france.dreets.gouv.fr/IMG/pdf/amiante_-_plombiers_v5_a5_4_pages.pdf' },
    'xpair-formules': { title: 'Puissances en génie climatique, cours (Xpair)', url: 'https://media.xpair.com/pdf/formation/cours/questions-puissances-genie-climatique.pdf' },
    aqc: { title: 'VMC simple flux : fiche qualité réglementaire (AQC, 2024)', url: 'https://qualiteconstruction.com/wp-content/uploads/2024/05/Fiche-Qualite-Reglementaire-D01-VMC-Simple-Flux-Autoreglable-Hygroreglable-Types-A-B-AQC.pdf' },
    'selectra-vmc': { title: 'Débits d’une VMC simple flux (Selectra)', url: 'https://climate.selectra.com/fr/renovation-energetique/ventilation/vmc-simple-flux' },
    'sp-entretien': { title: 'Entretien annuel de la chaudière (Service-Public)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F20760' },
    aubade: { title: 'WC et accessibilité : dimensions (Espace Aubade)', url: 'https://www.espace-aubade.fr/blog/wc/norme-pmr-wc-dimensions-accessibilite-handicap.html' },
    'castorama-wc': { title: 'Poser un WC suspendu (Castorama)', url: 'https://www.castorama.fr/idees-et-conseils/comment-poser-un-wc-suspendu/CF_CC_npcart_100280.art' },
    ars: { title: 'Prévenir les légionelles (ARS Bretagne)', url: 'https://www.bretagne.ars.sante.fr/media/91790/download' },
    'groupe-secu': { title: 'À quoi sert le groupe de sécurité (izi by EDF)', url: 'https://www.izi-by-edf-renov.fr/blog/a-quoi-sert-le-groupe-de-securite' },
    'engie-th': { title: 'Dureté de l’eau et adoucisseur (Engie)', url: 'https://particuliers.engie.fr/economies-energie/conseils-equipements-chauffage/conseils-installation-adoucisseur-eau/tout-savoir-adoucisseur-eau.html' },
    'aqc-plancher': { title: 'Chauffage par le sol à eau chaude : pathologies (AQC, 2024)', url: 'https://qualiteconstruction.com/wp-content/uploads/2024/05/Fiche-Pathologie-Batiment-E04-Chauffage-Sol-Eau-Chaude-AQC.pdf' },
    'ffb-pac': { title: 'Pompes à chaleur et chauffe-eau thermodynamiques (FFB)', url: 'https://www.ffbatiment.fr/techniques-batiment/equipements-techniques/chauffage-ventilation-climatisation/dossier-bam/dimensionnement-et-mise-en-oeuvre-des-pompes-a-chaleur-et-chauffe-eau-thermodynamiques' },
    'fluides-loi': { title: 'Fluides frigorigènes : FAQ du ministère de l’Écologie', url: 'https://www.ecologique-solidaire.gouv.fr/sites/default/files/FAQ%20%20vf.pdf' },
    faconnages: { title: 'Les façonnages en génie climatique, N. Henry : sommaire (Le Bâtiment performant)', url: 'https://www.lebatimentperformant.fr/upload/edl/product/book/66d9786e00bb3.pdf' },
    cintreuses: { title: 'Cintreuses pour tubes, notice (REMS)', url: 'https://www.rems.de/dl/10_cat/fra-BEL/sections/REMS-Hydro-Swing-fra-BEL.pdf' },
    'xpair-vase': { title: 'Expansion, conception : livret d’exercices n° 15 (Greta Créteil, Xpair)', url: 'https://media.xpair.com/pdf/formation/formation/questions-expansion_niveau_2.pdf' },
    iccer: { title: 'Bac pro installateur en chauffage, climatisation et énergies renouvelables : compétences (Éduscol)', url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/formations/64593-bac-pro-installateur-en-chauffage-climatisation-et-energies-renouvelables-iccer/fichiers/64593-bac-pro-iccer-competences-et-activites-professionnelles.pdf' },
    'caleffi-h2': { title: 'Pour aller plus loin : Hydraulique n° 2, les pertes de charge (Caleffi)', url: 'https://www.caleffi.com/sites/default/files/media/external-file/Hydraulique_2_FR_Les%20pertes%20de%20charge%20dans%20les%20installations.pdf' },
    'caleffi-h3': { title: 'Pour aller plus loin : Hydraulique n° 3, les séparateurs hydrauliques (Caleffi)', url: 'https://www.caleffi.com/sites/default/files/media/external-file/Hydraulique_3_FR_Les%20s%C3%A9parateurs%20d%27air%20-%20Les%20s%C3%A9parateurs%20de%20boues%20-%20Les%20s%C3%A9parateurs%20hydrauliques.pdf' },
    'clim-eduscol': { title: 'La climatisation : cours (Éduscol)', url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/11718/11718-climatisation-eduscol-blot-p.pdf' },
    'tp-froid': { title: 'Mesurer les performances d’un équipement frigorifique : travaux pratiques (Éduscol)', url: 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/18750/18750-tp-mesure-des-performances-dun-equipement-frigorifique-ameliorations.pdf' },
    'capeb-tva': { title: 'Gros plan sur les taux de TVA (CAPEB, février 2026)', url: 'https://www.capeb.fr/www/capeb/media//herault/document/tva2026.pdf' },
    'capeb-fluides': { title: 'Quels fluides frigorigènes proposer à vos clients (CAPEB, 2026)', url: 'https://www.capeb.fr/www/capeb/media//landes/document/2026-17%20Note%20technique%20-%20Quels%20fluides%20frigorig%C3%A8nes.pdf' },
    calculs: { title: 'Lois physiques courantes : calculs refaits et testés dans l’application' },
    metier: { title: 'Pratique courante du métier : à confirmer avec ton formateur et la notice du fabricant' },
  },
});
