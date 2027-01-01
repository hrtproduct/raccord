import type { ThemeId } from '../../lib/types';
import { typo } from '../../i18n/typo';

/** Fiches à connaître avant : au plus trois, les plus utiles. Un test vérifie qu'elles existent et qu'aucune boucle ne se forme. */
export const avant: Record<string, string[]> = {
  'coup-belier': ['pression-debit'], 'arrivee-eau': ['pression-debit'], 'relevage': ['evacuations', 'pression-debit'], 'pompage': ['pression-debit'],
  'cintrer-90': ['cintrer', 'lire-plan'], 'cintrer-baionnette': ['cintrer-90', 'pythagore-trigo'], 'chapeau-gendarme': ['cintrer-baionnette'],
  'receveur-pose': ['evacuations'], 'lavabo-pose': ['etancheite', 'evacuations'], 'wc-suspendu': ['wc-poser', 'murs-fixations'],
  'chauffe-eau-pose': ['groupe-securite', 'elec-couper', 'murs-fixations'], 'groupe-securite': ['dilatation'], 'panne-chauffe-eau': ['multimetre', 'elec-couper'], 'bouclage-ecs': ['legionelles', 'calorifuge'],
  'circuit-chauffage': ['pression-debit', 'dilatation'], 'vase-expansion': ['dilatation', 'pression-debit'], 'hmt-circulateur': ['pression-debit'], 'deperditions': ['transferts-chaleur'],
  'emetteurs': ['puissance-chaleur'], 'radiateur-implanter': ['deperditions', 'emetteurs'], 'equilibrage': ['puissance-chaleur', 'pression-debit'], 'plancher-chauffant': ['emetteurs', 'regulation'],
  'melange-trois-voies': ['circuit-chauffage'], 'bouteille-decouplage': ['hmt-circulateur'], 'chaufferie': ['bouteille-decouplage', 'vase-expansion'], 'chaudiere-2': ['chaudiere-1'], 'chaudiere-3': ['chaudiere-2'], 'combustion': ['generateurs'],
  'panne-chauffage': ['circuit-chauffage', 'methode-depannage'], 'desembouage': ['circuit-chauffage'], 'solaire': ['vase-expansion'],
  'multimetre': ['elec-grandeurs', 'elec-couper'], 'serie-parallele': ['elec-grandeurs'], 'elec-circuits': ['elec-grandeurs'], 'contacteur': ['elec-grandeurs'], 'relais-schema': ['contacteur'], 'triphase-moteurs': ['serie-parallele', 'contacteur'], 'panne-elec': ['multimetre', 'terre'], 'elec-sdb': ['terre'],
  'pression-temperature': ['changement-etat'], 'pac-cycle': ['changement-etat'], 'pac-pose': ['pac-cycle', 'elec-circuits'], 'pac-dimension': ['deperditions', 'pac-cycle'], 'pac-entretien': ['pac-cycle'], 'cet': ['pac-cycle', 'groupe-securite'],
  'clim-split': ['dudgeon', 'fluides'], 'surchauffe': ['pression-temperature', 'pac-cycle'], 'clim-panne': ['surchauffe'], 'fluides': ['pac-cycle'],
  'cta': ['point-rosee', 'vmc-simple'], 'vmc-double': ['vmc-simple'], 'vmc-panne': ['vmc-simple'], 'perspective': ['lire-plan', 'symboles'], 'metre-tva': ['proportions'],
};

/** Gestes à faire valider par un formateur. Ne jamais changer un identifiant. */
export const gestes: { id: string; theme: ThemeId; text: string }[] = typo([
  { id: 'g-cintrer', theme: 'plomberie', text: 'Cintrer un coude à 90° à 2 mm près' },
  { id: 'g-baionnette', theme: 'plomberie', text: 'Cintrer une baïonnette, les deux bouts bien parallèles' },
  { id: 'g-gendarme', theme: 'plomberie', text: 'Cintrer un chapeau de gendarme qui passe l’obstacle' },
  { id: 'g-brasure', theme: 'plomberie', text: 'Faire trois brasures qui tiennent l’essai de pression' },
  { id: 'g-sertir', theme: 'plomberie', text: 'Sertir du multicouche et montrer que le tube est au fond' },
  { id: 'g-filasse', theme: 'plomberie', text: 'Étancher un filet à la filasse, sans fuite' },
  { id: 'g-pvc', theme: 'plomberie', text: 'Monter une évacuation avec la bonne pente' },
  { id: 'g-wc', theme: 'plomberie', text: 'Poser un WC et contrôler l’étanchéité' },
  { id: 'g-essai', theme: 'plomberie', text: 'Faire un essai de pression et écrire le résultat' },
  { id: 'g-radiateur', theme: 'chauffage', text: 'Déposer et reposer un radiateur' },
  { id: 'g-vase', theme: 'chauffage', text: 'Contrôler et regonfler un vase, côté eau sans pression' },
  { id: 'g-purge', theme: 'chauffage', text: 'Remplir, purger et mettre un circuit à la bonne pression' },
  { id: 'g-equilibrage', theme: 'chauffage', text: 'Équilibrer trois radiateurs avec un thermomètre' },
  { id: 'g-vat', theme: 'electricite', text: 'Couper, condamner et vérifier l’absence de tension' },
  { id: 'g-ohm', theme: 'electricite', text: 'Mesurer une résistance et dire si elle est bonne' },
  { id: 'g-schema', theme: 'electricite', text: 'Câbler un contacteur d’après un schéma, hors tension' },
  { id: 'g-debit', theme: 'pac', text: 'Mesurer départ, retour et calculer la puissance d’une PAC' },
  { id: 'g-dudgeon', theme: 'clim', text: 'Faire un dudgeon lisse et le serrer à la clé dynamométrique' },
  { id: 'g-vide', theme: 'clim', text: 'Tirer au vide avec un formateur, puis contrôler la tenue' },
  { id: 'g-air', theme: 'ventilation', text: 'Mesurer le débit d’une bouche de VMC' },
  { id: 'g-plan', theme: 'bases', text: 'Lire un plan et sortir la liste du matériel' },
  { id: 'g-iso', theme: 'bases', text: 'Dessiner un réseau en perspective isométrique' },
  { id: 'g-client', theme: 'bases', text: 'Expliquer une panne à un client, avec des mots simples' },
]);

/** S'entraîner à parler : on répond à voix haute, puis on compare avec les points attendus. Ajouter à la fin. */
export const oral: { q: string; points: string[]; lesson: string }[] = typo([
  { q: 'Un client demande : « À quoi sert ce ballon rouge ? » Explique-lui le vase d’expansion.', points: ['L’eau gonfle en chauffant', 'Le vase contient un gaz qui s’écrase', 'La pression monte donc peu', 'S’il est dégonflé, la soupape coule'], lesson: 'vase-expansion' },
  { q: 'Explique à un stagiaire comment couper le courant sur un chauffe-eau.', points: ['Couper le disjoncteur', 'Le bloquer et mettre une pancarte', 'Tester l’appareil de mesure, mesurer, le tester encore', 'Mesurer entre tous les fils'], lesson: 'elec-couper' },
  { q: 'Un radiateur est chaud en haut et froid en bas. Que dis-tu au client ?', points: ['C’est souvent de la boue', 'D’où elle vient : de l’oxygène et de l’acier', 'Ce que tu proposes : désembouer', 'Comment l’éviter ensuite'], lesson: 'desembouage' },
  { q: 'Décris le tour du fluide dans une pompe à chaleur.', points: ['L’évaporateur prend la chaleur dehors', 'Le compresseur monte la pression et la température', 'Le condenseur donne la chaleur à l’eau', 'Le détendeur fait baisser la pression'], lesson: 'pac-cycle' },
  { q: 'Le client veut que tu rinces vite la chaudière sans couper le gaz. Que réponds-tu ?', points: ['Rester poli', 'Dire non clairement', 'Expliquer le danger', 'Proposer la bonne façon de faire'], lesson: 'client-devis' },
  { q: 'Présente un travail que tu as fait sur un chantier.', points: ['Le problème ou la demande', 'Ce que tu as préparé', 'Les étapes dans l’ordre', 'Une difficulté et ta solution', 'Le contrôle final'], lesson: 'preparer-chantier' },
  { q: 'Pourquoi le groupe de sécurité goutte-t-il quand le ballon chauffe ?', points: ['L’eau prend plus de place', 'Un ballon plein ne peut pas grandir', 'Le groupe laisse sortir le trop-plein', 'Quelques litres : normal. Sans arrêt : à contrôler'], lesson: 'groupe-securite' },
  { q: 'Explique ta méthode quand tu arrives devant une panne.', points: ['Écouter le client', 'Se mettre en sécurité', 'Regarder avant de démonter', 'Mesurer pour prouver', 'Réparer, puis vérifier'], lesson: 'methode-depannage' },
  { q: 'Un voisin sent le gaz dans la cage d’escalier. Que fais-tu et que dis-tu ?', points: ['Ne rien allumer, pas d’ascenseur', 'Aérer et fermer le gaz si c’est possible', 'Faire sortir les gens', 'Appeler les secours depuis dehors'], lesson: 'reseau-gaz' },
  { q: 'Le client trouve ton devis trop cher. Que dis-tu ?', points: ['Écouter sans se vexer', 'Montrer ce que le prix comprend', 'Ne pas critiquer les autres', 'Proposer une autre solution si elle est sûre'], lesson: 'metre-tva' },
]);
