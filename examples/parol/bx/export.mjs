// export.mjs (from projects/hail/bx, 12-12; parol 12-13: several frame ranges, run from projects/parol): serves bx/web (a copy of the hail page with an export hook), loads
// it in Edge like tools/twin/render_twin.mjs, and writes data/ for bl/render_bx.py: scene.json, views.json, geo.bin,
// tex/t_<i>.png (set textures), cards/c_<hash>.webp (character cards, by draw key).
// From projects/parol: node bx/export.mjs 0-400 bx/data_a
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, SPEC = '0-10', OUT = 'data'] = process.argv;   // SPEC: a-b or a-b,c-d,... (frame ranges)
for (const d of ['', 'tex', 'cards']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const root = path.resolve('web');
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const ARGS = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'];
let br = null;
try { br = await chromium.launch({ channel: 'msedge', args: ARGS }); } catch (e) { console.log('Edge not available'); }
if (!br) br = await chromium.launch({ args: ARGS });
const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', e => console.log('ERR', e.message));
pg.on('console', m => { if (m.type() === 'error') console.log('PAGE', m.text().slice(0, 300)); });
await pg.goto(`http://localhost:${srv.address().port}/index.html`);
await pg.waitForFunction(() => window.ready, null, { timeout: 180000 });
await pg.evaluate(async () => { window.XP = await import('./xport.js'); });
let n = 0; for (const r of SPEC.split(',')) { const [a, b = a] = r.split('-').map(Number); n = await pg.evaluate(([a, b]) => window.XP.planViews(a, b), [a, b]); }
console.log('views', n);
const t0 = Date.now();
for (let i = 0; i < n; i += 8) {
  const cards = await pg.evaluate(([a, b]) => window.XP.run(a, b), [i, i + 8]);
  for (const [f, d] of cards) fs.writeFileSync(path.join(OUT, 'cards', f), Buffer.from(d.split(',')[1], 'base64'));
  if (i % 80 === 0) console.log(`view ${i}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
const info = await pg.evaluate(() => window.XP.finish()); console.log(JSON.stringify(info));
fs.writeFileSync(path.join(OUT, 'scene.json'), await pg.evaluate(() => window.XP.sceneJSON()));
const CH = 8 << 20; let vs = '';
for (let i = 0; i * CH < info.views; i++) vs += await pg.evaluate(([i, c]) => window.XP.viewsChunk(i, c), [i, CH]);
fs.writeFileSync(path.join(OUT, 'views.json'), vs);
for (let i = 0; i < info.texs; i++) { const d = await pg.evaluate((i) => window.XP.tex(i), i); fs.writeFileSync(path.join(OUT, 'tex', `t_${i}.png`), Buffer.from(d.split(',')[1], 'base64')); }
const fd = fs.openSync(path.join(OUT, 'geo.bin'), 'w'), BC = 6 << 20;
for (let i = 0; i * BC < info.bin; i++) fs.writeSync(fd, Buffer.from(await pg.evaluate(([i, c]) => window.XP.binChunk(i, c), [i, BC]), 'base64'));
fs.closeSync(fd);
console.log('done', ((Date.now() - t0) / 1000).toFixed(0), 's'); await br.close(); srv.close();
