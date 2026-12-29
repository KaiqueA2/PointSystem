const partData = {
  1: {
    name: 'Introdução',
    range: '1–4',
    slides: [
      ['Capa', 'Capa e orientação do treinamento'],
      [
        'Introdução aos sistemas de visão Hikrobot',
        'Lista de temas e contexto',
      ],
      ['Visão computacional industrial', 'Etapas de uma inspeção'],
      [
        'Famílias de produtos Hikrobot',
        'Câmeras, sensores, leitores e periféricos',
      ],
    ],
  },
  2: {
    name: 'VisionMaster',
    range: '5–14',
    slides: [
      ['Visão geral do VisionMaster', 'Plataforma gráfica de visão industrial'],
      ['Arquitetura de um fluxo de operadores', 'Sequência e dependências'],
      ['Interface principal', 'Áreas numeradas da interface'],
      [
        'Aquisição e configuração de câmera',
        'Imagem e parâmetros de aquisição',
      ],
      ['Localização e correção de posição', 'Referência e alinhamento'],
      ['Ferramentas de medição', 'Medição geométrica e intensidade'],
      ['Ferramentas de reconhecimento', 'Códigos e caracteres'],
      ['Presença, cor, textura e defeitos', 'Ferramentas de inspeção'],
      ['Lógica de julgamento OK/NG', 'Critérios e resultado'],
      ['Comunicação e scripts', 'Integração no VisionMaster'],
    ],
  },
  3: {
    name: 'SCMVS',
    range: '15–23',
    slides: [
      ['Visão geral do SCMVS', 'Cliente para sensores inteligentes'],
      ['Conexão e descoberta de sensores', 'Rede, IP e dispositivo'],
      ['Ativação, perfis e login', 'Acesso autorizado'],
      ['Criação de esquema', 'Parâmetros e saídas'],
      ['Câmera, trigger e iluminação', 'Configuração inicial'],
      ['Imagem-base e Fixture', 'Referência e alinhamento'],
      ['Ferramentas de inspeção', 'ROI e julgamento'],
      ['I/O, comunicação e saídas', 'Resultado e condições'],
      ['Monitoramento, logs e backup', 'Acompanhamento e recuperação'],
    ],
  },
  4: {
    name: 'Integração e Práticas',
    range: '24–28',
    slides: [
      ['Calibração e ajustes', 'Preparação e validação'],
      ['Handshake com PLC', 'Boas práticas de integração'],
      ['Diagnóstico de falhas comuns', 'Análise de sintomas'],
      ['Manutenção preventiva e segurança', 'Rotina responsável'],
      ['Encerramento e checklist final', 'Referências e próximos passos'],
    ],
  },
};
const partStarts = { 1: 1, 2: 5, 3: 15, 4: 24 };
const ROTEIROS = {
  'slide-1': 'roteiros/parte-1-introducao/slide-01-capa.md',
  'slide-2': 'roteiros/parte-1-introducao/slide-02-introducao.md',
  'slide-3': 'roteiros/parte-1-introducao/slide-03-visao-computacional.md',
  'slide-4': 'roteiros/parte-1-introducao/slide-04-hikrobot-familias.md',
  'slide-5':
    'roteiros/parte-2-visionmaster/slide-05-visionmaster-visao-geral.md',
  'slide-6': 'roteiros/parte-2-visionmaster/slide-06-arquitetura-fluxo.md',
  'slide-7': 'roteiros/parte-2-visionmaster/slide-07-interface-principal.md',
  'slide-8': 'roteiros/parte-2-visionmaster/slide-08-aquisicao-camera.md',
  'slide-9': 'roteiros/parte-2-visionmaster/slide-09-localizacao-posicao.md',
  'slide-10': 'roteiros/parte-2-visionmaster/slide-10-ferramentas-medicao.md',
  'slide-11':
    'roteiros/parte-2-visionmaster/slide-11-ferramentas-reconhecimento.md',
  'slide-12':
    'roteiros/parte-2-visionmaster/slide-12-ferramentas-presenca-cor-defeitos.md',
  'slide-13': 'roteiros/parte-2-visionmaster/slide-13-logica-julgamento.md',
  'slide-14': 'roteiros/parte-2-visionmaster/slide-14-comunicacao-scripts.md',
  'slide-15': 'roteiros/parte-3-scmvs/slide-15-scmvs-visao-geral.md',
  'slide-16': 'roteiros/parte-3-scmvs/slide-16-conexao-sensores.md',
  'slide-17': 'roteiros/parte-3-scmvs/slide-17-ativacao-perfis.md',
  'slide-18': 'roteiros/parte-3-scmvs/slide-18-criacao-esquema.md',
  'slide-19': 'roteiros/parte-3-scmvs/slide-19-camera-trigger-iluminacao.md',
  'slide-20': 'roteiros/parte-3-scmvs/slide-20-imagem-base-fixture.md',
  'slide-21': 'roteiros/parte-3-scmvs/slide-21-ferramentas-inspecao.md',
  'slide-22': 'roteiros/parte-3-scmvs/slide-22-io-comunicacao-saidas.md',
  'slide-23': 'roteiros/parte-3-scmvs/slide-23-monitoramento-logs-backup.md',
  'slide-24':
    'roteiros/parte-4-integracao-praticas/slide-24-calibracao-ajustes.md',
  'slide-25': 'roteiros/parte-4-integracao-praticas/slide-25-handshake-plc.md',
  'slide-26':
    'roteiros/parte-4-integracao-praticas/slide-26-diagnostico-falhas.md',
  'slide-27':
    'roteiros/parte-4-integracao-praticas/slide-27-manutencao-seguranca.md',
  'slide-28':
    'roteiros/parte-4-integracao-praticas/slide-28-encerramento-referencias.md',
};
const slideMeta = [
  {
    slide: 1,
    part: 1,
    title: 'Treinamento Sistema de Visão Hikrobot',
    summary: 'Capa e orientação do treinamento',
  },
];
Object.entries(partData).forEach(([part, data]) =>
  data.slides.forEach((item, index) => {
    const slide = data.range.split('–').map(Number)[0] + index;
    if (slide !== 1)
      slideMeta.push({
        slide,
        part: Number(part),
        title: item[0],
        summary: item[1],
      });
  }),
);
function placeholderMarkup(meta) {
  return `<section class="slide placeholder-slide" id="slide-${meta.slide}" data-slide="${meta.slide}" data-slide-id="slide-${meta.slide}" data-part="${meta.part}" aria-label="Slide ${meta.slide} de 28"><div class="placeholder-content"><div class="eyebrow">${String(meta.slide).padStart(2, '0')} / PARTE ${meta.part} <span class="eyebrow-line"></span> ${partData[meta.part].name.toUpperCase()}</div><div class="placeholder-part">PARTE ${meta.part} – ${partData[meta.part].name}</div><h1>Sobre a Hikrobot – Parte ${meta.part}</h1><p class="subtitle">${meta.title}</p><div class="learning-goal"><span>◎</span><strong>ROTEIRO</strong> Conteúdo a ser fornecido no próximo roteiro.</div><div class="placeholder-grid"><div class="placeholder-card"><span class="placeholder-card-icon">⌁</span><strong>AGUARDANDO IMAGEM E ROTEIRO</strong><span>Este espaço será substituído pelo conteúdo oficial do slide.</span><small>Slide ${meta.slide} de 28 · ${meta.summary}</small></div><div class="placeholder-info"><span>ESTRUTURA RESERVADA</span><b>Imagem + tópicos + objetivo</b><p>O layout base, as notas e a animação já estão preparados para receber o roteiro.</p><button data-action="roteiro">Abrir roteiro</button></div></div></div><aside class="speaker-notes"><b>NOTAS DO APRESENTADOR</b><p>Placeholder. Substituir pelo roteiro oficial.<br>Parte ${meta.part}: ${partData[meta.part].name}.<br>Posição reservada: slide ${meta.slide} de 28.</p><button class="notes-roteiro-button" data-action="roteiro">Abrir roteiro</button></aside></section>`;
}
function buildPlaceholders() {
  const main = document.querySelector('#presentation');
  slideMeta
    .filter((meta) => meta.slide > 4)
    .forEach((meta) =>
      main.insertAdjacentHTML('beforeend', placeholderMarkup(meta)),
    );
}
buildPlaceholders();
const notesSlide1 =
  'Apresente o treinamento como uma introdução aos sistemas de visão Hikrobot.';

slideMeta.forEach((meta) => {
  if (meta.slide === 1) {
    window.notesSlide1 = notesSlide1;
    return;
  }

  const slideNotes = document.querySelector(
    `#slide-${meta.slide} .speaker-notes`,
  );
  window[`notesSlide${meta.slide}`] = slideNotes
    ? slideNotes.innerText.trim()
    : `Placeholder. Substituir pelo roteiro oficial. Parte ${meta.part}: ${partData[meta.part].name}.`;
});

function habilitarValidacaoVisualDeImagens() {
  if (!window.AssetManifest) {
    return;
  }

  document.querySelectorAll('img[data-image-key]').forEach((img) => {
    const validar = () => {
      const resultado = window.AssetManifest.validarImagem(
        img.dataset.imageKey,
        img,
      );

      if (!resultado.valido) {
        console.warn(
          '[assets-manifest] Imagem fora do padrão:',
          img.dataset.imageKey,
          resultado,
        );
      }
    };

    img.addEventListener('load', validar, { once: true });

    if (img.complete) {
      validar();
    }
  });
}

window.addEventListener('load', habilitarValidacaoVisualDeImagens);

function getRoteiroPath(slideId) {
  return ROTEIROS[slideId] || null;
}

async function carregarRoteiro(slideId) {
  const path = getRoteiroPath(slideId);

  if (!path) {
    console.warn('[roteiros] Caminho não encontrado:', slideId);
    return null;
  }

  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    console.info('[roteiros] Caminho carregado:', path);
    return text.trim() || null;
  } catch (error) {
    console.warn('[roteiros] Falha ao carregar roteiro:', path, error);
    return null;
  }
}

async function listarRoteirosPendentes() {
  const pending = [];

  for (const [slideId, path] of Object.entries(ROTEIROS)) {
    const text = await carregarRoteiro(slideId);
    if (!text || text.includes('[A PREENCHER]'))
      pending.push({ slideId, path });
  }

  return pending;
}

window.Roteiros = {
  ROTEIROS,
  getRoteiroPath,
  carregarRoteiro,
  listarRoteirosPendentes,
};

const slides = [...document.querySelectorAll('.slide')];
const total = slides.length;
let current = 1;
let touchStartX = 0;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const timelines = {};
function animateCover(slide) {
  const title = slide.querySelector('.cover-title');
  const split = window.SplitType
    ? new SplitType(title, { types: 'words' })
    : null;
  const words = split?.words || [title];
  const targets = slide.querySelectorAll(
    '.cover-eyebrow,.part-badge,.cover-subtitle,.cover-context,.cover-section,.cover-topics li,.cover-disclaimer,.cover-visual',
  );
  if (reduced || !window.gsap) {
    [...words, ...targets].forEach((item) => {
      item.style.opacity = '1';
      item.style.transform = 'none';
    });
    return;
  }
  gsap.killTweensOf([...words, ...targets]);
  gsap.set([...words, ...targets], { opacity: 0, y: 18 });
  const tlSlide1 = gsap.timeline({ defaults: { ease: 'power2.out' } });
  timelines.tlSlide1 = tlSlide1;
  tlSlide1
    .to(words, { opacity: 1, y: 0, duration: 0.48, stagger: 0.07 })
    .to(
      slide.querySelector('.cover-eyebrow'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.2',
    )
    .to(
      slide.querySelector('.part-badge'),
      { opacity: 1, y: 0, duration: 0.45 },
      '-=.2',
    )
    .to(
      slide.querySelector('.cover-subtitle'),
      { opacity: 1, y: 0, duration: 0.42 },
      '-=.2',
    )
    .to(
      slide.querySelector('.cover-context'),
      { opacity: 1, y: 0, duration: 0.35 },
      '-=.2',
    )
    .to(
      slide.querySelector('.cover-section'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.12',
    )
    .to(
      slide.querySelectorAll('.cover-topics li'),
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.1 },
      '-=.12',
    )
    .to(
      slide.querySelector('.cover-disclaimer'),
      { opacity: 1, y: 0, duration: 0.3 },
      '-=.12',
    )
    .fromTo(
      slide.querySelector('.cover-visual'),
      { opacity: 0, scale: 0.96, clipPath: 'inset(0 0 0 100%)' },
      { opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0%)', duration: 0.8 },
      '-=.55',
    )
    .to(
      slide.querySelector('.part-badge'),
      {
        scale: 1.04,
        duration: 0.25,
        yoyo: true,
        repeat: 1,
        ease: 'power1.inOut',
      },
      '-=.2',
    );
}
function animatePlaceholder(slide, number) {
  const targets = Array.from(
    slide.querySelectorAll(
      '.eyebrow,.placeholder-part,h1,.subtitle,.learning-goal,.placeholder-card,.placeholder-info',
    ),
  );
  if (reduced || !window.gsap) {
    targets.forEach((item) => {
      item.style.opacity = '1';
      item.style.transform = 'none';
    });
    return;
  }
  gsap.killTweensOf(targets);
  gsap.set(targets, { opacity: 0, y: 16 });
  const timelineName = `tlSlide${number}`;
  const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
  timelines[timelineName] = timeline;
  timeline
    .to(slide.querySelector('.eyebrow'), { opacity: 1, y: 0, duration: 0.4 })
    .to(
      slide.querySelector('.placeholder-part'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.18',
    )
    .to(
      slide.querySelector('h1'),
      { opacity: 1, y: 0, duration: 0.55 },
      '-=.18',
    )
    .to(
      slide.querySelector('.subtitle'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.25',
    )
    .to(
      slide.querySelector('.learning-goal'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.18',
    )
    .to(
      Array.from(slide.querySelectorAll('.placeholder-card,.placeholder-info')),
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
      '-=.18',
    );
}
function animateLessonSlide(slide, number) {
  const targets = Array.from(
    slide.querySelectorAll(
      '.eyebrow,.lesson-kicker,h1,.subtitle,.lesson-objective,.learning-node,.study-flashcard,.quick-quiz,.process-panel,.product-card,.principle-callout',
    ),
  );

  if (reduced || !window.gsap) {
    targets.forEach((item) => {
      item.style.opacity = '1';
      item.style.transform = 'none';
    });
    return;
  }

  gsap.killTweensOf(targets);
  gsap.set(targets, { opacity: 0, y: 14 });
  const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
  timelines[`tlSlide${number}`] = timeline;
  const diagramNodes = Array.from(
    slide.querySelectorAll('.learning-node,.product-card'),
  );
  const studyElements = Array.from(
    slide.querySelectorAll(
      '.study-flashcard,.quick-quiz,.process-panel,.principle-callout',
    ),
  );
  timeline
    .to(slide.querySelector('.eyebrow'), { opacity: 1, y: 0, duration: 0.4 })
    .to(
      slide.querySelector('.lesson-kicker'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.2',
    )
    .to(slide.querySelector('h1'), { opacity: 1, y: 0, duration: 0.55 }, '-=.2')
    .to(
      slide.querySelector('.subtitle'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.25',
    )
    .to(
      slide.querySelector('.lesson-objective'),
      { opacity: 1, y: 0, duration: 0.4 },
      '-=.15',
    );

  if (diagramNodes.length) {
    timeline.to(
      diagramNodes,
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.09 },
      '-=.15',
    );
  }

  if (studyElements.length) {
    timeline.to(
      studyElements,
      { opacity: 1, y: 0, duration: 0.42, stagger: 0.08 },
      '-=.15',
    );
  }
}

function animateSlide(slide) {
  const number = Number(slide.dataset.slide);
  if (slide.classList.contains('cover-slide')) animateCover(slide);
  else if (slide.classList.contains('lesson-slide'))
    animateLessonSlide(slide, number);
  else animatePlaceholder(slide, number);
}
function setSlide(number, { updateHash = true } = {}) {
  current = clamp(Number(number) || 1, 1, total);
  slides.forEach((slide, index) => {
    const active = index === current - 1;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', String(!active));
  });
  $('#counter').textContent = `Slide ${current} de ${total}`;
  $('#progress').style.width = `${(current / total) * 100}%`;
  localStorage.setItem('hikrobot-slide', String(current));
  if (updateHash) history.replaceState(null, '', `#slide-${current}`);
  animateSlide(slides[current - 1]);
  $$('.overview-item').forEach((item) =>
    item.setAttribute(
      'aria-current',
      String(Number(item.dataset.slide) === current),
    ),
  );
}
function go(delta) {
  setSlide(current + delta);
}
function toggleNotes() {
  document.body.classList.toggle('notes-open');
}
async function abrirRoteiroAtual() {
  const slideId = `slide-${current}`;
  const modal = document.createElement('div');
  modal.className = 'roteiro-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `<div class="roteiro-modal__content"><div class="roteiro-modal__header"><div><span class="eyebrow">ROTEIRO · ${slideId}</span><h2>Carregando roteiro</h2></div><button class="roteiro-modal__close" aria-label="Fechar roteiro">×</button></div><div class="roteiro-modal__body">Aguarde...</div></div>`;
  document.body.append(modal);

  const close = () => modal.remove();
  modal.querySelector('.roteiro-modal__close').addEventListener('click', close);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  const roteiro = await carregarRoteiro(slideId);
  const title = modal.querySelector('h2');
  const body = modal.querySelector('.roteiro-modal__body');
  title.textContent = roteiro
    ? 'Roteiro do slide'
    : 'Roteiro ainda não preenchido';
  body.textContent = roteiro || 'Roteiro ainda não preenchido.';
}

function initializeStudyInteractions() {
  document.addEventListener('click', (event) => {
    const flashcard = event.target.closest('[data-flashcard]');
    if (flashcard) {
      const flipped = flashcard.classList.toggle('is-flipped');
      flashcard.setAttribute('aria-pressed', String(flipped));
    }

    const answer = event.target.closest('[data-quiz] [data-correct]');
    if (!answer) return;

    const quiz = answer.closest('[data-quiz]');
    const feedback = quiz.querySelector('.quick-quiz__feedback');
    const correct = answer.dataset.correct === 'true';

    quiz.querySelectorAll('[data-correct]').forEach((choice) => {
      choice.classList.remove('is-correct', 'is-wrong');
      choice.setAttribute('aria-pressed', 'false');
    });

    answer.classList.add(correct ? 'is-correct' : 'is-wrong');
    answer.setAttribute('aria-pressed', 'true');
    feedback.classList.toggle('is-correct', correct);
    feedback.classList.toggle('is-wrong', !correct);
    feedback.textContent = answer.dataset.explain;
  });
}

function initializeInspectionDiagram() {
  const container = document.querySelector('#inspection-flow');
  const details = {
    acquisition: {
      label: 'Aquisição',
      title: 'Aquisição da imagem',
      text: 'Etapa inicial: obter a imagem que será analisada.',
    },
    image: {
      label: 'Lente + luz',
      title: 'Formação da imagem',
      text: 'O roteiro destaca lente e iluminação como elementos da formação da imagem.',
    },
    preprocessing: {
      label: 'Pré-processamento',
      title: 'Pré-processamento e localização',
      text: 'Etapa indicada antes da inspeção e do julgamento.',
    },
    inspection: {
      label: 'Inspeção / OK-NG',
      title: 'Inspeção e julgamento',
      text: 'A inspeção conduz ao resultado de julgamento OK/NG.',
    },
    communication: {
      label: 'Comunicação',
      title: 'Comunicação do resultado',
      text: 'O resultado da inspeção é comunicado ao processo.',
    },
  };

  if (!container) return;

  if (!window.GraphifyInit) {
    container.innerHTML =
      '<p class="graphify-fallback">Aquisição → Imagem → Localização → Inspeção → Comunicação</p>';
    return;
  }

  const nodes = Object.entries(details).map(([id, item]) => ({
    id,
    label: item.label,
  }));
  const edges = nodes.slice(0, -1).map((node, index) => ({
    from: node.id,
    to: nodes[index + 1].id,
  }));

  window.GraphifyInit.renderFlowDiagram('inspection-flow', nodes, edges, {
    width: 900,
    height: 245,
  });

  container.querySelectorAll('.graphify-node').forEach((node, index) => {
    const key = Object.keys(details)[index];
    const detail = details[key];
    node.dataset.step = key;
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'button');
    node.setAttribute('aria-label', `${detail.title}. ${detail.text}`);

    const selectStep = () => {
      container.querySelectorAll('.graphify-node').forEach((item) => {
        item.classList.toggle('is-selected', item === node);
      });
      const panel = document.querySelector('#process-detail');
      panel.querySelector('strong').textContent = detail.title;
      panel.querySelector('p').textContent = detail.text;
    };

    node.addEventListener('mouseenter', selectStep);
    node.addEventListener('focus', selectStep);
    node.addEventListener('click', selectStep);
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectStep();
      }
    });
  });
}
function toggleOverview() {
  const overlay = $('#overview');
  const open = overlay.classList.toggle('is-open');
  overlay.setAttribute('aria-hidden', String(!open));
  if (open) $('#overview-grid').querySelector('[aria-current=true]')?.focus();
}
async function fullscreen() {
  if (!document.fullscreenElement)
    await document.documentElement.requestFullscreen?.();
  else await document.exitFullscreen?.();
}
function buildOverview() {
  const grid = $('#overview-grid');
  let activePart = 0;
  slideMeta.forEach((meta) => {
    if (meta.part !== activePart) {
      activePart = meta.part;
      const heading = document.createElement('h3');
      heading.className = 'overview-part-heading';
      heading.dataset.part = String(activePart);
      heading.textContent = `Parte ${activePart} – ${partData[activePart].name}`;
      grid.append(heading);
    }
    const button = document.createElement('button');
    button.className = 'overview-item';
    button.dataset.slide = meta.slide;
    button.dataset.part = meta.part;
    button.setAttribute(
      'aria-label',
      `Ir para o slide ${meta.slide}: ${meta.title}`,
    );
    const miniature =
      meta.slide === 1
        ? '<div class="miniature cover-mini"><span class="miniature-num">01</span><strong>HIKROBOT</strong><small>VisionMaster + SCMVS</small></div>'
        : `<div class="miniature placeholder-mini"><span class="miniature-num">${String(meta.slide).padStart(2, '0')}</span><small>EM CONSTRUÇÃO</small></div>`;
    button.innerHTML = `${miniature}<span class="overview-label">${meta.title}</span>`;
    button.addEventListener('click', () => {
      setSlide(meta.slide);
      toggleOverview();
    });
    grid.append(button);
  });
}

function initializeFlashcardsAndQuizzesDuplicate() {
  document.addEventListener('click', (event) => {
    const flashcard = event.target.closest('[data-flashcard]');
    if (flashcard) {
      const flipped = flashcard.classList.toggle('is-flipped');
      flashcard.setAttribute('aria-pressed', String(flipped));
    }

    const answer = event.target.closest('[data-quiz] [data-correct]');
    if (!answer) return;

    const quiz = answer.closest('[data-quiz]');
    const feedback = quiz.querySelector('.quick-quiz__feedback');
    const correct = answer.dataset.correct === 'true';
    quiz.querySelectorAll('[data-correct]').forEach((choice) => {
      choice.classList.remove('is-correct', 'is-wrong');
      choice.setAttribute('aria-pressed', 'false');
    });
    answer.classList.add(correct ? 'is-correct' : 'is-wrong');
    answer.setAttribute('aria-pressed', 'true');
    feedback.classList.toggle('is-correct', correct);
    feedback.classList.toggle('is-wrong', !correct);
    feedback.textContent = answer.dataset.explain;
  });
}

function initializeInspectionDiagramDuplicate() {
  const container = document.querySelector('#inspection-flow');
  const details = {
    acquisition: {
      label: 'Aquisição',
      title: 'Aquisição da imagem',
      text: 'Etapa inicial da inspeção: obter a imagem que será analisada.',
    },
    image: {
      label: 'Lente + luz',
      title: 'Formação da imagem',
      text: 'O roteiro destaca lente e iluminação como elementos da formação da imagem.',
    },
    preprocessing: {
      label: 'Pré-processamento',
      title: 'Pré-processamento e localização',
      text: 'Etapa indicada no roteiro antes da inspeção e do julgamento.',
    },
    inspection: {
      label: 'Inspeção / OK-NG',
      title: 'Inspeção e julgamento',
      text: 'A inspeção conduz ao resultado de julgamento OK/NG.',
    },
    communication: {
      label: 'Comunicação',
      title: 'Comunicação do resultado',
      text: 'O resultado da inspeção é comunicado ao processo.',
    },
  };

  if (!container) return;

  if (!window.GraphifyInit) {
    container.innerHTML =
      '<p class="graphify-fallback">Aquisição → Imagem → Localização → Inspeção → Comunicação</p>';
    return;
  }

  const nodes = Object.entries(details).map(([id, item]) => ({
    id,
    label: item.label,
  }));
  const edges = nodes.slice(0, -1).map((node, index) => ({
    from: node.id,
    to: nodes[index + 1].id,
  }));
  window.GraphifyInit.renderFlowDiagram('inspection-flow', nodes, edges, {
    width: 900,
    height: 245,
  });

  container.querySelectorAll('.graphify-node').forEach((node, index) => {
    const key = Object.keys(details)[index];
    const detail = details[key];
    node.dataset.step = key;
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'button');
    node.setAttribute('aria-label', `${detail.title}. ${detail.text}`);

    const selectStep = () => {
      container.querySelectorAll('.graphify-node').forEach((item) => {
        item.classList.toggle('is-selected', item === node);
      });
      const panel = document.querySelector('#process-detail');
      panel.querySelector('strong').textContent = detail.title;
      panel.querySelector('p').textContent = detail.text;
    };

    node.addEventListener('mouseenter', selectStep);
    node.addEventListener('focus', selectStep);
    node.addEventListener('click', selectStep);
  });
}

function openPartMenu() {
  const menu = $('#part-menu');
  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
}
function closePartMenu() {
  const menu = $('#part-menu');
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
}
function filterOverview(part) {
  $$('[data-part-filter]').forEach((button) =>
    button.classList.toggle('is-active', button.dataset.partFilter === part),
  );
  $$('.overview-item,.overview-part-heading').forEach((item) => {
    item.hidden = part !== 'all' && item.dataset.part !== part;
  });
}
document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'next') go(1);
  if (action === 'prev') go(-1);
  if (action === 'notes') toggleNotes();
  if (action === 'roteiro') abrirRoteiroAtual();
  if (action === 'overview') toggleOverview();
  if (action === 'fullscreen') fullscreen();
  if (action === 'parts-close') closePartMenu();
  const filter = event.target.closest('[data-part-filter]')?.dataset.partFilter;
  if (filter) filterOverview(filter);
  const jump = event.target.closest('[data-part-jump]')?.dataset.partJump;
  if (jump) {
    setSlide(partStarts[jump]);
    closePartMenu();
  }
});
document.addEventListener('keydown', (event) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  const key = event.key.toLowerCase();
  if (key === 'arrowright' || key === 'pagedown' || key === ' ') {
    event.preventDefault();
    go(1);
  } else if (key === 'arrowleft' || key === 'pageup') {
    event.preventDefault();
    go(-1);
  } else if (key === 'home') {
    event.preventDefault();
    setSlide(1);
  } else if (key === 'end') {
    event.preventDefault();
    setSlide(total);
  } else if (key === 'n') {
    toggleNotes();
  } else if (key === 'o') {
    toggleOverview();
  } else if (key === 'p') {
    openPartMenu();
  } else if (key === 'f') {
    fullscreen();
  } else if (key === 'escape') {
    if ($('#overview').classList.contains('is-open')) toggleOverview();
    closePartMenu();
    document.body.classList.remove('notes-open');
    document.querySelector('.roteiro-modal')?.remove();
  }
});
document.addEventListener('contextmenu', (event) => {
  if (event.target.closest('.slide')) {
    event.preventDefault();
    openPartMenu();
  }
});
document.addEventListener(
  'touchstart',
  (event) => {
    touchStartX = event.changedTouches[0].screenX;
  },
  { passive: true },
);
document.addEventListener(
  'touchend',
  (event) => {
    const distance = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(distance) > 55) go(distance < 0 ? 1 : -1);
  },
  { passive: true },
);
window.addEventListener('hashchange', () => {
  const match = location.hash.match(/slide-(\d+)/);
  if (match) setSlide(match[1], { updateHash: false });
});
initializeStudyInteractions();
initializeInspectionDiagram();
buildOverview();
const hash = location.hash.match(/slide-(\d+)/);
const saved = localStorage.getItem('hikrobot-slide');
setSlide(hash ? hash[1] : saved || 1, { updateHash: !hash });
