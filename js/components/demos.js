import { demos } from '../data/demos.js';
import { sliderHTML, bindSliders } from './slider.js';
import { ARROW_UR } from '../utils/icons.js';

export function renderDemos() {
  const sec = document.getElementById('websites');
  const box = document.getElementById('demo-grid');
  if (!sec || !box) return;
  if (!demos.length) { sec.style.display = 'none'; return; }   // data na hoy to section chhupavo

  box.innerHTML = demos.map((d, idx) => `
    <article class="work-card demo-card">
      ${sliderHTML(d.images, d.title, 'preview')}
      <div class="work-body">
        <div class="tags"><span class="tag demo">Demo, not hosted</span></div>
        <h3>${d.title}</h3>
        <p class="sum">${d.summary}</p>
        <button class="more-btn" type="button" data-list="demos" data-open="${idx}">Read more ${ARROW_UR}</button>
      </div>
    </article>`).join('');
  bindSliders(box);
}
