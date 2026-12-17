// ---------------- horror entities for stickmaster (skill file: horror/horror_cast.js) ----------------
// Copy to projects/<slug>/horror_cast.js. tools/build_toon.py bundles every *_cast.js into web/toon.js after rick.js, so
// rick.js's helpers P, qc and inkRing are in scope here (every other name stays inside the closure: toon.js is one module).
// Units as T.rick(): origin between the feet on the ground, up is negative, card space 600 x 1000 with the feet at y 975.
// An adult Ricks character is ~640 tall; the white lady is ~870 (1.35x) and floats `float` units off the ground.
// Owner 2026-12-07: "make sure to make the ghost or monsters looking super scary" (rules: horror-story/references/entities.md).
//
// whiteLady(g, { state, t, float, tilt })
//   state 'glimpse': her back to us, all hair (the far, easy-to-miss shot; give the actor alpha ~0.7 and a cold tint)
//         'stand'  : facing us, the face hidden behind the hair, arms hanging past her knees
//         'reveal' : the hair parted on one side: one hollow eye and half the mouth
//         'scare'  : the face bare and under-lit, the jaw dropped too far, one long hand reaching for the lens
//   t     0..1 loops the slow underwater drift of the hair and hem;  float (default 36);  tilt in degrees (default 14, scare 20)
// In the 3D engine draw her with blob: false and shadow: false (she floats), and res 2 for close-ups.
export const whiteLady = (() => {
  const INKC = '#15111a', DRESS = '#e2e3dc', DRESS_SH = '#98a0ae', SKIN = '#d0d7ca', SKIN_SH = '#7a867d',
    HAIR = '#0f0c12', HAIR_HI = '#383650', VOID = '#070506', NAIL = '#2a2026', VEIN = '#5b5670', PIN = '#eef3ea';
  const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const fillP = (g, pts, col) => { P(g, pts); g.fillStyle = col; g.fill(); };
  const ink = (g, pts, w = 7) => inkRing(g, pts, w, 0.55, Math.PI * 0.32, INKC);
  const stroke = (g, pts, w, col, a = 1) => { g.save(); g.globalAlpha *= a; P(g, pts, false); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); g.restore(); };
  const clipTo = (g, pts, fn) => { g.save(); P(g, pts); g.clip(); fn(); g.restore(); };
  const lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
  const radial = (g, x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
  // Catmull-Rom through control points; open curves keep their end points
  const cr = (pts, n = 8, closed = true) => {
    const L = pts.length, out = [], at = (i) => pts[closed ? (i + L) % L : clamp(i, 0, L - 1)];
    for (let i = 0; i < (closed ? L : L - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t, c = (j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
        out.push([c(0), c(1)]);
      }
    }
    if (!closed) out.push(pts[L - 1]);
    return out;
  };
  // a tapered band along a polyline, as one closed outline
  const band = (pts, w0, w1) => {
    const A = [], B = [], n = pts.length;
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny) || 1;
      const w = (w0 + (w1 - w0) * (i / (n - 1))) / 2; A.push([p[0] + (nx / l) * w, p[1] + (ny / l) * w]); B.push([p[0] - (nx / l) * w, p[1] - (ny / l) * w]);
    });
    return [...A, ...B.reverse()];
  };
  // a long-fingered hand: (x, y) = the wrist, ang = the way the fingers point (PI/2 = down), sc = size, spread 0..1
  const hand = (g, x, y, ang, sc = 1, spread = 0.2) => {
    g.save(); g.translate(x, y); g.rotate(ang - Math.PI / 2); g.scale(sc, sc);
    const F = [[-10, 28, -1.5, 72], [-3.5, 32, -0.5, 84], [3.5, 32, 0.5, 80], [10, 28, 1.5, 64]];
    for (const [fx, fy, k, len] of F) {
      const a = k * spread * 0.32, pts = [];
      for (let i = 0; i <= 5; i++) { const t = i / 5; pts.push([fx + Math.sin(a) * len * t - Math.sign(fx) * 5 * t * t + 6 * Math.sin(Math.PI * t) * (k > 0 ? 1 : -1) * 0.5, fy + Math.cos(a) * len * t]); }   // a slight bend at the middle joint
      const fb = band(pts, 11, 5); fillP(g, fb, SKIN); ink(g, fb, 3);
      for (const kt of [0.4, 0.8]) { const q = pts[Math.round(kt * 5)]; stroke(g, [[q[0] - 3, q[1]], [q[0] + 3, q[1] + 1]], 1.2, SKIN_SH, 0.55); } // one knuckle too many
      const tip = pts[5]; g.save(); g.translate(tip[0], tip[1]); g.rotate(-a); g.beginPath(); g.ellipse(0, -2, 2.8, 5.5, 0, 0, 7); g.fillStyle = NAIL; g.fill(); g.restore();
    }
    const th = band([[-12, 12], [-24, 30], [-30, 50]], 9, 5); fillP(g, th, SKIN); ink(g, th, 3.2);
    const palm = cr([[-13, -2], [13, -2], [15, 24], [0, 34], [-15, 24]], 6);
    fillP(g, palm, SKIN); clipTo(g, palm, () => { g.fillStyle = lin(g, -15, 0, 15, 0, [[0, 'rgba(70,80,75,0.35)'], [0.5, 'rgba(70,80,75,0)'], [1, 'rgba(70,80,75,0.35)']]); g.fillRect(-20, -5, 40, 45); });
    ink(g, palm, 3.6);
    g.restore();
  };

  return (g, o = {}) => {
    const state = o.state || 'stand', back = state === 'glimpse', scare = state === 'scare', t = o.t || 0;
    const tilt = (o.tilt ?? (scare ? 20 : 14)) * Math.PI / 180;
    const hemY = -(o.float ?? 36), shY = hemY - 620, chinY = shY - 50, hy = chinY - 78, crown = hy - 80;
    const shL = shY - 6, shR = shY + 10;                               // the shoulders sit uneven
    const sway = (k) => 5 * Math.sin(2 * Math.PI * t + k);
    // hair bends with the tilted head above the chin and hangs straight from the shoulders down
    const warp = ([x, y]) => { const w = clamp((chinY + 70 - y) / 140, 0, 1), a = tilt * w, dy = y - chinY; return [x * Math.cos(a) - dy * Math.sin(a), chinY + x * Math.sin(a) + dy * Math.cos(a)]; };
    const hairEnds = (x0, x1, y, n, seed) => { const e = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * (i / n); e.push([x + sway(i + seed), y + (i % 2 ? 34 + 40 * rnd(i + seed) : 0)]); } return e; };

    // ---- the hair behind her (front views)
    const backHair = (bottom) => cr([[0, crown - 10], [50, crown + 6], [72, hy - 28], [80, hy + 40], [86, chinY + 36], [90, shY + 70], [86 + sway(1), shY + 200],
      ...hairEnds(78, -78, bottom, 9, 3), [-86 + sway(2), shY + 200], [-90, shY + 70], [-86, chinY + 36], [-80, hy + 40], [-72, hy - 28], [-50, crown + 6]], 5).map(warp);
    const hairShine = (pts, xs, y0, y1) => clipTo(g, pts, () => { for (const x of xs) stroke(g, cr([[x, y0], [x * 1.15 + 6, (y0 + y1) / 2], [x * 0.9 + sway(x), y1]], 8, false).map(warp), 2.4, HAIR_HI, 0.75); });
    if (!back) { const bh = backHair(shY + 230); fillP(g, bh, HAIR); ink(g, bh, 6); }

    // (no feet: the torn hem floats `float` units off the ground)
    // ---- the long neck (it shows in the dress's V)
    if (!back) {
      const nk = band([[0, chinY - 24], [1, shY - 10], [0, shY + 26]], 30, 34); fillP(g, nk, SKIN);
      clipTo(g, nk, () => { g.fillStyle = lin(g, -17, 0, 17, 0, [[0, 'rgba(40,50,48,0.55)'], [0.5, 'rgba(40,50,48,0)'], [1, 'rgba(40,50,48,0.5)']]); g.fillRect(-20, chinY - 30, 40, 100); });
      stroke(g, [[-6, chinY + 4], [-9, chinY + 26], [-5, shY + 2]], 1.6, VEIN, 0.8); stroke(g, [[7, chinY + 10], [10, chinY + 30]], 1.4, VEIN, 0.7);
      ink(g, nk, 4.5);
    }
    // ---- the dress: narrow and sloping at the shoulders, long, the hem torn and filthy
    const right = cr([[0, shY + (back ? -4 : 22)], [22, shY - 2], [56, shR + 4], [64, shY + 80], [48, shY + 232], [60, shY + 340], [86, shY + 470], [104, hemY - 10]], 6, false);
    const hem = []; for (let i = 1; i < 16; i++) { const x = 104 - i * 13, rip = rnd(i * 3.1) < 0.3; hem.push([x + 3 * (rnd(i * 1.7) - 0.5) + sway(i) * 0.6, hemY - 4 - 12 * rnd(i * 2.3) - (rip ? 26 + 20 * rnd(i * 5.1) : 0)]); }
    const left = cr([[-104, hemY - 10], [-86, shY + 470], [-60, shY + 340], [-48, shY + 232], [-64, shY + 80], [-56, shL + 4], [-22, shY - 2], [0, shY + (back ? -4 : 22)]], 6, false);
    const dress = [...right, ...hem, ...left];
    fillP(g, dress, lin(g, 0, shY, 0, hemY, [[0, DRESS], [0.7, '#d4d4cc'], [1, '#948e80']]));
    clipTo(g, dress, () => {
      g.fillStyle = lin(g, -110, 0, 110, 0, [[0, 'rgba(55,65,92,0.5)'], [0.32, 'rgba(55,65,92,0)'], [0.68, 'rgba(55,65,92,0)'], [1, 'rgba(55,65,92,0.55)']]); g.fillRect(-120, shY - 20, 240, 700);
      for (const x0 of [-30, -12, 8, 26, 40]) stroke(g, qc([x0, shY + 236], [x0 * 1.3 + sway(x0) * 0.5, shY + 420], [x0 * 1.9, hemY - 12]), 2.4, DRESS_SH, 0.8);
      for (let i = 0; i < 6; i++) { const x = -80 + 160 * rnd(i * 7.7), h = 50 + 110 * rnd(i * 4.3); g.fillStyle = lin(g, 0, hemY - h, 0, hemY, [[0, 'rgba(90,80,64,0)'], [1, `rgba(90,80,64,${0.3 + 0.25 * rnd(i * 2.9)})`]]); g.beginPath(); g.ellipse(x, hemY - h / 2, 7 + 10 * rnd(i), h / 2, 0.08 * (rnd(i + 5) - 0.5), 0, 7); g.fill(); }
      stroke(g, [[34, shY + 120], [36, shY + 190], [33, shY + 260]], 5, 'rgba(95,86,70,0.28)');          // a drip stain down the front
    });
    ink(g, dress, 7);

    // ---- the arms: sleeves to the wrist, hanging dead straight, the hands reaching past the knees
    const arm = (s, pts) => { const sl = band(pts, 36, 26); fillP(g, sl, lin(g, s * 40, 0, s * 90, 0, [[0, DRESS], [1, '#b4b9c2']])); ink(g, sl, 5.5); };
    const hang = (s) => { const sh = [s * 56, (s < 0 ? shL : shR) + 22], el = [s * 72, shY + 210], wr = [s * 70, shY + 392]; arm(s, [sh, el, wr]); hand(g, s * 70, shY + 398, Math.PI / 2 + s * 0.05, 1, 0.15); };
    hang(-1); if (!scare) hang(1);

    // ---- the head, tilted too far
    const head = []; for (let i = 0; i < 56; i++) { const a = (i / 56) * Math.PI * 2, s = Math.sin(a); head.push([54 * Math.cos(a) * (1 - 0.2 * Math.max(0, s)), hy + 80 * s]); }
    g.save(); g.translate(0, chinY); g.rotate(tilt); g.translate(0, -chinY);
    if (back) fillP(g, head, HAIR);
    else {
      fillP(g, head, SKIN);
      clipTo(g, head, () => {
        g.fillStyle = radial(g, 0, hy + 6, 18, 88, [[0, 'rgba(0,0,0,0)'], [0.72, 'rgba(50,62,58,0.12)'], [1, 'rgba(50,62,58,0.5)']]); g.fillRect(-70, hy - 90, 140, 180);
        for (const s of [-1, 1]) { g.fillStyle = radial(g, s * 32, hy + 18, 2, 22, [[0, 'rgba(60,72,66,0.45)'], [1, 'rgba(60,72,66,0)']]); g.fillRect(s * 32 - 24, hy - 6, 48, 48); } // hollow cheeks
        if (state === 'reveal' || scare) {
          const big = scare;
          for (const s of [-1, 1]) {
            const ex = s * 22, ey = hy - 8 + (s < 0 ? 3 : 0);
            g.fillStyle = radial(g, ex, ey, 6, 30, [[0, 'rgba(38,22,40,0.6)'], [1, 'rgba(38,22,40,0)']]); g.fillRect(ex - 32, ey - 32, 64, 64);   // the bruised hollow
            const so = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, sa = Math.sin(a); so.push([ex + (big ? 18 : 16) * Math.cos(a), ey + (big ? 15 : 11) * sa + (sa > 0 ? 3 : 0)]); }
            fillP(g, so, VOID);
            fillP(g, band([[ex - s * 2, ey + 9], [ex - s * 4 + 2, ey + 30], [ex - s * 3, ey + 58]], 5.5, 0.8), 'rgba(26,16,24,0.85)');   // a black tear
            g.fillStyle = PIN; g.beginPath(); g.arc(ex - s * 3, ey - 1, big ? 3.2 : 2.4, 0, 7); g.fill();                               // the pinpoint, on the lens
          }
          stroke(g, [[40, hy - 52], [36, hy - 34], [42, hy - 16]], 1.5, VEIN, 0.7); stroke(g, [[36, hy - 34], [28, hy - 26]], 1.2, VEIN, 0.6);
          const my = hy + (big ? 34 : 42);
          if (big) {
            const m = cr([[-18, my - 4], [0, my - 9], [18, my - 3], [16, my + 34], [4, my + 64], [-10, my + 60], [-17, my + 30]], 6);
            fillP(g, m, VOID);
            ink(g, m, 3.5);
          } else {
            const m = [...qc([-26, my], [0, my - 3], [26, my + 3], 10), ...qc([26, my + 3], [0, my + 6], [-26, my], 10)];
            fillP(g, m, VOID); for (const x of [-12, 3, 15]) stroke(g, [[x, my - 3], [x + 1, my + 3]], 1.2, '#4a3a40');
          }
          if (big) { g.fillStyle = lin(g, 0, hy - 80, 0, hy + 80, [[0, 'rgba(8,10,22,0.42)'], [0.5, 'rgba(8,10,22,0.04)'], [1, 'rgba(255,250,232,0.18)']]); g.fillRect(-60, hy - 90, 120, 180); } // lit from below
          else { g.fillStyle = lin(g, 0, hy - 80, 0, hy, [[0, 'rgba(8,10,22,0.4)'], [1, 'rgba(8,10,22,0)']]); g.fillRect(-60, hy - 90, 120, 90); }
        }
      });
      ink(g, head, 6);
    }
    g.restore();

    // ---- the hair in front: from behind it covers all of her down to the waist; from the front it hides the face until the reveal
    if (back) { const bh = backHair(shY + 320); fillP(g, bh, HAIR); hairShine(bh, [-48, -22, 4, 30, 54], crown + 20, shY + 290); ink(g, bh, 6); }
    else for (const s of [-1, 1]) {
      const fx = state === 'stand' ? -s * 3 : state === 'reveal' ? (s < 0 ? 6 : 46) : s * 46;         // the curtain's inner edge at the face
      const cx = state === 'stand' ? -s * 2 : state === 'reveal' ? (s < 0 ? 2 : 30) : s * 28;         // ... and over the chest
      const cur = cr([[s * 3, crown + 2], [s * 52, crown + 22], [s * 68, hy - 10], [s * 70, hy + 60], [s * 66, chinY + 50], [s * 60, shY + 90], [s * 56 + sway(s), shY + 150],
        ...hairEnds(s * 48, s * 12, shY + 172, 4, s > 0 ? 7 : 11), [cx, shY + 100], [cx, chinY + 40], [fx, chinY - 10], [fx, hy - 20], [fx * 0.5 + s * 6, hy - 62]], 5).map(warp);
      fillP(g, cur, HAIR); hairShine(cur, [s * 20, s * 40, s * 58], crown + 30, shY + 170); ink(g, cur, 5.5);
    }
    if (scare) for (const st of [[[-6, crown + 10], [-20, hy - 22], [-10, hy + 30], [4, chinY + 44]], [[12, crown + 12], [28, hy - 8], [22, hy + 54]], [[-30, hy - 52], [-38, hy + 8], [-28, chinY + 14]], [[2, crown + 8], [8, hy - 30], [-4, hy + 20], [-14, chinY + 30]], [[30, hy - 60], [40, hy - 4], [36, hy + 40]]]) {
      const b = band(cr(st, 6, false).map(warp), 5, 1.2); fillP(g, b, HAIR); ink(g, b, 1.4);                  // wet strands across the face
    }
    // ---- the reaching hand (scare): raised beside the face, fingers spread at the lens
    if (scare) { arm(1, [[56, shR + 22], [118, shY - 30], [112, hy + 34]]); hand(g, 112, hy + 30, -Math.PI / 2 + 0.35, 1.35, 0.6); }
  };
})();
