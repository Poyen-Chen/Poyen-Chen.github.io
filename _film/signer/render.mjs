// 逐格渲染短片。用法：
//   node _film/signer/render.mjs still <輸出資料夾> <秒,秒,...>   只輸出幾張靜態圖檢查
//   node _film/signer/render.mjs video <輸出資料夾>               30fps、60 秒，合成 signer/assets/signer-60s.mp4
// 需要 Google Chrome、ffmpeg、python3（numpy，配樂）；字型由 Google Fonts 載入，需要網路。
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
// 最後加 en 會輸出英文版（signer-60s-en.mp4）。
const en = process.argv.at(-1) === 'en';
const root = path.resolve(import.meta.dirname, '../..'), [, , mode, dir, times] = process.argv, FPS = 30, LENGTH = 60;
mkdirSync(dir, { recursive: true });
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = createServer((q, r) => { const file = path.join(root, path.normalize(new URL(q.url, 'http://x').pathname)); try { const body = readFileSync(file); r.writeHead(200, { 'Content-Type': type[path.extname(file)] || 'application/octet-stream' }); r.end(body); } catch { r.writeHead(404); r.end(); } });
await new Promise(r => server.listen(0, '127.0.0.1', r));
async function worker(n, frames) {
  const port = (en ? 9680 : 9670) + n, chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.resolve(dir)}/chrome-${n}`, '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
  try {
    let target; for (let i = 0; i < 100 && !target; i++) { await new Promise(r => setTimeout(r, 100)); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch { /* 還沒啟動 */ } }
    const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
    let id = 0; const wait = new Map(); ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') console.error(m.params.exceptionDetails.exception?.description); wait.get(m.id)?.(m.result); });
    const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    await send('Runtime.enable'); await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/_film/signer/film.html#render${en ? '-en' : ''}` }); await new Promise(r => setTimeout(r, 1200));
    const ok = await send('Runtime.evaluate', { expression: 'ready', awaitPromise: true, returnByValue: true }); if (ok.result?.value !== true) throw new Error('字型或圖片沒有載入');
    for (const [time, name] of frames) { await send('Runtime.evaluate', { expression: `seek(${time})` }); const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 94 }); writeFileSync(path.join(dir, name), Buffer.from(shot.data, 'base64')); }
    ws.close();
  } finally { chrome.kill(); }
}
if (mode === 'still') await worker(0, times.split(',').map(t => [+t, `still-${t.padStart(5, '0')}.jpg`]));
else {
  const all = Array.from({ length: FPS * LENGTH }, (_, n) => [n / FPS, `f-${String(n).padStart(5, '0')}.jpg`]), W = 4;
  await Promise.all(Array.from({ length: W }, (_, n) => worker(n, all.slice(n * all.length / W, (n + 1) * all.length / W))));
  execFileSync('python3', [path.join(root, '_film/signer/score.py'), path.join(dir, 'score.wav')], { stdio: 'inherit' });
  const mp4 = path.join(root, `signer/assets/signer-60s${en ? '-en' : ''}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', FPS, '-i', path.join(dir, 'f-%05d.jpg'), '-i', path.join(dir, 'score.wav'), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-t', LENGTH, '-movflags', '+faststart', mp4].map(String), { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '14.6', '-i', mp4, '-frames:v', '1', '-q:v', '3', mp4.replace('.mp4', '.jpg')], { stdio: 'inherit' });
}
server.close();
