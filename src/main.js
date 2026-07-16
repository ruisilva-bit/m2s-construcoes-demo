import './styles.css';

const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileLinks = mobileMenu.querySelectorAll('a[href^="#"]');
const navLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const setMenu = (open) => {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  mobileMenu.setAttribute('aria-hidden', String(!open));
  mobileMenu.classList.toggle('open', open);
  header.classList.toggle('menu-active', open);
  document.body.classList.toggle('menu-open', open);
};

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealItems = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!current) return;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current.target.id}`);
      });
    },
    { threshold: [0.18, 0.35, 0.55], rootMargin: '-20% 0px -58% 0px' },
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;
const projects = [
  {
    title: 'Urbanização do Freixo',
    type: 'Marco de Canaveses · Habitação',
    description: 'Projeto de urbanização no Freixo, com 100 lotes e 26 fogos, integrado na paisagem do Marco de Canaveses.',
    image: asset('projeto-freixo.webp'),
    alt: 'Vista aérea da Urbanização do Freixo, no Marco de Canaveses',
  },
  {
    title: 'Edifício multifuncional',
    type: 'Valongo · Habitação e comércio',
    description: 'Empreendimento em Valongo composto por 30 fogos e 11 espaços destinados a comércio.',
    image: asset('projeto-valongo.webp'),
    alt: 'Edifício multifuncional construído em Valongo',
  },
  {
    title: 'Empreendimento residencial',
    type: 'Sagres · Habitação',
    description: 'Conjunto residencial de 10 fogos em Sagres, com uma linguagem contemporânea e materiais ligados ao lugar.',
    image: asset('projeto-sagres.webp'),
    alt: 'Empreendimento residencial construído em Sagres',
  },
  {
    title: 'Reabilitação urbana',
    type: 'Marco de Canaveses · Reabilitação',
    description: 'Intervenção de reabilitação de 15 fogos no centro do Marco de Canaveses, preservando a leitura urbana do conjunto.',
    image: asset('projeto-marco-reabilitacao.webp'),
    alt: 'Edifício reabilitado no centro do Marco de Canaveses',
  },
  {
    title: 'Centro de Atividades Ocupacionais',
    type: 'Baião · Equipamento social',
    description: 'Equipamento social construído em Mesquinhata, Baião, pensado para acolher atividades e apoiar a comunidade.',
    image: asset('projeto-baiao.webp'),
    alt: 'Centro de Atividades Ocupacionais construído em Baião',
  },
  {
    title: 'Escola de Vila do Bispo',
    type: 'Vila do Bispo · Educação',
    description: 'Intervenção num equipamento escolar em Vila do Bispo, no Algarve.',
    image: asset('projeto-vila-do-bispo.webp'),
    alt: 'Escola intervencionada em Vila do Bispo',
  },
];

const dialog = document.querySelector('#project-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogCounter = document.querySelector('#dialog-counter');
const dialogType = document.querySelector('#dialog-type');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('#dialog-description');
const dialogClose = document.querySelector('.dialog-close');
const projectButtons = document.querySelectorAll('[data-project]');
let currentProject = 0;
let lastTrigger = null;

const renderProject = (index) => {
  currentProject = (index + projects.length) % projects.length;
  const project = projects[currentProject];
  dialogImage.src = project.image;
  dialogImage.alt = project.alt;
  dialogCounter.textContent = `${String(currentProject + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
  dialogType.textContent = project.type;
  dialogTitle.textContent = project.title;
  dialogDescription.textContent = project.description;
};

projectButtons.forEach((button) => {
  button.addEventListener('click', () => {
    lastTrigger = button;
    renderProject(Number(button.dataset.project));
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
});

const closeDialog = () => dialog.close();
dialogClose.addEventListener('click', closeDialog);

dialog.querySelectorAll('[data-dialog-nav]').forEach((button) => {
  button.addEventListener('click', () => {
    renderProject(currentProject + (button.dataset.dialogNav === 'next' ? 1 : -1));
  });
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') renderProject(currentProject + 1);
  if (event.key === 'ArrowLeft') renderProject(currentProject - 1);
});

dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  if (lastTrigger) lastTrigger.focus();
});

document.querySelector('#current-year').textContent = String(new Date().getFullYear());
