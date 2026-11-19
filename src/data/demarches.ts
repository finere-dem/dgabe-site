// Demarches decrites a partir de la presentation DGABE sur la gestion du patrimoine bati
// et du magazine DGABE. Les formulaires et pieces a telecharger sont des emplacements reserves.

export type Etape = { titre: string; texte: string };

export type Demarche = {
  slug: string;
  titre: string;
  public: string;
  resume: string;
  structure: string;
  structureSlug: string;
  base: string;
  intro: string[];
  etapes: Etape[];
  aSavoir?: { titre: string; points: string[] };
};

export const demarches: Demarche[] = [
  {
    slug: 'bail-administratif',
    titre: "Louer un bâtiment à l'État (bail administratif)",
    public: 'Propriétaires, services publics',
    resume:
      "Les sept étapes qui mènent à la conclusion d'un contrat de bail entre un propriétaire privé et l'État, de l'expression du besoin à la remise des clés.",
    structure: 'Sous-direction du Patrimoine bâti',
    structureSlug: 'sous-direction-patrimoine-bati',
    base: 'Décrets n°130/PG-RM et n°146/PG-RM de 1967, Décret n°2017-0240/P-RM, Communication verbale du 12 mars 2014',
    intro: [
      "Faute de bâtiments publics en nombre suffisant, l'État loue des immeubles à des particuliers pour loger des services publics et des personnalités ayant droit à la gratuité du logement. La DGABE conclut deux formes de baux : ceux consentis par l'État à des particuliers, et ceux consentis par des particuliers à l'État.",
    ],
    etapes: [
      {
        titre: 'Expression du besoin',
        texte:
          "Le service ou la personnalité concernée adresse une demande au ministre chargé des logements et bâtiments publics de l'État (nouvelle création, résiliation d'un contrat existant, cession d'un bâtiment public, etc.).",
      },
      {
        titre: "Recherche d'un bâtiment",
        texte: 'La DGABE, de concert avec le futur occupant, identifie un bâtiment à la suite de prospections.',
      },
      {
        titre: 'Évaluation du loyer plafond',
        texte:
          "Une demande d'évaluation du loyer plafond est adressée à la Direction Nationale de l'Urbanisme et de l'Habitat (DNUH).",
      },
      {
        titre: 'Négociation',
        texte:
          "Une commission de la DGABE négocie avec le propriétaire le loyer mensuel prévisionnel, sur la base du rapport d'évaluation de la DNUH.",
      },
      {
        titre: "Demande d'autorisation de conclure",
        texte:
          "Une fois les conditions de l'Administration acceptées par le propriétaire, une demande d'autorisation est adressée au ministre chargé des logements et bâtiments publics. Si le loyer dépasse le plafond fixé par la Communication verbale, l'autorisation exceptionnelle du ministre chargé des Finances est requise.",
      },
      {
        titre: 'Conclusion du contrat',
        texte:
          "Le bailleur fournit son numéro d'identification fiscale (NIF) et le compte bancaire de versement des loyers. Le contrat est signé par le bailleur, l'occupant, le Directeur général de la DGABE et l'approbateur (DAF, DFM, gestionnaire).",
      },
      {
        titre: 'Enregistrement et état des lieux',
        texte:
          "Après approbation, le bailleur enregistre le contrat et acquitte les frais de timbre. Un état des lieux contradictoire précède la remise des clés.",
      },
    ],
    aSavoir: {
      titre: 'Conditions applicables au bailleur',
      points: [
        'Enregistrement annuel du contrat : 3 % du loyer.',
        'Impôt sur le revenu foncier : 12 % du loyer, mensuellement.',
        'Taxe foncière : 3 % du loyer, mensuellement.',
        'TVA : 18 % du loyer, mensuellement.',
        'Paiement des loyers trimestriellement, à terme échu.',
        "Aucune occupation des lieux avant l'approbation du contrat : la date d'effet est celle de l'approbation par le gestionnaire.",
      ],
    },
  },
  {
    slug: 'affectation-logement',
    titre: 'Demander un logement administratif',
    public: "Personnalités et agents de l'État",
    resume:
      "Conditions et étapes de l'attribution d'un logement administratif, conformément au Décret n°2016-1007/P-RM du 31 décembre 2016.",
    structure: 'Sous-direction du Patrimoine bâti',
    structureSlug: 'sous-direction-patrimoine-bati',
    base: 'Décret n°2016-1007/P-RM du 31 décembre 2016',
    intro: [
      "Les logements administratifs sont attribués à certaines personnalités et agents de l'État selon les critères du Décret n°2016-1007/P-RM du 31 décembre 2016. Toute affectation en dehors de ce cadre requiert l'avis favorable du Ministre.",
    ],
    etapes: [
      {
        titre: 'Dépôt de la demande',
        texte:
          "La demande est adressée au Ministre chargé des logements administratifs, par la structure dont relève l'agent ou par l'agent lui-même.",
      },
      {
        titre: 'Examen du dossier',
        texte:
          'La demande, imputée à la DGABE, est examinée par la Sous-direction du Patrimoine bâti au regard des critères du décret.',
      },
      {
        titre: 'Visite des lieux',
        texte: 'Si le candidat remplit les critères et qu\'un logement est disponible, une visite est organisée pour lui permettre de faire son choix.',
      },
      {
        titre: "Décision d'affectation",
        texte: "Un projet de décision d'affectation est préparé et soumis à la signature du Ministre.",
      },
      {
        titre: 'Remise des clés',
        texte: "Après signature, le bénéficiaire est invité à l'état des lieux et à la remise des clés.",
      },
    ],
  },
  {
    slug: 'admission-vehicule',
    titre: "Admettre un véhicule dans le parc automobile de l'État",
    public: "Services publics, bureaux comptables",
    resume:
      "Toute acquisition de véhicule par un service public doit faire l'objet d'une décision d'admission dans le parc automobile de l'État.",
    structure: 'Sous-direction du Patrimoine mobilier corporel',
    structureSlug: 'sous-direction-patrimoine-mobilier-corporel',
    base: 'Décret n°2017-0240/P-RM, article 18',
    intro: [
      "La Division Matériel de Transport centralise et traite les demandes d'admission dans le parc automobile de l'État, puis prépare les dossiers d'immatriculation, d'affectation, de mutation et de réforme des véhicules.",
    ],
    etapes: [
      {
        titre: 'Constitution du dossier',
        texte:
          "La demande d'admission est accompagnée de l'acte d'acquisition et du procès-verbal de réception du véhicule.",
      },
      {
        titre: 'Vérification',
        texte: 'Seuls les matériels roulants dont la réception a été concluante sont admis.',
      },
      {
        titre: "Décision d'admission",
        texte: "La décision d'admission est signée par le ministre chargé des biens de l'État.",
      },
      {
        titre: 'Inscription au sommier',
        texte: "Le véhicule est inscrit au sommier du parc automobile de l'État, qui en suit ensuite les mouvements.",
      },
    ],
  },
  {
    slug: 'reforme-materiel',
    titre: 'Réformer un matériel devenu sans emploi',
    public: 'Services publics, bureaux comptables',
    resume:
      "La réforme fait sortir définitivement du patrimoine de l'État un bien devenu inutilisable du fait de l'usure, de la vétusté ou de l'obsolescence.",
    structure: 'Sous-direction du Patrimoine mobilier corporel',
    structureSlug: 'sous-direction-patrimoine-mobilier-corporel',
    base: 'Ordonnance n°00-067/P-RM, Décret n°2017-0240/P-RM, articles 14 à 19',
    intro: [
      "La DGABE organise, avec les services techniques concernés, la réforme des matériels et équipements durables de l'État devenus sans emploi, puis suit leur aliénation. Les véhicules relèvent de la Division Matériel de Transport, les autres matériels de la Division Mobiliers et Petits Matériels.",
    ],
    etapes: [
      {
        titre: 'Recensement des biens concernés',
        texte: 'Le bureau comptable identifie les matériels hors d\'usage, à partir de la comptabilité des matières.',
      },
      {
        titre: 'Saisine de la DGABE',
        texte: 'La demande de réforme est transmise à la DGABE. Les pièces exigées seront publiées ici.',
      },
      {
        titre: 'Opération de réforme',
        texte: 'La DGABE organise la réforme avec les services techniques concernés.',
      },
      {
        titre: 'Sortie du patrimoine et cession',
        texte: "Le bien est retiré du sommier de consistance et sa cession est suivie jusqu'à son terme.",
      },
    ],
  },
];
