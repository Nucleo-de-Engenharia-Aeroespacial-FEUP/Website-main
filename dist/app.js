'use strict';

const english = {
  'skip': 'Skip to content', 'newTab': '(opens in a new tab)',
  'nav.home': 'Home', 'nav.about': 'About us', 'nav.activities': 'Activities', 'nav.resources': 'Resources', 'nav.contact': 'Contact', 'nav.join': 'Join the journey',
  'hero.eyebrow': 'AEROSPACE ENGINEERING · FEUP', 'hero.line1': 'From FEUP', 'hero.line2': 'to', 'hero.line3': 'new<br> horizons.',
  'hero.description': 'Feet on campus. Eyes on the future. Your Aerospace Engineering student group is here to share the journey with you.',
  'hero.cta': 'Get to know NAERO', 'hero.bottom': 'By students, for students.<br>With the ambition to go further.',
  'hero.visualLabel': 'THE NEXT GENERATION<br>STARTS HERE.', 'hero.side': 'ONE COMMUNITY. ENDLESS POSSIBILITIES.', 'hero.imageCredit': 'A NEW HORIZON · IMAGE NASA / ISS',
  'quick.about': 'Your student community', 'quick.resources': 'Tools for your journey', 'quick.join': 'Be part of the journey',
  'about.label': 'THE STUDENT GROUP', 'about.title': 'More than a degree.<br><span class="muted-heading">A community.</span>', 'about.link': 'Come and meet us',
  'about.intro': 'We are NAERO, the Aerospace Engineering student group at the Faculty of Engineering of the University of Porto.',
  'about.body': 'We believe in making the journey together: with room for questions, shared ideas and new connections. From your first class to your next challenge, there is always more to discover.',
  'about.purpose1': 'Give students a voice', 'about.purpose2': 'Connect people and ideas', 'about.purpose3': 'Open new horizons', 'about.home': 'OUR STARTING POINT', 'about.faculty': 'Faculty of Engineering<br>University of Porto',
  'activities.label': 'BEYOND THE CLASSROOM', 'activities.title': 'Curiosity goes<br>beyond the classroom.', 'activities.intro': 'Knowledge, fresh perspectives and people with the same desire to explore.', 'activities.link': 'Follow our activities',
  'activities.tag1': 'KNOWLEDGE', 'activities.tag2': 'AEROSPACE', 'activities.tag3': 'COMMUNITY',
  'activities.card1': 'Learn. Experiment.<br>Go further.', 'activities.desc1': 'New tools for your curiosity.', 'activities.card2': 'A whole sector<br>to discover.', 'activities.desc2': 'From what you study to what you could do.', 'activities.card3': 'The best part?<br>The people.', 'activities.desc3': 'Find people who share your orbit.',
  'activities.note': 'Dates, registration and updates: follow the student group’s posts on Instagram.',
  'join.label': 'BE PART OF NAERO', 'join.title': 'There’s room<br>for your ambition.', 'join.body': 'Have ideas, curiosity and the drive to make things happen? Find out how to join the group and contribute to the Aerospace community.', 'join.cta': 'Find out how to take part', 'join.note': 'Check NAERO’s Instagram for recruitment announcements and application deadlines.',
  'resources.label': 'RESOURCES', 'resources.title': 'Less searching.<br>More discovering.', 'resources.intro': 'Useful shortcuts for everyday life at FEUP, all in one place.', 'resources.all': 'All', 'resources.academic': 'Academic', 'resources.campus': 'Campus life', 'resources.aerospace': 'Aerospace', 'resources.searchLabel': 'Search resources', 'resources.searchPlaceholder': 'What are you looking for?', 'resources.emptyTitle': 'We haven’t found that resource yet.', 'resources.emptyBody': 'Try another word or browse all the resources again.', 'resources.reset': 'Clear search', 'resources.footnote': 'Resources open on their official platforms. Some U.Porto services require an institutional login.',
  'faq.label': 'BEFORE TAKE-OFF', 'faq.title': 'Any questions<br>still up in the air?',
  'faq.q1': 'What is NAERO?', 'faq.a1': 'NAERO is the Aerospace Engineering student group at the Faculty of Engineering of the University of Porto. A meeting point for FEUP’s Aerospace community.',
  'faq.q2': 'How can I join the group?', 'faq.a2': 'Follow the recruitment announcements at @naero_feup. The group shares eligibility, deadlines and application instructions in its posts. You can also contact the team on Instagram.',
  'faq.q3': 'Where can I find upcoming activities?', 'faq.a3': 'Find updates on Instagram at @naero_feup. Always check the original post for activity details and registration links.',
  'faq.q4': 'Where can I learn more about the degree?', 'faq.a4': 'Start with FEUP’s official information and use SIGARRA to explore course units and how the degree works.', 'faq.courseLink': 'View the degree overview ↗',
  'contact.label': 'AN IDEA? A QUESTION? A HELLO?', 'contact.title': 'Let’s put<br>ideas into orbit.', 'contact.body': 'The next conversation could be the start of a great story. Get in touch with NAERO.', 'contact.cta': 'Talk to us',
  'footer.description': 'Aerospace Engineering<br>student group at FEUP.', 'footer.explore': 'EXPLORE', 'footer.location': 'OUR STARTING POINT', 'footer.map': 'Find FEUP on the map', 'footer.concept': 'Website concept', 'footer.credits': 'Credits and sources', 'footer.privacy': 'Privacy', 'footer.signoff': 'MADE TO GO FURTHER ↗'
};

const imageAlts = {
  'hero.imageAlt': {pt:'Nascer do Sol sobre o horizonte da Terra, fotografado a partir da Estação Espacial Internacional',en:'Sunrise above Earth’s horizon, photographed from the International Space Station'},
  'activities.learnAlt': {pt:'Aeronave experimental da NASA num hangar',en:'A NASA experimental aircraft inside a hangar'},
  'activities.exploreAlt': {pt:'Estação Espacial Internacional em órbita da Terra',en:'The International Space Station orbiting Earth'}
};

const resources = [
  {id:'sigarra',category:'academic',icon:'grid',url:'https://sigarra.up.pt/feup/pt/web_page.inicial',pt:{name:'SIGARRA FEUP',description:'Unidades curriculares, horários e informação académica.'},en:{name:'SIGARRA FEUP',description:'Course units, timetables and academic information.'}},
  {id:'moodle',category:'academic',icon:'cap',url:'https://moodle.up.pt/',pt:{name:'Moodle U.Porto',description:'Materiais de apoio, trabalhos e as tuas unidades curriculares.'},en:{name:'Moodle U.Porto',description:'Learning materials, assignments and your course units.'}},
  {id:'library',category:'academic',icon:'book',url:'https://feup.libguides.com/',pt:{name:'Biblioteca FEUP',description:'Guias temáticos e apoio à pesquisa e à escrita científica.'},en:{name:'FEUP Library',description:'Subject guides, research support and academic writing.'}},
  {id:'degree',category:'academic',icon:'cap',url:'https://www.up.pt/feup/documents/52/folha_de_curso_LAERO.pdf',pt:{name:'Engenharia Aeroespacial',description:'Conhece a licenciatura na apresentação oficial da FEUP. PDF.'},en:{name:'Aerospace Engineering',description:'Explore the degree through FEUP’s official overview. PDF.'}},
  {id:'sasup',category:'campus',icon:'heart',url:'https://www.up.pt/portal/pt/sasup/',pt:{name:'SASUP · Vida na universidade',description:'Alojamento, alimentação, bolsas e serviços de apoio.'},en:{name:'SASUP · University life',description:'Accommodation, meals, scholarships and student services.'}},
  {id:'esa',category:'aerospace',icon:'orbit',url:'https://www.esa.int/Education',pt:{name:'ESA Education',description:'Explora recursos educativos e oportunidades da agência europeia.'},en:{name:'ESA Education',description:'Explore educational resources and European Space Agency opportunities.'}}
];

const topics = {
  learn: {
    pt:{label:'CONHECIMENTO / 01',title:'A curiosidade é o primeiro passo.',body:['Aprender Aeroespacial também passa por descobrir novas ferramentas, fazer perguntas e trocar conhecimentos com outros estudantes.','Explora os recursos académicos que reunimos e acompanha o Instagram do NAERO para conhecer as atividades divulgadas pelo núcleo.'],cta:'Explorar os recursos',url:'#recursos'},
    en:{label:'KNOWLEDGE / 01',title:'Curiosity is the first step.',body:['Learning Aerospace Engineering also means discovering new tools, asking questions and sharing knowledge with fellow students.','Explore our collection of academic resources and follow NAERO on Instagram for activities announced by the group.'],cta:'Explore the resources',url:'#recursos'}
  },
  explore: {
    pt:{label:'AEROESPACIAL / 02',title:'O teu horizonte pode ser maior.',body:['Aeronaves, satélites, sistemas espaciais: o que aprendes na faculdade abre a porta a muitas perguntas e possibilidades.','Começa pelos recursos da ESA Education e acompanha as iniciativas do NAERO para continuar a descobrir o setor.'],cta:'Descobrir a ESA Education',url:'https://www.esa.int/Education'},
    en:{label:'AEROSPACE / 02',title:'Your horizon can be wider.',body:['Aircraft, satellites and space systems: what you learn at university opens the door to many questions and possibilities.','Start with ESA Education’s resources and follow NAERO’s announcements to keep discovering the sector.'],cta:'Discover ESA Education',url:'https://www.esa.int/Education'}
  },
  connect: {
    pt:{label:'COMUNIDADE / 03',title:'Encontra a tua órbita.',body:['Uma conversa pode trazer uma ideia nova, uma ajuda inesperada ou alguém com quem partilhar o caminho. É esse espírito de comunidade que queremos trazer para esta viagem.','Se queres conhecer o núcleo, partilhar uma ideia ou saber como participar, fala com a equipa através de @naero_feup.'],cta:'Conhecer a comunidade',url:'https://www.instagram.com/naero_feup/'},
    en:{label:'COMMUNITY / 03',title:'Find your orbit.',body:['A conversation can spark an idea, offer unexpected help or introduce someone to share the journey with. That is the community spirit we want to bring to this adventure.','To meet the group, share an idea or find out how to take part, contact the team at @naero_feup.'],cta:'Meet the community',url:'https://www.instagram.com/naero_feup/'}
  }
};

const portuguese = {};
document.querySelectorAll('[data-i18n]').forEach(el => { portuguese[el.getAttribute('data-i18n')] = el.innerHTML; });
document.querySelectorAll('[data-placeholder]').forEach(el => { portuguese[el.dataset.placeholder] = el.placeholder; });
let language = 'pt';
let selectedFilter = 'all';
let currentDialog = null;
let previousBodyOverflow = '';
const resourceGrid = document.querySelector('#resource-grid');
const resourceSearch = document.querySelector('#resource-search');
const dialog = document.querySelector('#info-dialog');
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const languageButton = document.querySelector('.language-switch');

function icon(name) { return `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`; }
function normalize(value) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }
function renderResources() {
  const query = normalize(resourceSearch.value.trim());
  const filtered = resources.filter(resource => {
    const item = resource[language];
    return (selectedFilter === 'all' || selectedFilter === resource.category) && normalize(`${item.name} ${item.description}`).includes(query);
  });
  resourceGrid.innerHTML = filtered.map(resource => {
    const item = resource[language];
    return `<a class="resource-card" href="${resource.url}" target="_blank" rel="noopener noreferrer"><span class="resource-icon">${icon(resource.icon)}</span><div><h3>${item.name}</h3><p>${item.description}</p></div>${icon('arrow-up')}<span class="sr-only">${language === 'pt' ? '(abre numa nova janela)' : '(opens in a new tab)'}</span></a>`;
  }).join('');
  document.querySelector('#empty-state').hidden = filtered.length > 0;
  document.querySelector('#resource-status').textContent = language === 'pt' ? `${filtered.length} recurso${filtered.length === 1 ? '' : 's'} encontrado${filtered.length === 1 ? '' : 's'}.` : `${filtered.length} resource${filtered.length === 1 ? '' : 's'} found.`;
}

function setLanguage(nextLanguage) {
  language = nextLanguage === 'en' ? 'en' : 'pt';
  const words = language === 'en' ? english : portuguese;
  document.documentElement.lang = language === 'pt' ? 'pt-PT' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = words[el.getAttribute('data-i18n')];
    if (value !== undefined) el.innerHTML = value;
  });
  document.querySelectorAll('[data-placeholder]').forEach(el => { el.placeholder = words[el.dataset.placeholder] || ''; });
  document.querySelectorAll('[data-alt]').forEach(el => { el.alt = imageAlts[el.dataset.alt][language]; });
  document.querySelector('.lang-pt').classList.toggle('is-selected',language === 'pt');
  document.querySelector('.lang-en').classList.toggle('is-selected',language === 'en');
  languageButton.setAttribute('aria-label',language === 'pt' ? 'Switch to English' : 'Mudar para português');
  languageButton.title = languageButton.getAttribute('aria-label');
  document.title = language === 'pt' ? 'NAERO FEUP — Da FEUP para mais longe.' : 'NAERO FEUP — From FEUP to new horizons.';
  document.querySelector('meta[name="description"]').content = language === 'pt' ? 'NAERO FEUP — Núcleo de Estudantes de Engenharia Aeroespacial. Conhece o núcleo, explora recursos e encontra a tua comunidade na FEUP.' : 'NAERO FEUP — The Aerospace Engineering student community. Meet the group, explore resources and find your community at FEUP.';
  document.querySelector('.desktop-nav').setAttribute('aria-label',language === 'pt' ? 'Navegação principal' : 'Main navigation');
  mobileNav.setAttribute('aria-label',language === 'pt' ? 'Navegação móvel' : 'Mobile navigation');
  document.querySelector('.filter-group').setAttribute('aria-label',language === 'pt' ? 'Filtrar recursos' : 'Filter resources');
  document.querySelector('.dialog-close').setAttribute('aria-label',language === 'pt' ? 'Fechar' : 'Close');
  document.querySelector('.back-to-top').setAttribute('aria-label',language === 'pt' ? 'Voltar ao início' : 'Back to top');
  document.querySelector('.footer-social').setAttribute('aria-label',language === 'pt' ? 'NAERO no Instagram' : 'NAERO on Instagram');
  document.querySelector('.nav-wrap .brand').setAttribute('aria-label',language === 'pt' ? 'NAERO FEUP — Início' : 'NAERO FEUP — Home');
  document.querySelector('.visual-note a').setAttribute('aria-label',language === 'pt' ? 'Fonte da fotografia NASA' : 'NASA photograph source');
  document.querySelector('.community-art-type').innerHTML = language === 'pt' ? 'NÓS<span>+</span>' : 'US<span>+</span>';
  updateMenuLabel();
  renderResources();
  if (currentDialog && dialog.open) renderDialog(currentDialog);
  try { localStorage.setItem('naero-language',language); } catch (_) { /* Site remains usable when storage is disabled. */ }
}

function updateMenuLabel() {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-label',language === 'pt' ? (isOpen ? 'Fechar menu' : 'Abrir menu') : (isOpen ? 'Close menu' : 'Open menu'));
}
function setMenu(isOpen) {
  mobileNav.hidden = !isOpen;
  menuButton.setAttribute('aria-expanded',String(isOpen));
  menuButton.classList.toggle('is-open',isOpen);
  updateMenuLabel();
}
menuButton.addEventListener('click',() => setMenu(mobileNav.hidden));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click',() => setMenu(false)));
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuButton.focus(); }
});
document.addEventListener('click',event => {
  if (!mobileNav.hidden && !event.target.closest('.site-header')) setMenu(false);
});
const desktopMedia = window.matchMedia('(min-width: 941px)');
desktopMedia.addEventListener('change',event => { if (event.matches) setMenu(false); });
languageButton.addEventListener('click',() => setLanguage(language === 'pt' ? 'en' : 'pt'));

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click',() => {
    selectedFilter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-active',selected);
      item.setAttribute('aria-pressed',String(selected));
    });
    renderResources();
  });
});
resourceSearch.addEventListener('input',renderResources);
document.querySelector('#reset-resources').addEventListener('click',() => {
  resourceSearch.value = '';
  document.querySelector('[data-filter="all"]').click();
  resourceSearch.focus();
});

function renderDialog(kind) {
  const title = document.querySelector('#dialog-title');
  const label = document.querySelector('#dialog-label');
  const body = document.querySelector('#dialog-body');
  if (topics[kind]) {
    const content = topics[kind][language];
    label.textContent = content.label;
    title.textContent = content.title;
    const external = content.url.startsWith('https:');
    body.innerHTML = content.body.map(text => `<p>${text}</p>`).join('') + `<a class="button" href="${content.url}" ${external ? 'target="_blank" rel="noopener noreferrer"' : 'data-close-dialog'}><span>${content.cta}</span>${icon(external ? 'arrow-up' : 'arrow')}</a>`;
    const internalLink = body.querySelector('[data-close-dialog]');
    if (internalLink) internalLink.addEventListener('click',() => dialog.close());
    return;
  }
  if (kind === 'credits') {
    label.textContent = language === 'pt' ? 'SOBRE ESTA PROPOSTA' : 'ABOUT THIS CONCEPT';
    title.textContent = language === 'pt' ? 'Créditos e fontes.' : 'Credits and sources.';
    body.innerHTML = language === 'pt'
      ? '<p>Proposta de website para o NAERO. A estrutura parte da referência do NEEM FEUP e a identidade visual usa o logótipo público do NAERO. O texto editorial é uma proposta para validação pelo núcleo.</p><ul><li><a href="https://www.instagram.com/naero_feup/" target="_blank" rel="noopener noreferrer">NAERO FEUP / Instagram</a> — nome do núcleo, identidade e logótipo.</li><li><a href="https://neemfeup.pt/" target="_blank" rel="noopener noreferrer">NEEM FEUP</a> — referência de estrutura para um website de núcleo académico.</li><li><a href="https://www.nasa.gov/image-article/sunrise-across-our-world/" target="_blank" rel="noopener noreferrer">NASA / ISS — A Sunrise Across Our World</a> — fotografia do horizonte da Terra.</li><li><a href="https://www.nasa.gov/aeronautics/" target="_blank" rel="noopener noreferrer">NASA Aeronautics</a> — fotografia da aeronave experimental X-59.</li><li><a href="https://www.nasa.gov/international-space-station/" target="_blank" rel="noopener noreferrer">NASA — International Space Station</a> — fotografia da ISS.</li><li>Tipografia: Space Grotesk e DM Sans, distribuídas sob a SIL Open Font License.</li></ul><p class="dialog-fineprint">As fotografias da NASA são ilustrativas do setor aeroespacial. Os recursos externos pertencem às respetivas instituições; a sua inclusão não implica uma parceria com o NAERO.</p>'
      : '<p>A website concept for NAERO, using NEEM FEUP as a structural reference and NAERO’s public logo for visual identity. Editorial copy is proposed for the group’s review.</p><ul><li><a href="https://www.instagram.com/naero_feup/" target="_blank" rel="noopener noreferrer">NAERO FEUP / Instagram</a> — the group’s name, identity and logo.</li><li><a href="https://neemfeup.pt/" target="_blank" rel="noopener noreferrer">NEEM FEUP</a> — a structural reference for a student group website.</li><li><a href="https://www.nasa.gov/image-article/sunrise-across-our-world/" target="_blank" rel="noopener noreferrer">NASA / ISS — A Sunrise Across Our World</a> — the Earth horizon photograph.</li><li><a href="https://www.nasa.gov/aeronautics/" target="_blank" rel="noopener noreferrer">NASA Aeronautics</a> — the experimental X-59 aircraft photograph.</li><li><a href="https://www.nasa.gov/international-space-station/" target="_blank" rel="noopener noreferrer">NASA — International Space Station</a> — the ISS photograph.</li><li>Typography: Space Grotesk and DM Sans, distributed under the SIL Open Font License.</li></ul><p class="dialog-fineprint">NASA photographs illustrate the aerospace sector. External resources belong to their respective institutions; their inclusion does not imply a partnership with NAERO.</p>';
  } else {
    label.textContent = language === 'pt' ? 'PRIVACIDADE' : 'PRIVACY';
    title.textContent = language === 'pt' ? 'Uma visita simples.' : 'A simple visit.';
    body.innerHTML = language === 'pt'
      ? '<p>Este website não tem formulários, contas de utilizador, publicidade ou ferramentas de análise de visitas. A preferência de idioma é guardada apenas no armazenamento local do teu navegador.</p><p>A pesquisa de recursos funciona no teu dispositivo e não envia o texto pesquisado para um servidor. As fotografias e as fontes são servidas com o próprio website.</p><p>Ao abrires o Instagram ou outro recurso externo, passas a usar o website dessa entidade, sujeito às suas próprias políticas. O serviço de alojamento pode processar dados técnicos necessários à entrega e segurança do website.</p>'
      : '<p>This website has no forms, user accounts, advertising or analytics tools. Your language preference is stored only in your browser’s local storage.</p><p>Resource search runs on your device and does not send your search text to a server. Photographs and fonts are served with the website itself.</p><p>When you open Instagram or another external resource, you use that organisation’s website under its own policies. The hosting service may process technical data needed to deliver and secure the website.</p>';
  }
}

function openDialog(kind) {
  currentDialog = kind;
  renderDialog(kind);
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  dialog.showModal();
}
document.querySelectorAll('[data-topic]').forEach(button => button.addEventListener('click',() => openDialog(button.dataset.topic)));
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click',() => openDialog(button.dataset.dialog)));
document.querySelector('.dialog-close').addEventListener('click',() => dialog.close());
dialog.addEventListener('close',() => { document.body.style.overflow = previousBodyOverflow; currentDialog = null; });
dialog.addEventListener('click',event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const header = document.querySelector('.site-header');
window.addEventListener('scroll',() => header.classList.toggle('is-scrolled',window.scrollY > 12),{passive:true});
header.classList.toggle('is-scrolled',window.scrollY > 12);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.desktop-nav a').forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active',active);
        if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
      });
    });
  },{rootMargin:'-15% 0px -60% 0px',threshold:0});
  document.querySelectorAll('.section-anchor').forEach(section => observer.observe(section));
}
document.querySelector('#year').textContent = new Date().getFullYear();
let savedLanguage = 'pt';
try { savedLanguage = localStorage.getItem('naero-language') || 'pt'; } catch (_) { /* Use the Portuguese default. */ }
setLanguage(savedLanguage);
