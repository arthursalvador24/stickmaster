// ukay: painted textures (ninong's barangay set, plus the port, the sea, bales and the 1966 hall). Our own, deterministic.
import { rng } from './paint.js';

export const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const blot = (g, r, w, h, n, col, rx = [4, 18], ry = [3, 10]) => { for (let i = 0; i < n; i++) { g.fillStyle = typeof col === 'function' ? col() : col; g.beginPath(); g.ellipse(r() * w, r() * h, rx[0] + r() * rx[1], ry[0] + r() * ry[1], r() * 3, 0, 7); g.fill(); } };

// cracked, patched concrete road with tyre polish and oil drips
export function concrete(seed = 1) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#a9a69e'; g.fillRect(0, 0, 512, 512);
  blot(g, r, 512, 512, 260, () => hsl(40, 6, 58 + r() * 14, 0.45));
  for (let i = 0; i < 1400; i++) { g.fillStyle = hsl(30, 5, 40 + r() * 40, 0.5); g.fillRect(r() * 512, r() * 512, 2, 2); }
  g.fillStyle = 'rgba(70,66,60,0.18)'; g.fillRect(150, 0, 60, 512); g.fillRect(310, 0, 60, 512);           // tyre polish lanes
  for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(40,38,40,0.35)'; g.beginPath(); g.ellipse(r() * 512, r() * 512, 10 + r() * 20, 6 + r() * 10, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(60,56,52,0.85)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 256); g.lineTo(512, 256); g.stroke(); // slab joint
  for (let k = 0; k < 7; k++) { g.lineWidth = 1 + r() * 1.6; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += r() * 50 - 25; y += r() * 50 - 25; g.lineTo(x, y); } g.stroke(); }
  return c;
}
// painted hollow-block wall: bright paint, faint block grid, rain streaks
export function blockWall(hue = 160, sat = 45, lig = 70, seed = 2) {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = hsl(hue, sat, lig); g.fillRect(0, 0, 256, 256);
  blot(g, r, 256, 256, 30, () => hsl(hue, sat - 8, lig - 4 - r() * 6, 0.35), [10, 30], [6, 16]);
  g.strokeStyle = hsl(hue, sat - 10, lig - 9, 0.55); g.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); for (let x = ((y / 32) % 2) * 32; x < 256; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } }
  for (let i = 0; i < 6; i++) { const x = r() * 256; const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, hsl(hue, 10, 40, 0.0)); gr.addColorStop(1, hsl(30, 10, 35, 0.22)); g.fillStyle = gr; g.fillRect(x, 0, 4 + r() * 8, 256); }
  return c;
}
// corrugated roofing sheet (yero): ridges, rust bleeding from the nail lines
export function yero(seed = 3, rust = 0.6, base = [200, 8, 62]) {
  const [c, g] = cv(256, 256), r = rng(seed);
  for (let x = 0; x < 256; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, hsl(base[0], base[1], base[2] - 14)); gr.addColorStop(0.5, hsl(base[0], base[1], base[2] + 10)); gr.addColorStop(1, hsl(base[0], base[1], base[2] - 14)); g.fillStyle = gr; g.fillRect(x, 0, 16, 256); }
  for (let i = 0; i < 26 * rust; i++) { const x = r() * 256, y = r() * 256; const gr = g.createLinearGradient(0, y, 0, y + 60 + r() * 80); gr.addColorStop(0, 'rgba(150,70,30,0.75)'); gr.addColorStop(1, 'rgba(150,70,30,0)'); g.fillStyle = gr; g.fillRect(x, y, 5 + r() * 12, 140); }
  for (const y of [40, 168]) for (let x = 8; x < 256; x += 32) { g.fillStyle = '#6a4a30'; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill(); }
  return c;
}
// ceramic floor tiles
export function tiles(c1 = '#e9e3d6', c2 = '#d8cfbd', n = 4, grout = '#a89f90', seed = 4) {
  const [c, g] = cv(256, 256), r = rng(seed), s = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? c1 : c2; g.fillRect(i * s, j * s, s, s); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(i * s + 6, j * s + 6, s * 0.4, 4); }
  blot(g, r, 256, 256, 20, 'rgba(120,100,80,0.07)');
  g.strokeStyle = grout; g.lineWidth = 3; for (let k = 0; k <= n; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, 256); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(256, k * s); g.stroke(); }
  return c;
}
// varnished wood (doors, aparador, pews)
export function wood(hue = 24, lig = 34, seed = 5) {
  const [c, g] = cv(256, 512), r = rng(seed);
  g.fillStyle = hsl(hue, 48, lig); g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 46; k++) { g.strokeStyle = hsl(hue - 4, 44, lig - 8 - r() * 8, 0.5); g.lineWidth = 1 + r() * 3; g.beginPath(); const x = r() * 256; g.moveTo(x, 0); g.bezierCurveTo(x + 10, 170, x - 10, 340, x + r() * 12 - 6, 512); g.stroke(); }
  for (let k = 0; k < 4; k++) { g.strokeStyle = hsl(hue - 6, 40, lig - 14, 0.6); g.lineWidth = 2; g.beginPath(); g.ellipse(r() * 256, r() * 512, 6, 16, 0, 0, 7); g.stroke(); }
  return c;
}
// grass / weedy ground
export function weeds(seed = 6) {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = '#7a9a48'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.strokeStyle = hsl(80 + r() * 30, 40 + r() * 20, 30 + r() * 30, 0.8); g.lineWidth = 1.4; g.beginPath(); const x = r() * 256, y = r() * 256; g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y - 4 - r() * 6); g.stroke(); }
  blot(g, r, 256, 256, 14, 'rgba(120,96,60,0.35)', [8, 20], [6, 12]);
  return c;
}

// ---------- signs (auto-fit text so nothing overflows its board) ----------
export const FONT = '"Lilita One", "Arial Black", sans-serif';
export function fitText(g, text, x, y, maxW, size, col, opts = {}) {
  let s = size; g.font = `${opts.weight || ''} ${s}px ${opts.font || FONT}`;
  while (g.measureText(text).width > maxW && s > 8) { s -= 2; g.font = `${opts.weight || ''} ${s}px ${opts.font || FONT}`; }
  g.textAlign = opts.align || 'center'; g.textBaseline = 'middle';
  if (opts.stroke) { g.lineWidth = opts.strokeW || s * 0.16; g.strokeStyle = opts.stroke; g.lineJoin = 'round'; g.strokeText(text, x, y); }
  g.fillStyle = col; g.fillText(text, x, y); return s;
}
const age = (g, w, h, seed, k = 1) => { const r = rng(seed); blot(g, r, w, h, 30 * k, () => `rgba(90,70,40,${0.04 + r() * 0.07})`, [6, 30], [4, 18]); for (let i = 0; i < 6 * k; i++) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(r() * w, r() * h, 30 + r() * 80, 2); } };
// painted shop sign: coloured board, one or two lines of text, painted border
export function sign(lines, { w = 1024, h = 256, bg = '#c8322e', fg = '#fff6dc', border = '#f2c14e', seed = 7, sizes } = {}) {
  const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = border; g.lineWidth = h * 0.05; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  const n = lines.length; lines.forEach((t, i) => fitText(g, t, w / 2, h * (i + 0.5) / n + (n === 1 ? 0 : (i ? -h * 0.03 : h * 0.04)), w * 0.88, (sizes && sizes[i]) || h * (n === 1 ? 0.62 : 0.4), fg, { stroke: 'rgba(0,0,0,0.35)', strokeW: 6 }));
  age(g, w, h, seed); return c;
}
// the store's chalkboard: "LISTAHAN NG INAANAK / NINONG DANIEL: 47"; k = how much of the circle round 47 is drawn
export function chalkboard(k = 0, seed = 8) {
  const [c, g] = cv(512, 640), r = rng(seed);
  g.fillStyle = '#7a5434'; g.fillRect(0, 0, 512, 640); g.fillStyle = '#1f3a2c'; g.fillRect(22, 22, 468, 596);
  blot(g, r, 512, 640, 40, 'rgba(255,255,255,0.05)', [20, 60], [10, 30]);
  fitText(g, 'LISTAHAN NG', 256, 80, 430, 54, '#eef2e6'); fitText(g, 'INAANAK', 256, 140, 430, 64, '#f6e27a');
  g.strokeStyle = 'rgba(238,242,230,0.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(60, 178); g.lineTo(452, 178); g.stroke();
  fitText(g, 'NINONG DANIEL:', 256, 236, 420, 46, '#eef2e6');
  fitText(g, '47', 256, 352, 300, 150, '#ffffff');
  if (k > 0) { g.strokeStyle = '#ff7a6a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.ellipse(256, 356, 128, 84, -0.08, -1.2, -1.2 + Math.PI * 2.1 * Math.min(1, k)); g.stroke(); }
  g.strokeStyle = 'rgba(238,242,230,0.85)'; g.lineWidth = 4;   // tally marks in fives
  for (let i = 0; i < 9; i++) { const x0 = 52 + (i % 5) * 84, y0 = 470 + Math.floor(i / 5) * 70; for (let s = 0; s < 4; s++) { g.beginPath(); g.moveTo(x0 + s * 12, y0); g.lineTo(x0 + s * 12 + 2, y0 + 44); g.stroke(); } g.beginPath(); g.moveTo(x0 - 6, y0 + 36); g.lineTo(x0 + 46, y0 + 6); g.stroke(); }
  fitText(g, '+2', 440, 540, 90, 40, '#eef2e6');
  return c;
}
// campaign tarpaulin; drawFace(g) paints Daniel in the photo circle (the caller owns the toon code)
export function tarp(drawFace) {
  const [c, g] = cv(1024, 512); const gr = g.createLinearGradient(0, 0, 1024, 0); gr.addColorStop(0, '#1d4fa8'); gr.addColorStop(1, '#2f7bd4'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(0, 430); g.lineTo(1024, 360); g.lineTo(1024, 512); g.lineTo(0, 512); g.fill();
  g.fillStyle = '#d9322e'; g.beginPath(); g.moveTo(0, 470); g.lineTo(1024, 410); g.lineTo(1024, 512); g.lineTo(0, 512); g.fill();
  g.save(); g.beginPath(); g.arc(250, 250, 190, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.clip(); if (drawFace) drawFace(g); g.restore();
  g.lineWidth = 10; g.strokeStyle = '#f2c14e'; g.beginPath(); g.arc(250, 250, 190, 0, 7); g.stroke();
  fitText(g, 'DANIEL', 720, 110, 520, 120, '#ffffff', { stroke: '#0e2a5e', strokeW: 12 });
  fitText(g, 'FOR KAPITAN!', 720, 210, 520, 76, '#f6e27a', { stroke: '#0e2a5e', strokeW: 10 });
  fitText(g, '47 INAANAK = 47 BOTO', 720, 300, 540, 56, '#ffffff', { stroke: '#0e2a5e', strokeW: 8 });
  fitText(g, 'Sigurado na \'yan!', 760, 470, 420, 44, '#ffffff', { stroke: '#7a1010', strokeW: 6 });
  age(g, 1024, 512, 11, 0.6); return c;
}
// calendar page; the month big, the days in a grid, 25 circled when circle = true
export function calendar(month = 'DISYEMBRE', circle = true, col = '#c8322e') {
  const [c, g] = cv(512, 640); g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = col; g.fillRect(0, 0, 512, 150); fitText(g, month, 256, 82, 460, 92, '#ffffff');
  for (let d = 1; d <= 31; d++) { const i = (d + 1) % 7, j = Math.floor((d + 1) / 7); const x = 50 + i * 69, y = 200 + j * 82; fitText(g, String(d), x, y, 60, 40, i === 0 ? '#c8322e' : '#2a2a35');
    if (circle && d === 25) { g.strokeStyle = '#d9322e'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, 34, 0, 7); g.stroke(); fitText(g, 'PASKO!', x, y + 52, 110, 26, '#d9322e'); } }
  g.fillStyle = '#5a4a3a'; for (let x = 60; x < 512; x += 64) { g.beginPath(); g.arc(x, 14, 6, 0, 7); g.fill(); }
  return c;
}
// phone / calculator screens and paper slips
export function screen(lines, { w = 512, h = 896, bg = '#0f1a2e', fg = '#ffffff', sizes = [] } = {}) {
  const [c, g] = cv(w, h); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, bg); gr.addColorStop(1, '#1d3354'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  lines.forEach((t, i) => fitText(g, t, w / 2, h * (0.2 + i * 0.6 / Math.max(1, lines.length - 1)), w * 0.86, sizes[i] || 60, fg));
  return c;
}
export function paper(lines, { w = 512, h = 640, bg = '#fbf7ec', fg = '#2a2a35', title = '#c8322e', sizes = [] } = {}) {
  const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,90,140,0.25)'; g.lineWidth = 2; for (let y = 120; y < h; y += 44) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); }
  lines.forEach((t, i) => fitText(g, t, w / 2, 70 + i * (h - 120) / Math.max(1, lines.length), w * 0.86, sizes[i] || (i ? 48 : 60), i ? fg : title));
  age(g, w, h, 19, 0.4); return c;
}
// 500-peso bill (yellow) and the red pamasko envelope
export function bill500() {
  const [c, g] = cv(512, 224); g.fillStyle = '#f2d24a'; g.fillRect(0, 0, 512, 224); g.strokeStyle = '#b8902a'; g.lineWidth = 8; g.strokeRect(10, 10, 492, 204);
  g.fillStyle = 'rgba(160,120,30,0.25)'; g.beginPath(); g.ellipse(150, 112, 70, 84, 0, 0, 7); g.fill();
  fitText(g, '500', 400, 70, 180, 84, '#7a5a10'); fitText(g, 'LIMANDAANG PISO', 330, 170, 300, 34, '#7a5a10'); fitText(g, '500', 70, 190, 90, 40, '#7a5a10');
  return c;
}
export function envelope(name = '') {
  const [c, g] = cv(512, 320); g.fillStyle = '#d9322e'; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#f2c14e'; g.lineWidth = 10; g.strokeRect(16, 16, 480, 288);
  g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(16, 16); g.lineTo(256, 170); g.lineTo(496, 16); g.closePath(); g.globalAlpha = 0.35; g.fill(); g.globalAlpha = 1;
  fitText(g, 'MALIGAYANG PASKO', 256, 230, 420, 44, '#f6e27a'); if (name) fitText(g, name, 256, 280, 380, 30, '#ffffff');
  return c;
}
// flat colour strips (snack packets, laundry prints, bunting)
export function stripes(cols, w = 128, h = 128, vertical = false) {
  const [c, g] = cv(w, h); const n = cols.length; cols.forEach((col, i) => { g.fillStyle = col; if (vertical) g.fillRect(0, (i * h) / n, w, h / n + 1); else g.fillRect((i * w) / n, 0, w / n + 1, h); }); return c;
}
// jeepney side panel: chrome band, coloured stripes, a painted name
export function jeepSide(name = 'MAHAL KO SI NANAY') {
  const [c, g] = cv(1024, 256); g.fillStyle = '#e8e4da'; g.fillRect(0, 0, 1024, 256);
  const cols = ['#d9322e', '#f2c14e', '#2f7bd4', '#3f9f5a']; cols.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, 150 + i * 18, 1024, 14); });
  g.fillStyle = '#c0c4cc'; g.fillRect(0, 0, 1024, 26); g.fillStyle = '#9aa0aa'; g.fillRect(0, 26, 1024, 6);
  fitText(g, name, 512, 92, 820, 70, '#2f7bd4', { stroke: '#ffffff', strokeW: 8 });
  for (let x = 40; x < 1024; x += 160) { g.fillStyle = '#d9322e'; g.beginPath(); g.moveTo(x, 240); g.lineTo(x + 30, 226); g.lineTo(x + 60, 240); g.fill(); }
  return c;
}

// ================= ukay additions =================
// the sea: deep blue with lighter wave strokes and foam flecks (tiles; the map offset scrolls per frame)
export function sea(seed = 41) {
  const [c, g] = cv(512, 512), r = rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#2f86c8'); gr.addColorStop(0.5, '#2a7cc0'); gr.addColorStop(1, '#2f86c8'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 120; i++) { const x = r() * 512, y = r() * 512, w = 20 + r() * 60; g.strokeStyle = hsl(200, 70, 58 + r() * 14, 0.55); g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 6, x + w, y); g.stroke();
    if (x + w > 512) { g.beginPath(); g.moveTo(x - 512, y); g.quadraticCurveTo(x - 512 + w / 2, y - 6, x - 512 + w, y); g.stroke(); } }
  for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(240,250,255,0.6)'; g.fillRect(r() * 512, r() * 512, 3 + r() * 5, 2); }
  return c;
}
// corrugated container side: vertical ridges in the box colour, rust and a stencilled code
export function container(hue = 8, sat = 60, lig = 46, code = 'UKYU 482193', seed = 42) {
  const [c, g] = cv(512, 256), r = rng(seed);
  for (let x = 0; x < 512; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, hsl(hue, sat, lig - 9)); gr.addColorStop(0.5, hsl(hue, sat, lig + 7)); gr.addColorStop(1, hsl(hue, sat, lig - 9)); g.fillStyle = gr; g.fillRect(x, 0, 16, 256); }
  for (let i = 0; i < 18; i++) { const x = r() * 512, y = r() * 200; const gr = g.createLinearGradient(0, y, 0, y + 70); gr.addColorStop(0, 'rgba(130,60,25,0.6)'); gr.addColorStop(1, 'rgba(130,60,25,0)'); g.fillStyle = gr; g.fillRect(x, y, 3 + r() * 8, 90); }
  g.fillStyle = hsl(hue, sat - 10, lig - 18); g.fillRect(0, 0, 512, 10); g.fillRect(0, 246, 512, 10);
  fitText(g, code, 120, 40, 200, 26, 'rgba(255,255,255,0.85)', { align: 'center' });
  return c;
}
// a bale of used clothes: woven white-blue poly sack, colourful clothes bulging at the seams, two straps
export function bale(seed = 43) {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = '#e8ecf0'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) { g.fillStyle = y % 8 ? 'rgba(150,170,200,0.25)' : 'rgba(255,255,255,0.4)'; g.fillRect(0, y, 256, 2); }
  for (let x = 0; x < 256; x += 4) { g.fillStyle = 'rgba(120,140,170,0.12)'; g.fillRect(x, 0, 1, 256); }
  const cols = ['#d9322e', '#2f7bd4', '#f2c14e', '#3f9f5a', '#8a5ad0', '#ff8a1f', '#e2577a', '#1f2a44'];
  for (let i = 0; i < 26; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.55; g.beginPath(); g.ellipse(r() * 256, r() * 256, 10 + r() * 22, 5 + r() * 10, r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = '#2f5fa8'; g.fillRect(70, 0, 14, 256); g.fillRect(172, 0, 14, 256);
  g.fillStyle = '#fbf7ec'; g.fillRect(96, 96, 64, 40); fitText(g, 'USED', 128, 108, 58, 16, '#2a2a35'); fitText(g, 'CLOTHING', 128, 126, 58, 12, '#2a2a35');
  return c;
}
// a rubber-stamp mark on a transparent canvas (decal): red border, rough ink
export function stampMark(text = 'BAWAL', col = '#d21f26', seed = 44) {
  const [c, g] = cv(512, 256), r = rng(seed);
  g.strokeStyle = col; g.lineWidth = 16; g.strokeRect(16, 16, 480, 224); g.lineWidth = 5; g.strokeRect(38, 38, 436, 180);
  fitText(g, text, 256, 132, 410, 150, col);
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(0,0,0,${0.4 + r() * 0.6})`; g.fillRect(r() * 512, r() * 256, 2 + r() * 7, 2 + r() * 4); }
  g.globalCompositeOperation = 'source-over'; return c;
}
// the bill on the rostrum
export function billDoc() {
  const [c, g] = cv(512, 680); g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, 512, 680);
  g.strokeStyle = '#b89a5a'; g.lineWidth = 6; g.strokeRect(14, 14, 484, 652);
  fitText(g, 'REPUBLIC ACT No. 4653', 256, 70, 440, 40, '#7a1a1a'); fitText(g, 'JUNE 17, 1966', 256, 118, 300, 28, '#3a3a45');
  fitText(g, 'BAWAL IPASOK', 256, 210, 440, 58, '#1f2a44'); fitText(g, 'ANG LUMANG DAMIT', 256, 270, 440, 52, '#1f2a44');
  fitText(g, 'para sa', 256, 350, 300, 34, '#3a3a45'); fitText(g, 'DIGNIDAD NG BANSA', 256, 404, 440, 46, '#c8322e');
  g.strokeStyle = 'rgba(60,60,80,0.35)'; g.lineWidth = 3; for (let y = 470; y < 600; y += 26) { g.beginPath(); g.moveTo(60, y); g.lineTo(452, y); g.stroke(); }
  g.strokeStyle = '#1f2a44'; g.lineWidth = 4; g.beginPath(); g.moveTo(300, 630); g.bezierCurveTo(330, 590, 360, 650, 390, 610); g.bezierCurveTo(410, 590, 430, 640, 460, 615); g.stroke();
  return c;
}
// a signboard whose word appears letter by letter as k goes 0 -> 1 (FABRICS painted by the broker)
export function paintedBoard(word = 'FABRICS', k = 1, bg = '#fbf7ec', fg = '#1f2a44') {
  const [c, g] = cv(512, 192); g.fillStyle = bg; g.fillRect(0, 0, 512, 192); g.strokeStyle = '#2a2a35'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 180);
  const n = Math.floor(word.length * Math.min(1, k) + 1e-6), shown = word.slice(0, n);
  g.font = `96px ${FONT}`; const full = g.measureText(word).width, sc = Math.min(1, 440 / full);
  g.save(); g.translate(256 - (full * sc) / 2, 100); g.scale(sc, sc); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = fg; g.fillText(shown, 0, 0);
  if (n < word.length && k > 0) { const w = g.measureText(shown).width, part = (word.length * k) % 1; g.globalAlpha = part; g.fillText(word[n], w, 0); }
  g.restore(); return c;
}
// the FISHING SUPPLIES board with a cartoon fish
export function fishBoard() {
  const [c, g] = cv(512, 192); g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, 512, 192); g.strokeStyle = '#2a2a35'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 180);
  fitText(g, 'FISHING', 300, 64, 330, 70, '#1f5fa8'); fitText(g, 'SUPPLIES', 300, 134, 330, 62, '#1f5fa8');
  g.fillStyle = '#ff8a1f'; g.beginPath(); g.ellipse(80, 96, 46, 26, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(120, 96); g.lineTo(150, 70); g.lineTo(150, 122); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(62, 90, 8, 0, 7); g.fill(); g.fillStyle = '#1a1a22'; g.beginPath(); g.arc(60, 90, 4, 0, 7); g.fill();
  return c;
}
// the peso sign drawn by hand (fonts may lack U+20B1): a P with two bars
export function peso(g, x, y, size, col) {
  g.save(); g.font = `${size}px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText('P', x, y);
  const w = g.measureText('P').width; g.fillRect(x - size * 0.08, y - size * 0.22, w * 1.05, size * 0.07); g.fillRect(x - size * 0.08, y - size * 0.07, w * 1.05, size * 0.07); g.restore(); return w;
}
// price tag / card: lines of text with an optional peso amount on the last line
export function priceCard(lines, amount, { w = 256, h = 192, bg = '#fbf7ec', fg = '#c8322e', border = '#2a2a35' } = {}) {
  const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8);
  const n = lines.length + (amount ? 1 : 0);
  lines.forEach((t, i) => fitText(g, t, w / 2, h * (i + 0.5) / n, w * 0.86, h * 0.36, i ? fg : '#1f2a44'));
  if (amount) { const s = h * 0.38, y = h * (n - 0.5) / n; g.font = `${s}px ${FONT}`; const tw = g.measureText('P' + amount).width; const x0 = w / 2 - tw / 2; const pw = peso(g, x0, y, s, fg); g.fillStyle = fg; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(amount, x0 + pw, y); }
  return c;
}
// woven bamboo / pandan mat under the sidewalk piles
export function banig(seed = 45) {
  const [c, g] = cv(256, 256), r = rng(seed);
  for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 16) { g.fillStyle = ((x + y) / 16) % 2 ? '#d8b878' : '#c49a58'; g.fillRect(x, y, 16, 16); }
  g.strokeStyle = 'rgba(120,80,40,0.35)'; g.lineWidth = 1; for (let k = 0; k < 256; k += 16) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 256); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(256, k); g.stroke(); }
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(160,40,60,0.35)'; g.fillRect(r() * 256, r() * 256, 16, 4); }
  return c;
}
// session-hall carpet: deep red with a gold diamond pattern
export function carpet(seed = 46) {
  const [c, g] = cv(256, 256), r = rng(seed); g.fillStyle = '#9c2230'; g.fillRect(0, 0, 256, 256);
  blot(g, r, 256, 256, 30, 'rgba(60,10,20,0.12)', [10, 30], [6, 16]);
  g.strokeStyle = '#e2b54a'; g.lineWidth = 4; for (let k = -256; k < 512; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 256, 256); g.stroke(); g.beginPath(); g.moveTo(k + 256, 0); g.lineTo(k, 256); g.stroke(); }
  g.fillStyle = '#e2b54a'; for (let y = 32; y < 256; y += 64) for (let x = 0; x < 256; x += 64) { g.beginPath(); g.arc(x + 32, y, 5, 0, 7); g.fill(); }
  return c;
}
// cream plaster wall with faint panelling
export function plasterWall(hue = 42, seed = 47) {
  const [c, g] = cv(256, 256), r = rng(seed); g.fillStyle = hsl(hue, 45, 84); g.fillRect(0, 0, 256, 256);
  blot(g, r, 256, 256, 40, () => hsl(hue, 40, 78 + r() * 6, 0.4), [12, 40], [8, 20]);
  g.strokeStyle = hsl(hue, 35, 70, 0.7); g.lineWidth = 3; g.strokeRect(20, 20, 216, 216); g.strokeRect(36, 36, 184, 184);
  return c;
}
// round seal for the hall wall (generic: sun rays, three stars, a ring of text)
export function seal() {
  const [c, g] = cv(512, 512); g.fillStyle = '#f2d27a'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
  g.fillStyle = '#1d4fa8'; g.beginPath(); g.arc(256, 256, 226, 0, 7); g.fill(); g.fillStyle = '#fbf6e6'; g.beginPath(); g.arc(256, 256, 150, 0, 7); g.fill();
  g.fillStyle = '#f2b733'; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.save(); g.translate(256, 256); g.rotate(a); g.beginPath(); g.moveTo(-14, -40); g.lineTo(0, -128); g.lineTo(14, -40); g.fill(); g.restore(); }
  g.beginPath(); g.arc(256, 256, 44, 0, 7); g.fill();
  for (const [x, y] of [[256, 150], [176, 330], [336, 330]]) { g.save(); g.translate(x, y); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? 7 : 18; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fillStyle = '#c8322e'; g.fill(); g.restore(); }
  g.save(); g.fillStyle = '#fbf6e6'; g.font = `34px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const txt = 'KONGRESO * KAPULUNGAN NG BAYAN * '; for (let i = 0; i < txt.length; i++) { const a = -Math.PI / 2 + (i / txt.length) * Math.PI * 2; g.save(); g.translate(256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190); g.rotate(a + Math.PI / 2); g.fillText(txt[i], 0, 0); g.restore(); }
  g.restore(); return c;
}
// striped hazard tape / curb paint
export function hazard(a = '#f2c14e', b = '#1f1f26', w = 256, h = 32) {
  const [c, g] = cv(w, h); g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let x = -h; x < w + h; x += h * 1.4) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + h * 0.7, 0); g.lineTo(x + h * 1.4, 0); g.lineTo(x + h * 0.7, h); g.fill(); }
  return c;
}
// ship hull side: dark blue top, red antifouling below the waterline, draft marks
export function hull() {
  const [c, g] = cv(1024, 256); g.fillStyle = '#1f3a6e'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#c23b33'; g.fillRect(0, 186, 1024, 70); g.fillStyle = '#f4f2ec'; g.fillRect(0, 176, 1024, 10);
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(140,70,40,0.35)'; g.fillRect(i * 34 + 8, 20, 4, 140); }
  fitText(g, 'MV KARAGATAN', 760, 70, 360, 60, '#f4f2ec'); return c;
}
