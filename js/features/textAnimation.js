/* TEXT ANIMATION (left to right, akshar-akshar)
   Koi pan text ma data-split lakho to animate thase.
   Speed mate data-speed="10" (ms) lakhi shako. */

function splitText(el) {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.textContent = '';
  el.style.setProperty('--d', (el.dataset.speed || 35) + 'ms');

  let i = 0;
  const words = text.split(' ');
  words.forEach((w, wi) => {
    const word = document.createElement('span');
    word.className = 'word';
    word.setAttribute('aria-hidden', 'true');
    [...w].forEach((c) => {
      const ch = document.createElement('span');
      ch.className = 'ch';
      ch.style.setProperty('--i', i++);
      ch.textContent = c;
      word.appendChild(ch);
    });
    el.appendChild(word);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
    i++;
  });
  el.classList.add('split');
}

export function initText() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('in', e.isIntersecting));
  }, { threshold: 0.3 });

  document.querySelectorAll('[data-split]').forEach((el) => {
    splitText(el);
    observer.observe(el);
  });
}
