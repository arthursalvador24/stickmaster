// Cast design sheet for one ricksclips-style project:  node cast_sheet.mjs <projectDir> [out.png]
// Draws every entry of the project's `export const CAST = {...}` (in <slug>_cast.js) with the locked Ricks renderer,
// in its own expression and then grin / shock / angry. Needs web/toon.js: run tools/build_toon.py first.
// CAST format: { name: { o: { outfit, hat, hairStyle, ... }, opts: { expr, L, R, propL, propR, ... } }, ... }
// A character entry with `states` draws one column per state instead of the four faces; a state merges opts and may
// carry `o` (outfit fields) and `label`: maya: { o, opts, states: [{ mood: 'fear', moodK: 1 }, { o: { acc: 'bow' }, label: 'bow' }] }
// An entity entry (horror/horror_cast.js) draws its own function once per state instead of the four faces:
//   whitelady: { fn: 'whiteLady', states: [{ state: 'glimpse' }, { state: 'stand' }, ...], bg: '#1b2030' }
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';

import { fileURLToPath } from 'url';
const WS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');   // the skill folder (this file is in its scripts/)
const { chromium } = createRequire(path.join(WS, 'package.json'))('playwright');
const proj = path.resolve(process.argv[2] || '.');
const out = path.resolve(process.argv[3] || path.join(proj, 'cast_sheet.png'));
const web = path.join(proj, 'web'), slug = path.basename(proj);
const castFile = path.join(proj, `${slug}_cast.js`);
if (!fs.existsSync(castFile)) { console.error(`missing ${castFile}`); process.exit(1); }
if (!fs.existsSync(path.join(web, 'toon.js'))) { console.error('web/toon.js missing: run tools/build_toon.py first'); process.exit(1); }
const src = fs.readFileSync(castFile, 'utf8'), at = src.indexOf('export const CAST');
if (at < 0) { console.error('no `export const CAST` in the cast file'); process.exit(1); }
const castLit = src.slice(at).replace('export const CAST', 'const CAST');

const page = `<!doctype html><html><body style="margin:0;background:#fff"><canvas id="c"></canvas><script type="module">
import * as T from './toon.js';
${castLit}
const FACES = ['', 'grin', 'shock', 'angry'], names = Object.keys(CAST), S = 0.5, W = 600 * S, H = 1000 * S, LAB = 40;
const cols = (e) => e.states || (e.fn ? [{}] : FACES);
const one = (o, opts, x) => typeof x !== 'object' ? [o, x ? { ...opts, expr: x } : opts] : [{ ...o, ...(x.o || {}) }, Object.assign({ ...opts }, x, { o: undefined, label: undefined })];
const c = document.getElementById('c'); c.width = W * Math.max(FACES.length, ...names.map((n) => cols(CAST[n]).length)); c.height = (H + LAB) * Math.max(1, names.length);
const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
try {
  names.forEach((n, r) => {
    const e = CAST[n], { o = {}, opts = {} } = e, y0 = r * (H + LAB);
    if (e.bg) { g.fillStyle = e.bg; g.fillRect(0, y0, c.width, H); }
    cols(e).forEach((x, k) => { g.save(); g.translate(k * W + W / 2, y0 + 975 * S); g.scale(S, S);
      if (e.fn) T[e.fn](g, { ...opts, ...x }); else T.rick(g, ...one(o, opts, x)); g.restore(); });
    g.fillStyle = '#222'; g.font = 'bold 26px sans-serif'; g.fillText(e.states ? n + ': ' + cols(e).map((x) => x.label || x.state || x.mood || x.expr || '').join(' / ') : n, 12, y0 + H + 30);
  });
  window.count = names.length; window.ok = 1;
} catch (e) { window.err = String(e); }
</script></body></html>`;

const srv = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/__cast_sheet.html') { s.writeHead(200, { 'Content-Type': 'text/html' }); return s.end(page); }
  const p = path.join(web, u);
  if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s);
}).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch(); const pg = await b.newPage();
pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/__cast_sheet.html`);
await pg.waitForFunction(() => window.ok || window.err, null, { timeout: 60000 }).catch(() => {});
const err = await pg.evaluate(() => window.err || (window.ok ? '' : 'page never finished (see ERR lines above)'));
if (!err) {
  const d = await pg.evaluate(() => document.getElementById('c').toDataURL('image/png'));
  fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64'));
  console.log(`wrote ${out} (${await pg.evaluate(() => window.count)} characters)`);
} else console.error('cast sheet failed:', err);
await b.close(); srv.close(); process.exit(err ? 1 : 0);
