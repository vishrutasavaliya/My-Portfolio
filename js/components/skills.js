import { skills } from '../data/skills.js';

export function renderSkills() {
  const box = document.getElementById('skills');
  if (!box) return;
  box.innerHTML = skills.map((s) => {
    const p = Math.max(0, Math.min(100, Number(s.percent) || 0));
    const isImg = /\.(png|jpe?g|svg|webp)$/i.test(s.icon);
    const icon = isImg ? `<img src="${s.icon}" alt="${s.name}">` : s.icon;
    return `
      <div class="skill-card">
        <div class="skill-top">
          <div class="skill-icon">${icon}</div>
          <h3>${s.name}</h3>
        </div>
        <p>${s.text}</p>
        <div class="skill-meter">
          <div class="bar"><span data-percent="${p}"></span></div>
          <span class="skill-percent">${p}%</span>
        </div>
      </div>`;
  }).join('');
}
