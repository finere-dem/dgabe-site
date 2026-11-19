# Site web de la DGABE (version 1)

Site officiel de la Direction Générale de l'Administration des Biens de l'État (République du Mali).
Version 1 avec emplacements réservés, en cours de validation.

## Principe

- Site **100 % statique** généré avec [Astro](https://astro.build) : ni base de données, ni PHP, ni page de connexion sur le serveur public.
- **Aucun script ni service tiers** (pas de Google Analytics, polices hébergées sur le site).
- Politique de sécurité stricte (CSP sans `unsafe-inline`), en-têtes HTTP prêts dans [`deploy/nginx-dgabe.conf`](deploy/nginx-dgabe.conf).
- Recherche interne hors ligne avec Pagefind (index statique).

## Installation

Prérequis : Node.js 22 ou plus récent.

```bash
npm ci              # installe les dépendances exactes du package-lock.json
npm run dev         # développement : http://localhost:4321
npm run build       # production : génère le site dans dist/ (avec l'index de recherche)
npx astro preview   # aperçu local du build
```

## Mise en production

1. `npm run build`
2. Copier le contenu de `dist/` dans la racine web du serveur (ex. `/var/www/dgabe/`).
3. Utiliser la configuration nginx fournie dans `deploy/nginx-dgabe.conf` (HTTPS, HSTS, CSP, méthodes GET/HEAD uniquement).
4. Le domaine est réglé sur `https://www.dgabe.gouv.ml` dans `astro.config.mjs` et `public/robots.txt` : à corriger si besoin.

## Version de démonstration

Chaque envoi sur la branche `main` publie automatiquement une démonstration sur GitHub Pages
(workflow `.github/workflows/demo-pages.yml`). Elle affiche un bandeau « version de démonstration »
et n'est pas référencée par les moteurs de recherche. Commande locale : `npm run build:demo`.

## Contenu à compléter

Les emplacements réservés apparaissent sous forme de cadres hachurés. Pour tous les lister :

```bash
grep -rn "Reserve" src
```

Principaux éléments attendus : logo officiel, photo du siège, portrait et mot du Directeur général,
noms des responsables, coordonnées (`src/data/site.ts`), ministère de tutelle, directions régionales,
actualités, pièces à fournir pour chaque démarche, textes juridiques manquants.

## Organisation du code

| Dossier | Contenu |
|---|---|
| `src/data/` | Tout le contenu structuré : organigramme, démarches, chiffres, textes juridiques, coordonnées |
| `src/pages/` | Les pages du site |
| `src/components/` | En-tête, pied de page, logo, emplacements réservés |
| `src/scripts/` | Défilement fluide, animations, compteurs |
| `public/documents/` | Textes juridiques en PDF |
| `deploy/` | Configuration du serveur |
