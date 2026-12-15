/* =====================================================
   script.js: Vishruta Portfolio
   1. DATA (skills, services, contacts, experiences, projects, demos)
   2. Cards banavo
   3. Projects (featured card + list + popup)
   4. Header + Mobile menu
   5. Smooth scroll
   6. Text animation
   7. Progress bars
   8. Custom cursor
   9. Contact form
   10. Badge animation
   ===================================================== */

/* ---------- 1. DATA ---------- */

// icon: image no path ('Images/...') ke nano text ('JS'). percent: 0 thi 100.
const skills = [
  { name: 'Android',    icon: 'assets/images/skills/android.png',   text: 'I build Android apps with a clean look and smooth performance.',   percent: 90 },
  { name: 'WordPress',  icon: 'assets/images/skills/wordpress.png', text: 'I create WordPress websites, from setup to a finished design.',    percent: 85 },
  { name: 'HTML & CSS', icon: 'assets/images/skills/html.png',      text: 'I write simple, responsive pages that look good on every screen.', percent: 85 },
  { name: 'Figma',      icon: 'assets/images/skills/figma.png',     text: 'I design simple, clean screens before building them.',             percent: 80 },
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
    text: 'I build WordPress websites for portfolios, blogs and small businesses, easy for you to manage and update.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M26 2 4 40h18l-6 30 28-42H26z" fill="#5468ff"/><path d="M46 14 30 42h14l-4 22 26-34H52z" stroke="#3b3f5c" stroke-width="1.2"/></svg>'
  },
  {
    title: 'Responsive Web Design',
    text: 'I build clean pages with HTML and CSS that look good on phones and desktops.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M24 4l22 32-22 32L2 36z" fill="#5468ff"/><path d="M34 8l24 28-24 28" stroke="#3b3f5c" stroke-width="1.2"/></svg>'
  },
  {
    title: 'Website Deployment',
    text: 'I take your finished website live on the internet, so it loads fast and is easy to share with anyone.',
    icon: '<svg viewBox="0 0 72 72" fill="none"><path d="M36 36C36 14 20 4 4 4c0 20 12 32 32 32z" stroke="#3b3f5c" stroke-width="1.2"/><path d="M36 36C36 14 52 4 68 4c0 20-12 32-32 32z" fill="#5468ff"/><path d="M36 36C36 58 20 68 4 68c0-20 12-32 32-32z" stroke="#3b3f5c" stroke-width="1.2"/><path d="M36 36c0 22 16 32 32 32 0-20-12-32-32-32z" fill="#5468ff"/></svg>'
  },
];

// href khali '' rakho to link nahi banse (jem k address mate).
const contacts = [
  {
    label: 'Phone', value: '+91 79842 41381', href: 'tel:+917984241381',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>'
  },
  {
    label: 'Email', value: 'vishrutasavaliya@gmail.com', href: 'mailto:vishrutasavaliya@gmail.com',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  },
  {
    label: 'Address', value: 'Surat, Gujarat, India', href: '',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  },
];

// Navo job umervo hoy to ek navi { ... }, line umero. logo: 'Images/xyz.png' (optional)
const experiences = [
  {
    role: 'Android & Web Developer', period: 'May 2026 – Present',
    company: 'Self Employed', place: '',
    text: 'Building Android apps and WordPress websites for clients, from design to launch.'
  },
  {
    role: 'Senior Android Developer', period: 'Oct 2024 – Apr 2026',
    company: 'SoftWhiz Infotech', place: '',
    text: 'Built scalable Android apps with MVVM, RxJava and Dagger, using Room for complex databases. Worked on file and image uploads through APIs and interactive chat features, and coordinated multiple projects alongside the team.'
  },
  {
    role: 'Senior Android Developer', period: 'Oct 2023 – Oct 2024',
    company: 'Riseup Infotech', place: 'Jakatnaka, Surat',
    text: 'Built Android apps with MVVM, RxJava, Dagger and multi-table Room. Added chat with typing animations, text to speech, custom camera and gallery, and Material 3 UI, using Glide and Markwon with solid permission handling.'
  },
  {
    role: 'Senior Android Developer', period: 'Sep 2021 – Sep 2023',
    company: 'Xitij Infotech', place: 'Mota Varachha, Surat',
    text: 'Worked with APIs, Firebase and Jira while leading a team of Android developers. Managed multiple projects and focused on performance, bug fixing and reliable, responsive apps.'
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
// tech: [] khali hoy to chips nahi dekhay.
const projects = [
  {
    title: 'One-to-One Video Call and Chat App',
    type: 'Client project',
    images: ['assets/images/projects/call-1.webp', 'assets/images/projects/call-2.webp', 'assets/images/projects/call-3.webp'],
    summary: 'Users log in with a mobile number and OTP, Google or email, browse people from different countries, and start one-to-one chats or video calls. Calls use coins that users can buy.',
    details: 'The app opens with a splash screen and a login page where users can sign in with a mobile number and OTP, with Google or with email. The discover screen shows people who can be filtered by country, and each person has a profile with an about section, interests and languages. From there a user can start a chat or a one-to-one video call. During a call the screen shows a timer and the coin rate per minute. Users have their own profile with a coin balance, a favorites list, and a screen to buy coin packs.',
    features: [
      'Splash screen and login with mobile number and OTP, Google or email',
      'Discover people, with a filter by country',
      'Profile details with about, interests and languages',
      'Chat with other users',
      'One-to-one video call with a call timer and coin rate per minute',
      'Own profile with coin balance, followers and following',
      'Favorite people list',
      'Buy coins with coin packs',
    ],
    tech: [],
  },
  {
    title: 'Create Post and Short Video App',
    type: 'Client project',
    images: ['assets/images/projects/video-1.webp', 'assets/images/projects/video-2.webp', 'assets/images/projects/video-3.webp'],
    summary: 'Users sign up with email or Google, share posts and short videos in a social feed, and follow other people. Videos can be recorded in the app or picked from the gallery.',
    details: 'The app opens with a splash screen and a login page where users can sign in with email or Google. The home screen is a social feed of posts and short videos. Users can create a video by recording it with a custom camera inside the app, or by uploading one from the gallery. Each user has a profile that shows all their own posts and videos, along with their followers and following lists.',
    features: [
      'Splash screen and login with email or Google',
      'Social feed with posts and short videos',
      'Custom video recording inside the app',
      'Upload a video from the gallery',
      'Own profile that shows all your posts and videos',
      'Followers and following lists with their profiles',
    ],
    tech: [],
  },
  {
    title: 'Expense Manager App',
    type: 'Company project',
    images: ['assets/images/projects/expense-1.webp', 'assets/images/projects/expense-2.webp', 'assets/images/projects/expense-3.webp'],
    summary: 'Users track daily income and expenses with charts, add transactions with categories and receipts, and split shared expenses in groups. Group balances can be settled and exported as a PDF report.',
    details: 'After logging in with email or Google, users see a dashboard with today, monthly and yearly views, an income versus expense chart and their recent transactions. They can add an expense or income with a category, date and time, account, notes and a receipt. Users can also create groups with members to share expenses. Each group shows the total spend, who owes whom, and recent activity, and users can settle up and export the group report as a PDF to download or share. The profile screen has monthly budget limits, saved reports and a light or dark theme.',
    features: [
      'Splash screen and login with email or Google',
      'Home dashboard with today, monthly and yearly views',
      'Income versus expense chart and recent transactions',
      'Add an expense or income with category, date and time, account and notes',
      'Attach a receipt to a transaction',
      'Create groups with members to share expenses',
      'Group balance showing who owes whom, with settle up',
      'Export a group report as a PDF to download or share',
      'Monthly budget and limits',
      'Light and dark theme',
    ],
    tech: [],
  },
  {
    title: 'Online Course App',
    type: 'Company project',
    images: ['assets/images/projects/course-1.webp', 'assets/images/projects/course-2.webp', 'assets/images/projects/course-3.webp'],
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
  {
    title: 'Contacts Manager App',
    type: 'Company project',
    images: ['assets/images/projects/contacts-1.webp', 'assets/images/projects/contacts-2.webp', 'assets/images/projects/contacts-3.webp'],
    summary: 'Users save and manage their contacts with photos, search, favorites and recent calls. Contacts can be added, edited and deleted, and the app has light and dark themes.',
    details: 'The app opens on a contacts list sorted alphabetically, with a search bar and a row of favorites for quick access. Users can add a new contact with a photo, name, phone number, email, company and group, and later edit or delete it. Each contact has a details page with quick actions to call, message, video call or email. There are separate screens for favorites and for recent calls, with a filter for missed calls. The settings screen lets users change the theme between system, light and dark, choose how contacts are sorted, and import or export contacts.',
    features: [
      'Contacts list sorted alphabetically with search',
      'Quick access row of favorite contacts',
      'Add a new contact with photo, name, phone, email, company and group',
      'Edit or delete a contact',
      'Contact details with call, message, video and email actions',
      'Favorites screen',
      'Recent calls screen with an all and missed filter',
      'Import and export contacts',
      'Block list',
      'System, light and dark theme',
    ],
    tech: [],
  },
];

// Demo websites (WordPress). Khali hoy tyare section chhupai jay chhe.
// Navo demo umervo hoy to ek navo { ... }, block umero.
const demos = [
  {
    title: 'Luxury Jewellery Website',
    images: ['assets/images/websites/jewellery-site.webp'],
    summary: 'A luxury diamond jewellery website that shows rings, necklaces and bracelets in clean collection pages. Visitors can only view the designs and send an inquiry, there is no buying.',
    details: 'This is a catalogue style website for a luxury diamond jewellery brand. The home page opens with a full width banner image and the heading Luxury Diamond Pieces. Below it, the jewellery is grouped into collections such as Rings, Necklaces, Bracelets and Jewellery in Motion. Each collection has a short description and a row of product photos on a dark background, so the diamonds stand out. There is no cart or online payment. Visitors only browse the designs and send an inquiry about a piece they like. The layout is responsive, so on mobile the collections turn into a simple two column grid with a menu and search.',
    pages: [
      'Home page with a full width banner',
      'Rings and Collections',
      'Necklaces and Collections',
      'Bracelets',
      'Jewellery in Motion',
      'View only collections, no cart or buying',
      'Inquiry option for any piece',
      'Responsive web and mobile layout',
    ],
    tech: ['WordPress'],
  },
  {
    title: 'Portfolio Website',
    images: ['assets/images/websites/portfolio-site.webp'],
    summary: 'A clean personal portfolio website with a hero section, about and skills, a services grid and a testimonials slider. It works well on phone, tablet and desktop.',
    details: 'This is a personal portfolio website. It opens with a hero section that has a greeting, a short intro, a call to action button and a profile photo. The about section shows key numbers, such as completed projects and happy clients, along with skill bars. The services section lists the work in a neat card grid, and a testimonials slider with arrows shows what clients say. The navigation bar links to all the main pages, and the layout adapts to mobile, tablet and desktop screens.',
    pages: [
      'Hero with intro and a call to action button',
      'About with key numbers and skill bars',
      'Services in a card grid',
      'Testimonials slider with arrows',
      'Navigation bar with menu links',
      'Responsive on phone, tablet and desktop',
    ],
    tech: ['WordPress'],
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
        <div class="skill-meter">
          <div class="bar"><span data-percent="${p}"></span></div>
          <span class="skill-percent">${p}%</span>
        </div>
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

function renderExperience() {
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
          <div>
            <h4 class="exp-company">${x.company}</h4>
            ${x.place ? `<span class="exp-place">${x.place}</span>` : ''}
            <p>${x.text}</p>
          </div>
        </div>
      </div>`;
  }).join('');
}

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

// "Choose Service" dropdown services array mathi aapoaap bharase
function fillServiceOptions() {
  const sel = document.getElementById('serviceSelect');
  if (!sel) return;
  sel.innerHTML =
    '<option value="" selected disabled>Choose Service</option>' +
    services.map((s) => `<option value="${s.title}">${s.title}</option>`).join('') +
    '<option value="Other">Other</option>';
}

function renderFooter() {
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  const sv = document.getElementById('footer-services');
  if (sv) sv.innerHTML = services.map((s) => `<li><a href="#services">${s.title}</a></li>`).join('');

  const ct = document.getElementById('footer-contact');
  if (ct) ct.innerHTML = contacts.filter((c) => c.href)
    .map((c) => `<li><a href="${c.href}">${c.value}</a></li>`).join('');
}

renderSkills();
renderServices();
renderExperience();
renderContacts();
fillServiceOptions();
renderFooter();

/* ---------- 3. PROJECTS (featured card + list + popup) ---------- */
const ARROW_L  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>';
const ARROW_R  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
const ARROW_UR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';


function sliderHTML(images, alt, kind = 'illustrative design') {
  const many = images.length > 1;
  return `
    <div class="slider">
      <div class="slider-view">
        <div class="slides">${images.map((src) => `<img src="${src}" alt="${alt} (${kind})" loading="lazy" draggable="false">`).join('')}</div>
        ${many ? `
          <button class="s-btn prev" type="button" aria-label="Previous image">${ARROW_L}</button>
          <button class="s-btn next" type="button" aria-label="Next image">${ARROW_R}</button>` : ''}
      </div>
      ${many ? `<div class="dots">${images.map((_, i) =>
        `<button type="button" class="dot${i === 0 ? ' on' : ''}" aria-label="Go to image ${i + 1}"></button>`).join('')}</div>` : ''}
    </div>`;
}

function bindSliders(root) {
  root.querySelectorAll('.slider').forEach((sl) => {
    const view   = sl.querySelector('.slider-view');
    const slides = sl.querySelector('.slides');
    const dots   = sl.querySelectorAll('.dot');
    const n = slides.children.length;
    let i = 0;

    const prev = sl.querySelector('.prev');
    const next = sl.querySelector('.next');

    const go = (k) => {
      i = Math.max(0, Math.min(n - 1, k));      // loop nahi: pehla ane chhela par ubho rahe
      slides.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle('on', j === i));
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === n - 1;
    };

    if (prev) prev.addEventListener('click', () => go(i - 1));
    if (next) next.addEventListener('click', () => go(i + 1));
    dots.forEach((d, j) => d.addEventListener('click', () => go(j)));
    go(0);

    if (n < 2) return;

    // Swipe / drag
    let startX = 0, dx = 0, dragging = false;
    view.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.s-btn')) return;
      dragging = true; startX = e.clientX; dx = 0;
      slides.style.transition = 'none';
      view.setPointerCapture(e.pointerId);
    });
    view.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      slides.style.transform = `translateX(calc(-${i * 100}% + ${dx}px))`;
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      slides.style.transition = '';
      if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1); else go(i);
    };
    view.addEventListener('pointerup', end);
    view.addEventListener('pointercancel', end);
  });
}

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

function renderProjects() {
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

function renderDemos() {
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

renderProjects();
renderDemos();

/* Popup (projects ane demos banne mate) */
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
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
  if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeProject();
});

/* ---------- 4. HEADER ----------
   Upar: transparent. Scroll karo to white bg + shadow. Header hamesha dekhase. */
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

/* Mobile menu */
const menuBtn  = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  header.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('#header')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });
}

/* ---------- 5. SMOOTH SCROLL (mouse wheel) ---------- */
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
  if (e.ctrlKey) return;                                        // zoom ne na rokvu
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

// Back to top
if (toTop) toTop.addEventListener('click', () => smoothTo(0));

// Scroll event (header + to-top)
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
}

/* ---------- 9. CONTACT FORM (Web3Forms) ---------- */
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

/* ---------- 10. BADGE: scroll direction pramane animation ----------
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
