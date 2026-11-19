// Experience de defilement du site DGABE.
// - Defilement fluide (Lenis) a la souris et au pave tactile ; le tactile mobile reste natif.
// - Barre de progression de lecture, en-tete qui se compacte et s'efface en descendant.
// - Apparition progressive des blocs, en cascade.
// - Parallaxe legere des visuels de tete, rail des etapes qui se remplit.
// - Bouton "haut de page" avec anneau de progression.
// Tout est desactive si l'utilisateur demande un mouvement reduit. Sans JavaScript,
// le contenu reste entierement visible (rien n'est masque cote CSS par defaut).
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const racine = document.documentElement;
const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Defilement fluide ----------
let lenis: Lenis | null = null;
if (!reduit) {
  lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    smoothWheel: true,
    syncTouch: false,
    autoRaf: true,
    anchors: { offset: -88 },
    // Les zones qui defilent elles-memes (tableaux larges, menus) gardent leur defilement natif.
    prevent: (n) => !!n.closest?.('.tableau-wrap, .nav-mobile nav, [data-defilement-natif]'),
  });
  racine.classList.add('defilement-fluide');
}

const hauteurMax = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
const positionY = () => (lenis ? lenis.scroll : window.scrollY);

// ---------- Elements pilotes par le defilement ----------
const progression = document.querySelector<HTMLElement>('[data-progression]');
const boutonHaut = document.querySelector<HTMLElement>('[data-haut]');
const anneau = document.querySelector<SVGCircleElement>('[data-haut-anneau]');
const PERIMETRE = 2 * Math.PI * 20;
const parallaxes = reduit ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-parallaxe]'));
const rails = Array.from(document.querySelectorAll<HTMLElement>('[data-rail]'));

let dernierY = positionY();
let cumulDescente = 0;

const surDefilement = () => {
  const y = positionY();
  const p = Math.min(1, Math.max(0, y / hauteurMax()));

  if (progression) progression.style.transform = `scaleX(${p})`;

  // En-tete : compact des 40 px ; masque si on descend franchement, revient des qu'on remonte.
  racine.classList.toggle('entete-compacte', y > 40);
  const delta = y - dernierY;
  if (delta > 0) cumulDescente += delta;
  else if (delta < -4) cumulDescente = 0;
  const menuOuvert = !!document.querySelector('.nav-mobile[open], .a-sous-menu:focus-within');
  racine.classList.toggle('entete-masquee', y > 480 && cumulDescente > 120 && !menuOuvert);
  dernierY = y;

  if (boutonHaut) {
    boutonHaut.classList.toggle('visible', y > window.innerHeight * 0.9);
    if (anneau) anneau.style.strokeDashoffset = String(PERIMETRE * (1 - p));
  }

  const vh = window.innerHeight;
  for (const el of parallaxes) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) continue;
    const vitesse = Number(el.dataset.parallaxe) || 0.08;
    el.style.transform = `translate3d(0, ${(-(r.top + r.height / 2 - vh / 2) * vitesse).toFixed(1)}px, 0)`;
  }

  // Rail des etapes : se remplit au fil de la lecture, les pastilles passees s'allument.
  for (const rail of rails) {
    const r = rail.getBoundingClientRect();
    const repere = vh * 0.6;
    const avance = Math.min(1, Math.max(0, (repere - r.top) / r.height));
    rail.style.setProperty('--avance', avance.toFixed(3));
    rail.querySelectorAll<HTMLElement>(':scope > li').forEach((li) => {
      li.classList.toggle('atteinte', li.getBoundingClientRect().top + 22 < repere);
    });
  }
};

if (lenis) lenis.on('scroll', surDefilement);
else window.addEventListener('scroll', () => requestAnimationFrame(surDefilement), { passive: true });
window.addEventListener('resize', surDefilement, { passive: true });
surDefilement();

boutonHaut?.addEventListener('click', (e) => {
  e.preventDefault();
  if (lenis) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' });
  document.getElementById('contenu')?.focus({ preventScroll: true });
});

// ---------- Apparitions en cascade ----------
const CIBLES = [
  'main .section .surtitre',
  'main .section h2',
  'main .section .chapo',
  'main .section .carte',
  'main .section .grille > *',
  'main .reveler',
  'main .tableau-wrap',
  'main .reserve',
  'main .section figure',
  'main .bandeau-textes',
].join(',');

if (!reduit && 'IntersectionObserver' in window) {
  const tous = Array.from(document.querySelectorAll<HTMLElement>(CIBLES));
  // On n'anime pas un element dont un parent est deja anime (evite les doubles mouvements).
  const cibles = tous.filter((el) => !tous.some((autre) => autre !== el && autre.contains(el)));
  const vh = window.innerHeight;

  const aAnimer = cibles.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
  aAnimer.forEach((el) => el.classList.add('r-cache'));

  const obs = new IntersectionObserver(
    (entrees) => {
      const visibles = entrees
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        });
      visibles.forEach((el, i) => {
        obs.unobserve(el);
        el.style.transitionDelay = `${Math.min(i, 6) * 75}ms`;
        el.classList.add('r-vu');
        const nettoyer = (ev: TransitionEvent) => {
          if (ev.target !== el || ev.propertyName !== 'transform') return;
          el.classList.remove('r-cache', 'r-vu');
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', nettoyer);
        };
        el.addEventListener('transitionend', nettoyer);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  aAnimer.forEach((el) => obs.observe(el));
}
