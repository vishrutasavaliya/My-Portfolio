import { services } from '../data/services.js';

export function renderServices() {
  const box = document.getElementById('services-grid');
  if (!box) return;
  box.innerHTML = services.map((s, i) => `
    <div class="service-card">
      <h3>${s.title}</h3>
      <div class="service-mid">
        <div class="service-icon">${s.icon}</div>
        <span class="service-num">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <p>${s.text}</p>
    </div>`).join('');
}

// "Choose Service" dropdown services array mathi aapoaap bharase
export function fillServiceOptions() {
  const sel = document.getElementById('serviceSelect');
  if (!sel) return;
  sel.innerHTML =
    '<option value="" selected disabled>Choose Service</option>' +
    services.map((s) => `<option value="${s.title}">${s.title}</option>`).join('') +
    '<option value="Other">Other</option>';
}
