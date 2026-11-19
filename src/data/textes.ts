// Textes juridiques. `fichier` = PDF disponible dans /public/documents ; null = texte a fournir par la DGABE.

export type Texte = {
  categorie: 'Création' | 'Organisation' | 'Patrimoine bâti' | 'Baux' | 'Cadre général';
  reference: string;
  date: string;
  objet: string;
  fichier: string | null;
};

export const textes: Texte[] = [
  {
    categorie: 'Création',
    reference: 'Ordonnance n°00-067/P-RM',
    date: '29 septembre 2000',
    objet: "Portant création de la Direction Générale de l'Administration des Biens de l'État.",
    fichier: '/documents/ordonnance-00-067-p-rm-2000.pdf',
  },
  {
    categorie: 'Création',
    reference: 'Loi n°01-012',
    date: '28 mai 2001',
    objet: "Portant ratification de l'Ordonnance n°00-067/P-RM du 29 septembre 2000.",
    fichier: '/documents/loi-01-012-2001.pdf',
  },
  {
    categorie: 'Organisation',
    reference: 'Décret n°2017-0240/P-RM',
    date: '13 mars 2017',
    objet:
      "Fixant l'organisation et les modalités de fonctionnement de la DGABE (extrait du Journal officiel). Abroge le Décret n°00-533/P-RM du 26 octobre 2000.",
    fichier: '/documents/decret-2017-0240-p-rm.pdf',
  },
  {
    categorie: 'Organisation',
    reference: 'Décret n°2019-0182/P-RM',
    date: '5 mars 2019',
    objet: 'Fixant le cadre organique de la DGABE.',
    fichier: null,
  },
  {
    categorie: 'Organisation',
    reference: 'Décret n°2022-0535/PT-RM',
    date: '9 septembre 2022',
    objet: "Portant création des services régionaux et subrégionaux de l'administration des biens de l'État.",
    fichier: null,
  },
  {
    categorie: 'Organisation',
    reference: 'Décret n°2022-0545/PT-RM',
    date: '15 septembre 2022',
    objet: "Fixant le cadre organique des services régionaux et subrégionaux de l'administration des biens de l'État.",
    fichier: null,
  },
  {
    categorie: 'Patrimoine bâti',
    reference: 'Décret n°2016-1007/P-RM',
    date: '31 décembre 2016',
    objet: "Fixant les modalités d'attribution de logements à certaines personnalités et agents de l'État.",
    fichier: null,
  },
  {
    categorie: 'Baux',
    reference: 'Décret n°130/PG-RM',
    date: '29 août 1967',
    objet: 'Fixant les modalités de fixation des loyers plafonds des immeubles bâtis.',
    fichier: null,
  },
  {
    categorie: 'Baux',
    reference: 'Décret n°146/PG-RM',
    date: '27 septembre 1967',
    objet: "Portant réglementation des loyers des locaux d'habitation en République du Mali.",
    fichier: null,
  },
  {
    categorie: 'Baux',
    reference: 'Communication verbale au Conseil des ministres',
    date: '12 mars 2014',
    objet: "Relative aux nouveaux plafonds des loyers des immeubles privés baillés à l'État.",
    fichier: null,
  },
  {
    categorie: 'Cadre général',
    reference: 'Acte uniforme OHADA',
    date: '15 décembre 2010',
    objet: 'Portant sur le droit commercial général.',
    fichier: null,
  },
  {
    categorie: 'Cadre général',
    reference: 'Loi n°92-002',
    date: '27 février 1992',
    objet: 'Portant Code de commerce.',
    fichier: null,
  },
];
