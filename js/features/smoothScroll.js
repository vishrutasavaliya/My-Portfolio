/* Smooth scroll (mouse wheel) + menu links + back to top */
export function initSmoothScroll() {
  const header = document.getElementById('header');
  const toTop  = document.getElementById('toTop');

  let current = window.scrollY, target = current, animating = false;
  const EASE = 0.1;   // 0.05 = vadhare dhimu, 0.15 = jhadapi

  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

  function animate() {
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.5) { current = target; animating = false; }
    window.scrollTo(0, current);
    if (animating) requestAnimationFrame(animate);
  }

  function smoothTo(y) {
    target = Math.max(0, Math.min(maxScroll(), y));
    if (!animating) { animating = true; requestAnimationFrame(animate); }
  }

  window.addEventListener('wheel', (e) => {
    if (document.body.classList.contains('modal-open')) return;   // popup khulyu hoy tyare normal scroll
    if (e.ctrlKey) return;                                        // zoom ne na rokvu
    e.preventDefault();
    const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    smoothTo(target + delta);
  }, { passive: false });

  // Menu link par click: smooth jaay
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const el = document.querySelector(a.getAttribute('href'));
      if (el) {
        e.preventDefault();
        smoothTo(el.getBoundingClientRect().top + window.scrollY - header.offsetHeight);
      }
    });
  });

  // Back to top
  if (toTop) toTop.addEventListener('click', () => smoothTo(0));

  // Scrollbar drag sync
  window.addEventListener('scroll', () => {
    if (!animating) { current = window.scrollY; target = current; }
  });
}
