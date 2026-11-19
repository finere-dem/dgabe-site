// Informations generales du site. Les valeurs `null` sont des emplacements reserves :
// elles s'affichent comme "a fournir" tant que la DGABE ne les a pas communiquees.

export const site = {
  sigle: 'DGABE',
  nom: "Direction Générale de l'Administration des Biens de l'État",
  pays: 'République du Mali',
  devise: 'Un Peuple, Un But, Une Foi',
  description:
    "Site officiel de la Direction Générale de l'Administration des Biens de l'État (DGABE) du Mali : missions, organisation, patrimoine bâti et mobilier de l'État, portefeuille public, démarches et textes juridiques.",
  // Ministere de tutelle : intitule exact a confirmer (le decret 2017-0240 parle du "ministre charge des Biens de l'Etat").
  tutelle: null as string | null,
};

export const contact = {
  adresse: null as string | null,
  boitePostale: null as string | null,
  telephone: null as string | null,
  email: null as string | null,
  horaires: null as string | null,
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  {
    label: 'La DGABE',
    href: '/presentation/',
    children: [
      { label: 'Présentation et missions', href: '/presentation/' },
      { label: 'Organisation', href: '/organisation/' },
      { label: 'Directions régionales', href: '/directions-regionales/' },
    ],
  },
  { label: 'Chiffres clés', href: '/chiffres-cles/' },
  { label: 'SICOMAT', href: '/sicomat/' },
  { label: 'Démarches', href: '/demarches/' },
  { label: 'Textes juridiques', href: '/textes-juridiques/' },
  { label: 'Actualités', href: '/actualites/' },
  { label: 'Contact', href: '/contact/' },
];
