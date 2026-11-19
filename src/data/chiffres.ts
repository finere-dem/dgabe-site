// Chiffres issus du magazine DGABE (donnees transmises par la DGABE). Montants en F CFA.

export const recensementNational = [
  { zone: 'District de Bamako', annee: '2013', concessions: 1039, batiments: 8657 },
  { zone: 'Région de Kayes', annee: 'dès 2016', concessions: 707, batiments: 3646 },
  { zone: 'Région de Koulikoro', annee: 'dès 2016', concessions: 553, batiments: 6922 },
  { zone: 'Région de Sikasso', annee: 'dès 2016', concessions: 857, batiments: 5548 },
  { zone: 'Région de Ségou', annee: 'dès 2016', concessions: 447, batiments: 2748 },
];

export const totalConcessions = recensementNational.reduce((a, r) => a + r.concessions, 0);
export const totalBatiments = recensementNational.reduce((a, r) => a + r.batiments, 0);

export const evaluations = [
  { zone: 'District de Bamako', valeur: 1734280800008, nature: 'Bâtiments et parcelles, évaluation partielle' },
  { zone: 'Région de Sikasso', valeur: 63012572650, nature: 'Bâtiments, évaluation exhaustive' },
  { zone: 'Région de Ségou', valeur: 38187039913, nature: 'Bâtiments, évaluation exhaustive' },
];

export const recensementExterieur = [
  { pays: "Côte d'Ivoire", concessions: 21, batiments: 451, valeur: 7305473705 },
  { pays: 'Guinée', concessions: 5, batiments: 26, valeur: 15433282756 },
  { pays: 'Mauritanie', concessions: 4, batiments: 23, valeur: 2862489458 },
];

export const portefeuille = {
  total: 52,
  societesEtat: 10,
  epic: 9,
  economieMixte: 33,
  partMin: '3,32 %',
  partMax: '99,49 %',
  societesExterieur: 17,
  annee: 2024,
  dividendes: 129184500793,
  dividendesExterieur: 2751200000,
};

export const sicomat = {
  creation: 2012,
  versionActuelle: 2020,
  bureaux: 140,
};

const nf = new Intl.NumberFormat('fr-FR');
export const fmt = (n: number) => nf.format(n).replace(/ | /g, ' ');

/** Formate un montant en milliards de F CFA, avec une decimale. */
export const milliards = (n: number) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(n / 1e9);
