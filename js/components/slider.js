import { ARROW_L, ARROW_R } from '../utils/icons.js';

export function sliderHTML(images, alt, kind = 'illustrative design') {
  const many = images.length > 1;
  return `
    <div class="slider">
      <div class="slider-view">
        <div class="slides">${images.map((src) => `<img src="${src}" alt="${alt} (${kind})" loading="lazy" draggable="false">`).join('')}</div>
        ${many ? `
          <button class="s-btn prev" type="button" aria-label="Previous image">${ARROW_L}</button>
          <button class="s-btn next" type="button" aria-label="Next image">${ARROW_R}</button>` : ''}
      </div>
      ${many ? `<div class="dots">${images.map((_, i) =>
        `<button type="button" class="dot${i === 0 ? ' on' : ''}" aria-label="Go to image ${i + 1}"></button>`).join('')}</div>` : ''}
    </div>`;
}

export function bindSliders(root) {
  root.querySelectorAll('.slider').forEach((sl) => {
    const view   = sl.querySelector('.slider-view');
    const slides = sl.querySelector('.slides');
    const dots   = sl.querySelectorAll('.dot');
    const n = slides.children.length;
    let i = 0;

    const prev = sl.querySelector('.prev');
    const next = sl.querySelector('.next');

    const go = (k) => {
      i = Math.max(0, Math.min(n - 1, k));      // loop nahi: pehla ane chhela par ubho rahe
      slides.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle('on', j === i));
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === n - 1;
    };

    if (prev) prev.addEventListener('click', () => go(i - 1));
    if (next) next.addEventListener('click', () => go(i + 1));
    dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
    go(0);

    if (n < 2) return;

    // Swipe / drag
    let startX = 0, dx = 0, dragging = false;
    view.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.s-btn')) return;
      dragging = true; startX = e.clientX; dx = 0;
      slides.style.transition = 'none';
      view.setPointerCapture(e.pointerId);
    });
    view.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      slides.style.transform = `translateX(calc(-${i * 100}% + ${dx}px))`;
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      slides.style.transition = '';
      if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1); else go(i);
    };
    view.addEventListener('pointerup', end);
    view.addEventListener('pointercancel', end);
  });
}
