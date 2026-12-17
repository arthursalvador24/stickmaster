// carpet (twin of RicksClips 07, 2026-12-11): painted textures for the casino, all our own designs and deterministic.
// Dense on purpose: his sets read sharp because every surface carries fine detail (fibres, grain, specks), and the loud
// casino carpet is the story's subject.
import { rng } from './paint.js';
import { cv, fitText, FONT } from './npaint.js';

const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const fibres = (g, r, w, h, n, base, spread = 18, size = 1.6) => {
  for (let i = 0; i < n; i++) { const k = (r() - 0.5) * spread; g.fillStyle = `rgba(${k > 0 ? '255,255,255' : '0,0,0'},${Math.abs(k) / 100})`; g.fillRect(r() * w, r() * h, size, size); }
};
const star = (g, x, y, r1, r2, n, rot = 0) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + (i * Math.PI) / n, r = i % 2 ? r2 : r1; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); };
const suit = (g, k, x, y, s) => {   // card suits: 0 spade, 1 heart, 2 diamond, 3 club
  g.beginPath();
  if (k === 2) { g.moveTo(x, y - s); g.lineTo(x + s * 0.7, y); g.lineTo(x, y + s); g.lineTo(x - s * 0.7, y); g.closePath(); g.fill(); return; }
  if (k === 1) { g.moveTo(x, y + s); g.bezierCurveTo(x - s * 1.4, y - s * 0.1, x - s * 0.6, y - s * 1.2, x, y - s * 0.4); g.bezierCurveTo(x + s * 0.6, y - s * 1.2, x + s * 1.4, y - s * 0.1, x, y + s); g.fill(); return; }
  if (k === 0) { g.moveTo(x, y - s); g.bezierCurveTo(x + s * 1.4, y + s * 0.1, x + s * 0.6, y + s * 1.0, x, y + s * 0.4); g.bezierCurveTo(x - s * 0.6, y + s * 1.0, x - s * 1.4, y + s * 0.1, x, y - s); g.fill(); }
  else { for (const [dx, dy] of [[0, -0.5], [-0.5, 0.1], [0.5, 0.1]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, s * 0.42, 0, 7); g.fill(); } }
  g.beginPath(); g.moveTo(x, y + s * 0.3); g.lineTo(x + s * 0.3, y + s * 1.1); g.lineTo(x - s * 0.3, y + s * 1.1); g.closePath(); g.fill();
};

// The loud casino carpet: starburst medallions, gold vines, comets, card suits and confetti specks on deep violet.
export function casinoCarpet(seed = 1, { base = '#3b1446', gold = '#e8b53c', teal = '#1fa3a0', red = '#e0365e', cream = '#f6e7c4', blue = '#3f6fe0', suits = 120, confetti = 900 } = {}, res = 1) {
  const N = 1024, [c, g] = cv(N * res, N * res), r = rng(seed); g.scale(res, res);   // the pattern is drawn in 1024 units
  g.fillStyle = base; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 90; i++) { g.fillStyle = hsl(290 + r() * 30, 50, 12 + r() * 10, 0.35); g.beginPath(); g.ellipse(r() * N, r() * N, 30 + r() * 80, 20 + r() * 50, r() * 3, 0, 7); g.fill(); }
  // gold vines: long S-curves with leaf blobs, wrapping across the tile edges
  g.lineCap = 'round';
  for (let v = 0; v < 14; v++) {
    let x = r() * N, y = r() * N, a = r() * 7; g.strokeStyle = gold; g.lineWidth = 5 + r() * 3;
    for (let s = 0; s < 9; s++) {
      const x2 = x + Math.cos(a) * 70, y2 = y + Math.sin(a) * 70;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 1) * 50, y + Math.sin(a + 1) * 50, x2, y2); g.stroke();
      g.fillStyle = s % 2 ? teal : gold; g.beginPath(); g.ellipse(x2, y2, 12, 6, a + 0.8, 0, 7); g.fill();
      x = x2; y = y2; a += (r() - 0.5) * 1.6;
    }
  }
  // medallions on a staggered grid (period 256 so the tile repeats cleanly)
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 256 + (j % 2) * 128 + 64, y = j * 256 + 64;
    for (const [dx, dy] of [[0, 0], [N, 0], [-N, 0], [0, N], [0, -N]]) {
      const X = x + dx, Y = y + dy; if (X < -120 || X > N + 120 || Y < -120 || Y > N + 120) continue;
      g.fillStyle = red; star(g, X, Y, 62, 26, 12, (i + j) * 0.3); g.fill();
      g.fillStyle = cream; star(g, X, Y, 40, 18, 8, 0.2); g.fill();
      g.strokeStyle = gold; g.lineWidth = 6; g.beginPath(); g.arc(X, Y, 50, 0, 7); g.stroke();
      g.fillStyle = blue; g.beginPath(); g.arc(X, Y, 16, 0, 7); g.fill();
      g.fillStyle = gold; g.beginPath(); g.arc(X, Y, 7, 0, 7); g.fill();
    }
  }
  // comets: a circle with a fading tail
  for (let k = 0; k < 26; k++) {
    const x = r() * N, y = r() * N, a = r() * 7, L = 40 + r() * 50, col = [teal, cream, gold][k % 3];
    const gr = g.createLinearGradient(x, y, x - Math.cos(a) * L, y - Math.sin(a) * L); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.strokeStyle = gr; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(a) * L, y - Math.sin(a) * L); g.stroke();
    g.fillStyle = col; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
  }
  // card suits and confetti
  for (let k = 0; k < suits; k++) { g.fillStyle = [teal, red, cream, blue][k % 4]; suit(g, k % 4, r() * N, r() * N, 7 + r() * 7); }
  for (let k = 0; k < confetti; k++) { g.fillStyle = [gold, teal, red, cream, blue][(r() * 5) | 0]; g.fillRect(r() * N, r() * N, 3 + r() * 4, 3 + r() * 4); }
  g.setTransform(1, 0, 0, 1, 0, 0); fibres(g, r, N * res, N * res, 60000 * res * res, base, 26, 1.5);   // fibres at the full pixel size
  return c;
}

// Carpet pile for a bump map: grey tufts, so the close shots get fine, lit detail (the colour map is too coarse up close).
export function pile(seed = 3, N = 512) {
  const [c, g] = cv(N, N), r = rng(seed); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < N * N * 0.5; i++) { const v = 128 + (r() - 0.5) * 150 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(r() * N, r() * N, 1 + r() * 1.5, 1 + r() * 1.5); }
  return c;
}

// The plain carpet the manager lays (shot 13): flat grey-green with only its fibres.
export function plainCarpet(seed = 2, col = '#7d8a80') {
  const N = 512, [c, g] = cv(N, N), r = rng(seed);
  g.fillStyle = col; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.03})`; g.beginPath(); g.ellipse(r() * N, r() * N, 20 + r() * 40, 10 + r() * 30, r() * 3, 0, 7); g.fill(); }
  fibres(g, r, N, N, 30000, col, 22, 1.4);
  return c;
}

// Table felt with its printed lines: 'blackjack' (arc of betting circles) or plain.
export function felt(seed = 3, col = '#1d7d4e', kind = 'blackjack') {
  const N = 1024, [c, g] = cv(N, N), r = rng(seed);
  g.fillStyle = col; g.fillRect(0, 0, N, N);
  fibres(g, r, N, N, 40000, col, 24, 1.6);
  if (kind === 'blackjack') {
    g.strokeStyle = '#f3e7b8'; g.lineWidth = 6;
    g.beginPath(); g.arc(512, 140, 560, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
    g.beginPath(); g.arc(512, 140, 470, 0.28 * Math.PI, 0.72 * Math.PI); g.stroke();
    for (let k = 0; k < 7; k++) { const a = 0.3 * Math.PI + (k / 6) * 0.4 * Math.PI, x = 512 + Math.cos(a) * 640, y = 140 + Math.sin(a) * 640;
      g.beginPath(); g.arc(x, y, 46, 0, 7); g.stroke(); }
    g.save(); g.translate(512, 140);
    const txt = 'BLACKJACK PAYS 3 TO 2'; g.font = `44px ${FONT}`; g.fillStyle = '#f3e7b8'; g.textAlign = 'center';
    for (let i = 0; i < txt.length; i++) { const a = Math.PI * 0.5 + (i - txt.length / 2) * 0.042; g.save(); g.rotate(a - Math.PI / 2); g.fillText(txt[i], 0, 515); g.restore(); }
    g.restore();
  }
  return c;
}

// Damask wallpaper: gold fleurs on wine, with thin stripes.
export function damask(seed = 4, base = '#5e1a2e', gold = '#d9a843') {
  const N = 512, [c, g] = cv(N, N), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, N, N);
  g.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < N; x += 64) g.fillRect(x + 28, 0, 8, N);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const x = i * 128 + (j % 2) * 64 + 32, y = j * 128 + 64; g.fillStyle = gold;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y - 40); g.bezierCurveTo(x + s * 34, y - 30, x + s * 30, y + 10, x + s * 6, y + 6); g.bezierCurveTo(x + s * 22, y + 22, x + s * 12, y + 40, x, y + 44); g.fill(); }
    g.fillStyle = base; g.beginPath(); g.ellipse(x, y, 6, 12, 0, 0, 7); g.fill();
  }
  fibres(g, r, N, N, 14000, base, 18, 1.3);
  return c;
}

// A slot machine's reel window: three reels of symbols, a payline, a header. Used as map AND emissiveMap.
export function slotScreen(seed = 5, theme = 0) {
  const W = 256, H = 384, [c, g] = cv(W, H), r = rng(seed);
  const hues = [[290, 330], [200, 170], [20, 45], [120, 90]][theme % 4];
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, hsl(hues[0], 70, 30)); gr.addColorStop(1, hsl(hues[1], 70, 18)); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  fitText(g, ['JACKPOT', 'LUCKY 7', 'STAR CASH', 'COMET'][theme % 4], W / 2, 40, W * 0.86, 40, '#fff3b0', { stroke: hsl(hues[0], 80, 18), strokeW: 6 });
  for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#fff6c8' : hsl(hues[1], 90, 60); g.beginPath(); g.arc(14 + i * 21, 74, 5, 0, 7); g.fill(); }
  const SYM = ['7', 'BAR', 'cherry', 'bell', 'star'];
  for (let k = 0; k < 3; k++) {
    const x = 18 + k * 76; g.fillStyle = '#fbf8ee'; g.fillRect(x, 96, 68, 190);
    for (let j = 0; j < 3; j++) {
      const s = SYM[(r() * SYM.length) | 0], cx = x + 34, cy = 128 + j * 62;
      if (s === '7') fitText(g, '7', cx, cy, 60, 54, '#d8262e', { stroke: '#7a0f14', strokeW: 4 });
      else if (s === 'BAR') { g.fillStyle = '#1d1d28'; g.fillRect(cx - 26, cy - 14, 52, 28); fitText(g, 'BAR', cx, cy + 1, 46, 20, '#fbf8ee'); }
      else if (s === 'cherry') { g.strokeStyle = '#2d7a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 10, cy); g.quadraticCurveTo(cx, cy - 26, cx + 10, cy - 18); g.moveTo(cx + 10, cy); g.lineTo(cx + 10, cy - 18); g.stroke();
        g.fillStyle = '#d4202c'; g.beginPath(); g.arc(cx - 10, cy + 6, 10, 0, 7); g.arc(cx + 10, cy + 8, 10, 0, 7); g.fill(); }
      else if (s === 'bell') { g.fillStyle = '#f2b733'; g.beginPath(); g.moveTo(cx - 18, cy + 14); g.quadraticCurveTo(cx - 16, cy - 20, cx, cy - 20); g.quadraticCurveTo(cx + 16, cy - 20, cx + 18, cy + 14); g.closePath(); g.fill(); }
      else { g.fillStyle = '#f2b733'; star(g, cx, cy, 22, 9, 5, -Math.PI / 2); g.fill(); }
    }
  }
  g.fillStyle = 'rgba(255,40,60,0.85)'; g.fillRect(10, 188, W - 20, 4);   // payline
  g.fillStyle = '#0d0d14'; g.fillRect(18, 300, W - 36, 34); fitText(g, `CREDIT ${(r() * 9000 + 100) | 0}`, W / 2, 318, W * 0.7, 22, '#ff4d4d');
  for (let i = 0; i < 6; i++) { g.fillStyle = ['#ff4d4d', '#4dd2ff', '#ffd24d'][i % 3]; g.fillRect(24 + i * 36, 350, 26, 16); }
  return c;
}

// Chip faces and edges. A chip is a short cylinder: side = chipEdge, caps = chipFace.
export const CHIP_COL = { 5: '#d8262e', 25: '#1f8a4e', 100: '#1d1d28', 500: '#6b3fb0', 1000: '#f2b733' };
export function chipFace(value = 5) {
  const N = 128, [c, g] = cv(N, N), col = CHIP_COL[value] || '#d8262e';
  g.fillStyle = col; g.beginPath(); g.arc(64, 64, 64, 0, 7); g.fill();
  g.fillStyle = '#fbf8ee'; for (let k = 0; k < 8; k++) { g.save(); g.translate(64, 64); g.rotate((k * Math.PI) / 4); g.fillRect(-7, -64, 14, 18); g.restore(); }
  g.strokeStyle = '#fbf8ee'; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 38, 0, 7); g.stroke();
  fitText(g, String(value), 64, 66, 56, 34, '#fbf8ee', { stroke: 'rgba(0,0,0,0.4)', strokeW: 4 });
  return c;
}
export function chipEdge(value = 5) {
  const [c, g] = cv(256, 16), col = CHIP_COL[value] || '#d8262e';
  g.fillStyle = col; g.fillRect(0, 0, 256, 16); g.fillStyle = '#fbf8ee'; for (let x = 0; x < 256; x += 32) g.fillRect(x + 8, 0, 12, 16);
  return c;
}

// Staff lockers: a row of four doors with vents, number plates and a few stickers.
export function lockers(seed = 6, col = '#4a6f9a') {
  const W = 512, H = 768, [c, g] = cv(W, H), r = rng(seed);
  for (let i = 0; i < 4; i++) {
    const x = i * 128; g.fillStyle = col; g.fillRect(x + 2, 0, 124, H);
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + 8, 6, 6, H - 12);
    g.fillStyle = 'rgba(0,0,0,0.35)'; for (let v = 0; v < 6; v++) g.fillRect(x + 30, 60 + v * 14, 68, 6);
    g.fillStyle = '#d9d4c4'; g.fillRect(x + 44, 170, 40, 22); fitText(g, String(14 + i), x + 64, 182, 36, 18, '#2a2a35');
    g.fillStyle = '#c9cdd2'; g.fillRect(x + 100, 360, 10, 60);
    if (r() < 0.7) { g.fillStyle = ['#f2b733', '#e0365e', '#1fa3a0'][i % 3]; g.beginPath(); g.arc(x + 40 + r() * 40, 480 + r() * 120, 14, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3; g.strokeRect(x + 2, 0, 124, H);
  }
  fibres(g, r, W, H, 12000, col, 14, 1.4);
  return c;
}

// Vending machine front: glass rows of snacks and a lit price panel.
export function vending(seed = 7) {
  const W = 384, H = 768, [c, g] = cv(W, H), r = rng(seed);
  g.fillStyle = '#c8322e'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#16181f'; g.fillRect(24, 40, 250, 620);
  for (let row = 0; row < 6; row++) for (let k = 0; k < 5; k++) {
    g.fillStyle = hsl((row * 47 + k * 31) % 360, 75, 55); g.fillRect(36 + k * 47, 60 + row * 100, 36, 60);
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(40 + k * 47, 64 + row * 100, 6, 40);
    g.fillStyle = '#d9d4c4'; g.fillRect(36 + k * 47, 126 + row * 100, 36, 8);
  }
  g.fillStyle = 'rgba(180,220,255,0.14)'; g.fillRect(24, 40, 250, 620);
  g.fillStyle = '#0d0d14'; g.fillRect(290, 60, 70, 40); fitText(g, '$1.50', 325, 80, 64, 22, '#5dff7a');
  for (let i = 0; i < 12; i++) { g.fillStyle = '#d9d4c4'; g.fillRect(292 + (i % 3) * 22, 130 + ((i / 3) | 0) * 24, 18, 18); }
  fitText(g, 'SNACKS', W / 2, 712, W * 0.8, 56, '#fff6dc', { stroke: '#7a0f14', strokeW: 6 });
  fibres(g, r, W, H, 6000, '#c8322e', 14, 1.3);
  return c;
}

// A security monitor: a grey camera view of the floor, scan lines, a camera name and a time.
export function cctv(seed = 8, name = 'CAM 07  MAIN FLOOR', time = '02:14:07') {
  const W = 512, H = 320, [c, g] = cv(W, H), r = rng(seed);
  g.fillStyle = '#3c4a52'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#56656e'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * 0.3, H * 0.45); g.lineTo(W * 0.7, H * 0.45); g.lineTo(W, H); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = '#2a343a'; const x = 40 + i * 80 + r() * 20, y = 120 + r() * 120; g.fillRect(x, y, 50, 22); g.beginPath(); g.arc(x + 25, y - 14, 10, 0, 7); g.fill(); }
  for (let y = 0; y < H; y += 3) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, y, W, 1); }
  fitText(g, name, 12, 22, W * 0.7, 22, '#e8f0f4', { align: 'left' }); fitText(g, time, W - 12, H - 20, W * 0.4, 22, '#e8f0f4', { align: 'right' });
  g.fillStyle = '#ff3b3b'; g.beginPath(); g.arc(W - 22, 22, 7, 0, 7); g.fill();
  return c;
}

// The profit chart on the manager's wall: a red line diving off the board (k: 0 = flat, 1 = the full dive).
export function chart(k = 1) {
  const W = 768, H = 512, [c, g] = cv(W, H);
  g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#c9c4b4'; g.lineWidth = 2; for (let y = 80; y < H; y += 60) { g.beginPath(); g.moveTo(60, y); g.lineTo(W - 30, y); g.stroke(); }
  fitText(g, 'PROFITS', W / 2, 44, W * 0.6, 54, '#1f2a44');
  const pts = [[70, 140], [170, 120], [270, 150], [370, 110], [450, 130]];
  const dive = [[520, 230], [600, 330], [680, 440], [740, 500]];
  const n = Math.round(k * dive.length); const all = pts.concat(dive.slice(0, n));
  g.strokeStyle = '#d8262e'; g.lineWidth = 12; g.lineJoin = 'round'; g.beginPath(); all.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  if (n > 0) { const [x, y] = all[all.length - 1]; g.fillStyle = '#d8262e'; g.beginPath(); g.moveTo(x + 22, y + 22); g.lineTo(x - 26, y + 4); g.lineTo(x + 4, y - 26); g.fill(); }
  return c;
}

// The city at night through a window: dark blue, lit windows, a neon glow on the horizon.
export function cityNight(seed = 9) {
  const W = 1024, H = 512, [c, g] = cv(W, H), r = rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0e1240'); gr.addColorStop(0.7, '#3a2a7a'); gr.addColorStop(1, '#c04a9a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const w = 30 + r() * 70, h = 80 + r() * 300, x = r() * W, y = H - h; g.fillStyle = hsl(240, 30, 10 + r() * 8); g.fillRect(x, y, w, h);
    for (let wy = y + 8; wy < H - 6; wy += 14) for (let wx = x + 5; wx < x + w - 6; wx += 11) if (r() < 0.35) { g.fillStyle = r() < 0.8 ? '#ffd98a' : '#8ad8ff'; g.fillRect(wx, wy, 5, 7); }
  }
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(r() * W, r() * H * 0.4, 2, 2); }
  return c;
}

// Brushed metal, for the cage bars, chandeliers and slot cabinets.
export function brushed(seed = 10, base = '#b8bcc4') {
  const W = 256, H = 256, [c, g] = cv(W, H), r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.05 + r() * 0.08})`; g.fillRect(0, r() * H, W, 1); }
  return c;
}

// A sign board in casino style: a coloured board with bulbs round the edge (the bulbs glow).
export function bulbSign(lines, { w = 1024, h = 320, bg = '#7a1f3a', fg = '#fff3b0', bulb = '#ffe9a0', border = '#e8b53c' } = {}) {
  const [c, g] = cv(w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = border; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  for (let x = 30; x < w - 20; x += 44) for (const y of [26, h - 26]) { g.fillStyle = bulb; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  for (let y = 70; y < h - 60; y += 44) for (const x of [26, w - 26]) { g.fillStyle = bulb; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  const n = lines.length; lines.forEach((t, i) => fitText(g, t, w / 2, h * (i + 0.5) / n, w * 0.84, h * (n === 1 ? 0.5 : 0.34), fg, { stroke: 'rgba(0,0,0,0.45)', strokeW: 8 }));
  return c;
}
