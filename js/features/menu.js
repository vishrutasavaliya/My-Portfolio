/* Mobile hamburger menu */
export function initMenu() {
  const header   = document.getElementById('header');
  const menuBtn  = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!header || !menuBtn || !navLinks) return;

  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('#header')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });
}
