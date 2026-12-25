// 產生 signer/data.js：手勢取自 Signer_Avatar repo 的 vocabulary/poyen.json（實際錄製），比對結果用該 repo 的 dtw.js 算出。
// 用法：node _film/signer/build-data.mjs <Signer_Avatar repo>
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const demo = path.join(process.argv[2], 'samples/express/public/demos/signer');
const words = JSON.parse(readFileSync(path.join(demo, 'vocabulary/poyen.json'), 'utf8')).words;
const { classify } = await import('data:text/javascript;base64,' + readFileSync(path.join(demo, 'dtw.js')).toString('base64'));

// features.js 的反運算：手腕位置（以肩寬為單位）＋ 20 個關節（以手掌大小為單位）。
const LOC = Math.sqrt(3) / 1.5, SHAPE = Math.sqrt(60), round = v => +v.toFixed(2);
function hand(frames, at) {
  const out = frames.map(f => { if (f[at] <= 0) return null; const p = []; for (let i = 0; i < 20; i++) p.push(f[at + 4 + i * 3] * SHAPE, f[at + 5 + i * 3] * SHAPE);
    const reach = Math.max(...p.map(Math.abs)); return reach > 3.2 || reach < .9 ? null : [f[at + 1] * LOC, f[at + 2] * LOC, ...p]; });
  const seen = out.map((f, n) => (f ? n : -1)).filter(n => n >= 0);
  if (seen.length < 14) return null;                                        // 只偶爾被看到的手不畫
  const first = seen[0], last = seen.at(-1), full = [];
  for (let n = first; n <= last; n++) { if (out[n]) { full.push(out[n]); continue; } const a = seen.filter(s => s < n).at(-1), b = seen.find(s => s > n), t = (n - a) / (b - a); full.push(out[a].map((v, i) => v + (out[b][i] - v) * t)); }
  return full.map((f, n) => f.map((v, i) => round((full[Math.max(0, n - 1)][i] + 2 * v + full[Math.min(full.length - 1, n + 1)][i]) / 4)));
}
const gestures = {};
for (const w of ['Hi there', 'Hello', 'Yes', 'No', 'I love you', 'Goodbye', 'Ready', 'Good', 'five', 'six']) { const f = words[w].at(-1).frames; gestures[w] = [hand(f, 64), hand(f, 0)].filter(Boolean); }

// 有兩次錄影的手勢：拿第二次去比對其他所有錄影（自己那一次不算）。
const matches = {};
for (const [label, takes] of Object.entries(words)) if (takes.length > 1) for (let k = 0; k < takes.length; k++) {
  const pool = Object.entries(words).flatMap(([l, ts]) => ts.filter((_, n) => !(l === label && n === k)).map(t => ({ label: l, frames: t.frames })));
  const r = classify(takes[k].frames, pool); matches[`${label}#${k + 1}`] = { said: r.label, reason: r.reason, top: r.ranking.slice(0, 4).map(x => [x.label, round(x.distance)]) };
}
console.log(matches, Object.fromEntries(Object.entries(gestures).map(([k, v]) => [k, v.map(h => h.length)])));
writeFileSync(new URL('../../signer/data.js', import.meta.url), `// 由 _film/signer/build-data.mjs 產生，不要手動修改。\nexport default ${JSON.stringify({ gestures, matches })};\n`);
