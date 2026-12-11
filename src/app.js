import { questions } from './questions.js';
import { dimensions } from './weights.js';
import { people } from './people.js';
import { describe, isComplete, maximum, countdown } from './scoring.js';
import { freshDraft, loadDraft, saveDraft, clearDraft, history, saveReport, deleteReport, loadCollection, loadSound, saveSound } from './storage.js';
import { character, hero, personalStickers, sticker, quizObject, mysterySticker } from './art.js';
import { makePoster, posters } from './posters.js';

const main = document.getElementById('main');
const header = document.getElementById('header');
const footer = document.getElementById('footer');
const labels = ['启动方式','充电方式','隐藏技能','注意事项'];
const letters = 'ABCDEF';
const siteTitle = '年底了，你是什么人设？';
let draft = loadDraft();
let sound = loadSound();
let audioContext;
let timer, machineTimer, idleTimer, collectionTimer;
let revealedReport;
let yearClicks = 0;
let posterRequest = 0;

const soundIcon = () => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z"/>${sound ? '<path d="M15 8a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/>' : '<path d="m16 10 5 5m0-5-5 5"/>'}</svg>`;
const icon = (name, color, className) => sticker(name,color,className);
const startButton = (text='测测我的跨年人设！') => `<button class="button primary" type="button" data-action="start">${text}</button>`;
const collectionProgress = count => `${String(count).padStart(2,'0')} / ${people.length}`;

function frame(route, unlocked) {
  header.innerHTML = `<div class="shell head-inner">
    <a href="#/" class="brand" aria-label="NEW YEAR, SAME ME? 首页"><span class="brand-mark">${icon('star','#ffe34d')}</span><span>NEW YEAR,<br>SAME ME?</span></a>
    <nav class="head-nav" aria-label="主要导航">
      ${unlocked.size ? `<a href="#/collection"${route === 'collection' ? ' aria-current="page"' : ''}>我的跨年收藏</a>` : ''}
      <a href="#/history"${route === 'history' ? ' aria-current="page"' : ''}>历史报告</a>
      <button class="sound" type="button" data-action="sound" aria-label="${sound ? '关闭音效' : '开启音效'}" aria-pressed="${sound}">${soundIcon()}</button>
    </nav></div>`;
  footer.innerHTML = `<div class="shell footer-inner"><a href="#/" class="footer-brand">NEW YEAR, SAME ME?</a><span>2026 年度人格报告 · 2027 跨年特别版</span><a href="#/about">关于这个测试</a></div>`;
}

function typeCard(person) {
  return `<a class="type-card" href="#/collection/${person.id}">
    <div class="type-art grid" style="--accent:${person.color}">
    ${character(person.art)}${icon(personalStickers[person.number-1],'#fff8e7','type-sticker')}</div>
    <div class="type-caption"><h3>${person.name}</h3><span>${person.english}</span></div></a>`;
}

function home(unlocked) {
  main.className = 'home';
  main.innerHTML = `<section class="hero-wrap">
    <div class="shell hero-layout">
      <div class="hero-copy">
        <div class="edition"><span>2026 年度人格报告</span><span>2027 跨年特别版</span></div>
        <h1 class="display hero-title">NEW YEAR,<br><span>SAME ME?</span></h1>
        <h2 class="hero-chinese">年底了，你是什么人设？</h2>
        <p class="hero-intro">2026 都快过完了，是时候看看你究竟活成了什么样。<br class="desktop-only">12 道趣味题，解锁跨年人格、年度精神状态和 2027 开年宣言。</p>
        <div class="hero-actions">${startButton(draft ? '继续我的跨年测试' : undefined)}<p class="quiz-meta">${icon('bolt','#ffe34d')} 12 道题 <span>·</span> 约 2 分钟</p></div>
      </div>
      <div class="hero-board">
        <p class="board-label">THE YEAR-END CLUB</p>
        ${hero}
        <button class="year-ticket" type="button" data-action="year" aria-describedby="year-message">2026<span aria-hidden="true"></span></button>
        <span class="next-year" aria-hidden="true">’27!</span>
        ${icon('star','#b4f347','board-star')}
        <p id="year-message" class="year-message" aria-live="polite" hidden></p>
      </div>
    </div>
  </section>
  <div class="strip" aria-hidden="true"><div class="shell strip-inner"><span>GOODBYE, 2026</span>${icon('spark','#191919')}<span>HELLO, 2027</span>${icon('spark','#191919')}<span>NEW YEAR, SAME ME?</span>${icon('spark','#191919')}<span>GOODBYE, 2026</span></div></div>
  <section class="cast shell" aria-labelledby="cast-title"><div class="mystery-callout">
    <div><p class="eyebrow">WHO WILL YOU BE?</p><h2 id="cast-title">你会解锁哪个版本的自己？</h2><p>有些答案，要到故事最后才知道。</p>${unlocked.size ? '<a class="text-link" href="#/collection">查看我的跨年收藏</a>' : ''}</div>
    ${mysterySticker}</div>
  </section>
  <section class="countdown-zone" aria-labelledby="count-title"><div class="shell countdown-inner">
    <div><p class="eyebrow">THE FINAL COUNTDOWN</p><h2 id="count-title">距离 2027</h2></div><div class="clock-wrap" id="clock"></div>
  </div></section>`;
  updateClock();
  if (!countdown().expired) timer = setInterval(updateClock,1000);
}

function updateClock() {
  const clock = document.getElementById('clock');
  if (!clock) return;
  const {expired, values} = countdown();
  const heading = document.getElementById('count-title');
  if (expired) {
    heading.textContent = '跨年快乐';
    clock.innerHTML = '<strong class="display hello">HELLO, 2027!</strong>';
    clearInterval(timer);
    return;
  }
  const names = ['天','时','分','秒'];
  if (!clock.children.length) clock.innerHTML = names.map((label,index) => `<span class="clock-segment"><b id="clock-${index}"></b><span>${label}</span></span>`).join('');
  values.forEach((value,index) => { document.getElementById(`clock-${index}`).textContent = String(value).padStart(2,'0'); });
}

function quiz(focus = false) {
  main.className = 'interior quiz-page';
  const { index, answers } = draft;
  const item = questions[index];
  const phases = ['热身一下，先从你的 2026 说起。','剧本逐渐离谱，继续。','翻到纪念册的最后几页了。','马上零点，给明年的自己留句话。'];
  const progressArt = ['spark','tape','bubble','bolt','heart','cup','rainbow','star','flag','crown','planet','flower'];
  const count = answers.filter(answer => answer !== null).length;
  const optionMarkup = item.options.map((text, i) => `<label class="answer">
    <input type="radio" name="answer" value="${i}"${answers[index] === i ? ' checked' : ''}>
    <span class="answer-ui"><span class="answer-letter">${letters[i]}</span>${item.art ? `<span class="answer-art">${quizObject(item.art[i])}</span>` : ''}<span class="answer-text">${text}</span></span></label>`).join('');
  main.innerHTML = `<section class="shell quiz-shell">
    <div class="quiz-top"><a class="text-link" href="#/">回首页</a><span>${count} / ${questions.length} 已作答</span></div>
    <div class="progress-wrap"><div class="progress" role="progressbar" aria-label="当前题目" aria-valuemin="1" aria-valuemax="12" aria-valuenow="${index+1}">
    ${progressArt.map((name,i)=>`<span class="${i <= index ? 'inked' : ''}">${icon(name,i % 2 ? '#ff559a' : '#ffe34d')}</span>`).join('')}</div></div>
    <div class="quiz-paper">
      <div class="question-kicker"><span class="eyebrow">QUESTION ${String(index+1).padStart(2,'0')} / 12</span>${icon(progressArt[index],'#b4f347')}</div>
      <h1 id="question" tabindex="-1">${item.text}</h1>
      <p class="quiz-phase">${phases[Math.floor(index/3)]}</p>
      <div class="answers ${item.art ? 'answers-pictured' : ''}" role="radiogroup" aria-labelledby="question">${optionMarkup}</div>
      <p class="idle-note" id="idle-note" aria-live="polite"></p>
      <div class="quiz-actions"><button type="button" class="button outline" data-action="previous"${index === 0 ? ' disabled' : ''}>上一题</button>
      <button type="button" class="button primary" id="quiz-next" data-action="next"${answers[index] === null ? ' disabled' : ''}>${index === questions.length-1 ? '生成我的报告' : '下一题'}</button></div>
    </div>
    <p class="storage-note" role="status"></p>
  </section>`;
  clearTimeout(idleTimer);
  const reminders = ['年底了，不用连这个也想得那么认真。','没有标准答案，真的。','这不是期末考试。','你的 2027 不会因为这道题而改变。'];
  idleTimer = setTimeout(() => {
    const note = document.getElementById('idle-note');
    if (note) note.textContent = reminders[index % reminders.length];
  },18000);
  if (focus) document.getElementById('question').focus();
}

function loading() {
  main.className = 'interior loading-page';
  main.innerHTML = `<section class="shell loading-shell">
    <div class="loading-paper">
      <p class="eyebrow">YEAR-END REPORT IN PROGRESS</p>
      <div class="printer" aria-hidden="true"><div class="printed">2026 <span>2027</span></div><div class="printer-body">${icon('spark','#b4f347')}</div></div>
      <h1 id="print-status" role="status">正在回收你的2026……</h1>
      <button class="button outline" type="button" data-action="skip">跳过动画</button>
    </div>
  </section>`;
  const phrases = ['正在回收你的2026……','正在整理你今年的迷惑行为……','正在统计你的年度精神电量……','正在为你的2027写开场白……'];
  let stage = 0;
  machineTimer = setInterval(() => {
    const status = document.getElementById('print-status');
    stage += 1;
    if (stage === phrases.length) finish();
    else if (status) status.textContent = phrases[stage];
  },600);
}

function personArt(person) {
  return `<div class="identity-art grid" style="--accent:${person.color}">
    ${icon('rays','#fff8e7','art-rays')}${character(person.art)}${icon(personalStickers[person.number-1],'#fff8e7','identity-sticker')}
    <span class="art-caption">年度代表物品 · ${person.object}</span></div>`;
}

function identity(person, prefix, intro, extra='') {
  return `<section class="identity" style="--accent:${person.color}">
    <div class="identity-copy"><p class="eyebrow">${prefix}</p><h1>${person.name}</h1><p class="english-name display">${person.english}</p><p class="identity-intro">${intro}</p>${extra}</div>
    ${personArt(person)}</section>`;
}

function report(id, unlocked) {
  const entry = history().find(item => item.id === id);
  if (!entry) return missing('这份报告暂时找不到','可以在这个浏览器的历史报告里查看已保存的结果。');
  const model = describe(entry.answers);
  const { person, tags, badges, normalized, raw, ties } = model;
  const tieLabels = people.filter(candidate => unlocked.has(candidate.id) && ties.includes(candidate.id)).map(candidate => candidate.name);
  const hiddenTies = ties.length - tieLabels.length;
  if (hiddenTies) tieLabels.push(`${hiddenTies} 种神秘倾向`);
  model.tieSummary = tieLabels.join(' / ');
  const tieNote = ties.length ? `<p class="tie">并列倾向 · ${model.tieSummary}。这些倾向的匹配分数相同。</p>` : '';
  const justRevealed = revealedReport?.id === id;
  const newlyCollected = justRevealed && !revealedReport.previousCollection.has(person.id);
  const alreadyCollected = justRevealed && !newlyCollected;
  const fireworks = justRevealed ? `<div class="fireworks" aria-hidden="true">${Array.from({length:14},(_,i)=>`<span style="--i:${i};--confetti:${dimensions[i%6].color}"></span>`).join('')}</div>` : '';
  revealedReport = undefined;
  main.className = 'interior report-page';
  main.innerHTML = `<div class="shell report-shell">
    <div class="interior-top"><a class="text-link" href="#/history">历史报告</a><div class="report-meta"><span>2026 年度人格报告</span>${alreadyCollected ? '<span class="already-collected">已收藏</span>' : ''}</div></div>
    ${fireworks}${identity(person,'YOUR 2026 PERSONA',person.intro,`<div class="tag-row">${tags.map(tag=>`<span>${tag}</span>`).join('')}</div>${tieNote}`)}
    <div class="report-grid">
      <section class="report-panel"><p class="eyebrow">STATUS CHECK</p><h2>年度精神状态</h2><p class="mood">${person.mood}</p>
      <h3>2026 使用说明书</h3><dl class="manual">${person.manual.map((part,i)=>`<div><dt>${labels[i]}</dt><dd>${part}</dd></div>`).join('')}</dl></section>
      <section class="report-panel"><p class="eyebrow">PERSONAL STATS</p><h2>年度人格属性</h2><p>本次测试中的倾向值</p>
      <div class="bars">${dimensions.map((dimension,i)=>`<div class="bar-row"><span>${dimension.name}</span><b>${raw[i]} / ${maximum}</b><div class="bar-track" aria-hidden="true"><div style="--width:${100*normalized[i]}%;--accent:${dimension.color}"></div></div></div>`).join('')}</div></section>
    </div>
    <section class="report-panel sticker-panel"><p class="eyebrow">ACHIEVEMENT STICKERS</p><h2>年度成就贴纸</h2><div class="badge-grid">
      ${badges.map((badge,i)=>`<details class="badge" style="--accent:${dimensions[(i+person.number)%6].color}"><summary>${icon(badge.icon,'#fff8e7')}<span>${badge.name}</span></summary><p>${badge.text}</p></details>`).join('')}</div></section>
    <section class="declaration grid" style="--accent:${person.color}"><p class="eyebrow">HELLO, 2027!</p><h2>你的 2027 开年宣言</h2><blockquote>「${person.motto}」</blockquote><p>${person.wish}</p></section>
    <section class="share-panel" aria-labelledby="share-title"><div><h2 id="share-title">保存我的年度报告</h2><p>选一款海报，保存为高清 PNG。</p></div>
    <div class="poster-options">${Object.entries(posters).map(([key,value])=>`<button type="button" class="button outline" data-poster="${key}"><span>${value.name}</span><small>${value.label}</small></button>`).join('')}</div>
    <div class="end-actions"><button class="button primary" type="button" data-action="share">分享测试给朋友</button><a class="button outline" href="#/collection">查看我的跨年收藏</a><button class="button outline" type="button" data-action="restart">再测一次</button><a class="button outline" href="#/">返回首页</a></div>
    <p id="share-status" class="storage-note" role="status"></p></section>
    ${newlyCollected ? `<p id="collection-announcement" class="collection-announcement" role="status"></p>
    <aside class="collection-feedback" aria-labelledby="new-role-title" hidden>
      <div class="collection-feedback-heading"><h2 id="new-role-title">${icon('spark','#ffe34d')}新角色已收藏</h2><button class="collection-dismiss" type="button" data-action="dismiss-collection" aria-label="关闭收藏提示">×</button></div>
      <div class="collection-feedback-actions"><p>收藏进度 <strong class="display">${collectionProgress(unlocked.size)}</strong></p><a class="button outline compact" href="#/collection">查看收藏</a></div>
    </aside>` : ''}
    <dialog id="poster-dialog" aria-labelledby="poster-title"><div class="dialog-inner">
      <div class="dialog-head"><h2 id="poster-title">保存我的年度报告</h2><button class="button outline compact" data-action="close-poster" type="button">关闭</button></div>
      <div id="poster-content" aria-live="polite"></div></div></dialog>
  </div>`;
  main.querySelectorAll('[data-poster]').forEach(button => button.addEventListener('click',()=>preview(model,button.dataset.poster)));
  if (newlyCollected) {
    const feedback = main.querySelector('.collection-feedback');
    const announcement = document.getElementById('collection-announcement');
    collectionTimer = setTimeout(() => {
      feedback.hidden = false;
      announcement.textContent = `新角色已收藏，已收藏 ${unlocked.size} 种，共 ${people.length} 种。`;
    },1450);
  }
}

const spoilerStamp = `<svg class="spoiler-stamp" viewBox="0 0 300 48" aria-hidden="true"><g transform="translate(0 3) rotate(-2 150 21)"><path d="M6 5 L292 2 L298 36 L3 40 Z" fill="#ff559a" stroke="#191919" stroke-width="2"/><text x="150" y="29" font-size="23" font-weight="900" text-anchor="middle" fill="#191919">NO SPOILERS!</text></g></svg>`;

function collection(id, unlocked) {
  main.className = 'interior collection-page';
  if (id) {
    const person = people.find(item => item.id === id);
    main.innerHTML = `<div class="shell content-shell"><div class="interior-top"><a href="#/collection" class="text-link">返回收藏</a><span>已收藏</span></div>
      ${identity(person,'SECRET CLUB!',person.intro,`<div class="tag-row">${person.tags.map(tag=>`<span>${tag}</span>`).join('')}</div>`)}
      <section class="declaration grid" style="--accent:${person.color}"><p class="eyebrow">HELLO, 2027!</p><h2>开年宣言</h2><blockquote>「${person.motto}」</blockquote><p>${person.wish}</p></section>
      <div class="end-actions"><a href="#/collection" class="button outline">继续翻收藏</a><a href="#/" class="button outline">返回首页</a></div></div>`;
    return;
  }
  const unlockedCards = people.filter(person => unlocked.has(person.id)).map(typeCard).join('');
  const mysteryCard = `<div class="type-card locked-card"><div class="type-art grid mystery-art">${mysterySticker}</div>
    <div class="type-caption"><h3>未解锁</h3><span>神秘角色尚未登场</span></div></div>`;
  main.innerHTML = `<section class="shell content-shell">
    <div class="collection-cover">
      <div class="collection-heading"><p class="display secret-title">SECRET CLUB!</p><h1>我的跨年角色收藏</h1>${spoilerStamp}</div>
      <p class="collection-count" aria-label="已收藏 ${unlocked.size} 种，共 ${people.length} 种"><span class="display">${collectionProgress(unlocked.size)}</span><span>已收藏</span></p>
    </div>
    <div class="type-grid" aria-label="跨年角色收藏">${unlockedCards}${mysteryCard.repeat(people.length - unlocked.size)}</div>
  </section>`;
}

function archive() {
  main.className = 'interior archive-page';
  const entries = history();
  const format = new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium', timeStyle:'short'});
  main.innerHTML = `<section class="shell content-shell"><div class="section-head page-section-head"><div><p class="eyebrow">YOUR YEARBOOK ARCHIVE</p><h1>我的历史报告</h1><p>报告保存在当前浏览器。打开任意一份即可重新生成海报。</p></div>${startButton(draft ? '继续答题' : '开始测试')}</div>
  ${entries.length ? `<div class="archive-list">${entries.map(entry=>{
    const {person} = describe(entry.answers);
    return `<article class="archive-card" style="--accent:${person.color}"><div class="archive-art">${character(person.art)}</div><div class="archive-title"><h2>${person.name}</h2><time datetime="${new Date(entry.date).toISOString()}">${format.format(entry.date)}</time></div>
      <div class="archive-actions"><a class="button primary compact" href="#/r/${entry.id}">查看报告</a>
      <button class="button outline compact" type="button" data-delete="${entry.id}">删除</button></div></article>`;
  }).join('')}</div>` : '<div class="empty-state"><h2>还没有年度报告</h2><p>完成第一次测试，纪念册就会在这里多一页。</p></div>'}
  <p class="storage-note" role="status"></p></section>`;
  main.querySelectorAll('[data-delete]').forEach(button => button.addEventListener('click',() => {
    if (!window.confirm('删除这份年度报告？已保存到相册的海报仍可使用。')) return;
    const persisted = deleteReport(button.dataset.delete);
    archive();
    main.querySelector('h1').setAttribute('tabindex','-1');
    main.querySelector('h1').focus();
    if (!persisted) notice('当前浏览器无法写入本地存储，这次删除仅影响当前页面。');
  }));
}

function about() {
  main.className = 'interior';
  main.innerHTML = `<section class="shell content-shell about-shell"><p class="eyebrow">ABOUT THE YEARBOOK</p><h1>关于这个测试</h1>
  <div class="report-panel"><h2>2026 年末纪念册</h2><p>12 道固定问题把你的选择加到六个维度，再与 16 种原创人格的倾向匹配。相同答案得到相同结果，完全并列时会标注同分倾向。六维分数是本次答题的倾向值，仅供娱乐。</p>
  <h2>你的报告留在你的浏览器</h2><p>答题、计分和海报都在设备上处理。答题进度、历史报告和已获得的跨年角色保存在当前浏览器。你可以随时删除历史记录，已收藏的角色会继续保留。</p><h2>跨年以后也能玩</h2><p>倒计时以你设备的本地时间为准。到了 2027 年，测试依然开放。</p></div>
  <div class="end-actions">${startButton()}</div></section>`;
}

function missing(title,text) {
  main.className = 'interior';
  main.innerHTML = `<section class="shell content-shell"><h1>${title}</h1><p>${text}</p><div class="end-actions"><a class="button outline" href="#/">回到首页</a></div></section>`;
}

function notice(text) {
  const node = main.querySelector('.storage-note');
  if (node) node.textContent = text;
}

function persistDraft() {
  if (!saveDraft(draft)) notice('当前浏览器无法保存进度，刷新前请完成答题。');
}

function launch(restart=false) {
  if (restart || !draft) {
    draft = freshDraft();
    saveDraft(draft);
  }
  if (location.hash === '#/quiz') quiz(true);
  else location.hash = '#/quiz';
}

function finish() {
  if (!draft || !isComplete(draft.answers)) return;
  clearInterval(machineTimer);
  const id = draft.id;
  const previousCollection = loadCollection();
  saveReport(draft);
  clearDraft();
  draft = null;
  revealedReport = { id, previousCollection };
  playSound(660);
  location.hash = '#/r/'+id;
}

function route() {
  clearInterval(timer);
  clearInterval(machineTimer);
  clearTimeout(idleTimer);
  clearTimeout(collectionTimer);
  const dialog = document.getElementById('poster-dialog');
  if (dialog?.open) closePoster(dialog);
  let [page='', id] = location.hash.replace(/^#\/?/,'').split('/');
  const unlocked = loadCollection();
  if (page === 'people' || (page === 'collection' && (!unlocked.size || (id && !unlocked.has(id))))) {
    page = unlocked.size ? 'collection' : '';
    id = undefined;
    window.history.replaceState(null,'',page ? '#/collection' : '#/');
  }
  frame(page, unlocked);
  const suffix = { quiz:'正在答题', print:'生成年度报告', collection:'我的跨年收藏', history:'历史报告', r:'年度人格报告', about:'关于这个测试' }[page];
  document.title = suffix ? `${suffix} · ${siteTitle}` : `${siteTitle} · NEW YEAR, SAME ME?`;
  switch (page) {
    case 'quiz': if (draft) quiz(); else { launch(); return; } break;
    case 'print':
      if (draft && isComplete(draft.answers)) loading();
      else { location.replace('#/'); return; }
      break;
    case 'collection': collection(id,unlocked); break;
    case 'history': archive(); break;
    case 'r': report(id,unlocked); break;
    case 'about': about(); break;
    case '': home(unlocked); break;
    default: missing('纪念册里没有这一页','从首页重新翻起。');
  }
  window.scrollTo(0,0);
  if (window.location.hash) main.focus({preventScroll:true});
}

function playSound(frequency = 490) {
  if (!sound) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audioContext ??= new Audio();
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    const current = audioContext.currentTime;
    const tone = audioContext.createOscillator();
    const volume = audioContext.createGain();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(frequency,current);
    tone.frequency.setValueAtTime(frequency*1.12,current+.07);
    volume.gain.setValueAtTime(.055,current);
    volume.gain.exponentialRampToValueAtTime(.001,current+.13);
    tone.connect(volume).connect(audioContext.destination);
    tone.start(current);
    tone.stop(current+.15);
  } catch { /* The quiz stays usable when audio is unavailable. */ }
}

function testUrl() {
  const url = new URL(location.href);
  url.hash = '';
  url.search = '';
  return url.href;
}

async function share() {
  const url = testUrl();
  const status = document.getElementById('share-status');
  if (navigator.share) {
    try { await navigator.share({title:siteTitle, url}); return; }
    catch (error) { if (error.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    status.textContent = '测试链接已复制。';
  } catch {
    status.replaceChildren(document.createTextNode('复制这个链接发给朋友 '));
    const field = document.createElement('input');
    field.value = url;
    field.readOnly = true;
    field.setAttribute('aria-label','测试分享链接');
    status.append(field);
    field.select();
  }
}

function closePoster(dialog) {
  posterRequest += 1;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

async function preview(model,key) {
  const request = ++posterRequest;
  const dialog = document.getElementById('poster-dialog');
  const view = document.getElementById('poster-content');
  document.getElementById('poster-title').textContent = posters[key].name;
  view.textContent = '正在绘制你的高清海报……';
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open','');
  try {
    const url = testUrl();
    const link = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:' ? '' : url;
    const png = await makePoster(model,key,link);
    if (!dialog.open || !dialog.isConnected || request !== posterRequest) return;
    const img = new Image();
    img.src = png;
    img.alt = `${model.person.name}的${posters[key].name}，1080 × ${posters[key].height}`;
    const save = document.createElement('a');
    save.className = 'button primary';
    save.href = png;
    save.download = `new-year-same-me-${model.person.id}-${key}.png`;
    save.textContent = '保存 PNG';
    const hint = document.createElement('p');
    hint.textContent = '也可以长按下方大图保存到相册。';
    view.replaceChildren(save,hint,img);
  } catch {
    if (dialog.open && dialog.isConnected && request === posterRequest) {
      view.textContent = '这次没有生成海报。关掉预览后可以再试一次。';
    }
  }
}

document.addEventListener('change', event => {
  if (!event.target.matches('input[name="answer"]') || !draft) return;
  draft.answers[draft.index] = Number(event.target.value);
  persistDraft();
  document.querySelector('.quiz-top span').textContent = `${draft.answers.filter(answer=>answer!==null).length} / 12 已作答`;
  document.getElementById('quiz-next').disabled = false;
  playSound();
});

document.addEventListener('click', event => {
  const btn = event.target.closest('[data-action]');
  if (!btn || btn.disabled) return;
  const action = btn.dataset.action;
  if (action === 'start') launch();
  if (action === 'restart') {
    if (!draft || window.confirm('重新开始会替换尚未完成的答题进度。继续？')) launch(true);
  }
  if (action === 'previous' && draft?.index > 0) {
    draft.index -= 1;
    quiz(true);
    persistDraft();
  }
  if (action === 'next' && draft && draft.answers[draft.index] !== null) {
    if (draft.index === questions.length-1 && isComplete(draft.answers)) location.hash = '#/print';
    else {
      draft.index += 1;
      quiz(true);
      persistDraft();
    }
  }
  if (action === 'skip') finish();
  if (action === 'share') void share();
  if (action === 'close-poster') closePoster(document.getElementById('poster-dialog'));
  if (action === 'dismiss-collection') {
    btn.closest('.collection-feedback').hidden = true;
    main.focus({preventScroll:true});
  }
  if (action === 'sound') {
    sound = !sound;
    saveSound(sound);
    btn.setAttribute('aria-label',sound ? '关闭音效' : '开启音效');
    btn.setAttribute('aria-pressed',String(sound));
    btn.innerHTML = soundIcon();
    playSound();
  }
  if (action === 'year') {
    const phrases = ['真的要结束了吗？','今年的任务清单：假装没看见。','2026 正在申请续费……','正在打包今年的混乱。'];
    const shift = 1 + Math.floor(Math.random()*3);
    yearClicks = (yearClicks+shift)%phrases.length;
    const message = document.getElementById('year-message');
    message.textContent = phrases[yearClicks];
    message.hidden = false;
    if (typeof btn.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      btn.animate([{rotate:'-12deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:320});
    }
  }
});

document.querySelector('.skip-link').addEventListener('click',event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange',route);
route();

