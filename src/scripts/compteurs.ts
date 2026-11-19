// Anime les compteurs de chiffres cles a leur apparition. Sans JS ou avec
// "mouvement reduit", la valeur finale reste affichee telle quelle.
const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elements = document.querySelectorAll<HTMLElement>('[data-compteur]');

if (!reduit && 'IntersectionObserver' in window && elements.length) {
  const nf = new Intl.NumberFormat('fr-FR');
  const animer = (el: HTMLElement) => {
    const cible = Number(el.dataset.compteur);
    const debut = performance.now();
    const duree = 1400;
    const pas = (t: number) => {
      const p = Math.min((t - debut) / duree, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = nf.format(Math.round(cible * e));
      if (p < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };
  const obs = new IntersectionObserver(
    (entrees) => {
      for (const e of entrees) {
        if (e.isIntersecting) {
          animer(e.target as HTMLElement);
          obs.unobserve(e.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  elements.forEach((el) => obs.observe(el));
}
