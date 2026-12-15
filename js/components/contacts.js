import { contacts } from '../data/contacts.js';

export function renderContacts() {
  const box = document.getElementById('contact-list');
  if (!box) return;
  box.innerHTML = contacts.map((c) => `
    <div class="contact-item">
      <div class="contact-icon">${c.icon}</div>
      <div>
        <span class="contact-label">${c.label}</span>
        ${c.href
          ? `<a class="contact-value" href="${c.href}">${c.value}</a>`
          : `<p class="contact-value">${c.value}</p>`}
      </div>
    </div>`).join('');
}
