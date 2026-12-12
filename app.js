const projects = [
  {title:'Danadira · Digital Lending', category:'fintech', label:'FINTECH / LENDING', company:'ADIRA FINANCE', type:'lending', desc:'Digitizing the lending journey, from contracts to servicing.', tags:['Node.js','Fastify','Kafka','React Native'], context:'A Digital Lending Business (DLB) product digitizing the creation, management, and servicing of MPL & Auto loan contracts.', contribution:'Working across the Danadira frontend and backend, optimizing loan management integrated with Thought Machine core banking, and building Fastify microservices with event-driven communication through Kafka.', note:'BigQuery and Metabase integration supports business insights, while unit testing helps maintain service reliability.'},
  {title:'Fraud & Validation Engine', category:'fintech', label:'FINTECH / RISK MANAGEMENT', company:'MOLADIN', type:'fraud', desc:'A validation layer for more trustworthy business decisions.', tags:['Golang','Kafka','Credit Scoring'], context:'Business services needed reusable fraud checks, blacklist validation, and credit scoring across multiple business verticals.', contribution:'Built a Fraud Management System with scoring and punishment mapping, a Blacklist Engine for national IDs (NIK), phone numbers, emails, and tax IDs (NPWP), and a Validation Engine integrated with Sijitu and Pefindo.', note:'Developed Go microservices and technical documentation covering database design, service communication, and application flows.'},
  {title:'Healthcare Ecosystem', category:'platform', label:'PLATFORM / DIGITAL HEALTH', company:'GUE ECOSYSTEM', type:'health', desc:'Digital health experiences for every stage of life.', tags:['API Optimization','Commerce','Observability'], context:'Development and maintenance of GueSehat, Teman Bumil, and Teman Diabetes at Gue Ecosystem (Dexa Group).', contribution:'Developed in-app purchases, cashback, product management, shipping, homepage customization, and loyalty points. Worked with DevOps on query tuning, refactoring, benchmarking, and performance optimization.', note:'Reduced API service costs by 25%, as documented in my CV.'},
  {title:'Blockchain for Traceability', category:'research', label:'RESEARCH / WEB3', company:'IPB UNIVERSITY', type:'blockchain', desc:'Bringing transparency to agricultural equipment rentals with smart contracts.', tags:['Solidity','Hardhat','React','MongoDB'], context:'Thesis research into a blockchain-based transparency and traceability system for agricultural equipment rental services.', contribution:'Designed a factory-proxy smart contract architecture (EIP-1967) with an on-chain RPN rules engine so business policies can be updated without redeploying contracts. Built the prototype with Solidity, Express, MongoDB, React, and MetaMask.', note:'Validated the prototype through 17 black-box scenarios and a Slither static security audit across six core contracts.'},
  {title:'Plant Education Platform', category:'platform', label:'PLATFORM / EDUCATION', company:'ALPAKA · 2024', type:'plant', desc:'An end-to-end platform for plant education.', tags:['React.js','Golang','CMS'], context:'A freelance project with Alpaka to develop a plant education system.', contribution:'Built an end-to-end system using React.js for the CMS and Go for the API.', note:'In a separate training role with Alpaka, created modules and delivered a two-day Prometheus and Grafana monitoring program at the Ministry of Finance.'},
  {title:'Sentiment, Beyond the Words', category:'research', label:'RESEARCH / MACHINE LEARNING', company:'IPB UNIVERSITY', type:'sentiment', desc:'Understanding sentiment with a layer of sarcasm detection.', tags:['Random Forest','TF-IDF','NLP'], context:'Sentiment analysis research on Indonesian-language Twitter data about a national sporting event.', contribution:'Developed a model with a sarcasm detection layer, covering data crawling, manual labeling, preprocessing, slang normalization, stemming, TF-IDF feature extraction, and Random Forest classification.', note:'Evaluated accuracy, precision, recall, and F1-score against a baseline without the sarcasm layer. Evaluation scores are not included in the CV.'}
];
function artwork(type) {
  if(type==='lending') return '<div class="mini-window"><div class="mini-title">danadira<span>● Digital lending</span></div><div class="mini-line">LOAN LIFECYCLE<b>End-to-end ↗</b></div><div class="mini-chart">'+[25,45,37,65,53,80,72,100].map(n=>`<i style="height:${n}%"></i>`).join('')+'</div><div class="mini-line"><span>Origination</span><span>Contract</span><span>Servicing</span></div></div>';
  if(type==='fraud') return '<div class="shield-wrap"><span class="shield">◇</span><div><strong>Trust, by design.</strong><small>IDENTITY → VALIDATION → DECISION</small><div class="tags" style="margin-top:18px"><span>Blacklist</span><span>Scoring</span></div></div></div>';
  if(type==='health') return '<div class="preview-network"><span>GueSehat</span><b>＋</b><span>Teman<br>Bumil</span><b>＋</b><span>Teman<br>Diabetes</span></div><span class="research-caption">CONNECTED HEALTH EXPERIENCES</span>';
  if(type==='blockchain') return '<div class="research-visual"><div>⬡</div><i></i><div>⌘</div><i></i><div>✓</div></div><span class="research-caption">TRACEABLE. TRANSPARENT. UPGRADABLE.</span>';
  if(type==='plant') return '<div class="shield-wrap"><span class="shield">❋</span><div><strong>Room to grow.</strong><small>PLANT EDUCATION PLATFORM</small><div class="tags" style="margin-top:18px"><span>React CMS</span><span>Go API</span></div></div></div>';
  return '<div class="mini-window"><div class="mini-title">Beyond the words<span>NLP / RESEARCH</span></div><div class="mini-line">INPUT<b>Indonesian-language tweets</b></div><div class="mini-line">FEATURES<b>TF-IDF + sarcasm layer</b></div><div class="mini-line">CLASSIFIER<b>Random Forest ↗</b></div></div>';
}
const grid=document.querySelector('#projects');
let activeFilter='all';
let visibleProjects=[];
const search=document.querySelector('#project-query');
function renderProjects() {
  const query=search.value.trim().toLowerCase();
  visibleProjects=projects.map((p,i)=>({p,i})).filter(({p})=>(activeFilter==='all'||p.category===activeFilter)&&[p.title,p.company,p.desc,p.context,...p.tags].join(' ').toLowerCase().includes(query));
  grid.innerHTML=visibleProjects.map(({p,i})=>`<article class="project"><button class="project-open" data-project="${i}" aria-label="View details for ${p.title}"><div class="project-preview"><span class="preview-label">${p.label}</span><span class="preview-number">0${i+1} / 06</span>${artwork(p.type)}</div><div class="project-meta"><span>${p.company}</span><span>CASE STUDY</span></div><h3>${p.title}<span>↗</span></h3><p>${p.desc}</p><span class="case-study-action">View case study <span aria-hidden="true">↗</span></span></button><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></article>`).join('');
  if(!visibleProjects.length)grid.innerHTML='<div class="empty-projects"><span>↳</span><h3>No matching projects yet.</h3><p>Try another keyword or reset your filters to explore all six projects.</p><button class="button primary" id="reset-projects">Show all projects ↗</button></div>';
  document.querySelector('#filter-status').textContent=`${visibleProjects.length} of ${projects.length} projects`;
  document.querySelector('#clear-search').hidden=!search.value;
}
renderProjects();
search.addEventListener('input',renderProjects);
document.querySelector('#clear-search').addEventListener('click',()=>{search.value='';renderProjects();search.focus();});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  activeFilter=button.dataset.filter;
  renderProjects();
}));
const dialog=document.querySelector('#project-dialog');
let currentProject=0;
function showProject(index) {
  currentProject=index;
  const p=projects[index];
  document.querySelector('#dialog-content').innerHTML=`<span class="job-date">${p.label} · ${p.company}</span><h2 id="dialog-title">${p.title}</h2><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><h3>Context</h3><p>${p.context}</p><h3>My contribution</h3><p>${p.contribution}</p><h3>Results & notes</h3><p>${p.note}</p><p class="disclosure">Summary based on my CV. Card visuals are conceptual illustrations, not product screenshots.</p>`;
  const position=visibleProjects.findIndex(item=>item.i===index);
  document.querySelector('#project-position').textContent=`${position+1} / ${visibleProjects.length}`;
  document.querySelector('#previous-project').disabled=position===0;
  document.querySelector('#next-project').disabled=position===visibleProjects.length-1;
  dialog.scrollTop=0;
}
grid.addEventListener('click',event=>{
  if(event.target.closest('#reset-projects')){search.value='';document.querySelector('[data-filter="all"]').click();search.focus();return;}
  const button=event.target.closest('[data-project]');if(!button)return;
  showProject(Number(button.dataset.project));
  dialog.showModal();document.body.classList.add('modal-open');
});
function browseProject(direction){
  const position=visibleProjects.findIndex(item=>item.i===currentProject);
  const next=visibleProjects[position+direction];if(!next)return;
  showProject(next.i);
  const title=document.querySelector('#dialog-title');title.tabIndex=-1;title.focus();
}
document.querySelector('#previous-project').addEventListener('click',()=>browseProject(-1));
document.querySelector('#next-project').addEventListener('click',()=>browseProject(1));
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();});
dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
document.querySelectorAll('.timeline details').forEach(detail=>detail.addEventListener('toggle',()=>detail.querySelector('b').textContent=detail.open?'−':'+'));
document.querySelector('#copy-email').addEventListener('click',async()=>{
  const status=document.querySelector('#copy-status');
  try{await navigator.clipboard.writeText('hendrikusray@gmail.com');status.textContent='Email copied to clipboard.';}catch{status.textContent='Please copy this address: hendrikusray@gmail.com';}
});
document.querySelector('#year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{const active=a.hash===`#${entry.target.id}`;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));

// A conceptual walkthrough, independent of any production service.
const layers=[
  {id:'interface',title:'01 / Interface',description:'A person starts with an action. React, Next.js, or React Native turns that intent into a clear, responsive experience.',event:'The interface sends a request.'},
  {id:'api',title:'02 / API',description:'The API validates input and routes the request. Fastify, Express, and Go connect the product experience to business logic.',event:'The API validates and routes the request.'},
  {id:'services',title:'03 / Services',description:'Focused services handle business rules. Kafka connects asynchronous work so each service can process events independently.',event:'A service applies business rules and publishes an event.'},
  {id:'data',title:'04 / Data',description:'The system stores the result and makes it available for the next action. Databases and analytics support reliable records and useful insights.',event:'The result is stored. The request journey is complete.'}
];
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const flowButton=document.querySelector('#run-flow');
let flowTimer;
function selectLayer(index,walkthrough=false){
  const layer=layers[index];
  document.querySelectorAll('[data-layer]').forEach(button=>{const selected=button.dataset.layer===layer.id;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});
  document.querySelector('.system-art').dataset.active=layer.id;
  const detail=document.querySelector('#layer-detail');
  detail.innerHTML=`<span class="layer-kicker">${walkthrough?'REQUEST JOURNEY · '+(index+1)+' / 4':'ARCHITECTURE EXPLORER'}</span><h3>${layer.title}</h3><p>${layer.description}</p>${walkthrough?`<p class="flow-event">↳ ${layer.event}</p>`:''}`;
}
function stopFlow(){clearTimeout(flowTimer);flowButton.disabled=false;flowButton.innerHTML='Run a request <span>▶</span>';document.querySelector('.architecture').classList.remove('running');}
document.querySelectorAll('[data-layer]').forEach((button,index)=>button.addEventListener('click',()=>{stopFlow();selectLayer(index);}));
flowButton.addEventListener('click',()=>{
  stopFlow();flowButton.disabled=true;flowButton.textContent='Following the request…';document.querySelector('.architecture').classList.add('running');
  let index=0;
  function step(){selectLayer(index,true);if(index<layers.length-1){index++;flowTimer=setTimeout(step,1800);}else{stopFlow();flowButton.innerHTML='Replay request <span>↻</span>';}}
  step();
});

// Progress and reveal effects keep native scrolling and respect reduced motion.
const progress=document.querySelector('.reading-progress');
let scrollPending=false;
function updateProgress(){const height=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${height>0?Math.min(1,Math.max(0,scrollY/height)):0})`;scrollPending=false;}
addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateProgress);}},{passive:true});
addEventListener('resize',updateProgress);
new ResizeObserver(updateProgress).observe(document.body);
updateProgress();
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');revealObserver.unobserve(entry.target);}}),{threshold:0.08});
if(!motionPreference.matches)document.querySelectorAll('.section-heading,.about-grid,.stats,.tool-grid article,.education-grid,.contact').forEach(element=>{if(element.getBoundingClientRect().top>innerHeight){element.classList.add('reveal-pending');revealObserver.observe(element);}});
motionPreference.addEventListener('change',()=>{if(motionPreference.matches)document.querySelectorAll('.reveal-pending').forEach(element=>element.classList.remove('reveal-pending'));});
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
grid.addEventListener('pointermove',event=>{
  if(motionPreference.matches||!finePointer.matches)return;
  const preview=event.target.closest('.project-preview');if(!preview)return;
  const rect=preview.getBoundingClientRect();
  preview.style.setProperty('--pointer-x',`${event.clientX-rect.left}px`);
  preview.style.setProperty('--pointer-y',`${event.clientY-rect.top}px`);
});
