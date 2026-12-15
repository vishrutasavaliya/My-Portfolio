import { services } from '../data/services.js';
import { contacts } from '../data/contacts.js';

export function renderFooter() {
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  const sv = document.getElementById('footer-services');
  if (sv) sv.innerHTML = services.map((s) => `<li><a href="#services">${s.title}</a></li>`).join('');

  const ct = document.getElementById('footer-contact');
  if (ct) ct.innerHTML = contacts.filter((c) => c.href)
    .map((c) => `<li><a href="${c.href}">${c.value}</a></li>`).join('');
}
