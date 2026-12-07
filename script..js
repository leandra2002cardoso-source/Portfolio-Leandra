const PROJECTS = [
  {
    id: 'pediagames',
    title: 'PédiaGames — Enciclopédia de Jogos',
    categoryLabel: 'Projeto Acadêmico',
    filterTags: ['acadêmico'],
    stack: 'JavaScript · HTML · CSS',
    summary:
      'Enciclopédia web dedicada ao universo dos jogos, com catálogo, destaques semanais (como GTA V) e seção de jogos para PC (The Sims 4, Skyrim, GrandChase, entre outros).',
    highlights: [
      'Interface com tema escuro e moderno estilizada em CSS.',
      'Barra de pesquisa interativa desenvolvida em JavaScript.',
      'Redirecionamento para o site oficial ou página do jogo na Steam.',
      'Formulário "Sugerir Jogo" para envio de recomendações pelos usuários.',
    ],
  },
  {
    id: 'plataforma-estudos',
    title: 'Plataforma de Estudos',
    categoryLabel: 'Projeto Pessoal',
    filterTags: ['pessoal'],
    stack: 'JavaScript · HTML · CSS',
    summary:
      'Site de aprendizado voltado à preparação para avaliações da faculdade, com 3 disciplinas disponíveis e no mínimo 50 questões de múltipla escolha cada em formato de quiz com dicas.',
    highlights: [
      '3 disciplinas com no mínimo 50 questões de múltipla escolha cada.',
      'Formato de quiz interativo com suporte a dicas.',
      'Opção para responder apenas metade das questões ou todas.',
      'Registro de pontuação em ranking a cada tentativa.',
    ],
  },
  {
    id: 'lista-tarefas',
    title: 'Lista de Tarefas',
    categoryLabel: 'Projeto Acadêmico / Pessoal',
    filterTags: ['acadêmico', 'pessoal'],
    stack: 'JavaScript',
    summary:
      'Aplicação web de lista de tarefas em JavaScript com adição, edição e remoção de itens e persistência local dos dados.',
    highlights: [
      'Adição, edição e remoção de tarefas de forma simples.',
      'Persistência local dos dados para manter os itens salvos no navegador.',
    ],
  },
];

const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
  const filtered =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterTags.includes(filter));

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="rounded-2xl bg-bgSurface border border-emerald-950/90 hover:border-emerald-500/45 p-6 flex flex-col justify-between transition group">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-md text-xs font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
              ${project.categoryLabel}
            </span>
          </div>
          <h3 class="text-lg font-bold text-white group-hover:text-emerald-300 transition">
            ${project.title}
          </h3>
          <p class="text-xs font-mono text-emerald-400">
            ${project.stack}
          </p>
          <p class="text-sm text-zinc-400 leading-relaxed">
            ${project.summary}
          </p>
        </div>

        <div class="pt-5 mt-5 border-t border-emerald-950/80 flex items-center justify-between">
          <button
            type="button"
            data-project-id="${project.id}"
            class="open-project-btn text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
          >
            Ver detalhes
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.open-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = PROJECTS.find((p) => p.id === btn.dataset.projectId);
      if (selected) openProjectModal(selected);
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// Modal de Projeto
const projectModal = document.getElementById('projectModal');
const closeProjectModalBtn = document.getElementById('closeProjectModal');

function openProjectModal(project) {
  document.getElementById('modalBadge').textContent = project.categoryLabel;
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalStack').textContent = project.stack;
  document.getElementById('modalDescription').textContent = project.summary;
  document.getElementById('modalHighlights').innerHTML = project.highlights
    .map(
      (item) => `
      <li class="flex items-start gap-2">
        <span class="text-emerald-400 font-bold">•</span>
        <span>${item}</span>
      </li>
    `
    )
    .join('');

  projectModal.classList.remove('hidden');
  projectModal.classList.add('flex');
}

function closeProjectModal() {
  projectModal.classList.add('hidden');
  projectModal.classList.remove('flex');
}

closeProjectModalBtn.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});

// Modal Currículo
const resumeModal = document.getElementById('resumeModal');
const openResumeTriggers = [
  document.getElementById('openResumeBtn'),
  document.getElementById('heroResumeBtn'),
  document.getElementById('contactResumeBtn'),
].filter(Boolean);
const closeResumeModalBtn = document.getElementById('closeResumeModal');

function openResumeModal() {
  resumeModal.classList.remove('hidden');
  resumeModal.classList.add('flex');
}

function closeResumeModal() {
  resumeModal.classList.add('hidden');
  resumeModal.classList.remove('flex');
}

openResumeTriggers.forEach((el) => el.addEventListener('click', openResumeModal));
closeResumeModalBtn.addEventListener('click', closeResumeModal);
resumeModal.addEventListener('click', (e) => {
  if (e.target === resumeModal) closeResumeModal();
});

// Menu Mobile
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', !isHidden);
  menuIconOpen.classList.toggle('hidden', isHidden);
  menuIconClose.classList.toggle('hidden', !isHidden);
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeResumeModal();
  }
});

renderProjects('all');