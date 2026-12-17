// zz-horror-look: the horror night road for the white lady sample (2026-12-07), and a starting set for horror
// Ricks-style shorts. A narrow provincial road along z (x -2.5..2.5, z 20..-100) running into the fog.
//   left:  power poles with sagging wires, a mossy hollow-block wall with a rusty gate, two houses behind it
//          (one warm lit window, one cold TV glow upstairs)
//   right: a balete (twisted trunk strands, buttress roots, hanging aerial roots) with candle stubs at its foot,
//          bamboo, banana plants
//   lamps: A over the road just before the balete, B far down the road (it flickers); both are real spot lights, so they
//          throw warm pools on the road. Moths circle lamp A; low ground fog drifts.
// Only the characters are 2D cards (main.js); every prop and FX here is 3D geometry with the ink outline.
// Every animated thing is a closed-form function of the frame (stills and RESUME render out of order).
export function buildWorld(ctx) {
  const { THREE, scene, add, box, tbox, toon, texM, P, NP } = ctx;
  const world = new THREE.Group(); scene.add(world);
  const glowMats = [];                      // emissive materials, scaled by L.glow
  const r0 = P.rng(1849);
  const MC = {}; const mat = (c) => MC[c] || (MC[c] = toon({ color: c }));
  const glow = (c, k = 1, base = c) => { const m = toon({ color: base, emissive: new THREE.Color(c), emissiveIntensity: 0 }); m.userData.k = k; glowMats.push(m); return m; };
  const cyl = (rt, rb, h, n = 12) => new THREE.CylinderGeometry(rt, rb, h, n);
  const sph = (r, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);
  const G = (x = 0, y = 0, z = 0, parent = world, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };
  const V = (a) => new THREE.Vector3(...a);
  const tube = (pts, r, m, parent = world, cast = false) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), Math.max(12, pts.length * 5), r, 7, false), m, 0, 0, 0, parent, { cast });
  const sag = (a, b, s, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - s * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]); } return o; };
  const plane = (w, h, m, x, y, z, parent = world) => { const p = add(new THREE.PlaneGeometry(w, h), m, x, y, z, parent, { cast: false }); p.rotation.x = -Math.PI / 2; return p; };
  const rep = (m, x, y) => { m.map.repeat.set(x, y); return m; };
  const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  // ---------- materials (2-3 hue families: cold blue-grey, moss green, warm lamp) ----------
  const M = {
    road: rep(texM(NP.concrete(21), 1, 1, '#8a8a92'), 5 / 4, 120 / 4), dirt: rep(texM(P.dirt(7), 1, 1, '#9a8c7c'), 1, 60),
    weeds: rep(texM(NP.weeds(8), 1, 1, '#9aa890'), 110, 110),
    wall: texM(P.mossy(NP.blockWall(80, 6, 60, 11), 12, 1.4), 1, 1, '#8f9890'),
    houseA: texM(NP.blockWall(28, 22, 52, 14), 1, 1, '#b8b0a4'), houseB: texM(P.mossy(NP.blockWall(200, 10, 50, 15), 16, 0.8), 1, 1, '#a8acb0'),
    yero: texM(NP.yero(19, 1.0), 1, 1), yero2: texM(NP.yero(23, 0.8, [12, 30, 40]), 1, 1),
    bark: texM(NP.wood(30, 24, 17), 1, 1, '#9a948a'), root: mat('#5e5246'), rootD: mat('#4a4038'),
    leafD: mat('#1d3324'), leafM: mat('#26402c'), leafL: mat('#2f4f30'), bamboo: mat('#6f7a3e'), bambooD: mat('#56602e'),
    pole: mat('#a8a49c'), wire: mat('#141318'), iron: mat('#2c2a2e'), rust: mat('#6a3f2a'), lampPost: mat('#6a7078'),
    woodD: texM(NP.wood(22, 22, 19), 1, 1), stone: mat('#6e6c68'), wax: mat('#e8e0c8'), line: mat('#a8a28a'),
  };
  M.bark.map.center.set(0.5, 0.5); M.bark.map.rotation = Math.PI / 2; M.bark.map.repeat.set(3, 1);   // grain along the strands

  // ---------- ground, road ----------
  plane(320, 320, M.weeds, 0, -0.02, -40);
  plane(5, 120, M.road, 0, 0.005, -40);
  for (const s of [-1, 1]) plane(0.9, 120, M.dirt, s * 2.95, 0.002, -40);
  for (let z = 18; z > -98; z -= 4.2) add(box(0.12, 0.012, 1.7), M.line, 0, 0.012, z, world, { cast: false });   // faded centre line
  const tuft = (x, z, s = 1) => { const g = G(x, 0, z, world, r0() * 6);
    for (let i = 0; i < 5; i++) { const b = add(new THREE.ConeGeometry(0.05 * s, (0.35 + r0() * 0.3) * s, 4), i % 2 ? M.leafM : M.leafL, (r0() - 0.5) * 0.18 * s, 0.17 * s, (r0() - 0.5) * 0.18 * s, g, { cast: false });
      b.rotation.set((r0() - 0.5) * 0.6, 0, (r0() - 0.5) * 0.6); } return g; };
  for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1; tuft(s * (2.7 + r0() * 1.4), 16 - r0() * 70, 0.8 + r0() * 0.7); }
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, rk = add(sph(0.12 + r0() * 0.14, 7, 5), M.stone, s * (2.8 + r0() * 0.9), 0.04, 14 - r0() * 60); rk.scale.y = 0.5; }

  // ---------- left: the mossy wall with a rusty gate, power poles, two houses ----------
  const WX = -4.4;
  const wallSeg = (z0, z1) => { const L = z0 - z1, zc = (z0 + z1) / 2; add(tbox(0.2, 1.8, L, 2.2), M.wall, WX, 0.9, zc); add(box(0.32, 0.08, L + 0.04), mat('#8a8c84'), WX, 1.84, zc);
    for (let z = z0 - 0.1; z > z1; z -= 3.2) add(box(0.34, 1.9, 0.34), M.wall, WX, 0.95, z); };            // pilasters
  wallSeg(16, -16.6); wallSeg(-20.4, -46);
  { const g = G(WX, 0, -18.5); for (let i = 0; i < 13; i++) add(cyl(0.018, 0.018, 1.7, 6), M.rust, 0, 0.9, -1.7 + i * 0.28, g);
    for (const y of [0.25, 1.15, 1.72]) add(box(0.05, 0.06, 3.6), M.rust, 0, y, -0.03, g); }
  const POLES = [14, -6, -26, -46, -66];
  POLES.forEach((z, i) => { const g = G(-3.4, 0, z); add(cyl(0.12, 0.16, 9, 10), M.pole, 0, 4.5, 0, g); add(box(1.8, 0.12, 0.12), M.woodD, 0, 8.5, 0, g);
    if (i === 1) add(cyl(0.27, 0.27, 0.8, 12), mat('#7a8088'), 0.32, 7.5, 0, g);
    if (i < POLES.length - 1) for (const [dy, s, ox] of [[8.52, 0.45, -0.75], [8.52, 0.5, 0.75], [7.9, 0.65, 0]]) tube(sag([-3.4 + ox, dy, z], [-3.4 + ox, dy, POLES[i + 1]], s), 0.012, M.wire); });
  tube(sag([-3.4, 7.3, -6], [-6.4, 3.1, -8.6], 0.4), 0.008, M.wire);                                       // service drop to the lit house
  // a house; its front (local +z) faces the road (+x)
  const house = (x, z, o = {}) => {
    const w = o.w || 7, d = o.d || 6, h = 3.0 * (o.st || 1), g = G(x, 0, z, world, Math.PI / 2), fz = d / 2;
    add(tbox(w, h, d, 2.2), o.m || M.houseA, 0, h / 2, 0, g);
    const rf = add(tbox(w + 0.9, 0.06, d + 1.0, 1.8), o.roof || M.yero, 0, h + 0.3, 0.1, g); rf.rotation.x = Math.atan2(0.7, d + 1.0);
    add(box(0.95, 2.05, 0.06), M.woodD, -w * 0.3, 1.02, fz + 0.01, g);
    (o.wins || []).forEach(([wx, wy, lit]) => { const fr = mat('#5a5650');
      add(box(1.3, 1.0, 0.04), lit === 'warm' ? glow('#ffbf6a', 1.0, '#4a3a22') : lit === 'tv' ? glow('#8fb0d8', 0.45, '#20283a') : mat('#151a24'), wx, wy, fz + 0.01, g, { cast: false });
      for (const b of [0.53, -0.53]) add(box(1.42, 0.07, 0.1), fr, wx, wy + b, fz + 0.04, g);
      for (const s of [-1, 1]) add(box(0.07, 1.06, 0.1), fr, wx + s * 0.68, wy, fz + 0.04, g);
      for (let i = 1; i < 5; i++) add(box(0.025, 1.0, 0.025), M.iron, wx - 0.65 + i * 0.26, wy, fz + 0.09, g, { cast: false }); });   // window grille
    return g; };
  house(-9.4, -7.5, { wins: [[1.6, 2.15, 'warm']] });
  house(-8.8, -27, { st: 2, m: M.houseB, roof: M.yero2, wins: [[1.4, 1.6, null], [1.4, 4.4, 'tv'], [-1.6, 4.4, null]] });

  // ---------- street lamps with real spot lights (A by the balete, B far down the road, flickering) ----------
  const lamp = (x, z, side, I, cast) => { const g = G(x, 0, z); add(cyl(0.07, 0.1, 6, 8), M.lampPost, 0, 3, 0, g);
    const ax = -side * 1.2; tube([[0, 5.85, 0], [0, 6.3, 0], [ax * 0.4, 6.32, 0], [ax, 6.25, 0]], 0.05, M.lampPost, g, true);
    add(box(0.5, 0.12, 0.35), mat('#4a5058'), ax, 6.18, 0, g);
    const bulb = add(box(0.42, 0.04, 0.28), glow('#ffe2a8', 2.4, '#fff6dc'), ax, 6.1, 0, g, { cast: false });
    const s = new THREE.SpotLight('#ffcf8a', I, 0, 0.62, 0.75, 2); s.position.set(x + ax, 6.0, z); s.target.position.set(x + ax * 0.8, 0, z); world.add(s); world.add(s.target);
    if (cast) { s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0008; s.shadow.camera.near = 0.5; s.shadow.camera.far = 20; }
    return { s, bulb, I, head: [x + ax, 6.1, z] }; };
  const LA = lamp(2.9, -5.8, 1, 70, true), LB = lamp(-2.9, -24, -1, 110, false);
  const mothM = glow('#fff4d8', 1.0, '#f4eee0');
  const MOTHS = []; for (let i = 0; i < 6; i++) { const m = add(sph(0.016, 6, 5), mothM, 0, 0, 0, world, { cast: false }); m.userData.ndSkip = true;
    MOTHS.push({ m, ph: r0() * 6.28, r: 0.25 + r0() * 0.45, sp: 0.09 + r0() * 0.08, dy: -0.15 - r0() * 0.5 }); }

  // ---------- the balete (right, centre x 5.6, z -13) ----------
  const TX = 5.6, TZ = -13, BAL = G(TX, 0, TZ);
  add(cyl(0.45, 0.62, 6.4, 12), M.bark, 0, 3.2, 0, BAL);                                                  // the core
  for (let k = 0; k < 9; k++) { const a0 = (k / 9) * 6.283 + r0() * 0.3, tw = 0.9 + r0() * 0.6, pts = [];   // twisted strands, spread at the foot
    for (let j = 0; j <= 8; j++) { const t = j / 8, rr = 0.32 + 1.1 * Math.pow(1 - t, 3) + 0.5 * Math.pow(t, 3), a = a0 + tw * t;
      pts.push([Math.cos(a) * rr, j === 0 ? -0.05 : t * 6.4, Math.sin(a) * rr]); }
    tube(pts, 0.16 + r0() * 0.14, M.bark, BAL, true); }
  for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.283 + 0.4, s = 0.09 + r0() * 0.05;                       // buttress roots along the ground
    tube([[Math.cos(a) * 0.6, 0.5, Math.sin(a) * 0.6], [Math.cos(a + 0.15) * 1.6, 0.14, Math.sin(a + 0.15) * 1.6], [Math.cos(a + 0.3) * 2.6, 0.02, Math.sin(a + 0.3) * 2.6]], s, M.bark, BAL, true); }
  const BR = [];
  for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283 + 0.3, L = 2.4 + r0() * 2.0, up = 0.8 + r0() * 1.4;
    const p0 = [Math.cos(a) * 0.5, 5.6 + r0() * 0.8, Math.sin(a) * 0.5], p1 = [Math.cos(a) * L * 0.55, p0[1] + up * 0.7, Math.sin(a) * L * 0.55], p2 = [Math.cos(a) * L, p0[1] + up, Math.sin(a) * L];
    tube([p0, p1, p2], 0.11 + r0() * 0.05, M.bark, BAL, true); BR.push([p0, p1, p2]); }
  BR.forEach(([p0, p1, p2]) => { for (let i = 0; i < 6; i++) {                                               // aerial roots hanging from the branches
    const t = 0.25 + r0() * 0.75, top = t < 0.5 ? lerp3(p0, p1, t * 2) : lerp3(p1, p2, (t - 0.5) * 2);
    const L = 2.2 + r0() * (top[1] - 0.6), dx = (r0() - 0.5) * 0.25, dz = (r0() - 0.5) * 0.25;
    tube([top, [top[0] + dx * 0.5, top[1] - L * 0.5, top[2] + dz * 0.5], [top[0] + dx, Math.max(0.02, top[1] - L), top[2] + dz]], 0.014 + r0() * 0.02, i % 3 ? M.root : M.rootD, BAL); } });
  for (let i = 0; i < 12; i++) { const a = r0() * 6.283, rr = 0.7 + r0() * 0.4, y = 4.6 + r0() * 1.4, x = Math.cos(a) * rr, z = Math.sin(a) * rr;   // roots down the trunk
    tube([[x, y, z], [x * 1.05, y * 0.5, z * 1.05], [x * 1.12, 0.05, z * 1.12]], 0.02 + r0() * 0.02, M.root, BAL); }
  for (let k = 0; k < 11; k++) { const a = r0() * 6.283, rr = r0() * 3.4, s = add(sph(1.7 + r0() * 1.2, 12, 9), [M.leafD, M.leafM, M.leafL][k % 3], Math.cos(a) * rr, 8.2 + r0() * 1.8, Math.sin(a) * rr, BAL); s.scale.y = 0.62; }
  // candle stubs on a flat stone at its foot (road side), with their own warm light
  add(box(0.6, 0.06, 0.9), M.stone, 4.1, 0.03, -12.4);
  const flameM = glow('#ffb347', 2.6, '#ffd890');
  const CANDLES = [[4.05, -12.2, 0.12], [4.2, -12.65, 0.08], [3.95, -12.9, 0.15], [4.3, -11.85, 0.1]].map(([x, z, h]) => {
    add(cyl(0.028, 0.03, h, 8), M.wax, x, 0.06 + h / 2, z, world, { cast: false });
    const fl = add(new THREE.ConeGeometry(0.02, 0.07, 6), flameM, x, 0.06 + h + 0.035, z, world, { cast: false }); fl.userData.ndSkip = true; return fl; });
  const candleL = new THREE.PointLight('#ff9a3c', 1.6, 5, 2); candleL.position.set(4.1, 0.4, -12.4); world.add(candleL);

  // ---------- right: bamboo and banana plants; the far tree line and hills in the fog ----------
  const bamboo = (x, z, n = 9) => { const g = G(x, 0, z);
    for (let i = 0; i < n; i++) { const a = r0() * 6.283, rr = r0() * 0.5, h = 5 + r0() * 3, cx = Math.cos(a) * rr, cz = Math.sin(a) * rr;
      const c = add(cyl(0.045, 0.06, h, 7), i % 2 ? M.bamboo : M.bambooD, cx, h / 2, cz, g); c.rotation.set((r0() - 0.5) * 0.25, 0, (r0() - 0.5) * 0.3);
      for (let j = 0; j < 3; j++) { const lf = add(new THREE.ConeGeometry(0.22, 1.1, 4), M.leafM, cx + (r0() - 0.5) * 0.6, h * (0.7 + j * 0.1), cz + (r0() - 0.5) * 0.6, g, { cast: false });
        lf.scale.z = 0.2; lf.rotation.set(r0() * 2 - 1, r0() * 6, 2.2 + r0()); } }
    return g; };
  bamboo(7.2, -24); bamboo(6.6, -29, 11); bamboo(7.6, -35); bamboo(-6.2, -40, 8);
  const banana = (x, z, s = 1) => { const g = G(x, 0, z, world, r0() * 6); add(cyl(0.12 * s, 0.16 * s, 2.0 * s, 8), mat('#5a6a3a'), 0, 1.0 * s, 0, g);
    for (let i = 0; i < 6; i++) { const lf = G(0, 2.0 * s, 0, g, (i / 6) * 6.283 + r0() * 0.4); const b = add(box(0.42 * s, 0.02, 1.6 * s), i % 2 ? M.leafM : M.leafL, 0, 0.25 * s, 0.75 * s, lf); b.rotation.x = 0.55 + r0() * 0.5; }
    return g; };
  banana(4.4, -2.5, 1.1); banana(5.2, 3.5); banana(4.8, -19.5, 1.2); banana(-5.6, 6, 0.9);
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, t = add(sph(3 + r0() * 3, 10, 8), i % 3 ? M.leafD : M.leafM, s * (9 + r0() * 14), 2 + r0() * 3, -48 - r0() * 50, world, { cast: false }); t.scale.y = 0.8 + r0() * 0.5; }
  for (let i = 0; i < 8; i++) { const h = add(sph(40 + r0() * 30, 16, 9), mat('#22303a'), (-40 + i * 11 + r0() * 4) * 3, -18, -170 - r0() * 40, world, { cast: false }); h.scale.y = 0.55; }

  // ---------- low ground fog: soft sheets that drift (no ink: ndSkip) ----------
  const fogT = P.tex(P.radial('170,190,215', 0.5));
  const FOG = []; for (let i = 0; i < 7; i++) { const p = add(new THREE.PlaneGeometry(14, 9), new THREE.MeshBasicMaterial({ map: fogT, transparent: true, opacity: 0.22, depthWrite: false, fog: true, color: '#9fb2c8' }),
    (r0() - 0.5) * 8, 0.25 + r0() * 0.35, -4 - i * 8, world, { cast: false }); p.rotation.x = -Math.PI / 2; p.receiveShadow = false; p.userData.ndSkip = true; p.userData.x0 = p.position.x; p.renderOrder = 1; FOG.push(p); }

  // ---------- per-frame ----------
  const update = (W, f, L) => {
    const gl = L.glow ?? 1;
    for (const m of glowMats) m.emissiveIntensity = gl * m.userData.k;
    const fb = W.flickerB ?? 1;                                                                               // lamp B's stutter, from story.js
    LB.s.intensity = LB.I * fb; LB.bulb.material.emissiveIntensity = gl * 2.4 * (0.15 + 0.85 * fb);
    LA.s.intensity = LA.I * (W.dimA ?? 1);
    const ph = f * 0.31; candleL.intensity = 1.6 * (0.85 + 0.1 * Math.sin(ph) + 0.05 * Math.sin(ph * 2.7 + 1));
    CANDLES.forEach((c, i) => { c.scale.y = 1 + 0.18 * Math.sin(f * 0.37 + i * 1.7); });
    MOTHS.forEach((m) => { const a = f * m.sp + m.ph; m.m.position.set(LA.head[0] + Math.cos(a) * m.r, LA.head[1] + m.dy + Math.sin(a * 1.7) * 0.12, LA.head[2] + Math.sin(a) * m.r); });
    FOG.forEach((p, i) => { p.position.x = p.userData.x0 + Math.sin(f * 0.004 + i) * 1.5; });
  };
  return { update, LA, LB, BAL };
}
