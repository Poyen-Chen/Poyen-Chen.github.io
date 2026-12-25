import data from './data.js?v=1';
import ZH from './zh.js?v=2';
import { pose, drawArm, drawHand, drawBody, drawPerson } from './hand.js?v=1';
const { gestures, matches } = data;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const motion = root.classList.contains('motion'), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), part = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2, mix = (a, b, t) => a + (b - a) * t;
const DARK = { body: '#6F64BE', bone: '#C9C2FF', joint: '#F6B93B', fill: '#2C2465' }, LIGHT = { body: '#8578E0', bone: '#4B3BC4', joint: '#F6B93B', fill: '#CBC4F8' };

/* ---------- 語言：和網站共用 localStorage 的 lang ---------- */
let lang = 'en'; try { if (localStorage.getItem('lang') === 'zh') lang = 'zh'; } catch { /* 用預設語言 */ }
const texts = $$('body *').filter(el => ZH[el.innerHTML.trim()]).map(el => [el, el.innerHTML, ZH[el.innerHTML.trim()]]);
const used = new Set(texts.map(t => t[1].trim())); for (const k of Object.keys(ZH)) if (!used.has(k)) console.warn('沒有對應的文字：', k);
const CASES = [['Nice to meet you#1', 'Nice to meet you'], ['four#2', 'four']];
const UI = { en: { title: document.title, button: ['繁中', '切換成繁體中文', 'zh-Hant'], made: 'Gesture made', said: w => `Clearly closest to one recording. It says “${w}.”`, unsure: 'Two recordings are almost equally close. It asks again.' },
  zh: { title: 'Signer：你的手勢，就是你的聲音', button: ['EN', 'Switch to English', 'en'], made: '比出的手勢', said: w => `明顯最像其中一個。它會說「${w}」。`, unsure: '有兩個幾乎一樣像，所以它會再問一次。' } };
let redraw;
function applyLang() {
  const zh = lang === 'zh', ui = UI[lang]; root.lang = zh ? 'zh-Hant' : 'en'; document.title = ui.title;
  for (const [el, en, text] of texts) el.innerHTML = zh ? text : en;
  const b = $('#lang'); [b.textContent, b.ariaLabel, b.lang] = ui.button;
  const film = $('[data-yt-en]'), id = !zh ? film.dataset.ytEn : film.dataset.ytZh;
  if (!film.src.includes(id)) { const next = film.cloneNode(); next.title = ui.title; next.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`; film.replaceWith(next); }   // 換掉整個 iframe，才不會多一筆瀏覽紀錄
  $('#yt').href = `https://youtube.com/shorts/${id}`;
  $('#cases').innerHTML = CASES.map(([id, word]) => { const m = matches[id]; return `<div><h3>${ui.made}<b lang="en">${word}</b></h3><ul class="bars">${m.top.map(([l, d], n) => `<li class="${m.said ? (n ? '' : 'hit') : n < 2 ? 'near' : ''}"><span lang="en">${l}</span><i style="width:${d / .5 * 100}%"></i><span>${d.toFixed(2)}</span></li>`).join('')}</ul><p class="verdict">${m.said ? ui.said(m.said) : ui.unsure}</p></div>`; }).join('');
  redraw?.();
}
applyLang();
$('#lang').addEventListener('click', () => { lang = lang === 'en' ? 'zh' : 'en'; try { localStorage.setItem('lang', lang); } catch { /* 只影響這次瀏覽 */ } applyLang(); });

/* ---------- 畫布 ---------- */
function fit(cv) { const d = Math.min(2, devicePixelRatio), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = w * d; cv.height = h * d; } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); return [c, w, h]; }
const LOOP = 2.4;                                                          // 秒：比一次加停頓
const phase = s => clamp((s % LOOP) / 1.9);
function drawGesture(cv, name, s) {
  const [c, w, h] = fit(cv); if (!w) return; const end = cv.closest('.end'), board = cv.id === 'play';
  const u = Math.min(h * .46, w * .38), x = w * (board ? (w < 700 ? .5 : .36) : .53);
  drawPerson(c, gestures[name], motion ? phase(s) : .45, x, h * .76, u, end ? LIGHT : DARK);
  if ('takes' in cv.dataset) { const n = motion ? (s / LOOP | 0) % 3 : 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(w - 26 - (2 - i) * 28, 34, 9, 0, 7); c.fillStyle = i <= n ? '#F6B93B' : '#4A4090'; c.fill(); } }
}
let current = 'Hello', since = 0;
$('#chips').innerHTML = Object.keys(gestures).map(g => `<button type="button" lang="en">${g[0].toUpperCase() + g.slice(1)}</button>`).join('');
const pick = name => { current = name; since = performance.now() / 1000; $('#word').textContent = `${name[0].toUpperCase() + name.slice(1)}.`; $$('#chips button').forEach((b, n) => b.setAttribute('aria-pressed', Object.keys(gestures)[n] === name)); drawGesture($('#play'), name, 0); };
$$('#chips button').forEach((b, n) => b.addEventListener('click', () => pick(Object.keys(gestures)[n])));
pick('Hello');
const canvases = [...$$('canvas[data-g]'), $('#play')], visible = new Set();
const paint = s => { for (const cv of visible) drawGesture(cv, cv.id === 'play' ? current : cv.dataset.g, cv.id === 'play' ? s - since : s); };
const seen = new IntersectionObserver(list => { for (const e of list) visible[e.isIntersecting ? 'add' : 'delete'](e.target); paint(performance.now() / 1000); }); canvases.forEach(c => seen.observe(c));
addEventListener('resize', () => paint(performance.now() / 1000));
if (motion) (function tick() { if (visible.size) paint(performance.now() / 1000); requestAnimationFrame(tick); })();

/* ---------- 開場：21 個點聚成一隻手，比出 Hello ---------- */
const hero = $('.hero'), stage = $('.stage'), intro = $('.intro'), say = $('#say');
// 每個點散落的起點（畫面比例），避開中間的文字。
const FROM = [[.12,.3],[.06,.55],[.2,.78],[.31,.93],[.09,.87],[.25,.56],[.17,.44],[.88,.28],[.95,.5],[.8,.62],[.91,.78],[.72,.92],[.84,.93],[.05,.16],[.96,.14],[.76,.46],[.03,.71],[.36,.7],[.65,.72],[.97,.66],[.5,.96]];
function drawHero(p, s) {
  const [c, W, H] = fit($('#hero')), small = W < 820, hands = gestures.Hello;
  const gather = part(p, .06, .34), play = part(p, .36, .7), move = ease(part(p, .7, .86));
  let u = Math.min(small ? W * .46 : W * .3, H * (small ? .27 : .34)) * mix(1, small ? .82 : .95, move), x = mix(W * .54, small ? W * .54 : W * .3, move), y = mix(H * .72, small ? H * .42 : H * .66, move);
  if (!motion) { u = Math.min(W * .4, H * .23); x = W * .54; y = H * .9; }          // 靜態版面：人像放在文字下方
  const show = motion ? ease(gather) : 1;
  c.globalAlpha = show; drawBody(c, x, y, u, LIGHT.body, u * .016, LIGHT.fill); c.globalAlpha = 1;
  const target = pose(hands[0], motion ? play : .45).map(q => [x + q[0] * u, y + q[1] * u]);
  const pts = target.map((q, n) => { const t = motion ? ease(part(gather, n * .018, .64 + n * .018)) : 1, f = FROM[n], fx = small ? (f[0] < .5 ? f[0] * .8 : 1 - (1 - f[0]) * .8) : f[0], fy = small ? .5 + f[1] * .48 : f[1];
    return [mix(fx * W + Math.sin(s * .8 + n) * 7, q[0], t), mix(fy * H + Math.cos(s * .7 + n * 2) * 7, q[1], t)]; });
  if (show > .6) { c.globalAlpha = (show - .6) / .4; drawArm(c, pose(hands[0], motion ? play : .45)[0], x, y, u, LIGHT.body, u * .016); c.globalAlpha = 1; }
  const loose = 1 - (motion ? part(gather, .6, 1) : 1);
  if (loose > 0) { c.fillStyle = '#F6B93B'; pts.forEach((q, n) => { c.beginPath(); c.arc(q[0], q[1], mix(u * .022, (small ? 7 : 11) + (n % 4) * (small ? 2.5 : 5), loose), 0, 7); c.fill(); }); }
  if (loose < 1) drawHand(c, pts, { bone: LIGHT.bone, joint: LIGHT.joint, width: u * .021, bones: 1 - loose });
}
if (motion) {
  const steps = $$('.steps article'), screens = $$('.tour .sticky .scr'), gates = $('.gates'), track = $('#track'), dot = $('#dot'), facts = $$('.facts b[data-to]');
  let spans, shift;
  const progress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  function draw() {
    const vh = innerHeight, p = progress(hero), out = part(p, .05, .2), t = ease(part(p, .74, .9)), small = innerWidth < 820;
    intro.style.opacity = 1 - out; intro.style.transform = `translateY(${-50 * out}px)`; intro.style.visibility = out === 1 ? 'hidden' : '';
    say.style.opacity = part(t, 0, .4); say.style.transform = small ? `translate(-50%, ${mix(60, 0, t)}%)` : `translateY(${mix(20, -46, t)}%)`;
    for (const e of spans) e.style.opacity = mix(.2, 1, part(vh - e.getBoundingClientRect().top, vh * .18, vh * .46));
    screens.forEach((el, n) => { if (n) el.style.clipPath = `inset(${100 - ease(part(vh - steps[n].getBoundingClientRect().top, vh * .35, vh * .8)) * 100}% 0 0 0)`; });
    const g = progress(gates); track.style.transform = `translateX(${-shift * part(g, .06, .94)}px)`; dot.style.left = `calc(${g * 100}% - ${g * 20}px)`;
    const f = part(vh - facts[0].getBoundingClientRect().top, vh * .05, vh * .4); for (const b of facts) b.textContent = Math.round(b.dataset.to * (1 - (1 - f) ** 3));
  }
  const measure = () => { spans = $$('.story span'); shift = Math.max(0, track.scrollWidth - innerWidth); draw(); };
  let queued; addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } }, { passive: true });
  const ro = new ResizeObserver(measure); ro.observe(stage); ro.observe(track); redraw = measure; measure();
  (function tick() { if (hero.getBoundingClientRect().bottom > 0) drawHero(progress(hero), performance.now() / 1000); requestAnimationFrame(tick); })();
} else { const still = () => drawHero(1, 0); still(); addEventListener('resize', still); }
