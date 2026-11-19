// Organisation de la DGABE, d'apres le Decret n°2017-0240/P-RM du 13 mars 2017
// (organisation et modalites de fonctionnement). Articles cites entre parentheses.

export type Division = {
  nom: string;
  missions: string[];
  sections: string[];
};

export type Structure = {
  slug: string;
  sigle: string;
  nom: string;
  type: 'cellule' | 'sous-direction';
  article: string;
  resume: string;
  missions: string[];
  divisions?: Division[];
};

export const structures: Structure[] = [
  {
    slug: 'cellule-accueil-orientation',
    sigle: 'CAO',
    nom: "Cellule d'Accueil et d'Orientation",
    type: 'cellule',
    article: 'Article 5',
    resume: "Met en œuvre la politique du service en matière d'accueil, d'orientation et de communication.",
    missions: [
      "Assurer l'accueil et l'orientation des usagers.",
      "Élaborer des outils dans le cadre de l'accueil, de l'orientation et de la communication avec les usagers.",
      "Gérer les relations avec les organismes qui fournissent de l'assistance aux usagers en matière d'administration des biens de l'État.",
      'Élaborer et mettre à jour la stratégie de communication interne et externe du service.',
    ],
  },
  {
    slug: 'cellule-comptabilite-informatique-statistique',
    sigle: 'CCIS',
    nom: "Cellule de la Comptabilité, de l'Informatique et de la Statistique",
    type: 'cellule',
    article: 'Article 6',
    resume:
      "Assure la comptabilité, le programme d'informatisation et la production de données statistiques du service. Elle porte le logiciel SICOMAT.",
    missions: [
      "Élaborer et mettre en œuvre le programme d'informatisation du service.",
      'Assurer le déploiement et le suivi du logiciel de la comptabilité des matières auprès des bureaux comptables.',
      "Constituer et tenir le fichier centralisateur des biens de l'État, en relation avec les autres services de l'État.",
      "Assister le personnel du service dans l'utilisation de l'outil informatique.",
      "Veiller à l'entretien, à la réparation et au bon fonctionnement de l'outil informatique du service.",
      "Élaborer et suivre l'exécution du budget du service.",
    ],
  },
  {
    slug: 'cellule-audit-interne',
    sigle: 'CAI',
    nom: "Cellule d'Audit interne",
    type: 'cellule',
    article: 'Article 7',
    resume: "Élabore, met en œuvre et veille à l'application de la réglementation en matière de contrôle interne.",
    missions: [
      "Veiller à l'élaboration, à la mise à jour et à l'application du manuel de procédures du service.",
      "Contrôler l'exécution correcte des tâches assignées aux agents du service.",
      "Produire des rapports d'audit et formuler des recommandations à la direction, aux sous-directions, aux cellules et aux services régionaux et subrégionaux.",
      'Suivre la mise en œuvre des recommandations formulées.',
    ],
  },
  {
    slug: 'sous-direction-patrimoine-bati',
    sigle: 'SDPB',
    nom: 'Sous-direction du Patrimoine bâti',
    type: 'sous-direction',
    article: 'Articles 8 à 13',
    resume:
      "Élabore, met en œuvre et veille au respect de la réglementation en matière de gestion du patrimoine bâti de l'État : bâtiments administratifs, logements et baux.",
    missions: [
      "Concevoir et veiller à l'application de la réglementation en matière d'affectation des bâtiments publics.",
      "Veiller au recensement, à la codification et au suivi de l'affectation des logements et des bâtiments publics.",
      "Assurer la réfection des logements et des bâtiments de l'État.",
      "Tenir et mettre à jour le sommier de consistance du patrimoine bâti de l'État.",
      "Conclure et suivre les baux entre l'État et les propriétaires immobiliers, en relation avec la Direction générale du Budget.",
      'Conclure et suivre les baux relatifs aux bâtiments publics.',
      "Assurer l'entretien courant des logements et bâtiments publics.",
      "Suivre et contrôler l'exécution des marchés de travaux afférents aux logements et bâtiments publics.",
      "Suivre l'acquisition et la réalisation des bâtiments et ouvrages publics, avec les services techniques concernés.",
      "Donner son avis et suivre les opérations de cession des bâtiments de l'État.",
    ],
    divisions: [
      {
        nom: 'Division Affectation et Suivi',
        missions: [
          "Recensement périodique des logements et bâtiments publics de l'État.",
          "Élaboration et mise à jour du sommier du patrimoine bâti de l'État.",
          "Suivi des opérations d'acquisition et de cession des bâtiments pour le compte de l'État.",
          "Mise à disposition de bâtiments au profit des services publics de l'État.",
          "Respect des règles de mise à disposition et d'occupation des bâtiments administratifs et baillés.",
          "Projets de contrat et documents relatifs à l'affectation, à la résiliation et au paiement des loyers.",
        ],
        sections: ['Section des bâtiments administratifs', 'Section des bâtiments baillés'],
      },
      {
        nom: 'Division Entretien et Travaux',
        missions: [
          "Centralisation des besoins d'entretien et de réfection des logements et bâtiments publics.",
          'Évaluation ou contrôle de l\'évaluation des travaux d\'entretien et de réfection.',
          'Élaboration du programme de réfection des bâtiments publics et participation à sa mise en œuvre.',
          "Suivi de l'entretien courant des bâtiments publics.",
          "Suivi ou supervision de l'exécution des marchés de projets afférents aux bâtiments publics.",
          "Suivi de la réalisation de bâtiments et ouvrages publics et participation à la réception des travaux.",
        ],
        sections: ['Section Études et Programmation des Travaux', 'Section Suivi Entretien et Travaux'],
      },
    ],
  },
  {
    slug: 'sous-direction-patrimoine-mobilier-corporel',
    sigle: 'SDPMC',
    nom: 'Sous-direction du Patrimoine mobilier corporel',
    type: 'sous-direction',
    article: 'Articles 14 à 19',
    resume:
      "Suit le patrimoine mobilier corporel de l'État (matériels, mobiliers, véhicules) et veille au respect de la réglementation de la comptabilité des matières.",
    missions: [
      "Concevoir et veiller à l'application de la réglementation de la comptabilité des matières.",
      "Veiller au recensement du matériel et des équipements de l'État et suivre leur mouvement.",
      "Participer à l'approvisionnement des services publics en matériels et équipements durables.",
      "Tenir et mettre à jour le sommier de consistance des matériels et mobiliers corporels de l'État.",
      "Organiser la réforme et suivre l'aliénation des matériels et équipements durables devenus sans emploi.",
    ],
    divisions: [
      {
        nom: 'Division Mobiliers et Petits Matériels',
        missions: [
          'Recensement des matériels et équipements et suivi de leur mouvement.',
          'Tenue du sommier de consistance des matériels durables.',
          'Centralisation des états trimestriels et des inventaires annuels des bureaux comptables.',
          'Participation à l\'approvisionnement des services publics en matériels durables.',
          'Participation aux opérations de réforme et suivi des cessions des matériels réformés.',
        ],
        sections: ['Section Approvisionnement et Suivi du Matériel', 'Section Réforme du Matériel'],
      },
      {
        nom: 'Division Matériel de Transport',
        missions: [
          "Respect de la réglementation en matière d'utilisation des véhicules.",
          "Centralisation et traitement des demandes d'admission dans le parc automobile de l'État.",
          "Dossiers d'immatriculation, d'affectation, de mutation et de réforme des véhicules de l'État.",
          "Tenue du sommier du parc automobile et du parc moto de l'État.",
          'Participation à la réforme des véhicules devenus sans emploi et suivi de leur cession.',
        ],
        sections: ['Section Suivi des Matériels de Transport', 'Section Réforme des Matériels de Transport'],
      },
    ],
  },
  {
    slug: 'sous-direction-portefeuille-reforme',
    sigle: 'SDPRSEP',
    nom: 'Sous-direction du Portefeuille et de la Réforme des Sociétés et Entreprises publiques',
    type: 'sous-direction',
    article: 'Articles 20 à 25',
    resume:
      "Met en œuvre la politique nationale de réforme des sociétés et entreprises publiques et de suivi du portefeuille de l'État.",
    missions: [
      "Préparer, exécuter et suivre la politique nationale de gestion du portefeuille de l'État et de réforme des sociétés et entreprises publiques.",
      "Veiller au suivi des sociétés d'État privatisées ou liquidées.",
      'Évaluer périodiquement les actions de réforme et proposer des mesures d\'amélioration des performances.',
      "Veiller au respect des obligations contractuelles de l'État et des partenaires dans les opérations de privatisation.",
      "Participer à l'élaboration et au suivi de l'exécution des contrats-plans.",
      "Suivre les opérations afférentes aux participations de l'État dans le capital des sociétés et entreprises.",
      "Suivre la situation des sociétés et entreprises publiques et des sociétés d'économie mixte et produire des statistiques sur leurs performances.",
    ],
    divisions: [
      {
        nom: "Division du Portefeuille de l'État",
        missions: [
          "Gestion du portefeuille de l'État selon la politique nationale.",
          "Suivi des participations de l'État dans le capital des sociétés et entreprises.",
          "Statistiques sur la dimension et les performances des sociétés publiques et d'économie mixte.",
          "Mise à jour du répertoire des sociétés et entreprises publiques et des sociétés d'économie mixte.",
        ],
        sections: [
          'Section Sociétés et Entreprises publiques et Établissements publics à caractère industriel',
          "Section Sociétés d'Économie mixte",
        ],
      },
      {
        nom: 'Division de la Réforme des Sociétés et Entreprises publiques',
        missions: [
          'Mise en œuvre de la politique nationale de réforme des sociétés et entreprises publiques.',
          'Inventaire et réalisation des actifs résiduels.',
          'Apurement du passif des entités privatisées ou liquidées et suivi des arriérés.',
          'Évaluation périodique des performances des sociétés et entreprises publiques.',
          "Respect des obligations contractuelles et suivi des contrats-plans.",
        ],
        sections: ['Section Réforme des Sociétés et Entreprises publiques', 'Section Actifs résiduels'],
      },
    ],
  },
];

export const cellules = structures.filter((s) => s.type === 'cellule');
export const sousDirections = structures.filter((s) => s.type === 'sous-direction');

export const directionsRegionales = [
  { region: 'Kayes', statut: 'fonctionnelle' },
  { region: 'Koulikoro', statut: 'fonctionnelle' },
  { region: 'Sikasso', statut: 'fonctionnelle' },
  { region: 'Mopti', statut: 'fonctionnelle' },
  { region: 'Gao', statut: 'fonctionnelle' },
];
