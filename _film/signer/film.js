// 每個場景：[開始秒, 結束秒, 底色, HTML, draw(場景內秒數, 查元素)]。所有動作都由秒數算出。手勢是實際錄下的資料。
import data from '../../signer/data.js';
import { pose, drawArm, drawBody, drawHand, drawPerson } from '../../signer/hand.js';
const A = '../../signer/assets/', G = data.gestures, en = location.hash.endsWith('en'), L = (e, z) => (en ? e : z);
const c01 = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, at = (t, s, d = .5) => c01((t - s) / d);
const out = t => 1 - (1 - t) ** 4, io = t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2, back = t => t >= 1 ? 1 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const rise = (el, t, s, e = 99) => { const i = out(at(t, s, .45)), o = io(at(t, e, .3)); el.style.opacity = i * (1 - o); el.style.transform = `translateY(${(1 - i) * 90 - o * 70}px)`; };
const pop = (el, t, s, origin = '0 100%') => { el.style.opacity = t > s ? 1 : 0; el.style.transformOrigin = origin; el.style.transform = `scale(${back(at(t, s, .45))})`; };
const DARK = { body: '#6F64BE', bone: '#C9C2FF', joint: '#F6B93B', fill: '#2C2465' }, LIGHT = { body: '#8578E0', bone: '#4B3BC4', joint: '#F6B93B', fill: '#CBC4F8' };
const ctx = cv => { if (cv.width !== 1080) { cv.width = 1080; cv.height = 1920; } const c = cv.getContext('2d'); c.clearRect(0, 0, 1080, 1920); return c; };
const T = (top, text, k = '', style = '') => `<p class="t ${k}" style="top:${top}px;${style}">${text}</p>`, win = (img, top) => `<div class="win" style="top:${top}px"><img src="${A}avatar-${img}.webp"></div>`;
const FROM = [[.12,.42],[.06,.55],[.2,.78],[.31,.93],[.09,.87],[.25,.56],[.17,.48],[.88,.42],[.95,.5],[.8,.62],[.91,.78],[.72,.92],[.84,.95],[.45,.42],[.7,.44],[.76,.5],[.03,.71],[.36,.7],[.65,.72],[.97,.66],[.5,.96]];
const SHOW = ['Yes', 'No', 'I love you', 'Goodbye'], TYPED = 'Good, thanks. You?';
const SCENES = [
  [0, 5, 'pale', T(210, L('You understand', '每一句話，')) + T(360, L('every word.', '你都聽得懂。')) + `<p class="b" style="left:80px;top:760px">How are you?</p><p class="b" style="left:330px;top:1000px">Want some coffee?</p><p class="b" style="left:120px;top:1240px">See you tomorrow!</p>`, (t, $, $$) => {
    rise($('.t'), t, .1); rise($$('.t')[1], t, .4); $$('.b').forEach((b, n) => pop(b, t, 1 + n * .75)); }],
  [5, 10, 'ink', T(210, L('But you can’t', '只是，')) + T(360, L('say it back.', '說不出口。')) + `<p class="b" style="left:80px;top:760px">How are you?</p><p class="b me" style="right:80px;top:1010px"></p>` + T(1300, L('So you type. They wait,<br>looking at a screen.', '只能打字，讓對方等著，<br>看一支手機。'), 's'), (t, $, $$) => {
    rise($('.t'), t, .1); rise($$('.t')[1], t, .4); pop($('.b'), t, 1); const me = $('.me'), n = c01(Math.floor((t - 2) / .16), 0, TYPED.length); pop(me, t, 1.7, '100% 100%'); me.textContent = TYPED.slice(0, n) + (t % .6 < .3 ? '|' : '\u2009'); rise($$('.t')[2], t, 2.6); }],
  [10, 16, 'lav', `<div class="hill"></div><canvas></canvas>` + T(190, L('Your gesture', '你的手勢，')) + T(340, L('is your voice.', '就是你的聲音。')) + T(520, 'Signer', 's', 'color:#4B3BC4;font-size:64px;font-weight:900'), (t, $, $$) => {
    const c = ctx($('canvas')), x = 630, y = 1350, u = 460, g = at(t, .9, 2), play = at(t, 3.1, 2.4), show = io(g), h = G.Hello[0], target = pose(h, play).map(p => [x + p[0] * u, y + p[1] * u]);
    c.globalAlpha = show; drawBody(c, x, y, u, LIGHT.body, 9, LIGHT.fill); if (g > .8) { c.globalAlpha = (g - .8) * 5; drawArm(c, pose(h, play)[0], x, y, u, LIGHT.body, 9); } c.globalAlpha = 1;
    const pts = target.map((q, n) => { const k = io(c01((g - n * .018) / .64)); return [mix(FROM[n][0] * 1080 + Math.sin(t * 1.6 + n) * 14, q[0], k), mix(FROM[n][1] * 1920 + Math.cos(t * 1.4 + n * 2) * 14, q[1], k)]; }), loose = 1 - c01((g - .6) / .4);
    if (loose > 0) { c.fillStyle = '#F6B93B'; pts.forEach((q, n) => { c.beginPath(); c.arc(...q, mix(11, 20 + n % 4 * 9, loose) * Math.min(1, back(at(t, n * .03, .4))), 0, 7); c.fill(); }); }
    if (loose < 1) drawHand(c, pts, { bone: LIGHT.bone, joint: LIGHT.joint, width: 11, bones: 1 - loose }); rise($('.t'), t, .1); rise($$('.t')[1], t, .4); rise($$('.t')[2], t, 1); }],
  [16, 24, 'pale', T(190, L('Record it', '自己的手勢，')) + T(340, L('three times.', '錄三次。')) + `<div class="box" style="top:640px;background:#1D1747"></div><canvas></canvas><p class="b" style="left:130px;top:690px;font-size:52px;padding:18px 34px">Hello</p><p class="n" style="top:1410px">0</p>` + T(1530, L('About thirty seconds.', '大約三十秒。'), 's', 'left:330px;width:670px'), (t, $, $$) => {
    rise($('.t'), t, .1); rise($$('.t')[1], t, .4); pop($('.b'), t, .9); const c = ctx($('canvas')), k = c01(Math.floor((t - .2) / 2), 0, 2), q = c01((t - .4 - k * 2) / 1.6); c.save(); c.beginPath(); c.roundRect(88, 648, 904, 704, 48); c.clip(); drawPerson(c, G.Hello, q, 580, 1140, 380, DARK); c.restore();
    const done = c01(Math.floor(t / 2), 0, 3), n = $('.n'), s = done ? 1 + .25 * (1 - at(t, done * 2, .3)) : 1; n.textContent = done; n.style.transformOrigin = '0 60%'; n.style.transform = `scale(${s})`; n.style.opacity = done ? 1 : .25; rise($$('.t')[2], t, 3); }],
  [24, 32, 'lav', `<canvas></canvas>` + T(190, L('Make it again.', '再比一次。')) + T(190, L('And it’s said.', '話，就說出來了。')) + win('speaking', 1010) + `<p class="b" style="left:590px;top:1100px;font-size:104px">Hello.</p>`, (t, $, $$) => {
    rise($('.t'), t, .1, 3.6); rise($$('.t')[1], t, 4); const m = io(at(t, 3.3, .8)), c = ctx($('canvas')); drawPerson(c, G.Hello, at(t, .8, 2.4), mix(630, 590, m), mix(1300, 830, m), mix(440, 330, m), LIGHT);
    $('.win').style.transform = `translateY(${(1 - out(at(t, 3.4, .7))) * 1000}px)`; pop($('.b'), t, 4); }],
  [32, 40, 'ink', `<canvas></canvas>` + T(170, L('Any movement.', '什麼動作都可以。')) + T(320, L('Not sign language. Just yours.', '不是手語，是你自己的手勢。'), 's') + SHOW.map(w => `<p class="w" style="top:1560px">${w}.</p>`).join(''), (t, $, $$) => {
    rise($('.t'), t, .1); rise($$('.t')[1], t, .6); const n = c01(Math.floor((t - .6) / 1.75), 0, 3), q = c01((t - .6 - n * 1.75) / 1.6), c = ctx($('canvas')); drawPerson(c, G[SHOW[n]], q, 600, 1130, 520, DARK); c.fillStyle = '#1D1747'; c.fillRect(0, 1530, 1080, 390); $$('.w').forEach((w, i) => { w.style.visibility = i === n && t > 1 ? 'inherit' : 'hidden'; w.style.transform = `scale(${mix(.8, 1, back(at(t, 1 + i * 1.75, .3)))})`; }); }],
  [40, 46, 'pale', T(190, L('Not sure?', '沒看清楚？')) + T(340, L('It asks again.', '再問一次。')) + win('thinking', 640) + `<p class="b" style="left:540px;top:700px;width:450px;font-size:54px">Sorry, I didn’t catch that. Let me try again.</p>` + T(1420, L('It never guesses in your name.', '不會用你的名義亂猜。'), 's'), (t, $, $$) => {
    rise($('.t'), t, .1); rise($$('.t')[1], t, .4); const i = out(at(t, .2, .7)); $('.win').style.transform = `translateY(${(1 - i) * 1300}px)`; pop($('.b'), t, 1); rise($$('.t')[2], t, 2.2); }],
  [46, 52, 'vio', T(170, L('The video', '畫面，')) + T(320, L('never leaves.', '不會送出去。')) + `<div class="box" style="top:600px;height:760px;background:#1D1747;border-color:#8F82F0"></div><canvas></canvas>` + T(640, L('Your browser', '你的瀏覽器'), 's', 'left:140px;width:700px;font-size:40px;color:#C9C2EE') + `<p class="b" style="left:360px;top:1200px;font-size:84px">Hello.</p>` + T(1690, L('Only the sentence goes out.', '送出去的，只有那句話。'), 's'), (t, $, $$) => {
    rise($('.t'), t, .1); rise($$('.t')[1], t, .4); const c = ctx($('canvas')); c.save(); c.beginPath(); c.roundRect(88, 608, 904, 744, 48); c.clip(); drawPerson(c, G.Hello, c01((t - .6) / 2), 570, 1150, 380, DARK); c.restore();
    const b = $('.b'), d = io(at(t, 2.7, .8)); b.style.opacity = at(t, 2.3, .2); b.style.transform = `translateY(${d * 260}px) scale(${mix(.8, 1, d)})`; rise($$('.t')[2], t, 3.4); }],
  [52, 55, 'ink', T(620, L('Built in Taipei.', '台北黑客松作品。')) + T(790, L('Open source.', '程式碼開源。')) + T(990, 'Perxona Taipei Hackathon 2026', 's', 'color:#F6B93B'), (t, $, $$) => $$('.t').forEach((e, n) => rise(e, t, .1 + n * .45))],
  [55, 60, 'lav', `<div class="hill"></div><canvas></canvas>` + T(220, L('Say it', '用你的方式，')) + T(370, L('your way.', '說出來。')) + `<p class="w" style="top:1500px;font-size:150px">Signer</p><p class="pill" style="top:1700px">poyen-chen.github.io/signer</p>`, (t, $, $$) => {
    rise($('.t'), t, .05); rise($$('.t')[1], t, .5); const c = ctx($('canvas')); c.save(); c.beginPath(); c.rect(0, 0, 1080, 1480); c.clip(); drawPerson(c, G['I love you'], at(t, .4, 2.6) * .75, 590, 1190, 480, LIGHT); c.restore(); rise($('.w'), t, 1); const p = $('.pill'); p.style.left = `${(1080 - p.offsetWidth) / 2}px`; pop(p, t, 1.5, '50% 50%'); }],
];
const film = document.getElementById('film'); if (en) film.lang = 'en';
film.innerHTML = SCENES.map(s => `<section class="${s[2]}">${s[3]}</section>`).join('');
const nodes = [...film.children];
function seek(time) {
  SCENES.forEach(([a, b, , , draw], n) => {
    const el = nodes[n], on = time >= a && time < b + (n < SCENES.length - 1 ? .35 : 9); el.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    const t = time - a, w = n ? out(at(t, 0, .35)) : 1; el.style.zIndex = n; el.style.clipPath = w < 1 ? `inset(${(1 - w) * 100}% 0 0 0 round ${90 * (1 - w)}px)` : 'none';
    draw(t, q => el.querySelector(q), q => [...el.querySelectorAll(q)]);
  });
}
const main = en ? '"Source Sans 3"' : '"Noto Sans TC"';
window.seek = seek;
window.ready = Promise.all([...document.images].map(i => i.decode())).then(() => Promise.all(['500', '700', '900'].flatMap(w => [document.fonts.load(`${w} 60px ${main}`, film.textContent), document.fonts.load(`${w} 60px "Source Sans 3"`)]))).then(() => {
  for (const el of film.querySelectorAll('.t')) { const r = document.createRange(); r.selectNodeContents(el); const w = r.getBoundingClientRect().width, max = el.offsetWidth; if (w > max) el.style.fontSize = `${parseFloat(getComputedStyle(el).fontSize) * max / w}px`; }
  seek(0); return document.fonts.check(`900 60px ${main}`, en ? 'Record' : '手勢'); });
if (!location.hash.startsWith('#render')) { film.style.transform = `scale(${innerHeight / 1920})`; window.ready.then(() => { const s = performance.now(); (function tick() { seek((performance.now() - s) / 1000 % 60); requestAnimationFrame(tick); })(); }); }
