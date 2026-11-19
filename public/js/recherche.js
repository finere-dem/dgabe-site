// Recherche plein texte locale (Pagefind). Aucune requete vers un service tiers :
// l'index est genere au build dans /pagefind et servi par le meme domaine.
const form = document.querySelector('form.recherche');
const input = document.getElementById('q');
const etat = document.getElementById('etat');
const liste = document.getElementById('resultats');

const echapper = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// L'extrait Pagefind contient des balises <mark> : on echappe tout, puis on ne retablit que <mark>.
const extraitSur = (html) => echapper(html).replace(/&lt;(\/?)mark&gt;/g, '<$1mark>');

// Racine du site deduite de l'emplacement de ce script (/js/recherche.js), pour fonctionner
// aussi bien a la racine d'un domaine que dans un sous-dossier (version de demonstration).
const BASE = new URL('..', import.meta.url).pathname;

let pagefind;
async function charger() {
  if (!pagefind) {
    pagefind = await import(`${BASE}pagefind/pagefind.js`);
    await pagefind.options({ excerptLength: 24, baseUrl: BASE });
  }
  return pagefind;
}

async function chercher(q) {
  liste.replaceChildren();
  if (!q.trim()) { etat.textContent = ''; return; }
  etat.textContent = 'Recherche en cours…';
  try {
    const pf = await charger();
    const res = await pf.search(q);
    const donnees = await Promise.all(res.results.slice(0, 20).map((r) => r.data()));
    etat.textContent = donnees.length
      ? `${res.results.length} résultat${res.results.length > 1 ? 's' : ''} pour « ${q} »`
      : `Aucun résultat pour « ${q} ».`;
    for (const d of donnees) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = d.url;
      a.textContent = (d.meta && d.meta.title ? d.meta.title : d.url).replace(/ \| DGABE$/, '');
      const p = document.createElement('p');
      p.innerHTML = extraitSur(d.excerpt || '');
      li.append(a, p);
      liste.append(li);
    }
  } catch (e) {
    etat.textContent = "La recherche n'est pas disponible pour le moment (index généré lors de la mise en production).";
  }
}

const initial = new URLSearchParams(location.search).get('q') || '';
input.value = initial;
if (initial) chercher(initial);

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const q = input.value.slice(0, 120);
  history.replaceState(null, '', q ? `?q=${encodeURIComponent(q)}` : location.pathname);
  chercher(q);
});
