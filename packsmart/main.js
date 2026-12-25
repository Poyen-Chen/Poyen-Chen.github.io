import all from './data.js';
import EN from './en.js?v=2';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const motion = document.documentElement.classList.contains('motion');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const part = (p, a, b) => clamp((p - a) / (b - a));                       // 把整段進度切成一小段 0–1
const ease = t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2;
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- 語言：和作品集網站共用 localStorage 的 lang（en／zh） ---------- */
const root = document.documentElement;
let lang = root.dataset.default; try { const saved = localStorage.getItem('lang'); if (saved === 'en' || saved === 'zh') lang = saved; } catch { /* 不能存取時用預設語言 */ }
let data, ui;
const UI = {
  zh: { kind: { weather: '天氣', trip: '這趟安排', personal: '你的設定', destination: '目的地' }, sum: (a, b, c) => `共推薦 ${a} 件，其中 ${b} 件是為這趟調整的。先看 ${c} 件：`,
    verdict: { banned: '禁止', permit: '需要許可', review: '要先確認', declare: '需要申報', carryOnOnly: '限隨身', checkedOnly: '限託運', limited: '有限量' }, none: '沒有列出限制', noneText: 'PackSmart 的資料裡沒有這一關的規定。', leg: '・',
    facts: ['個國家與地區', '座城市', '種物品', '條規定'], title: 'PackSmart 旅行打包', button: ['EN', 'Switch to English', 'en'] },
  en: { kind: { weather: 'Weather', trip: 'Your plans', personal: 'Your settings', destination: 'Destination' }, sum: (a, b, c) => `${a} items suggested, ${b} of them tailored to this trip. Here are ${c}:`,
    verdict: { banned: 'Banned', permit: 'Permit needed', review: 'Check first', declare: 'Declare', carryOnOnly: 'Carry-on only', checkedOnly: 'Checked only', limited: 'Limited' }, none: 'None listed', noneText: 'PackSmart has no rule for this checkpoint.', leg: ', ',
    facts: ['countries and regions', 'cities', 'items', 'rules'], title: 'PackSmart: a packing list for this trip', button: ['繁中', '切換成繁體中文', 'zh-Hant'] },
};
const texts = $$('body *').filter(el => EN[el.innerHTML.trim()]).map(el => [el, el.innerHTML, EN[el.innerHTML.trim()]]);
const media = $$('img[src*="screen-"]').map(el => [el, 'src', el.getAttribute('src')]);
const ALT = ['Packmon, a small mint-green slime sitting in a suitcase', 'Creating a trip: choose from nine countries and regions, then the dates', 'Packing: five of seventeen items are in the suitcase', 'The packing screen in dark mode', 'Travel map: Tokyo twice, Seoul and Da Nang once each', 'Chat with Packmon: suggests a light jacket, hand warmers and folding hangers, and lists the power bank rules', 'The packing screen on the web', 'My trips on iPhone'];
const alts = $$('#mon, img[alt*="畫面"], img[alt^="足跡地圖"], img[alt^="深色模式"]').map((el, n) => [el, el.alt, ALT[n]]);

/* ---------- 內容 ---------- */
let scene = 0, item = 1;
function showScene(n) {
  scene = n;
  const s = data.scenes[n];
  $$('#tabs button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  $('#sum').textContent = ui.sum(s.total, s.tuned, s.items.length);
  $('#goods').innerHTML = s.items.map((i, k) => `<li style="--n:${k}"><img src="assets/items/${esc(i.id)}.webp" alt=""><span class="k ${esc(i.kind)}">${ui.kind[i.kind]}</span><b>${esc(i.name)}${i.qty > 1 ? ` ×${i.qty}` : ''}</b><p>${esc(i.reason)}</p></li>`).join('');
}
function showCheck(n) {
  item = n;
  $$('#chips button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  $('#legs').innerHTML = data.checks[n].legs.map(l => {
    const word = ui.verdict[l.status] || ui.none, tone = !l.status ? 'free' : ['banned', 'permit'].includes(l.status) ? 'stop' : 'ask';
    return `<li><small>${esc(l.way)}${ui.leg}${esc(l.gate)}</small><strong class="${tone}">${word}</strong>${l.text ? `<p>${esc(l.text)}</p><a href="${esc(l.url)}">${esc(l.source)}</a>` : `<p>${ui.noneText}</p>`}</li>`;
  }).join('');
}

function applyLang() {
  data = all[lang]; ui = UI[lang]; const en = lang === 'en';
  root.lang = en ? 'en' : 'zh-Hant'; document.title = ui.title;
  const film = $('[data-yt-en]'), id = en ? film.dataset.ytEn : film.dataset.ytZh;
  if (!film.src.includes(id)) { const next = film.cloneNode(); next.title = ui.title; next.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`; film.replaceWith(next); }   // 換掉整個 iframe，才不會多一筆瀏覽紀錄
  $('#yt').href = `https://youtube.com/shorts/${id}`;
  for (const [el, zh, text] of texts) el.innerHTML = en ? text : zh;
  for (const [el, key, zh] of media) { const next = en ? zh.replace(/(\.\w+)$/, '-en$1') : zh; if (el.getAttribute(key) !== next) el.setAttribute(key, next); }
  for (const [el, zh, text] of alts) el.alt = en ? text : zh;
  const b = $('#lang'); [b.textContent, b.ariaLabel, b.lang] = ui.button;
  $('#tabs').innerHTML = data.scenes.map(s => `<button type="button">${esc(s.title)}<small>${esc(s.note)}</small></button>`).join('');
  $$('#tabs button').forEach((b, n) => b.addEventListener('click', () => showScene(n)));
  $('#chips').innerHTML = data.checks.map(c => `<button type="button">${esc(c.q)}</button>`).join('');
  $$('#chips button').forEach((b, n) => b.addEventListener('click', () => showCheck(n)));
  $('#track').innerHTML = data.gates.map(g => `<article class="gate"><h3>${esc(g.name)}</h3><p>${esc(g.kind)}</p><div class="rs">${g.rules.map(r => `<div><b>${esc(r.title)}</b><p>${esc(r.text)}</p><a href="${esc(r.url)}">${esc(r.source)}</a></div>`).join('')}</div></article>`).join('');
  $('#facts').innerHTML = ['countries', 'cities', 'items', 'rules'].map((k, n) => [k, ui.facts[n]]).map(([k, t]) => `<div><b data-to="${data.facts[k]}">${data.facts[k]}</b>${t}</div>`).join('');
  showScene(scene); showCheck(item); redraw?.();
}
let redraw;
applyLang();
$('#lang').addEventListener('click', () => { lang = lang === 'en' ? 'zh' : 'en'; try { localStorage.setItem('lang', lang); } catch { /* 只影響這次瀏覽 */ } applyLang(); });

/* ---------- 開場的物品：[圖, 寬螢幕起點 x%, y%, 窄螢幕起點 x%, y%, 大小倍率, 角度] ---------- */
const ITEMS = [['passport', 11, 27, 11, 57, 1.15, -14], ['camera', 88, 26, 88, 58, 1.2, 12], ['walking-shoes', 9, 78, 14, 91, 1.35, -8], ['folding-umbrella', 91, 77, 87, 91, 1.2, 16],
  ['phone', 24, 58, 8, 68, .95, 10], ['sunglasses', 77, 57, 93, 69, 1, -10], ['tops', 20, 88, 31, 96, 1.1, 6], ['headphones', 80, 90, 69, 96, 1.05, -8],
  ['toothbrush', 7, 52, 7, 79, .95, -20], ['payment-card', 93, 51, 93, 80, .95, 14], ['socks', 25, 34, 27, 53, .9, 12], ['power-bank', 76, 35, 73, 53, .85, -12]];
$('#tray').innerHTML = '<div></div>'.repeat(12);
$('#items').innerHTML = ITEMS.map(([id], n) => `<div class="item"><img src="assets/items/${id}.webp" alt="" style="animation-delay:-${n * .7}s"></div>`).join('');

if (motion) {
  const hero = $('.hero'), stage = $('.stage'), bag = $('.bag'), mon = $('#mon'), intro = $('.intro'), done = $('.done'), count = $('#count');
  const items = $$('.item'), slots = $$('#tray div'), screens = $$('#glass img'), steps = $$('.steps article');
  const gates = $('.gates'), track = $('#track'), plane = $('#plane'), win = $('#window'), drift = $('.drift');
  let spans, facts;
  let geo;
  function measure() {
    spans = $$('.story span'); facts = $$('#facts b');
    const W = stage.clientWidth, H = stage.clientHeight, narrow = W < 820;
    const size = narrow ? clamp(W * .2, 60, 96) : clamp(Math.min(W * .105, H * .19), 84, 168);
    const left = (W - bag.offsetWidth) / 2, top = bag.offsetTop;            // offset* 不受 transform 影響
    const tray = $('#tray');
    geo = { W, H, narrow, size, slots: slots.map(s => ({ x: left + tray.offsetLeft + tray.clientLeft + s.offsetLeft - (s.offsetParent === tray ? 0 : tray.offsetLeft + tray.clientLeft) + s.offsetWidth / 2, y: top + s.offsetTop + s.offsetHeight / 2, w: s.offsetWidth })), bagTop: top,
      monW: mon.offsetWidth, monH: mon.offsetHeight, monBottom: mon.offsetTop + mon.offsetHeight, shift: Math.max(0, track.scrollWidth - innerWidth) };
    items.forEach(el => { el.style.width = el.style.height = `${size}px`; });
    draw();
  }
  const progress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  function draw() {
    const vh = innerHeight, p = progress(hero);
    if (hero.getBoundingClientRect().bottom > 0) {
      const out = part(p, .04, .2), rise = ease(part(p, .1, .32));
      intro.style.opacity = 1 - out; intro.style.transform = `translateY(${-50 * out}px)`; intro.style.visibility = out === 1 ? 'hidden' : '';
      bag.style.transform = `translate(-50%, ${mix(130, 0, rise)}%)`;
      // Packmon 縮小，坐到行李箱上緣。
      const target = clamp((geo.bagTop - (geo.narrow ? 150 : 84 + Math.min(geo.W * .07, geo.H * .084) * 1.35)) / geo.monH, .2, .62), k = mix(1, target, rise);
      mon.style.transform = `translateY(${mix(0, geo.bagTop + 14 - geo.monBottom, rise)}px) scale(${k})`;
      let landed = 0;
      items.forEach((el, n) => {
        const [, wx, wy, nx, ny, big, turn] = ITEMS[n], t = ease(part(p, .3 + n * .036, .44 + n * .036)), s = geo.slots[n];
        const x0 = geo.W * (geo.narrow ? nx : wx) / 100, y0 = geo.H * (geo.narrow ? ny : wy) / 100;
        const x = mix(x0, s.x, t), y = mix(y0, s.y, t) - Math.sin(t * Math.PI) * geo.H * .14, scale = mix(big, s.w * .82 / geo.size, t);
        el.style.transform = `translate(${x - geo.size / 2}px, ${y - geo.size / 2}px) rotate(${turn * (1 - t)}deg) scale(${scale})`;
        el.firstChild.style.animationPlayState = t > 0 ? 'paused' : '';
        if (t > .96) landed++;
      });
      count.textContent = landed;
      const end = part(p, .86, .93); done.style.opacity = end; done.style.transform = `translateY(${30 * (1 - end)}px)`;
    }
    spans.forEach(s => { s.style.opacity = mix(.2, 1, part(vh - s.getBoundingClientRect().top, vh * .18, vh * .46)); });
    // 手機畫面：下一張由下往上揭開。
    screens.forEach((img, n) => { if (!n) return; const r = steps[n].getBoundingClientRect(), t = ease(part(vh - r.top, vh * .35, vh * .8)); img.style.clipPath = `inset(${100 - t * 100}% 0 0 0)`; });
    const g = progress(gates); track.style.transform = `translateX(${-geo.shift * part(g, .06, .94)}px)`; plane.style.left = `calc(${g * 100}% - ${g * 40}px)`;
    const w = part(vh - win.getBoundingClientRect().top, 0, vh * .8); win.style.transform = `scale(${mix(.86, 1, ease(w))})`;
    const d = drift.parentElement.getBoundingClientRect(); drift.style.transform = geo.narrow ? '' : `translateY(${clamp((d.top + d.height / 2 - vh / 2) * .12, -70, 70)}px)`;
    const f = part(vh - facts[0].getBoundingClientRect().top, vh * .05, vh * .4); facts.forEach(b => { b.textContent = Math.round(b.dataset.to * (1 - (1 - f) ** 3)); });
  }
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } }, { passive: true });
  const resize = new ResizeObserver(measure); resize.observe(stage); resize.observe(track);
  // 鍵盤焦點移到畫面外的關卡時，捲到對應的位置。
  track.addEventListener('focusin', e => { const card = e.target.closest('.gate'); if (!card || !e.target.matches(':focus-visible')) return; const n = [...track.children].indexOf(card); scrollTo({ top: gates.offsetTop + (gates.offsetHeight - innerHeight) * mix(.06, .94, n / 3) }); });
  redraw = measure; measure();
}
