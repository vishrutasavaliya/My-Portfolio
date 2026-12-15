import { projects } from '../data/projects.js';
import { sliderHTML, bindSliders } from './slider.js';
import { ARROW_UR } from '../utils/icons.js';

function projectPanelHTML(idx) {
  const p = projects[idx];
  const top = (p.features || []).slice(0, 4);   // fakt pehla 4 features dekhase, baki popup ma
  return `
    <div class="ps-media">${sliderHTML(p.images, p.title)}</div>
    <div class="ps-info">
      <div class="tags"><span class="tag">${p.type}</span><span class="tag soft">Illustrative design</span></div>
      <h3>${p.title}</h3>
      <p class="sum">${p.summary}</p>
      ${top.length ? `<h4>Highlights</h4><ul class="features">${top.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}
      <button class="more-btn" type="button" data-list="projects" data-open="${idx}">Read more ${ARROW_UR}</button>
    </div>`;
}

export function renderProjects() {
  const box = document.getElementById('work-grid');
  if (!box || !projects.length) return;
  box.className = 'ps';
  box.innerHTML = `
    <div class="ps-tabs" role="tablist" aria-label="Projects">${projects.map((p, i) =>
      `<button type="button" class="ps-tab" role="tab" aria-selected="false"><span class="ps-num">${String(i + 1).padStart(2, '0')}</span><span>${p.title}</span></button>`
      + (i === 2 && projects.length > 3 ? '<span class="ps-break" aria-hidden="true"></span>' : '')).join('')}</div>
    <article class="work-card ps-panel" role="tabpanel"></article>`;

  const tabsEl = box.querySelector('.ps-tabs');
  const panel  = box.querySelector('.ps-panel');
  const tabs   = [...tabsEl.querySelectorAll('.ps-tab')];

  const show = (idx, animate) => {
    tabs.forEach((t, j) => {
      t.classList.toggle('on', j === idx);
      t.setAttribute('aria-selected', j === idx);
    });
    panel.innerHTML = projectPanelHTML(idx);
    bindSliders(panel);
    panel.classList.remove('anim');
    if (animate) { void panel.offsetWidth; panel.classList.add('anim'); }
  };

  tabs.forEach((t, j) => t.addEventListener('click', () => {
    show(j, true);
    // mobile ma tab list scroll thay to selected tab vachche aave
    tabsEl.scrollTo({ left: t.offsetLeft - (tabsEl.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
  }));

  show(0, false);
}
