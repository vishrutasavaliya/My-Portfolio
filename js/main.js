/* Entry point: badhu ahi thi chalu thay. ORDER IMPORTANT chhe. */

// cards banave
import { renderSkills }                       from './components/skills.js';
import { renderServices, fillServiceOptions } from './components/services.js';
import { renderExperience }                   from './components/experience.js';
import { renderContacts }                     from './components/contacts.js';
import { renderFooter }                       from './components/footer.js';
import { renderProjects }                     from './components/projects.js';
import { renderDemos }                        from './components/demos.js';
import { initModal }                          from './components/modal.js';

// behavior
import { initHeader }       from './features/header.js';
import { initMenu }         from './features/menu.js';
import { initSmoothScroll } from './features/smoothScroll.js';
import { initText }         from './features/textAnimation.js';
import { initProgress }     from './features/progress.js';
import { initCursor }       from './features/cursor.js';
import { initForm }         from './features/form.js';
import { initBadge }        from './features/badge.js';

// 1) pehla cards banavo
renderSkills();
renderServices();
renderExperience();
renderContacts();
fillServiceOptions();
renderFooter();
renderProjects();
renderDemos();
initModal();

// 2) pachhi behavior chalu karo (e cards par chale chhe)
initHeader();
initMenu();
initSmoothScroll();
initText();
initProgress();
initCursor();
initForm();
initBadge();
