/* BADGE: scroll direction pramane animation
   Niche scroll: badge smooth niche jay ane ubho rahe. Upar scroll: upar jay. */
export function initBadge() {
  const badge = document.querySelector('.badge');
  if (!badge) return;

  const DOWN = 30;    // niche ketlu jay (px)
  const UP   = -15;   // upar ketlu jay (px)
  let lastBadgeY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (Math.abs(y - lastBadgeY) < 4) return;        // nana hilchal ignore

    badge.style.setProperty('--by', (y > lastBadgeY ? DOWN : UP) + 'px');
    lastBadgeY = y;
  }, { passive: true });
}
