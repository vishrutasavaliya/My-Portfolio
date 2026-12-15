/* Header: upar transparent, scroll karo to white bg + shadow. Back to top button pan ahi. */
export function initHeader() {
  const header = document.getElementById('header');
  const toTop  = document.getElementById('toTop');
  if (!header) return;

  const update = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
  };

  // fixed header ni height jetli jagya body ma
  const setSpace = () => { document.body.style.paddingTop = header.offsetHeight + 'px'; };

  setSpace();
  window.addEventListener('load', setSpace);
  window.addEventListener('resize', setSpace);
  window.addEventListener('scroll', update);
  update();
}
