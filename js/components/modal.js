import { projects } from '../data/projects.js';
import { demos } from '../data/demos.js';
import { sliderHTML, bindSliders } from './slider.js';

/* Popup (projects ane demos banne mate) */
export function initModal() {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  if (!modal || !modalBody) return;
  let lastFocus = null;

  function openItem(p, isDemo) {
    if (!p || !modal) return;
    lastFocus = document.activeElement;

    const list = isDemo ? p.pages : p.features;
    const heading = isDemo ? 'Sections' : 'Features';
    const tags = isDemo
      ? '<span class="tag demo">Demo, not hosted</span>'
      : `<span class="tag">${p.type}</span><span class="tag soft">Illustrative design</span>`;
    const note = isDemo
      ? 'This is a demo website I built. It is not hosted online, so there is no live link. The image shows a preview of the web and mobile views.'
      : 'The screens are illustrations I designed to show these features. They are not screenshots of the live or real app.';

    modalBody.innerHTML = `
      ${sliderHTML(p.images, p.title, isDemo ? 'preview' : 'illustrative design')}
      <div class="modal-content">
        <div class="tags">${tags}</div>
        <h3 id="modalTitle">${p.title}</h3>
        <p class="modal-desc">${p.details}</p>
        ${list && list.length ? `<h4>${heading}</h4><ul class="features">${list.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}
        ${p.tech && p.tech.length ? `<h4>Technology</h4><div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join('')}</div>` : ''}
        <p class="modal-note">${note}</p>
      </div>`;
    modalBody.classList.toggle('is-demo', !!isDemo);
    bindSliders(modalBody);

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modal.querySelector('.modal-close').focus();
  }

  function closeProject() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) {
      const isDemo = open.dataset.list === 'demos';
      openItem((isDemo ? demos : projects)[Number(open.dataset.open)], isDemo);
    }

    if (e.target.closest('[data-close]')) closeProject();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeProject();
  });
}
