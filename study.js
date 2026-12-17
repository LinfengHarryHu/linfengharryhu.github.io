'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const stage = $('#stage'), reader = $('#reader');
const originalTitle = document.title;
const external = (url, label) => `<a target="_blank" rel="noopener noreferrer" href="${url}">${label}</a>`;
const repo = external('https://github.com/LinfengHarryHu/MaxEnt-DR', 'Data &amp; analysis ↗');
// Shelf order follows issue dates, including the January 2026 JACS issue.
const papers = {
  jacs: {
    spine: 'Kinesin',
    role: 'I used a maximum entropy model to study sequence variation in kinesins and compared the results with calculated stability and measured motor speeds.',
    year: 2026, topic: 'Kinesin directionality', short: 'JACS',
    title: 'What Determines the Directionality of Kinesins? Studying the Anomalous Directionality of Nonclaret Disjunctional Motor Mutants',
    authors: 'Ritaban Halder, Linfeng Hu, and Arieh Warshel',
    journal: 'Journal of the American Chemical Society', issue: '148 (1), 1926–1933',
    doi: '10.1021/jacs.5c19758'
  },
  pnas: {
    spine: 'Resistance',
    role: 'I co-designed the study and compared sequence-based estimates of evolutionary constraints with data on inhibitor binding and catalysis.',
    year: 2025, topic: 'Evolution of drug resistance', short: 'PNAS',
    title: 'Exploring evolutionary trajectories of drug resistance',
    authors: 'Linfeng Hu, Aoxuan Zhang, and Arieh Warshel',
    journal: 'Proceedings of the National Academy of Sciences', issue: '122 (45), e2517715122',
    doi: '10.1073/pnas.2517715122', resources: repo
  },
  gpr183: {
    spine: 'GPR183',
    role: 'I simulated changes in the receptor’s conformation, G protein binding and GDP release. I also visualized the results.',
    year: 2024, topic: 'GPR183 activation', short: 'J. Phys. Chem. B',
    title: 'Exploring the Activation Mechanism of the GPR183 Receptor',
    authors: 'Linfeng Hu, Ke An, Yue Zhang, and Chen Bai',
    journal: 'The Journal of Physical Chemistry B', issue: '128 (25), 6071–6081',
    doi: '10.1021/acs.jpcb.4c02812'
  },
  music: {
    spine: 'Chem. Ed.',
    role: 'I co-authored this article on teaching chemical bonding through musical chords.',
    year: 2024, topic: 'A teaching experiment', short: 'J. Chem. Educ.',
    title: 'Molecule Structure Pedagogy with the Objectivity of Music',
    authors: 'Jiechun Liang, Linfeng Hu, Shuqian Ye, Chenyang Yu, and Xi Zhu',
    journal: 'Journal of Chemical Education', issue: '101 (6), 2321–2330',
    doi: '10.1021/acs.jchemed.3c00648'
  },
  antibodies: {
    spine: 'Antibodies',
    role: 'I calculated protein–antibody binding energies and adapted Python and shell scripts for the analysis.',
    year: 2022, topic: 'Spike–antibody binding', short: 'AIMS Microbiology',
    title: 'A systematic study on the binding affinity of SARS-CoV-2 spike protein to antibodies',
    authors: 'Ke An, Xiaohong Zhu, Junfang Yan, Peiyi Xu, Linfeng Hu, and Chen Bai',
    journal: 'AIMS Microbiology', issue: '8 (4), 595–611',
    doi: '10.3934/microbiol.2022038'
  },
  perovskites: {
    spine: 'Perovskites',
    role: 'I reviewed the literature and retrieved and processed data from the Open Quantum Materials Database.',
    year: 2022, topic: 'AI for perovskites', short: 'Energy Mater.',
    title: 'Accelerating perovskite materials discovery and correlated energy applications through artificial intelligence',
    authors: 'Jiechun Liang, Tingting Wu, Ziwei Wang, Yunduo Yu, Linfeng Hu, Huamei Li, Xiaohong Zhang, Xi Zhu, and Yu Zhao',
    journal: 'Energy Materials', issue: '2 (3), 200016',
    doi: '10.20517/energymater.2022.14'
  },
  polymers: {
    spine: 'Polymers',
    role: 'I collected and prepared data for polymer selection and drafted the introduction and abstract.',
    year: 2021, topic: 'Low-dielectric polymers', short: 'Mater. Chem. Front.',
    title: 'Machine-learning-assisted low dielectric constant polymer discovery',
    authors: 'Jiechun Liang, Shangqian Xu, Linfeng Hu, Yu Zhao, and Xi Zhu',
    journal: 'Materials Chemistry Frontiers', issue: '5 (10), 3823–3829',
    doi: '10.1039/D0QM01093F'
  }
};
const byline = paper => paper.authors.replace('Linfeng Hu','<strong>Linfeng Hu</strong>');
const abstracts = {jacs:41414828, pnas:41187077, gpr183:38877985, antibodies:36694585};
const pages = {
  perspective: ['Research', 'How does theory travel across scales?', 'essay'],
  writing: ['Writing & Tools', 'Writing', 'pending'],
  tools: ['Writing & Tools', 'Tools', 'pending'],
  bio: ['About me', 'Harry Linfeng Hu', 'biography'],
  cv: ['Harry Linfeng Hu', 'Curriculum vitae', 'vita'],
  contact: ['Contact', 'Harry Linfeng Hu', 'contact-card']
};
// Measured bounds in the 1536 × 1024 binding atlas. The fourth texture has
// a slightly warmer varnish. Heights vary independently of the texture.
const bindings = [
  [20,7,211,1010,100],[242,7,204,1010,96],[455,7,203,1010,97],
  [668,7,205,1010,95],[883,7,203,1010,99],[1096,7,204,1010,96],
  [1311,7,208,1010,98]
];
const ordered = Object.entries(papers).sort((a,b)=>b[1].year-a[1].year);
const catalogue = {};
const stacks = $('#bindings');
ordered.forEach(([key,paper],i) => {
  const {year,topic,short,spine,title,journal,issue,doi,resources,role} = paper;
  const [x,y,w,h,height] = bindings[i % bindings.length];
  const book = document.createElement('a');
  book.className = `volume binding ${key}`;
  book.href = '#publications/'+key;
  book.setAttribute('aria-label',`${year} · ${title}`);
  book.style.setProperty('--texture-size',`${153600/w}% ${102400/h}%`);
  book.style.setProperty('--texture-pos',`${100*x/(1536-w)}% ${100*y/(1024-h)}%`);
  book.style.height = height+'%';
  book.innerHTML = `<span class="leather"><b>${spine}</b><time>${year}</time></span>`;
  stacks.append(book);
  catalogue[key] = `<time>${year}</time><span>${topic}<small>${short}</small></span>`;
  const abstract = abstracts[key] ? external('https://pubmed.ncbi.nlm.nih.gov/'+abstracts[key]+'/', 'PubMed ↗') : '';
  pages[key] = [short + ' · ' + year + (key==='music'?' · Exploratory teaching project':''), title, null, `<p>${byline(paper)}</p>
    <p><em>${journal}</em> ${issue} (${year})</p>
    <section class="contribution"><h3>${key==='music'?'My role · Co-author':'My contribution'}</h3><p>${role}</p></section>
    <footer>${external('https://doi.org/'+doi, 'DOI '+doi+' ↗')}${abstract}${resources || ''}</footer>`];
});
if (ordered.length>7) stacks.classList.add('extended');
const scenes = {
  study: {title:'Study'},
  research: {title:'Research', items:{perspective:'Read the essay →'}},
  publications: {title:'Publications', items:catalogue},
  work: {title:'Writing & Tools', items:{writing:'Writing<small>TBD</small>', tools:'Tools<small>TBD</small>'}},
  about: {title:'About', items:{bio:'Biography',cv:'CV',contact:'Contact'}}
};
const legacy = new Map([
  ['#work/mirror','#work/tools'],
  ['#research/resistance','#publications/pnas'],
  ['#research/kinesin','#publications/jacs'],
  ['#research/receptor','#publications/gpr183']
]);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let room = 'study', lastFocus = null, generation = 0;
const camera=makeStudy(stage,reduced,scenes);
const menu = $$('#chapters a');
function mark(name,light=true) {
  const index = menu.findIndex(link => link.hash === '#' + name);
  if (index < 0) return;
  $('#chapters').style.setProperty('--choice',index);
  menu.forEach((link,i) => link.classList.toggle('chosen',i === index));
  $$('.spot').forEach(link => link.classList.toggle('lit',light && link.hash === '#' + name));
}
for (const link of [...menu,...$$('.spot'),...$$('#quick a')]) {
  const choose = () => mark(link.hash.slice(1).split('/')[0]);
  const clear = () => $$('.spot').forEach(l => l.classList.remove('lit'));
  link.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')choose()});
  link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))choose()});
  link.addEventListener('pointerleave',clear);
  link.addEventListener('blur',clear);
}
for (const [list,other] of [[$('#choices'),'.volume'],[$('#world'),'#choices a']]) {
  for (const type of ['pointerover','pointerout','focusin','focusout']) {
    list.addEventListener(type,event=>{
      const link = event.target.closest('a');
      if (!link || (event.relatedTarget instanceof Node && link.contains(event.relatedTarget))) return;
      const twin = $(other+'[href="'+link.hash+'"]');
      const on = type==='pointerover' || type==='focusin';
      twin?.classList.toggle('lit',on);
      if (on && twin && ((twin.parentNode===stacks && stacks.scrollWidth>stacks.clientWidth) ||
        (twin.parentNode.id==='choices' && entries.scrollHeight>entries.clientHeight))) {
        twin.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
      }
    });
  }
}
const entries=$('#choices'), scrollButton=$('#collection button');
function catalogueScroll() {
  if(stage.dataset.room!=='publications') return;
  const remaining=entries.scrollHeight-entries.clientHeight;
  scrollButton.hidden=remaining<=2;
  const end=entries.scrollTop>=remaining-2;
  scrollButton.textContent=end?'Top ↑':'More ↓';
  scrollButton.setAttribute('aria-label',end?'Back to the first paper':'Show more papers');
}
scrollButton.addEventListener('click',()=>{
  const end=entries.scrollTop>=entries.scrollHeight-entries.clientHeight-2;
  entries.scrollTo({top:end?0:entries.scrollHeight,behavior:reduced.matches?'instant':'smooth'});
});
entries.addEventListener('scroll',catalogueScroll,{passive:true});
new ResizeObserver(catalogueScroll).observe(entries);
function drawNav(name) {
  const home = name === 'study';
  $('#cover').hidden = !home;
  $('#inside').hidden = home;
  stage.dataset.room = name;
  $$('.volume.lit').forEach(e=>e.classList.remove('lit'));
  if(home) return;
  const scene = scenes[name];
  $('#choices').scrollTop = 0;
  $('#chapter-title').textContent = name === 'research' ? pages.perspective[1] : scene.title;
  const years = Object.values(papers).map(p => p.year);
  $('#collection span').textContent = name === 'publications' ? years.length + ' papers · ' + Math.min(...years) + '–' + Math.max(...years) : '';
  $('#choices').innerHTML = Object.entries(scene.items).map(([key,label]) => `<a href="#${name}/${key}">${label}</a>`).join('');
  catalogueScroll();
  $$('.tabs a').forEach(a => {
    if (a.hash === '#'+name) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
}
// Use the same two-page PDF in the static folder and the self-contained edition.
let pdfURL;
function wirePDF() {
  const data = $('#cv-data');
  if (!data && location.protocol==='file:') {
    // Loose local files have distinct opaque origins. Save from the PDF viewer.
    $('article a[download]').remove();
    $('.pdf-links span').textContent='2 pages · Save from the PDF viewer';
  }
  if (!data) return;
  if (!pdfURL) {
    const bytes = Uint8Array.from(atob(data.textContent.trim()), c => c.charCodeAt(0));
    pdfURL = URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  }
  for (const link of $$('article a[data-cv]')) link.href = pdfURL;
}

// The same catalogue supplies the shelf and the seven complete web-CV citations.
function showCV(article) {
  wirePDF();
  const journals={jacs:'J. Am. Chem. Soc.',pnas:'Proc. Natl. Acad. Sci. U.S.A.',antibodies:'AIMS Microbiol.'};
  $('#cv-papers').innerHTML=ordered.map(([key,paper])=>{
    const journal=journals[key]||paper.short;
    const issue=paper.issue.replace(/\s*\([^)]+\)/,'');
    const title=paper.title.replace(/\.$/,'')+'.';
    return `<li>${byline(paper)}. ${external('https://doi.org/'+paper.doi,title)}
      <cite>${journal}</cite> ${paper.year}, ${issue}.</li>`;
  }).join('');
  const jump=$('#cv-jump'),headings=Array.from(article.querySelectorAll('h3'));
  jump.replaceChildren(new Option('Jump to…',''),new Option('Top of CV','top'),...headings.map((el,k)=>new Option(el.textContent,String(k))));
  function visit(v){
    if(!v)return;
    const h=v==='top'?$('#page-title'):headings[Number(v)];
    h.tabIndex=-1;
    h.focus({preventScroll:true});
    const top=v==='top'?0:h.getBoundingClientRect().top-article.getBoundingClientRect().top+article.scrollTop-6;
    article.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
    jump.value='';
  }
  jump.onchange=()=>visit(jump.value);
  $('#cv-start').onclick=()=>visit('top');
}

async function copyAddress() {
  const link = $('.mail a'), status = $('#copy-status');
  try {
    await navigator.clipboard.writeText(link.textContent);
    status.textContent = 'Email copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(link);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected. Use your device’s Copy command.';
  }
}

function spineFrames(book) {
  const a=book.getBoundingClientRect(),b=reader.getBoundingClientRect();
  const x=a.left+a.width/2-b.left-b.width/2, y=a.top+a.height/2-b.top-b.height/2;
  const h=Math.min(1,a.height/b.height);
  return [
    {transform:`translate(${x}px,${y}px) scale(${a.width/b.width},${h})`,opacity:0},
    {transform:`translate(${x*.74}px,${y*.8}px) scale(.32,${Math.max(.64,h)})`,opacity:.83,offset:.35},
    {transform:'translate(0,0) scale(1)',opacity:1}
  ];
}
function reveal(key,fromPage) {
  if(reduced.matches||!reader.animate)return;
  if(Object.hasOwn(papers,key)){
    const book=$('.binding.'+key);
    if(stacks.classList.contains('extended'))book.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    book.querySelector('.leather').animate([{transform:'none'},
      {transform:'translateY(-2.4%) scale(1.06)',offset:.48},{transform:'none'}],420);
    reader.animate(spineFrames(book),{duration:520,delay:62,fill:'backwards',easing:'cubic-bezier(.32,0,.2,1)'});
    return;
  }
  // The short motion carries the eye from the object to the reading surface.
  const target=key==='perspective'?$('.screen'):key==='writing'?$('.notebook'):key==='tools'?$('.tools'):$('.business');
  const b=target.getBoundingClientRect();
  const x=fromPage?0:(b.left+b.width/2-innerWidth*.5)*.31;
  const y=fromPage?14:(b.top+b.height/2-innerHeight*.5)*.36+16;
  reader.animate([{opacity:0,transform:`translate(${x}px,${y}px) perspective(1400px) rotateX(5deg) scale(.935)`},
    {opacity:1,transform:'none'}],{duration:fromPage?230:365,easing:'cubic-bezier(.16,.71,.23,1)'});
}
async function putAway(changed) {
  const key=reader.dataset.page;
  const book=!changed&&Object.hasOwn(papers,key)&&$('.binding.'+key);
  reader.classList.add('returning');
  const path=book?spineFrames(book):[
    {opacity:1,transform:'none'},
    {opacity:0,transform:'translateY(10px) scale(.973)'}
  ];
  const reverse=reader.animate(path,{duration:book?285:145,direction:book?'reverse':'normal',easing:book?'cubic-bezier(.37,0,.65,1)':'ease-in',fill:'forwards'});
  try{await reverse.finished}catch{ /* A newer route owns the reader. */ }
  reverse.cancel();
  reader.classList.remove('returning');
}
let disposeFigures;
function releaseFigures(){
  disposeFigures?.();
  disposeFigures=null;
}
reader.addEventListener('close',()=>{if(!reader.open)releaseFigures()});
function openPage(key,fromPage) {
  releaseFigures();
  $('#cv-jump').hidden=key!=='cv';
  $('#cv-jump').onchange=null;
  const [category,title,template,copy] = pages[key];
  if (!reader.open) lastFocus = document.activeElement;
  reader.dataset.page = key;
  const paper = Object.hasOwn(papers,key);
  reader.classList.toggle('paper',paper);
  const article = reader.querySelector('article');
  article.innerHTML = '<h2 id="page-title"></h2>';
  $('#reader-category').textContent = category;
  $('#page-title').textContent = title;
  if (template) article.append(document.getElementById(template).content.cloneNode(true));
  else article.insertAdjacentHTML('beforeend',copy);
  if (key==='cv') showCV(article);
  if (key==='contact') $('#copy-email').addEventListener('click',copyAddress);
  if (!reader.open) reader.showModal();
  if (key==='perspective') disposeFigures=mountFigures(article);
  reveal(key,fromPage);
  reader.scrollTop = article.scrollTop = 0;
  $('#reader form button').focus({preventScroll:true});
}
function leavePage() {
  if(!reader.open||reader.classList.contains('returning')) return;
  const previous=history.state?.previous;
  if(previous && previous.split('/')[0]==='#'+room) history.back();
  else location.replace('#'+room);
}
reader.addEventListener('cancel',e => {e.preventDefault();leavePage()});
reader.querySelector('form').addEventListener('submit',e => {e.preventDefault();leavePage()});
reader.addEventListener('click',e => {if(e.target===reader) leavePage()});
async function render(initial=false) {
  if (legacy.has(location.hash)) history.replaceState(history.state,'',legacy.get(location.hash));
  let [next,key] = location.hash.slice(1).split('/');
  if (!Object.hasOwn(scenes,next)) next='study';
  const token=++generation;
  const wasOpen = reader.open;
  const changed = next !== room;
  const valid = Object.hasOwn(scenes[next].items || {},key);
  if (wasOpen) {
    reader.getAnimations().forEach(animation=>animation.cancel());
    if((changed||!valid)&&!reduced.matches&&reader.animate){
      await putAway(changed);
      if(token!==generation)return;
    }
    releaseFigures();
    reader.close();
  }
  if (initial || changed || stage.classList.contains('moving')) {
    const prior=room;
    const move=camera.move(next,initial);
    if(move){
      $('#cover').inert=$('#inside').inert=true;
      await move;
    }
    if(token!==generation)return;
    $('#cover').inert=$('#inside').inert=false;
    room=next;
    drawNav(next);
    if(window.scrollY) window.scrollTo(0,0);
    mark(next==='study'?prior:next,false);
    if(!initial){
      const focus=next==='study'?$('#chapters .chosen'):next==='research'?$('.screen'):$('.return');
      focus.focus({preventScroll:true});
    }
  }
  if (wasOpen && !changed && lastFocus?.isConnected && lastFocus!==document.body) lastFocus.focus({preventScroll:true});
  else if (wasOpen && !changed) $('.return')?.focus({preventScroll:true});
  if(valid) openPage(key,wasOpen&&!changed);
  const pageName = valid ? (key === 'bio' ? pages.bio[0] : pages[key][1]) : scenes[next].title;
  document.title = next === 'study' ? originalTitle : pageName + ' · Harry Linfeng Hu';
  $('#announcement').textContent = valid ? pages[key][1] : scenes[next].title;
}
// Preserve native Back and Forward. A same-shelf close returns to the exact entry.
document.addEventListener('click',event=>{
  // A second tap on the scene completes a long move to the selected view.
  if(stage.classList.contains('moving')&&event.button===0&&stage.contains(event.target)){
    event.preventDefault();
    camera.finish();
    return;
  }
  const a=event.target.closest('a[href^="#"]');
  if (!a || event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  if(location.hash===a.hash) return;
  try { history.pushState({previous:location.hash || '#study'},'',a.hash); }
  catch { location.hash=a.hash; return; }
  render();
});
addEventListener('hashchange',() => render());
addEventListener('keydown',event => {
  if(reader.open) return;
  if(stage.classList.contains('moving')&&['Enter',' '].includes(event.key)){
    event.preventDefault();
    camera.finish();
    return;
  }
  if(event.key==='Escape' && (room!=='study'||stage.classList.contains('moving'))) {
    if(history.state?.previous==='#study') history.back();
    else location.hash='study';
    return;
  }
  if(stage.classList.contains('moving') || room!=='study' || !['ArrowDown','ArrowUp'].includes(event.key)) return;
  event.preventDefault();
  const i = menu.indexOf($('#chapters .chosen'));
  menu[(i+(event.key==='ArrowDown'?1:-1)+menu.length)%menu.length].focus({preventScroll:true});
});
render(true);
