/* =====================================================
   script.js: Vishruta Portfolio
   1. DATA (skills, services): ahi j navo data umero
   2. Cards banavo
   3. Header (scroll par transparent / white)
   4. Smooth scroll
   5. Back to top
   6. Text animation
   7. Progress bars
   8. Custom cursor
   ===================================================== */

/* ---------- 1. DATA ---------- */

// icon: image no path ('Images/...') ke nano text ('JS'). percent: 0 thi 100.
const skills = [
  { name: 'Android',    icon: 'Images/android.png',   text: 'I build Android apps with a clean look and smooth performance.',   percent: 90 },
  { name: 'WordPress',  icon: 'Images/wordpress.png', text: 'I create WordPress websites, from setup to a finished design.',    percent: 85 },
  { name: 'HTML & CSS', icon: 'Images/html.png',      text: 'I write simple, responsive pages that look good on every screen.', percent: 75 },
  { name: 'Figma', icon: 'Images/figma.png', text: 'I design simple, clean screens before building them.', percent: 60 },
];

// Number (01, 02...) auto aavse.
const services = [
  {
    title: 'Android App Development',
    text: 'I design and build Android apps that are simple to use and smooth to run.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M2 2h32c0 17.7-14.3 32-32 32z" fill="#5468ff"/><path d="M38 2h32v32c-17.7 0-32-14.3-32-32z" stroke="#3b3f5c" stroke-width="1.2"/><path d="M2 38c17.7 0 32 14.3 32 32H2z" stroke="#3b3f5c" stroke-width="1.2"/><path d="M38 70c0-17.7 14.3-32 32-32v32z" fill="#5468ff"/></svg>'
  },
  {
    title: 'WordPress Websites',
    text: 'I set up and design WordPress websites for portfolios, blogs and small businesses.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M26 2 4 40h18l-6 30 28-42H26z" fill="#5468ff"/><path d="M46 14 30 42h14l-4 22 26-34H52z" stroke="#3b3f5c" stroke-width="1.2"/></svg>'
  },
  {
    title: 'Responsive Web Design',
    text: 'I build clean pages with HTML and CSS that look good on phones and desktops.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M24 4l22 32-22 32L2 36z" fill="#5468ff"/><path d="M34 8l24 28-24 28" stroke="#3b3f5c" stroke-width="1.2"/></svg>'
  },
  {
    title: 'Website Deployment',
    text: 'I put websites live using Git and Vercel, so they are fast and easy to share.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M36 36C36 14 20 4 4 4c0 20 12 32 32 32z" stroke="#3b3f5c" stroke-width="1.2"/><path d="M36 36C36 14 52 4 68 4c0 20-12 32-32 32z" fill="#5468ff"/><path d="M36 36C36 58 20 68 4 68c0-20 12-32 32-32z" stroke="#3b3f5c" stroke-width="1.2"/><path d="M36 36c0 22 16 32 32 32 0-20-12-32-32-32z" fill="#5468ff"/></svg>'
  },
];


const contacts = [
  {
    label: 'Phone', value: '+91 79842 41381', href: 'tel:+910000000000',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
  },
  {
    label: 'Email', value: 'vishrutasavaliya@gmail.com', href: 'mailto:youremail@example.com',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  },
  {
    label: 'Address', value: 'Your City, India', href: '',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  },
];

const experiences = [
  {
    role: 'Android Developer', period: 'Oct 2024 – Present',
    company: 'SoftWhiz Infotech', place: '',
    text: 'Building scalable Android apps with MVVM, RxJava and Dagger, using Room for complex databases. I work on file and image uploads through APIs and chat features, and I also coordinate multiple projects with the team.'
  },
  {
    role: 'Android Developer', period: 'Oct 2023 – Oct 2024',
    company: 'Riseup Infotech', place: 'Jakatnaka, Surat',
    text: 'Worked with MVVM, RxJava and Dagger, Room with multiple tables and API calls for file and image uploads. Built chat features with animations, text to speech, custom camera and gallery, and Material 3 UI.'
  },
  {
    role: 'Android Developer', period: 'Sep 2021 – Sep 2023',
    company: 'Xitij Infotech', place: 'Mota Varachha, Surat',
    text: 'Worked with APIs, Firebase and Jira while leading a team of Android developers. Managed multiple projects, fixed bugs and improved performance to deliver reliable apps.'
  },
  {
    role: 'Android Developer', period: 'Sep 2020 – Aug 2021',
    company: 'JDK Solution', place: 'Katargam, Surat',
    text: 'Developed Android apps for all device types with a focus on data protection and UI/UX using XML. Worked on custom views, JSON handling and database integration.'
  },
];

// Navo project umervo hoy to ek navo { ... }, block umero.
// type: 'Company project' | 'Client project' | 'Demo project'
// images: ek ke vadhare. Vadhare hoy to slider banse.
// tech: [] khali hoy to chips nahi dekhay. Jyare tame kaho tyare bharo.
const projects = [
  {
    title: 'Online Course App',
    type: 'Company project',
    images: ['Images/course-1.png', 'Images/course-2.png', 'Images/course-3.png'],
    summary: 'Learners pick a technology, such as Flutter basics or Android, and watch lessons in a video player with PDF notes. Videos and PDFs unlock after purchase.',
    details: 'Learners browse courses grouped by technology, such as Flutter basics, Android and more. Each course opens on a page with a video player at the top, where the first lesson plays by default, and the course parts listed below. Every part can be expanded or collapsed with an arrow and has a YouTube link and a PDF to download. After purchase, tapping a link changes the video in the player. Without a purchase, the app asks the learner to buy first.',
    features: [
      'Courses grouped by technology: Flutter basics, Android and more',
      'Course page with a video player, first lesson plays by default',
      'Lesson parts that expand and collapse with an up and down arrow',
      'Each part has a YouTube video link and a PDF download',
      'Tapping a link changes the video in the player after purchase',
      'Bottom button shows Play or Buy with the price',
      'If not purchased, the app asks the user to buy first',
      'Login is needed to buy',
      'Settings page with light and dark theme',
    ],
    tech: [],
  },
];

/* ---------- Common elements ---------- */
const header = document.getElementById('header');
const toTop  = document.getElementById('toTop');

/* ---------- 2. CARDS BANAVO ---------- */
function renderSkills() {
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
        <div class="skill-percent">${p}%</div>
        <div class="bar"><span data-percent="${p}"></span></div>
      </div>`;
  }).join('');
}

function renderServices() {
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

renderSkills();
renderServices();

function renderContacts() {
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

function renderExperience() {
  const box = document.getElementById('exp-grid');
  if (!box) return;
  box.innerHTML = experiences.map((x) => {
    const initials = x.company.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
    const logo = x.logo ? `<img src="${x.logo}" alt="${x.company}">` : initials;
    return `
      <div class="exp-card">
        <div class="exp-head">
          <span class="exp-dot"></span>
          <h3 class="exp-role">${x.role}</h3>
          <span class="exp-period">${x.period}</span>
        </div>
        <div class="exp-body">
          <div class="exp-logo">${logo}</div>
          <div>
            <h4 class="exp-company">${x.company}</h4>
            ${x.place ? `<span class="exp-place">${x.place}</span>` : ''}
            <p>${x.text}</p>
          </div>
        </div>
      </div>`;
  }).join('');
}

renderExperience();

/* ---------- PROJECTS (cards + popup) ---------- */
const ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>';
const ARROW_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
const ARROW_UR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function sliderHTML(images, alt) {
  const many = images.length > 1;
  return `
    <div class="slider">
      <div class="slides">${images.map((src) => `<img src="${src}" alt="${alt} (illustrative design)" loading="lazy">`).join('')}</div>
      ${many ? `
        <button class="s-btn prev" type="button" aria-label="Previous image">${ARROW_L}</button>
        <button class="s-btn next" type="button" aria-label="Next image">${ARROW_R}</button>
        <div class="dots">${images.map((_, i) => `<span class="${i === 0 ? 'on' : ''}"></span>`).join('')}</div>` : ''}
    </div>`;
}

function bindSliders(root) {
  root.querySelectorAll('.slider').forEach((sl) => {
    const slides = sl.querySelector('.slides');
    const dots = sl.querySelectorAll('.dots span');
    const n = slides.children.length;
    let i = 0;
    const go = (k) => {
      i = (k + n) % n;
      slides.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle('on', j === i));
    };
    const prev = sl.querySelector('.prev');
    const next = sl.querySelector('.next');
    if (prev) prev.addEventListener('click', () => go(i - 1));
    if (next) next.addEventListener('click', () => go(i + 1));
  });
}

function renderProjects() {
  const box = document.getElementById('work-grid');
  if (!box) return;
  box.innerHTML = projects.map((p, idx) => `
    <article class="work-card">
      ${sliderHTML(p.images, p.title)}
      <div class="work-body">
        <div class="tags"><span class="tag">${p.type}</span><span class="tag soft">Illustrative design</span></div>
        <h3>${p.title}</h3>
        <p class="sum">${p.summary}</p>
        <button class="more-btn" type="button" data-open="${idx}">Read more ${ARROW_UR}</button>
      </div>
    </article>`).join('');
  bindSliders(box);
}
renderProjects();

/* ---------- POPUP ---------- */
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
let lastFocus = null;

function openProject(idx) {
  const p = projects[idx];
  if (!p || !modal) return;
  lastFocus = document.activeElement;

  modalBody.innerHTML = `
    ${sliderHTML(p.images, p.title)}
    <div class="modal-content">
      <div class="tags"><span class="tag">${p.type}</span><span class="tag soft">Illustrative design</span></div>
      <h3 id="modalTitle">${p.title}</h3>
      <p class="modal-desc">${p.details}</p>
      <h4>Features</h4>
      <ul class="features">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      ${p.tech && p.tech.length ? `<h4>Technology</h4><div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join('')}</div>` : ''}
      <p class="modal-note">The screens are illustrations I designed to show these features. They are not screenshots of the live or real app.</p>
    </div>`;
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
  if (open) openProject(Number(open.dataset.open));
  if (e.target.closest('[data-close]')) closeProject();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeProject();
});

// "Choose Service" dropdown services array mathi aapoaap bharase
function fillServiceOptions() {
  const sel = document.getElementById('serviceSelect');
  if (!sel) return;
  sel.innerHTML =
    '<option value="" selected disabled>Choose Service</option>' +
    services.map((s) => `<option value="${s.title}">${s.title}</option>`).join('') +
    '<option value="Other">Other</option>';
}

renderContacts();
fillServiceOptions();

/* ---------- 3. HEADER ----------
   Upar: transparent
   Niche scroll: upar sarki ne chhupay
   Upar scroll: white bg + shadow sathe niche slide thai ne aave
   Ekdum upar pachha: pachho transparent                           */

function updateHeader() {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 60);
}

function setHeaderSpace() {
  if (header) document.body.style.paddingTop = header.offsetHeight + 'px';
}

setHeaderSpace();
window.addEventListener('load', setHeaderSpace);
window.addEventListener('resize', setHeaderSpace);

/* ---------- 4. SMOOTH SCROLL (mouse wheel) ---------- */
let current = window.scrollY, target = current, animating = false;
const EASE = 0.1;   // 0.05 = vadhare dhimu, 0.15 = jhadapi

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

function animate() {
  current += (target - current) * EASE;
  if (Math.abs(target - current) < 0.5) { current = target; animating = false; }
  window.scrollTo(0, current);
  if (animating) requestAnimationFrame(animate);
}

function smoothTo(y) {
  target = Math.max(0, Math.min(maxScroll(), y));
  if (!animating) { animating = true; requestAnimationFrame(animate); }
}

window.addEventListener('wheel', (e) => {
  if (document.body.classList.contains('modal-open')) return;   // popup khulyu hoy tyare normal scroll
  if (e.ctrlKey) return;                         // zoom ne na rokvu
  e.preventDefault();
  const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
  smoothTo(target + delta);
}, { passive: false });

// Menu link par click: smooth jaay
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const el = document.querySelector(a.getAttribute('href'));
    if (el) {
      e.preventDefault();
      smoothTo(el.getBoundingClientRect().top + window.scrollY - header.offsetHeight);
    }
  });
});

/* ---------- 5. BACK TO TOP ---------- */
if (toTop) toTop.addEventListener('click', () => smoothTo(0));

/* ---------- Scroll event (header + to-top) ---------- */
window.addEventListener('scroll', () => {
  if (!animating) { current = window.scrollY; target = current; }   // scrollbar drag sync
  updateHeader();
  if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
});
updateHeader();

/* ---------- 6. TEXT ANIMATION (left → right, akshar-akshar) ----------
   Koi pan text ma data-split lakho to animate thase.
   Speed mate data-speed="10" (ms) lakhi shako.                          */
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

const textObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.target.classList.toggle('in', e.isIntersecting));
}, { threshold: 0.3 });

document.querySelectorAll('[data-split]').forEach((el) => {
  splitText(el);
  textObserver.observe(el);
});

/* ---------- 7. PROGRESS BARS (scroll par fill) ---------- */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.percent + '%';
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.bar span').forEach((b) => barObserver.observe(b));

/* ---------- 8. CUSTOM CURSOR ---------- */
const cursor = document.querySelector('.cursor');

if (cursor) {
  let mx = 0, my = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.opacity = 1;
  });

  (function moveCursor() {
    cx += (mx - cx) * 0.15;
    cy += (my - cy) * 0.15;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(moveCursor);
  })();

  document.addEventListener('mouseover', (e) => {
    cursor.classList.toggle('hover', !!e.target.closest('a, button'));
  });


  /* contact form */
/* ---------- CONTACT FORM (Web3Forms) ---------- */
const form    = document.getElementById('contactForm');
const status  = document.getElementById('formStatus');
const sendBtn = document.getElementById('sendBtn');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    // Required fields check
    let ok = true;
    form.querySelectorAll('[required]').forEach((f) => {
      const bad = !f.value.trim() || (f.type === 'email' && !f.checkValidity());
      f.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) {
      status.classList.add('err');
      status.textContent = 'Please fill your name, a valid email and a message.';
      return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();

      if (data.success) {
        status.classList.add('ok');
        status.textContent = 'Thank you! Your message has been sent. I will reply soon.';
        form.reset();
      } else {
        throw new Error(data.message || 'Something went wrong');
      }
    } catch (err) {
      status.classList.add('err');
      status.textContent = 'Message could not be sent. Please try again in a moment.';
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send Message';
    }
  });

  form.querySelectorAll('.field').forEach((f) =>
    f.addEventListener('input', () => f.classList.remove('invalid'))
  );
}


/* ---------- BADGE: scroll direction pramane animation ----------
   Niche scroll: badge smooth niche jay ane ubho rahe.
   Upar scroll: badge smooth upar jay ane ubho rahe.            */
const badge = document.querySelector('.badge');

if (badge) {
  const DOWN = 30;    // niche ketlu jay (px)
  const UP   = -15;   // upar ketlu jay (px)
  let lastBadgeY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (Math.abs(y - lastBadgeY) < 4) return;        // nana hilchal ignore

    badge.style.setProperty('--by', (y > lastBadgeY ? DOWN : UP) + 'px');
    lastBadgeY = y;
  }, { passive: true });
}
  
}