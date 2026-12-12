const projects = [
  {
    title: 'Danadira · Digital Lending',
    category: 'fintech',
    label: 'FINTECH / LENDING',
    company: 'ADIRA FINANCE',
    type: 'lending',
    desc: 'Digitizing the lending journey, from contracts to servicing.',
    tags: ['Node.js', 'Fastify', 'Kafka', 'React Native'],
    context: 'A Digital Lending Business (DLB) product digitizing the creation, management, and servicing of MPL & Auto loan contracts.',
    contribution: 'Working across the Danadira frontend and backend, optimizing loan management integrated with Thought Machine core banking, and building Fastify microservices with event-driven communication through Kafka.',
    note: 'BigQuery and Metabase integration supports business insights, while unit testing helps maintain service reliability.'
  },
  {
    title: 'Fraud & Validation Engine',
    category: 'fintech',
    label: 'FINTECH / RISK MANAGEMENT',
    company: 'MOLADIN',
    type: 'fraud',
    desc: 'A validation layer for more trustworthy business decisions.',
    tags: ['Golang', 'Kafka', 'Credit Scoring'],
    context: 'Business services needed reusable fraud checks, blacklist validation, and credit scoring across multiple business verticals.',
    contribution: 'Built a Fraud Management System with scoring and punishment mapping, a Blacklist Engine for national IDs (NIK), phone numbers, emails, and tax IDs (NPWP), and a Validation Engine integrated with Sijitu and Pefindo.',
    note: 'Developed Go microservices and technical documentation covering database design, service communication, and application flows.'
  },
  {
    title: 'Healthcare Ecosystem',
    category: 'platform',
    label: 'PLATFORM / DIGITAL HEALTH',
    company: 'GUE ECOSYSTEM',
    type: 'health',
    desc: 'Digital health experiences for every stage of life.',
    tags: ['API Optimization', 'Commerce', 'Observability'],
    context: 'Development and maintenance of GueSehat, Teman Bumil, and Teman Diabetes at Gue Ecosystem (Dexa Group).',
    contribution: 'Developed in-app purchases, cashback, product management, shipping, homepage customization, and loyalty points. Worked with DevOps on query tuning, refactoring, benchmarking, and performance optimization.',
    note: 'Reduced API service costs by 25%, as documented in my CV.'
  },
  {
    title: 'Blockchain for Traceability',
    category: 'research',
    label: 'RESEARCH / WEB3',
    company: 'IPB UNIVERSITY',
    type: 'blockchain',
    desc: 'Bringing transparency to agricultural equipment rentals with smart contracts.',
    tags: ['Solidity', 'Hardhat', 'React', 'MongoDB'],
    context: 'Thesis research into a blockchain-based transparency and traceability system for agricultural equipment rental services.',
    contribution: 'Designed a factory-proxy smart contract architecture (EIP-1967) with an on-chain RPN rules engine so business policies can be updated without redeploying contracts. Built the prototype with Solidity, Express, MongoDB, React, and MetaMask.',
    note: 'Validated the prototype through 17 black-box scenarios and a Slither static security audit across six core contracts.'
  },
  {
    title: 'Plant Education Platform',
    category: 'platform',
    label: 'PLATFORM / EDUCATION',
    company: 'ALPAKA · 2024',
    type: 'plant',
    desc: 'An end-to-end platform for plant education.',
    tags: ['React.js', 'Golang', 'CMS'],
    context: 'A freelance project with Alpaka to develop a plant education system.',
    contribution: 'Built an end-to-end system using React.js for the CMS and Go for the API.',
    note: 'In a separate training role with Alpaka, created modules and delivered a two-day Prometheus and Grafana monitoring program at the Ministry of Finance.'
  },
  {
    title: 'Sentiment, Beyond the Words',
    category: 'research',
    label: 'RESEARCH / MACHINE LEARNING',
    company: 'IPB UNIVERSITY',
    type: 'sentiment',
    desc: 'Understanding sentiment with a layer of sarcasm detection.',
    tags: ['Random Forest', 'TF-IDF', 'NLP'],
    context: 'Sentiment analysis research on Indonesian-language Twitter data about a national sporting event.',
    contribution: 'Developed a model with a sarcasm detection layer, covering data crawling, manual labeling, preprocessing, slang normalization, stemming, TF-IDF feature extraction, and Random Forest classification.',
    note: 'Evaluated accuracy, precision, recall, and F1-score against a baseline without the sarcasm layer. Evaluation scores are not included in the CV.'
  }
];

const skillSummaries = {
  'Next.js': 'Server-rendered React web applications with clean routing and fast load performance.',
  'React': 'Component-driven UI engineering across web apps, CMS dashboards, and Web3 prototypes.',
  'Vue.js': 'Reactive frontend interfaces built for maintainable product teams.',
  'React Native': 'Cross-platform mobile experiences for digital lending journeys at Adira Finance.',
  'JavaScript': 'Core language across fullstack web, mobile, and Node.js services.',
  'TypeScript': 'Type-safe frontend and backend codebases for safer refactoring at scale.',
  'Golang': 'High-throughput microservices for fraud detection, validation engines, and APIs.',
  'Node.js': 'Event-driven backend services powering digital lending and web platforms.',
  'Fastify': 'Low-overhead Node.js microservices integrated with Kafka and Thought Machine.',
  'Express': 'RESTful API backends for web platforms and blockchain prototypes.',
  'Python': 'Data processing, OCR/scoring integrations, and NLP machine learning pipelines.',
  'Flask': 'Lightweight Python APIs for ML models and internal service tooling.',
  'PHP': 'Production web backends and commerce integrations.',
  'Laravel': 'Structured MVC web applications and enterprise business workflows.',
  'Microservices': 'Decomposed domain services communicating reliably via REST and event streams.',
  'Kafka': 'Asynchronous event streaming connecting lending, fraud, and core banking services.',
  'RabbitMQ': 'Reliable message queuing for decoupled background processing.',
  'PostgreSQL': 'Relational data modeling, query tuning, and transactional integrity.',
  'MySQL': 'High-read relational databases optimized for commerce and healthcare APIs.',
  'MongoDB': 'Flexible document storage for metadata and blockchain off-chain indexing.',
  'BigQuery': 'Analytical data warehousing supporting business intelligence in lending.',
  'Unit Testing': 'Automated test coverage ensuring confidence across critical service releases.',
  'Git': 'Collaborative version control, code reviews, and structured release workflows.',
  'Swagger': 'Clear OpenAPI contracts for cross-team frontend and backend alignment.',
  'Prometheus': 'Metrics collection and alerting—also taught in a 2-day Ministry of Finance training.',
  'Grafana': 'Real-time operational dashboards for API latency, throughput, and system health.',
  'Metabase': 'Self-service business analytics connected to lending data pipelines.'
};

const scenarios = {
  lending: {
    name: 'Loan Flow',
    endpoint: 'POST /v1/loans/apply',
    layers: [
      {
        id: 'interface',
        title: '01 / Interface',
        description: 'Applicant submits an MPL or Auto loan request via React Native. Instant form validation turns user intent into a clean payload.',
        event: 'Mobile client dispatches signed loan application.',
        latency: '14ms'
      },
      {
        id: 'api',
        title: '02 / API',
        description: 'Fastify API authenticates the session, validates contract schemas, and routes the request to lending orchestration.',
        event: 'Fastify gateway validates payload & checks idempotency.',
        latency: '18ms'
      },
      {
        id: 'services',
        title: '03 / Services',
        description: 'Loan microservices apply business rules, sync with Thought Machine core banking, and publish events through Kafka.',
        event: 'Kafka publishes loan.created → Thought Machine synced.',
        latency: '36ms'
      },
      {
        id: 'data',
        title: '04 / Data',
        description: 'Contract state is persisted and streamed into BigQuery & Metabase so product teams track real-time servicing metrics.',
        event: '200 OK · Contract stored & analytics updated.',
        latency: '11ms'
      }
    ]
  },
  fraud: {
    name: 'Fraud Check',
    endpoint: 'POST /v1/risk/evaluate',
    layers: [
      {
        id: 'interface',
        title: '01 / Interface',
        description: 'Partner or internal operations submits applicant identity data (NIK, phone, email, NPWP) for real-time verification.',
        event: 'Verification request submitted from business vertical.',
        latency: '10ms'
      },
      {
        id: 'api',
        title: '02 / API',
        description: 'Golang API gateway normalizes identity fields and fans out concurrent validation checks with strict timeouts.',
        event: 'Go service routes request to risk pipeline.',
        latency: '12ms'
      },
      {
        id: 'services',
        title: '03 / Services',
        description: 'Blacklist Engine, Fraud Scoring, and Validation Engine cross-check Sijitu, Pefindo, and OCR signals via Kafka events.',
        event: 'Risk score computed · No blacklist hit detected.',
        latency: '29ms'
      },
      {
        id: 'data',
        title: '04 / Data',
        description: 'Audit trail and punishment mapping are recorded so downstream services receive a deterministic allow/review decision.',
        event: '200 OK · Risk decision persisted & returned.',
        latency: '8ms'
      }
    ]
  },
  health: {
    name: 'Health API',
    endpoint: 'GET /v2/health/catalog',
    layers: [
      {
        id: 'interface',
        title: '01 / Interface',
        description: 'Users across GueSehat, Teman Bumil, and Teman Diabetes browse personalized health content and commerce offers.',
        event: 'App requests personalized homepage & loyalty balance.',
        latency: '11ms'
      },
      {
        id: 'api',
        title: '02 / API',
        description: 'Optimized API layer serves lean payloads after query refactoring and benchmarking—helping cut API costs by 25%.',
        event: 'Cached & tuned API routes request efficiently.',
        latency: '15ms'
      },
      {
        id: 'services',
        title: '03 / Services',
        description: 'Commerce, cashback, shipping, and loyalty point services compose the response while emitting observability metrics.',
        event: 'Services assemble catalog + cashback rules.',
        latency: '22ms'
      },
      {
        id: 'data',
        title: '04 / Data',
        description: 'Indexed queries read cleanly from the database while Prometheus & Grafana monitor latency and cost efficiency.',
        event: '200 OK · Response delivered & metrics logged.',
        latency: '7ms'
      }
    ]
  }
};

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

/* ==========================================================================
   Toast Notification
   ========================================================================== */
const toastEl = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  toastEl.style.animation = 'none';
  void toastEl.offsetWidth;
  toastEl.style.animation = '';
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

/* ==========================================================================
   Live Jakarta Local Time (WIB / UTC+7)
   ========================================================================== */
const jakartaTimeEl = document.querySelector('#jakarta-time');
function updateJakartaTime() {
  if (!jakartaTimeEl) return;
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(new Date());
    jakartaTimeEl.textContent = `${formatted} WIB`;
  } catch {
    jakartaTimeEl.textContent = 'UTC+7';
  }
}
updateJakartaTime();
setInterval(updateJakartaTime, 1000);

/* ==========================================================================
   Projects Rendering, Filtering, Search & 3D Spotlight
   ========================================================================== */
function artwork(type) {
  if (type === 'lending') {
    return '<div class="mini-window"><div class="mini-title">danadira<span>● Digital lending</span></div><div class="mini-line">LOAN LIFECYCLE<b>End-to-end</b></div><div class="mini-chart">' + [25, 45, 37, 65, 53, 80, 72, 100].map(n => `<i style="height:${n}%"></i>`).join('') + '</div><div class="mini-line"><span>Origination</span><span>Contract</span><span>Servicing</span></div></div>';
  }
  if (type === 'fraud') {
    return '<div class="shield-wrap"><span class="shield">◇</span><div><strong>Trust, by design.</strong><small>IDENTITY → VALIDATION → DECISION</small><div class="tags" style="margin-top:18px"><span>Blacklist</span><span>Scoring</span></div></div></div>';
  }
  if (type === 'health') {
    return '<div class="preview-network"><span>GueSehat</span><b>＋</b><span>Teman<br>Bumil</span><b>＋</b><span>Teman<br>Diabetes</span></div><span class="research-caption">CONNECTED HEALTH EXPERIENCES</span>';
  }
  if (type === 'blockchain') {
    return '<div class="research-visual"><div>⬡</div><i></i><div>⌘</div><i></i><div>✓</div></div><span class="research-caption">TRACEABLE. TRANSPARENT. UPGRADABLE.</span>';
  }
  if (type === 'plant') {
    return '<div class="shield-wrap"><span class="shield">❋</span><div><strong>Room to grow.</strong><small>PLANT EDUCATION PLATFORM</small><div class="tags" style="margin-top:18px"><span>React CMS</span><span>Go API</span></div></div></div>';
  }
  return '<div class="mini-window"><div class="mini-title">Beyond the words<span>NLP / RESEARCH</span></div><div class="mini-line">INPUT<b>Indonesian-language tweets</b></div><div class="mini-line">FEATURES<b>TF-IDF + sarcasm layer</b></div><div class="mini-line">CLASSIFIER<b>Random Forest</b></div></div>';
}

const grid = document.querySelector('#projects');
const search = document.querySelector('#project-query');
let activeFilter = 'all';
let visibleProjects = [];

function renderProjects() {
  const query = search.value.trim().toLowerCase();
  visibleProjects = projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) =>
      (activeFilter === 'all' || p.category === activeFilter) &&
      [p.title, p.company, p.desc, p.context, p.contribution, p.note, ...p.tags].join(' ').toLowerCase().includes(query)
    );

  grid.innerHTML = visibleProjects.map(({ p, i }) => `
    <article class="project">
      <button type="button" class="project-open" data-project="${i}" aria-label="View details for ${p.title}">
        <div class="project-preview">
          <span class="preview-label">${p.label}</span>
          <span class="preview-number">0${i + 1} / 06</span>
          ${artwork(p.type)}
        </div>
        <div class="project-meta"><span>${p.company}</span><span>CASE STUDY</span></div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <span class="case-study-action">View case study</span>
      </button>
      <div class="tags">${p.tags.map(t => `<button type="button" class="tag-btn" data-tag="${t}">${t}</button>`).join('')}</div>
    </article>
  `).join('');

  if (!visibleProjects.length) {
    grid.innerHTML = `
      <div class="empty-projects">
        <span>↳</span>
        <h3>No matching projects yet.</h3>
        <p>Try another keyword or reset your filters to explore all six projects.</p>
        <button type="button" class="button primary" id="reset-projects">Show all projects</button>
      </div>
    `;
  }

  document.querySelector('#filter-status').textContent = `${visibleProjects.length} of ${projects.length} projects`;
  document.querySelector('#clear-search').hidden = !search.value;
}

function filterByKeyword(keyword, scrollToWork = true) {
  document.querySelectorAll('[data-filter]').forEach(b => {
    const isAll = b.dataset.filter === 'all';
    b.classList.toggle('active', isAll);
    b.setAttribute('aria-pressed', String(isAll));
  });
  activeFilter = 'all';
  search.value = keyword;
  renderProjects();
  if (scrollToWork) {
    document.querySelector('#work').scrollIntoView({ behavior: motionPreference.matches ? 'auto' : 'smooth' });
  }
  showToast(`Filtered projects by "${keyword}"`);
}

renderProjects();
search.addEventListener('input', renderProjects);
document.querySelector('#clear-search').addEventListener('click', () => {
  search.value = '';
  renderProjects();
  search.focus();
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    activeFilter = button.dataset.filter;
    renderProjects();
  });
});

/* ==========================================================================
   Project Case Study Modal (+ Keyboard Left/Right Navigation)
   ========================================================================== */
const dialog = document.querySelector('#project-dialog');
let currentProject = 0;

function showProject(index) {
  currentProject = index;
  const p = projects[index];
  document.querySelector('#dialog-content').innerHTML = `
    <span class="job-date">${p.label} · ${p.company}</span>
    <h2 id="dialog-title">${p.title}</h2>
    <div class="tags">${p.tags.map(t => `<button type="button" class="tag-btn" data-dialog-tag="${t}">${t}</button>`).join('')}</div>
    <h3>Context</h3>
    <p>${p.context}</p>
    <h3>My contribution</h3>
    <p>${p.contribution}</p>
    <h3>Results & notes</h3>
    <p>${p.note}</p>
    <p class="disclosure">Summary based on my CV. Card visuals are conceptual illustrations, not product screenshots.</p>
  `;
  const list = visibleProjects.some(item => item.i === index)
    ? visibleProjects
    : projects.map((proj, idx) => ({ p: proj, i: idx }));
  const position = list.findIndex(item => item.i === index);
  document.querySelector('#project-position').textContent = `${position + 1} / ${list.length}`;
  document.querySelector('#previous-project').disabled = position <= 0;
  document.querySelector('#next-project').disabled = position >= list.length - 1;
  dialog.scrollTop = 0;
}

function openProjectModal(index) {
  showProject(index);
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('modal-open');
}

grid.addEventListener('click', event => {
  if (event.target.closest('#reset-projects')) {
    search.value = '';
    document.querySelector('[data-filter="all"]').click();
    search.focus();
    return;
  }
  const tagBtn = event.target.closest('[data-tag]');
  if (tagBtn) {
    filterByKeyword(tagBtn.dataset.tag, false);
    return;
  }
  const button = event.target.closest('[data-project]');
  if (!button) return;
  openProjectModal(Number(button.dataset.project));
});

dialog.addEventListener('click', event => {
  const tagBtn = event.target.closest('[data-dialog-tag]');
  if (tagBtn) {
    dialog.close();
    filterByKeyword(tagBtn.dataset.dialogTag, true);
    return;
  }
  const r = dialog.getBoundingClientRect();
  if (
    event.target === dialog &&
    (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
  ) {
    dialog.close();
  }
});

function browseProject(direction) {
  const list = visibleProjects.some(item => item.i === currentProject)
    ? visibleProjects
    : projects.map((proj, idx) => ({ p: proj, i: idx }));
  const position = list.findIndex(item => item.i === currentProject);
  const next = list[position + direction];
  if (!next) return;
  showProject(next.i);
  const title = document.querySelector('#dialog-title');
  title.tabIndex = -1;
  title.focus();
}

document.querySelector('#previous-project').addEventListener('click', () => browseProject(-1));
document.querySelector('#next-project').addEventListener('click', () => browseProject(1));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    browseProject(-1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    browseProject(1);
  }
});

/* ==========================================================================
   Project Preview 3D Tilt & Pointer Spotlight
   ========================================================================== */
let activePreview = null;
grid.addEventListener('pointermove', event => {
  if (motionPreference.matches || !finePointer.matches) return;
  const preview = event.target.closest('.project-preview');
  if (activePreview && activePreview !== preview) {
    activePreview.style.transform = '';
  }
  activePreview = preview;
  if (!preview) return;
  const rect = preview.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  preview.style.setProperty('--pointer-x', `${x}px`);
  preview.style.setProperty('--pointer-y', `${y}px`);
  const rotateY = ((x / rect.width) - 0.5) * 6;
  const rotateX = ((y / rect.height) - 0.5) * -6;
  preview.style.transform = `perspective(850px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
});
grid.addEventListener('pointerleave', () => {
  if (activePreview) {
    activePreview.style.transform = '';
    activePreview = null;
  }
});

/* ==========================================================================
   Interactive Experience Timeline
   ========================================================================== */
const timelineDetails = [...document.querySelectorAll('.timeline details')];
const toggleTimelineBtn = document.querySelector('#toggle-timeline');

function syncTimelineButton() {
  if (!toggleTimelineBtn) return;
  const allOpen = timelineDetails.every(d => d.open);
  toggleTimelineBtn.textContent = allOpen ? 'Collapse all roles' : 'Expand all roles';
}

timelineDetails.forEach(detail => {
  detail.addEventListener('toggle', () => {
    detail.querySelector('b').textContent = detail.open ? '−' : '+';
    syncTimelineButton();
  });
});

if (toggleTimelineBtn) {
  toggleTimelineBtn.addEventListener('click', () => {
    const shouldOpen = !timelineDetails.every(d => d.open);
    timelineDetails.forEach(d => {
      d.open = shouldOpen;
      d.querySelector('b').textContent = shouldOpen ? '−' : '+';
    });
    syncTimelineButton();
  });
}

document.querySelectorAll('.timeline .tag-btn').forEach(btn => {
  btn.addEventListener('click', () => filterByKeyword(btn.dataset.skill, true));
});

/* ==========================================================================
   Interactive Toolkit & Skill Inspector
   ========================================================================== */
const skillPills = [...document.querySelectorAll('.skill-pill')];
const skillInspector = document.querySelector('#skill-inspector');
let activeSkill = null;

function inspectSkill(skill) {
  if (!skillInspector) return;
  if (activeSkill === skill) {
    activeSkill = null;
    skillPills.forEach(p => p.classList.remove('active'));
    skillInspector.hidden = true;
    return;
  }
  activeSkill = skill;
  skillPills.forEach(p => p.classList.toggle('active', p.dataset.skill === skill));

  const needle = skill.toLowerCase();
  const matchedProjects = projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => [p.title, p.context, p.contribution, p.note, ...p.tags].join(' ').toLowerCase().includes(needle));

  const summary = skillSummaries[skill] || 'Applied across production systems and engineering projects.';

  skillInspector.innerHTML = `
    <div class="skill-inspector-head">
      <h3><span>${skill}</span> · Where I’ve applied it</h3>
      <button type="button" class="skill-inspector-close" aria-label="Close skill inspector">Close ✕</button>
    </div>
    <p class="skill-inspector-note">${summary}</p>
    <div class="skill-inspector-body">
      ${matchedProjects.length
        ? matchedProjects.map(({ p, i }) => `
            <button type="button" class="skill-match-btn" data-open-project="${i}">
              <span>${p.title}</span>
              <small>${p.company}</small>
            </button>
          `).join('')
        : `<button type="button" class="skill-match-btn" data-jump-work="${skill}"><span>Explore related projects</span><small>WORK</small></button>`
      }
      ${matchedProjects.length
        ? `<button type="button" class="skill-match-btn" data-filter-work="${skill}"><span>Filter Work by ${skill}</span><small>⌕</small></button>`
        : ''
      }
    </div>
  `;
  skillInspector.hidden = false;
}

skillPills.forEach(pill => {
  pill.addEventListener('click', () => inspectSkill(pill.dataset.skill));
});

if (skillInspector) {
  skillInspector.addEventListener('click', event => {
    if (event.target.closest('.skill-inspector-close')) {
      activeSkill = null;
      skillPills.forEach(p => p.classList.remove('active'));
      skillInspector.hidden = true;
      return;
    }
    const openBtn = event.target.closest('[data-open-project]');
    if (openBtn) {
      openProjectModal(Number(openBtn.dataset.openProject));
      return;
    }
    const filterBtn = event.target.closest('[data-filter-work]');
    if (filterBtn) {
      filterByKeyword(filterBtn.dataset.filterWork, true);
      return;
    }
    const jumpBtn = event.target.closest('[data-jump-work]');
    if (jumpBtn) {
      document.querySelector('#work').scrollIntoView({ behavior: motionPreference.matches ? 'auto' : 'smooth' });
    }
  });
}

/* ==========================================================================
   About Interactive Stats (Animated Counter + Fullstack Spectrum Cycler)
   ========================================================================== */
const countNums = [...document.querySelectorAll('.count-num[data-count]')];
function animateCounter(el) {
  const target = Number(el.dataset.count);
  if (motionPreference.matches || !target) {
    el.textContent = String(target);
    return;
  }
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.max(1, Math.round(eased * target)));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsContainer = document.querySelector('.stats');
if (statsContainer && countNums.length) {
  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countNums.forEach(animateCounter);
        statObserver.disconnect();
      }
    });
  }, { threshold: 0.35 });
  statObserver.observe(statsContainer);
}

const e2eStat = document.querySelector('#e2e-stat');
const e2eCaption = document.querySelector('#e2e-caption');
const e2eModes = ['FRONTEND → BACKEND', 'MOBILE → MICROSERVICES', 'DESIGN → OBSERVABILITY'];
let e2eIndex = 0;
function cycleE2E() {
  e2eIndex = (e2eIndex + 1) % e2eModes.length;
  if (e2eCaption) e2eCaption.textContent = e2eModes[e2eIndex];
}
if (e2eStat) {
  e2eStat.addEventListener('click', cycleE2E);
  e2eStat.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      cycleE2E();
    }
  });
}

/* ==========================================================================
   Hero Live Architecture Simulator (Scenarios + Animated SVG Packet)
   ========================================================================== */
let activeScenarioKey = 'lending';
const flowButton = document.querySelector('#run-flow');
const systemArt = document.querySelector('.system-art');
const archWrap = document.querySelector('.architecture');
const simStatusEl = document.querySelector('#sim-status');
const telemetryBadgeEl = document.querySelector('#telemetry-badge');
const endpointEl = document.querySelector('#scenario-endpoint');
const packetEl = document.querySelector('#flow-packet');
const flowPaths = [
  document.querySelector('#path-1'),
  document.querySelector('#path-2'),
  document.querySelector('#path-3')
];
const nodeButtons = [...document.querySelectorAll('[data-layer]')];

let flowTimer;
let packetRaf;

function getCurrentLayers() {
  return scenarios[activeScenarioKey].layers;
}

function resetVisualPaths() {
  cancelAnimationFrame(packetRaf);
  flowPaths.forEach(p => {
    if (!p) return;
    p.classList.remove('active', 'visited');
  });
  nodeButtons.forEach(b => b.classList.remove('visited'));
  if (packetEl) packetEl.classList.remove('visible');
}

function animatePacketAlongPath(pathEl, duration = 700) {
  if (!pathEl || !packetEl || motionPreference.matches) return;
  cancelAnimationFrame(packetRaf);
  const totalLength = pathEl.getTotalLength();
  const start = performance.now();
  packetEl.classList.add('visible');

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const pt = pathEl.getPointAtLength(eased * totalLength);
    packetEl.setAttribute('cx', pt.x.toFixed(1));
    packetEl.setAttribute('cy', pt.y.toFixed(1));
    if (t < 1) {
      packetRaf = requestAnimationFrame(step);
    } else {
      packetEl.classList.remove('visible');
    }
  }
  packetRaf = requestAnimationFrame(step);
}

function selectLayer(index, walkthrough = false) {
  const layers = getCurrentLayers();
  const layer = layers[index];
  nodeButtons.forEach((button, idx) => {
    const selected = button.dataset.layer === layer.id;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    if (walkthrough) {
      button.classList.toggle('visited', idx < index);
    }
  });

  if (walkthrough) {
    flowPaths.forEach((path, idx) => {
      if (!path) return;
      path.classList.toggle('visited', idx < index - 1);
      path.classList.toggle('active', idx === index - 1);
    });
    if (index > 0 && flowPaths[index - 1]) {
      animatePacketAlongPath(flowPaths[index - 1], 750);
    }
  }

  systemArt.dataset.active = layer.id;
  if (telemetryBadgeEl) {
    telemetryBadgeEl.textContent = walkthrough ? `[ ${layer.latency} ]` : `[ ${layer.id.toUpperCase()} ]`;
  }

  const detail = document.querySelector('#layer-detail');
  detail.innerHTML = `
    <div class="layer-meta">
      <span class="layer-kicker">${walkthrough ? `${scenarios[activeScenarioKey].name.toUpperCase()} · STEP ${index + 1} / 4` : `${scenarios[activeScenarioKey].name.toUpperCase()} · EXPLORER`}</span>
      <span class="latency-pill">${layer.latency}</span>
    </div>
    <h3>${layer.title}</h3>
    <p>${layer.description}</p>
    ${walkthrough ? `<p class="flow-event">↳ ${layer.event}</p>` : ''}
  `;
}

function stopFlow(resetStatus = true) {
  clearTimeout(flowTimer);
  cancelAnimationFrame(packetRaf);
  if (packetEl) packetEl.classList.remove('visible');
  flowButton.disabled = false;
  flowButton.innerHTML = 'Run a request <span>▶</span>';
  archWrap.classList.remove('running');
  if (resetStatus && simStatusEl) {
    simStatusEl.textContent = 'SYSTEM THINKING';
  }
}

function runSimulation(scenarioKey = activeScenarioKey) {
  if (scenarioKey !== activeScenarioKey) {
    switchScenario(scenarioKey);
  }
  stopFlow(false);
  resetVisualPaths();
  flowButton.disabled = true;
  flowButton.textContent = 'Following the request…';
  archWrap.classList.add('running');
  if (simStatusEl) simStatusEl.textContent = 'PROCESSING…';

  const layers = getCurrentLayers();
  const totalMs = layers.reduce((sum, l) => sum + parseInt(l.latency, 10), 0);
  let index = 0;

  function step() {
    selectLayer(index, true);
    if (index < layers.length - 1) {
      index++;
      flowTimer = setTimeout(step, 1450);
    } else {
      flowTimer = setTimeout(() => {
        stopFlow(false);
        flowButton.innerHTML = 'Replay request <span>↻</span>';
        if (simStatusEl) simStatusEl.textContent = `200 OK · ${totalMs}ms`;
        if (telemetryBadgeEl) telemetryBadgeEl.textContent = `[ 200 OK · ${totalMs}ms ]`;
      }, 650);
    }
  }
  step();
}

function switchScenario(key) {
  if (!scenarios[key]) return;
  activeScenarioKey = key;
  stopFlow(true);
  resetVisualPaths();
  document.querySelectorAll('[data-scenario]').forEach(tab => {
    const isActive = tab.dataset.scenario === key;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
  if (endpointEl) endpointEl.textContent = scenarios[key].endpoint;
  selectLayer(0, false);
}

document.querySelectorAll('[data-scenario]').forEach(tab => {
  tab.addEventListener('click', () => switchScenario(tab.dataset.scenario));
});

nodeButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    stopFlow(true);
    resetVisualPaths();
    selectLayer(index, false);
  });
});

flowButton.addEventListener('click', () => runSimulation(activeScenarioKey));

// Subtle 3D tilt on Hero system-art canvas
if (systemArt) {
  systemArt.addEventListener('pointermove', event => {
    if (motionPreference.matches || !finePointer.matches) return;
    const rect = systemArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    systemArt.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  });
  systemArt.addEventListener('pointerleave', () => {
    systemArt.style.transform = '';
  });
}

/* ==========================================================================
   Magnetic CTA Buttons
   ========================================================================== */
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('pointermove', event => {
    if (motionPreference.matches || !finePointer.matches || btn.disabled) return;
    const rect = btn.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * 0.14;
    const dy = (event.clientY - rect.top - rect.height / 2) * 0.18;
    btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  btn.addEventListener('pointerleave', () => {
    btn.style.transform = '';
  });
});

/* ==========================================================================
   Copy Email with Toast
   ========================================================================== */
async function copyEmailAddress() {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('hendrikusray@gmail.com');
    if (status) status.textContent = 'Email copied to clipboard.';
    showToast('Copied hendrikusray@gmail.com');
  } catch {
    if (status) status.textContent = 'Please copy this address: hendrikusray@gmail.com';
    showToast('hendrikusray@gmail.com');
  }
}
document.querySelector('#copy-email').addEventListener('click', copyEmailAddress);
document.querySelector('#year').textContent = new Date().getFullYear();

/* ==========================================================================
   Command Palette (Cmd+K / Ctrl+K)
   ========================================================================== */
const cmdDialog = document.querySelector('#cmd-dialog');
const cmdTrigger = document.querySelector('#cmd-trigger');
const cmdInput = document.querySelector('#cmd-input');
const cmdList = document.querySelector('#cmd-list');
const cmdShortcut = document.querySelector('#cmd-shortcut');

if (cmdShortcut && !/Mac|iPhone|iPad/i.test(navigator.platform)) {
  cmdShortcut.textContent = 'Ctrl K';
}

function scrollToSection(selector) {
  const target = document.querySelector(selector);
  if (target) target.scrollIntoView({ behavior: motionPreference.matches ? 'auto' : 'smooth' });
}

const commands = [
  { title: 'Run Loan Flow Simulation', group: 'Action', icon: '▶', keywords: 'architecture simulator danadira request', run: () => { scrollToSection('#home'); setTimeout(() => runSimulation('lending'), 250); } },
  { title: 'Run Fraud Check Simulation', group: 'Action', icon: '▶', keywords: 'architecture simulator moladin risk', run: () => { scrollToSection('#home'); setTimeout(() => runSimulation('fraud'), 250); } },
  { title: 'Run Health API Simulation', group: 'Action', icon: '▶', keywords: 'architecture simulator gue ecosystem', run: () => { scrollToSection('#home'); setTimeout(() => runSimulation('health'), 250); } },
  { title: 'Copy Email Address', group: 'Contact', icon: '⧉', keywords: 'mail gmail hendrikusray', run: () => copyEmailAddress() },
  { title: 'Download CV (PDF)', group: 'Contact', icon: '↓', keywords: 'resume curriculum vitae', run: () => { const a = document.createElement('a'); a.href = 'assets/CV_Hendrikus_Adi_Purnama.pdf'; a.download = ''; a.click(); showToast('Downloading CV…'); } },
  { title: 'Open LinkedIn Profile', group: 'Contact', icon: 'in', keywords: 'social profile network', run: () => window.open('https://www.linkedin.com/in/hendrikusadi', '_blank', 'noopener,noreferrer') },
  { title: 'Chat on WhatsApp', group: 'Contact', icon: '✆', keywords: 'whatsapp wa phone chat +6285954581261', run: () => window.open('https://wa.me/6285954581261', '_blank', 'noopener,noreferrer') },
  { title: 'Jump to About', group: 'Section', icon: '#', keywords: 'bio stats experience years', run: () => scrollToSection('#about') },
  { title: 'Jump to Selected Work', group: 'Section', icon: '#', keywords: 'projects portfolio case studies', run: () => scrollToSection('#work') },
  { title: 'Jump to Experience', group: 'Section', icon: '#', keywords: 'career timeline jobs adira moladin', run: () => scrollToSection('#experience') },
  { title: 'Jump to Interactive Toolkit', group: 'Section', icon: '#', keywords: 'skills tech stack languages', run: () => scrollToSection('#toolkit') },
  { title: 'Jump to Contact', group: 'Section', icon: '#', keywords: 'email linkedin message', run: () => scrollToSection('#contact') },
  ...projects.map((p, i) => ({
    title: p.title,
    group: 'Case Study',
    icon: '◈',
    keywords: `${p.company} ${p.label} ${p.tags.join(' ')}`,
    run: () => openProjectModal(i)
  }))
];

let filteredCommands = commands;
let selectedCmdIndex = 0;

function renderCommands() {
  const q = cmdInput.value.trim().toLowerCase();
  filteredCommands = commands.filter(cmd =>
    `${cmd.title} ${cmd.group} ${cmd.keywords}`.toLowerCase().includes(q)
  );
  selectedCmdIndex = Math.min(selectedCmdIndex, Math.max(0, filteredCommands.length - 1));

  if (!filteredCommands.length) {
    cmdList.innerHTML = '<li class="cmd-empty">No matching commands. Try "Kafka", "Simulation", or "CV".</li>';
    return;
  }

  cmdList.innerHTML = filteredCommands.map((cmd, idx) => `
    <li role="presentation">
      <button type="button" class="cmd-item" role="option" data-cmd-index="${idx}" aria-selected="${idx === selectedCmdIndex}">
        <span class="cmd-item-left">
          <span class="cmd-item-icon" aria-hidden="true">${cmd.icon}</span>
          <span class="cmd-item-title">${cmd.title}</span>
        </span>
        <span class="cmd-item-group">${cmd.group}</span>
      </button>
    </li>
  `).join('');

  const activeEl = cmdList.querySelector('[aria-selected="true"]');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
}

function openCmdPalette() {
  if (!cmdDialog) return;
  cmdInput.value = '';
  selectedCmdIndex = 0;
  renderCommands();
  if (!cmdDialog.open) cmdDialog.showModal();
  document.body.classList.add('modal-open');
  cmdInput.focus();
}

function executeCommand(index) {
  const cmd = filteredCommands[index];
  if (!cmd) return;
  cmdDialog.close();
  cmd.run();
}

if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);
if (cmdDialog) {
  cmdDialog.querySelector('.cmd-close').addEventListener('click', () => cmdDialog.close());
  cmdDialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  cmdDialog.addEventListener('click', event => {
    const item = event.target.closest('[data-cmd-index]');
    if (item) {
      executeCommand(Number(item.dataset.cmdIndex));
      return;
    }
    const r = cmdDialog.getBoundingClientRect();
    if (
      event.target === cmdDialog &&
      (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
    ) {
      cmdDialog.close();
    }
  });
  cmdInput.addEventListener('input', () => {
    selectedCmdIndex = 0;
    renderCommands();
  });
  cmdInput.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filteredCommands.length) {
        selectedCmdIndex = (selectedCmdIndex + 1) % filteredCommands.length;
        renderCommands();
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filteredCommands.length) {
        selectedCmdIndex = (selectedCmdIndex - 1 + filteredCommands.length) % filteredCommands.length;
        renderCommands();
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      executeCommand(selectedCmdIndex);
    }
  });
}

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (cmdDialog.open) cmdDialog.close();
    else openCmdPalette();
  }
});

/* ==========================================================================
   Navigation Active Observer, Sticky Header, Reading Progress & Reveals
   ========================================================================== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('nav a').forEach(a => {
        const active = a.hash === `#${entry.target.id}`;
        a.classList.toggle('active', active);
        if (active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
  });
}, { rootMargin: '-15% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));

const header = document.querySelector('#site-header');
const progress = document.querySelector('.reading-progress');
let scrollPending = false;
function updateScrollUI() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0})`;
  if (header) header.classList.toggle('scrolled', scrollY > 36);
  scrollPending = false;
}
addEventListener('scroll', () => {
  if (!scrollPending) {
    scrollPending = true;
    requestAnimationFrame(updateScrollUI);
  }
}, { passive: true });
addEventListener('resize', updateScrollUI);
new ResizeObserver(updateScrollUI).observe(document.body);
updateScrollUI();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('reveal-pending');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

if (!motionPreference.matches) {
  document.querySelectorAll('.section-heading,.about-grid,.stats,.tool-grid article,.education-grid,.contact').forEach(element => {
    if (element.getBoundingClientRect().top > innerHeight) {
      element.classList.add('reveal-pending');
      revealObserver.observe(element);
    }
  });
}

motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) {
    document.querySelectorAll('.reveal-pending').forEach(element => element.classList.remove('reveal-pending'));
  }
});
