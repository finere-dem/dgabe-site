// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domaine definitif a confirmer (emplacement reserve). Utilise pour le sitemap et les balises canoniques.
const SITE = process.env.DEMO_SITE || 'https://www.dgabe.gouv.ml';
// Version de demonstration (GitHub Pages) : servie dans un sous-dossier, cf. scripts/build-demo.mjs.
const BASE = process.env.DEMO_BASE || '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // Aucun CSS ni JS en ligne : compatible avec une Content-Security-Policy stricte (pas de 'unsafe-inline').
    inlineStylesheets: 'never',
    format: 'directory',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
