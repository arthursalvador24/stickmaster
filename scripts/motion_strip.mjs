// Motion strip for one ricksclips-style project:  node motion_strip.mjs <projectDir> <spec.js in web/> [out.png]
// Draws a character frame by frame the way the engine shows its card: the drawing, then the card moves (T.act fields:
// dy in metres, roll in radians, sq) about the feet. Use it to put our motion under his, frame for frame.
// The spec module (in the project's web/, next to toon.js) exports default (T) => ({ tile, rows: [{ label, frames: [{ o, opts, fx, s, label }] }] });
// fx can be a list of T.act fields; s is the card scale (1.15 default). Needs web/toon.js: run tools/build_toon.py first.
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
import { fileURLToPath } from 'url';
const WS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');   // the skill folder (this file is in its scripts/)
const { chromium } = createRequire(path.join(WS, 'package.json'))('playwright');
const proj = path.resolve(process.argv[2] || '.'), spec = process.argv[3] || 'motion_spec.js';
const out = path.resolve(process.argv[4] || path.join(proj, 'motion_strip.png')), web = path.join(proj, 'web');
if (!fs.existsSync(path.join(web, spec))) { console.error(`missing ${path.join(web, spec)}`); process.exit(1); }
const page = `<!doctype html><html><body style="margin:0;background:#fff"><canvas id="c"></canvas><script type="module">
import * as T from './toon.js'; import spec from './${spec}';
try {
  const S = spec(T), k = S.tile ?? 0.25, W = 600 * k, H = 1000 * k, LAB = 26, rows = S.rows, nc = Math.max(...rows.map((r) => r.frames.length));
  const c = document.getElementById('c'); c.width = W * nc; c.height = (H + LAB) * rows.length; const g = c.getContext('2d');
  g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, c.width, c.height);
  rows.forEach((r, ri) => { const y0 = ri * (H + LAB);
    g.strokeStyle = '#b9b2a6'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y0 + 975 * k); g.lineTo(c.width, y0 + 975 * k); g.stroke();
    r.frames.forEach((fr, ci) => { const fx = [].concat(fr.fx || []).filter(Boolean).reduce((a, e) => ({ dy: a.dy + (e.dy || 0), roll: a.roll + (e.roll || 0), sq: a.sq + (e.sq || 0) }), { dy: 0, roll: 0, sq: 0 });
      g.save(); g.beginPath(); g.rect(ci * W, y0, W, H); g.clip(); g.translate(ci * W + W / 2, y0 + 975 * k);
      g.translate(0, -fx.dy / (0.00225 * (fr.s || 1.15)) * k); g.rotate(-fx.roll); g.scale(k * (1 + fx.sq), k * (1 - fx.sq));
      if (fr.draw) fr.draw(g); else T.rick(g, fr.o, fr.opts); g.restore();
      g.fillStyle = '#555'; g.font = '13px sans-serif'; g.fillText(fr.label ?? String(ci), ci * W + 4, y0 + 14); });
    g.fillStyle = '#222'; g.font = 'bold 16px sans-serif'; g.fillText(r.label || '', 6, y0 + H + 19); });
  window.ok = 1;
} catch (e) { window.err = String(e.stack || e); }
</script></body></html>`;
const srv = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/__motion.html') { s.writeHead(200, { 'Content-Type': 'text/html' }); return s.end(page); }
  const p = path.join(web, u); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s);
}).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/__motion.html`);
await pg.waitForFunction(() => window.ok || window.err, null, { timeout: 60000 }).catch(() => {});
const err = await pg.evaluate(() => window.err || (window.ok ? '' : 'page never finished'));
if (!err) { const d = await pg.evaluate(() => document.getElementById('c').toDataURL('image/png')); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); }
else console.error('motion strip failed:', err);
await b.close(); srv.close(); process.exit(err ? 1 : 0);
