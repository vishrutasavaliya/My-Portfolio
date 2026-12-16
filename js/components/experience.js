import { experiences } from '../data/experiences.js';

export function renderExperience() {
  const box = document.getElementById('exp-grid');
  if (!box) return;
  box.innerHTML = experiences.map((x, idx) => {
    const initials = x.company.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
    const logo = x.logo ? `<img src="${x.logo}" alt="${x.company}">` : initials;
    return `
      <div class="exp-card${idx === 0 ? ' exp-current' : ''}">
        <div class="exp-head">
          <span class="exp-dot"></span>
          <h3 class="exp-role">${x.role}</h3>
          <span class="exp-period">${x.period}</span>
        </div>
        <div class="exp-body">
          <div class="exp-logo">${logo}</div>
          <div class="exp-meta">
            <h4 class="exp-company">${x.company}</h4>
            ${x.place ? `<span class="exp-place">${x.place}</span>` : ''}
          </div>
          <p class="exp-text">${x.text}</p>
        </div>
      </div>`;
  }).join('');
}
