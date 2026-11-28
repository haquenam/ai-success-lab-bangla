/* Shared Academy scroll-to-top behavior. No changes to generators or storage. */
(() => {
  const back = document.getElementById('back-to-top');
  const top = document.getElementById('page-top');
  if (!back || !top) return;
  const update = () => { back.hidden = window.scrollY < 180; };
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('pageshow', update);
  back.addEventListener('click', (event) => {
    event.preventDefault();
    window.history.replaceState(null, '', window.location.pathname + window.location.search + '#home');
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    top.focus({ preventScroll: true });
  });
})();
