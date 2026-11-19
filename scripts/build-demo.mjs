// Construit la version de demonstration servie dans un sous-dossier (ex. GitHub Pages :
// https://<compte>.github.io/dgabe-site/). Le site de production, lui, se construit avec
// `npm run build` et se sert a la racine du domaine (aucun changement).
//
// Usage : DEMO_SITE=https://compte.github.io DEMO_BASE=/dgabe-site node scripts/build-demo.mjs
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.DEMO_BASE || '/dgabe-site').replace(/\/$/, '');
const env = { ...process.env, DEMO_BASE: base + '/', PUBLIC_DEMO: '1' };
execSync('npx astro build', { stdio: 'inherit', env });

// Les liens internes du code sont ecrits depuis la racine ("/demarches/") : on les prefixe.
const echappe = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const motif = new RegExp(`((?:href|src|action)=["']|url\\()/(?!/|${echappe.slice(1)}/)`, 'g');
const parcourir = (dir) => {
  for (const nom of readdirSync(dir)) {
    const p = join(dir, nom);
    if (statSync(p).isDirectory()) parcourir(p);
    else if (/\.(html|css)$/.test(nom)) {
      const avant = readFileSync(p, 'utf8');
      const apres = avant.replace(motif, `$1${base}/`);
      if (apres !== avant) writeFileSync(p, apres);
    }
  }
};
parcourir('dist');

// Version de demonstration : aucun referencement.
writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
execSync('npx pagefind --site dist', { stdio: 'inherit' });
