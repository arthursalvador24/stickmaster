// parol world (2026-12-13): our own sets for "Bakit September Pa Lang, Pasko Na sa Pilipinas?", in the Ricks look (softly
// lit glossy 3D, no ink on the world, dense detail where the camera looks). Only the characters are 2D cards.
//   MALL at the origin: a two-storey atrium in September, x -12..12, z -10..10. Christmas tree (0, -3), the hanging parol
//     (3.2, 6.6, 1.2), the guard's pillar with the wall calendar (W.cal) and the speaker (W.music) at (-8, 3), the LED board on
//     the balcony (W.board), the glass front at z 10 on a blazing car park.
//   VILLAGE at x 100: a dawn road of nipa houses with paper parols in the windows, coconut palms, the church at z -42.
//   YARD at x 200: San Fernando. Houses round a yard, power poles (W.power), the giant lantern at (200, 0, -10) facing +z
//     (W.lant: 20 circuits, W.grow), the work shed at (206, 0, 3) with the rotor drum (W.roll, W.pins, W.tape, W.drum),
//     the town arch at z 13.5, today's festival crowd and bunting (W.fest).
// Every animated thing is a closed-form function of the frame (W comes from story.js worldAt). Blender export (bx): nothing
// animates by instance colour or texture swap; circuits are materials, everything else is matrices or visibility.
export const LANT = { x: 200, y: 4.5, z: -10 };   // the giant lantern's centre
export const DRUM = { x: 206, y: 1.13, z: 2.9 };   // the rotor drum's axis centre (axis along x)

export function buildWorld(ctx) {
  const { THREE, scene, add, box, std, stdT, P, NP } = ctx;
  const world = new THREE.Group(); scene.add(world);
  const glowMats = [];
  const MC = {}; const col = (c, o = {}) => { const k = c + JSON.stringify(o); return MC[k] || (MC[k] = std({ color: c, ...o })); };
  const glow = (c, k = 1, o = {}) => { const m = std({ color: c, emissive: new THREE.Color(c), emissiveIntensity: k, ...o }); m.userData.k = k; glowMats.push(m); return m; };
  const hot = (r, g, b, o = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), toneMapped: false, ...o });
  const tm = (canvas, rx = 1, ry = 1, o = {}) => stdT(canvas, rx, ry, o);
  const G = (x = 0, y = 0, z = 0, parent = world, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };
  const cyl = (rt, rb, h, n = 18, open = false) => new THREE.CylinderGeometry(rt, rb, h, n, 1, open);
  const sph = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  const plane = (w, h, m, x, y, z, parent = world, rx = -Math.PI / 2) => { const p = add(new THREE.PlaneGeometry(w, h), m, x, y, z, parent, { cast: false }); p.rotation.x = rx; return p; };
  const upright = (w, h, m, x, y, z, parent = world, ry = 0) => { const p = add(new THREE.PlaneGeometry(w, h), m, x, y, z, parent, { cast: false }); p.rotation.y = ry; return p; };
  const cv = NP.cv;
  const skip = (m) => { m.userData.ndSkip = true; m.frustumCulled = false; m.castShadow = false; return m; };
  const rod = (a, b, r, m, parent = world, n = 8) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
    const o = add(cyl(r, r, L, n), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, parent, { cast: false });
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return o; };
  const starShape = (R, r, n = 5) => { const s = new THREE.Shape();
    for (let k = 0; k < 2 * n; k++) { const a = Math.PI / 2 + k * Math.PI / n, q = k % 2 ? r : R; k ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    return s; };
  const rnd = P.rng(97);

  // ---------- painted textures (ours) ----------
  const shopFace = (seed, hue) => { const [c, g] = cv(512, 384), r = P.rng(seed); g.fillStyle = `hsl(${hue},40%,88%)`; g.fillRect(0, 0, 512, 384);
    for (let row = 0; row < 3; row++) { g.fillStyle = '#c8b89a'; g.fillRect(20, 110 + row * 100, 472, 8);
      for (let k = 0; k < 9; k++) { g.fillStyle = `hsl(${(hue + r() * 120) % 360},${50 + r() * 30}%,${45 + r() * 25}%)`; const w = 30 + r() * 18, h = 40 + r() * 40; g.fillRect(28 + k * 52, 110 + row * 100 - h, w, h); } }
    g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(0, 0, 512, 30); return c; };
  const SHOPS = [['BIBINGKA HUB', '#c8322e'], ['TINDAHAN NI NENA', '#2f6f8f'], ['SAPATOS ATBP', '#7a4aa0'], ['HALO-HALO CORNER', '#e07a2a'], ['PASKO GIFTS', '#1f8a4e'],
    ['TELA AT DAMIT', '#3a3f4a'], ['LAPTOP REPAIR', '#2a5aa0'], ['BOOKSTORE', '#8a3a2e']];
  const outside = () => { const [c, g] = cv(1024, 512), r = P.rng(71);   // the car park in the September sun, seen through the glass front
    const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#3a8ae8'); gr.addColorStop(1, '#bfe4ff'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 300);
    g.fillStyle = 'rgba(255,250,210,0.9)'; g.beginPath(); g.arc(820, 70, 46, 0, 7); g.fill(); g.fillStyle = 'rgba(255,250,210,0.25)'; g.beginPath(); g.arc(820, 70, 110, 0, 7); g.fill();
    g.fillStyle = '#e8dcc0'; g.fillRect(0, 300, 1024, 212); g.fillStyle = 'rgba(255,255,255,0.6)'; for (let x = 40; x < 1024; x += 120) g.fillRect(x, 330, 8, 150);
    for (let i = 0; i < 6; i++) { const x = 70 + i * 175 + r() * 30, y = 300; g.strokeStyle = '#6a4a2a'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 90, x + 6, y - 170); g.stroke();
      g.fillStyle = '#2f8a3a'; for (let k = 0; k < 7; k++) { const a = -Math.PI + k * Math.PI / 6; g.beginPath(); g.ellipse(x + 6 + Math.cos(a) * 46, y - 170 + Math.sin(a) * 18 + 10, 50, 12, a, 0, 7); g.fill(); } }
    for (let i = 0; i < 5; i++) { const x = 120 + i * 190, cs = ['#c8322e', '#f4f1ea', '#2a5aa0', '#3a3f4a', '#e8b53c'][i]; g.fillStyle = cs; g.fillRect(x, 400, 120, 46); g.fillRect(x + 20, 372, 76, 32); g.fillStyle = '#1a1a1e'; g.beginPath(); g.arc(x + 26, 448, 14, 0, 7); g.arc(x + 96, 448, 14, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,240,200,0.18)'; g.fillRect(0, 0, 1024, 512); return c; };
  const thermo = () => { const [c, g] = cv(256, 384); g.fillStyle = '#1f1f26'; g.fillRect(0, 0, 256, 384); g.fillStyle = '#d8322e'; g.fillRect(16, 16, 224, 352);
    NP.fitText(g, 'INIT', 128, 80, 200, 60, '#fff6dc'); NP.fitText(g, '34°C', 128, 200, 210, 130, '#fff6dc'); NP.fitText(g, 'GRABE!', 128, 320, 200, 50, '#ffe14a'); return c; };
  const ledBoard = (on) => { const [c, g] = cv(1024, 192); g.fillStyle = '#0c0d12'; g.fillRect(0, 0, 1024, 192);
    if (on) { NP.fitText(g, 'SEPTEMBER 1', 512, 70, 900, 92, '#ffd23a'); NP.fitText(g, 'MERRY CHRISTMAS!', 512, 150, 700, 54, '#ff5a4a'); }
    else { g.fillStyle = '#1a1c24'; for (let x = 8; x < 1024; x += 16) for (let y = 8; y < 192; y += 16) g.fillRect(x, y, 6, 6); }
    return c; };
  const noteTex = () => { const [c, g] = cv(128, 128); g.clearRect(0, 0, 128, 128); g.fillStyle = '#ffd23a'; g.strokeStyle = '#1f1f26'; g.lineWidth = 6;
    g.beginPath(); g.ellipse(44, 96, 22, 16, -0.4, 0, 7); g.fill(); g.stroke(); g.fillRect(60, 20, 10, 78); g.strokeRect(60, 20, 10, 78);
    g.beginPath(); g.moveTo(70, 20); g.quadraticCurveTo(110, 30, 104, 64); g.lineWidth = 10; g.strokeStyle = '#ffd23a'; g.stroke(); return c; };
  const nipa = () => { const [c, g] = cv(256, 256), r = P.rng(73); g.fillStyle = '#9a7a4a'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) { const x = r() * 256, y = r() * 256, v = 90 + r() * 80; g.strokeStyle = `rgba(${v + 40},${v + 10},${v - 40},0.55)`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 - r() * 8, y + 20 + r() * 14); g.stroke(); }
    for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(40,24,10,0.25)'; g.fillRect(0, y, 256, 4); } return c; };
  const sawali = () => { const [c, g] = cv(256, 256); g.fillStyle = '#c8a870'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 16) { g.fillStyle = (x / 16 + y / 16) % 2 ? '#b8955a' : '#d8bc84'; g.fillRect(x, y, 16, 16); g.strokeStyle = 'rgba(80,50,20,0.35)'; g.strokeRect(x, y, 16, 16); }
    return c; };
  const capiz = () => { const [c, g] = cv(128, 128); g.fillStyle = '#5a3a22'; g.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = '#fff2cf'; g.fillRect(6 + x * 30, 6 + y * 30, 26, 26); } return c; };
  const chalk1957 = () => { const [c, g] = cv(256, 192); g.fillStyle = '#5a3a22'; g.fillRect(0, 0, 256, 192); g.fillStyle = '#23302a'; g.fillRect(12, 12, 232, 168);
    NP.fitText(g, '1957', 128, 92, 210, 110, '#f4f1ea'); NP.fitText(g, 'PAROL SHOP', 128, 160, 190, 30, '#f2d24a'); return c; };
  const crowdTex = (seed) => { const [c, g] = cv(1024, 256), r = P.rng(seed); g.clearRect(0, 0, 1024, 256);
    const shirts = ['#c8322e', '#2f6f8f', '#e8b53c', '#f4f1ea', '#5a8a3a', '#7a4aa0', '#e07a2a', '#3a3f4a'];
    for (let row = 0; row < 3; row++) for (let k = 0; k < 34; k++) { const x = 16 + k * 30 + (row % 2) * 15 + r() * 6, y = 70 + row * 62;
      g.fillStyle = shirts[(r() * shirts.length) | 0]; g.fillRect(x - 12, y + 10, 24, 200); g.strokeStyle = '#1f1f26'; g.lineWidth = 3; g.strokeRect(x - 12, y + 10, 24, 200);
      g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, 11, 12, 0, 0, 7); g.fill(); g.stroke();
      if (r() < 0.35) { g.fillStyle = '#1e1714'; g.fillRect(x - 11, y - 12, 22, 7); }
      if (r() < 0.25) { g.fillStyle = '#9ad0ff'; g.fillRect(x + 10, y - 30, 12, 20); g.fillStyle = '#1f1f26'; g.fillRect(x + 14, y - 10, 4, 18); }   // a phone held up
    }
    return c; };
  const lit = (canvas, k) => tm(canvas, 1, 1, { emissive: new THREE.Color('#ffffff'), emissiveIntensity: k, emissiveMap: P.tex(canvas) });

  // ---------- materials ----------
  const M = {
    floor: tm(NP.tiles('#f4efe4', '#e6decd', 4, '#c4b8a4', 3), 12, 10, { roughness: 0.18 }),
    cream: std({ color: '#efe6d2', roughness: 0.55 }), creamD: std({ color: '#d8ccb0', roughness: 0.6 }),
    glass: std({ color: '#b8d0dc', transparent: true, opacity: 0.18, roughness: 0.04, depthWrite: false }),
    chrome: std({ color: '#d4d8de', metalness: 0.95, roughness: 0.12 }), steel: std({ color: '#5a6068', metalness: 0.6, roughness: 0.35 }),
    black: std({ color: '#141418', roughness: 0.35 }), white: std({ color: '#f6f4ee', roughness: 0.35 }),
    wood: tm(NP.wood(24, 34, 15), 1, 1, { roughness: 0.45 }), woodL: tm(NP.wood(32, 52, 16), 1, 1, { roughness: 0.45 }),
    green: std({ color: '#1f6a3a', roughness: 0.6 }), greenD: std({ color: '#174f2c', roughness: 0.65 }),
    gold: std({ color: '#e0b040', metalness: 0.8, roughness: 0.25 }), red: std({ color: '#c8262a', roughness: 0.25, metalness: 0.2 }),
    blue: std({ color: '#2a5ad0', roughness: 0.25, metalness: 0.2 }), paper: std({ color: '#f6f0de', roughness: 0.8 }),
    dirt: tm(P.dirt(17), 14, 30, { roughness: 0.95 }), conc: tm(NP.concrete(19), 10, 12, { roughness: 0.85 }),
    nipa: tm(nipa(), 2, 2, { roughness: 0.9 }), sawali: tm(sawali(), 2, 1, { roughness: 0.85 }), bamboo: std({ color: '#b89a5a', roughness: 0.6 }),
    stone: tm(P.stone(21, 36, 12, 66), 3, 3, { roughness: 0.85 }), yero: tm(NP.yero(23, 0.5), 2, 2, { roughness: 0.5, metalness: 0.3 }),
    block: tm(NP.blockWall(40, 20, 78, 25), 2, 1, { roughness: 0.85 }), trunk: std({ color: '#7a5a3a', roughness: 0.85 }), frond: std({ color: '#4a9a3a', roughness: 0.7, side: THREE.DoubleSide }),
    alu: std({ color: '#dfe3ea', metalness: 0.45, roughness: 0.3 }), pin: std({ color: '#1c1b20', metalness: 0.6, roughness: 0.3 }), tape: std({ color: '#e4d6a8', roughness: 0.9 }),
    copper: std({ color: '#d2793e', metalness: 0.9, roughness: 0.25 }), wire: std({ color: '#18181c', roughness: 0.5 }),
    window: glow('#ffcf8a', 1.0), capiz: lit(capiz(), 0.9),
  };
  const glowTex = P.tex(P.radial('255,255,255', 1));
  const tmpM = new THREE.Matrix4();

  // ================= MALL =================
  const MALL = G();
  plane(24, 20, M.floor, 0, 0, 0, MALL);
  plane(24, 20, std({ color: '#fbf6ec', roughness: 0.9, emissive: new THREE.Color('#8a7e6a'), emissiveIntensity: 0.5 }), 0, 10, 0, MALL, Math.PI / 2);
  plane(6, 14, glow('#fff8ec', 1.2), 0, 9.95, 0, MALL, Math.PI / 2);   // the skylight
  // shop fronts: ground floor (back wall z -10, side walls x +-12), the upper floor behind the balcony
  const shop = (i, x, y, z, ry) => { const g = G(x, y, z, MALL, ry), [name, sc] = SHOPS[i % SHOPS.length], face = shopFace(30 + i, (i * 47) % 360), sg = NP.sign([name], { bg: sc, fg: '#fff6dc', border: '#f2c14e', seed: 40 + i });
    upright(4.0, 3.0, lit(face, 0.45), 0, 1.5, -0.4, g); upright(4.0, 3.0, M.glass, 0, 1.5, 0.02, g);
    for (const s of [-1, 1]) add(box(0.14, 3.0, 0.14), M.chrome, s * 2.05, 1.5, 0.02, g, { cast: false });
    add(box(4.4, 0.8, 0.2), lit(sg, 0.25), 0, 3.45, 0.05, g, { cast: false }); add(box(4.4, 0.12, 0.6), M.creamD, 0, 3.0, 0.3, g, { cast: false });
    for (let k = 0; k < 3; k++) add(box(0.5, 0.9, 0.4), col(['#e8b53c', '#c8322e', '#2f6f8f'][(i + k) % 3], { roughness: 0.4 }), -1.2 + k * 1.2, 0.45, 0.6, g);   // display boxes at the door
    return g; };
  for (let k = 0; k < 5; k++) { shop(k, -9.6 + k * 4.8, 0, -9.8, 0); shop(k + 3, -9.6 + k * 4.8, 5, -9.8, 0); }
  for (let k = 0; k < 3; k++) { shop(k + 5, -11.8, 0, -6 + k * 4.8, Math.PI / 2); shop(k + 1, 11.8, 0, -6 + k * 4.8, -Math.PI / 2); }
  add(box(24, 10, 0.2), M.cream, 0, 5, -10.2, MALL, { cast: false }); for (const s of [-1, 1]) add(box(0.2, 10, 20), M.cream, s * 12.2, 5, 0, MALL, { cast: false });
  // the upper floor: balcony slab round three sides, glass rail with a chrome top, the LED board on its front
  add(box(24, 0.45, 3.2), M.cream, 0, 4.8, -8.4, MALL, { cast: false }); for (const s of [-1, 1]) add(box(3.0, 0.45, 16), M.cream, s * 10.5, 4.8, 0, MALL, { cast: false });
  upright(18, 1.0, M.glass, 0, 5.55, -6.8, MALL); rod([-9, 6.05, -6.8], [9, 6.05, -6.8], 0.04, M.chrome, MALL);
  for (const s of [-1, 1]) { upright(14.8, 1.0, M.glass, s * 9.0, 5.55, 0.6, MALL, Math.PI / 2); rod([s * 9, 6.05, -6.8], [s * 9, 6.05, 8], 0.04, M.chrome, MALL); }
  const BOARD_OFF = upright(6.0, 1.12, hot(1, 1, 1, { map: P.tex(ledBoard(false)) }), 5, 4.9, -6.66, MALL);
  const BOARD_ON = upright(6.0, 1.12, hot(1.6, 1.6, 1.6, { map: P.tex(ledBoard(true)) }), 5, 4.9, -6.64, MALL);
  for (let k = 0; k < 9; k++) { const t = add(new THREE.TorusGeometry(0.9, 0.06, 6, 16, Math.PI), k % 2 ? M.gold : M.red, -8 + k * 2 + 1, 4.45, -6.75, MALL, { cast: false }); t.rotation.z = Math.PI; }   // tinsel
  for (const [x, z] of [[-8, 3], [8, 3], [-8, -5], [8, -5]]) { add(box(0.8, 10, 0.8), M.cream, x, 5, z, MALL); add(box(0.9, 0.2, 0.9), M.gold, x, 0.1, z, MALL, { cast: false }); }
  // the glass front at z 10 and the car park beyond in the September sun
  upright(24, 10, M.glass, 0, 5, 9.9, MALL, Math.PI); for (let x = -12; x <= 12; x += 3) add(box(0.12, 10, 0.12), M.steel, x, 5, 9.9, MALL, { cast: false });
  add(box(24, 0.15, 0.15), M.steel, 0, 3.2, 9.9, MALL, { cast: false });
  upright(46, 23, hot(1.25, 1.2, 1.1, { map: P.tex(outside()) }), 0, 9, 24, MALL, Math.PI);
  plane(40, 14, std({ color: '#efe2c2', roughness: 0.9 }), 0, -0.02, 17, MALL);
  const TH = G(4.5, 0, 12.5, MALL, Math.PI); add(box(1.1, 1.65, 0.12), tm(thermo()), 0, 2.4, 0, TH); add(box(0.1, 1.6, 0.1), M.steel, 0, 0.8, 0.05, TH);
  // the Christmas tree: five tiers, baubles, a warm light string, a gold star, presents
  const TREE = G(0, 0, -3, MALL);
  [[2.4, 2.0, 1.4], [2.0, 1.8, 2.7], [1.6, 1.6, 3.9], [1.15, 1.4, 5.0], [0.7, 1.2, 6.0]].forEach(([r, h, y], i) => add(new THREE.ConeGeometry(r, h, 24), i % 2 ? M.greenD : M.green, 0, y, 0, TREE));
  add(cyl(0.28, 0.32, 0.6, 12), M.wood, 0, 0.3, 0, TREE);
  [M.red, M.gold, M.blue].forEach((m) => { const im = skip(new THREE.InstancedMesh(sph(0.13, 12, 8), m, 40));
    for (let i = 0; i < 40; i++) { const y = 0.9 + rnd() * 5.3, R = 2.3 * (1 - (y - 0.4) / 6.8) + 0.06, a = rnd() * 6.28; tmpM.makeTranslation(Math.cos(a) * R, y, Math.sin(a) * R); im.setMatrixAt(i, tmpM); } TREE.add(im); });
  const TLM = hot(2.2, 1.7, 0.9), TL = skip(new THREE.InstancedMesh(sph(0.045, 8, 6), TLM, 220));
  for (let i = 0; i < 220; i++) { const t = i / 220, y = 0.8 + t * 5.6, R = 2.35 * (1 - (y - 0.4) / 6.8) + 0.08, a = t * 6.28 * 9; tmpM.makeTranslation(Math.cos(a) * R, y, Math.sin(a) * R); TL.setMatrixAt(i, tmpM); } TREE.add(TL);
  const tstar = add(new THREE.ExtrudeGeometry(starShape(0.55, 0.24), { depth: 0.1, bevelEnabled: false }), hot(2.4, 1.9, 0.6), 0, 7.0, -0.05, TREE, { cast: false });
  for (let k = 0; k < 9; k++) { const a = k * 0.7, r = 2.6 + (k % 2) * 0.5, s = 0.45 + (k % 3) * 0.18;
    add(box(s, s * 0.8, s), col(['#c8322e', '#2f6f8f', '#e8b53c', '#f4f1ea', '#5a8a3a'][k % 5], { roughness: 0.4 }), Math.cos(a) * r, s * 0.4, Math.sin(a) * r, TREE).rotation.y = a;
    add(box(s + 0.01, s * 0.8 + 0.01, 0.07), M.gold, Math.cos(a) * r, s * 0.4, Math.sin(a) * r, TREE, { cast: false }).rotation.y = a; }
  // the hanging parol over the atrium: a 2 m star of red and gold, lit inside, two tails, on a rope from the ceiling
  const MPAR = G(3.2, 6.6, 1.2, MALL), MPB = G(0, 0, 0, MPAR);   // MPB sways; in January MPAR comes down (W.down)
  add(new THREE.ExtrudeGeometry(starShape(1.05, 0.46), { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), std({ color: '#d42a2a', emissive: new THREE.Color('#ff5a3a'), emissiveIntensity: 0.35, roughness: 0.45 }), 0, 0, -0.11, MPB);
  add(new THREE.ExtrudeGeometry(starShape(0.62, 0.27), { depth: 0.26, bevelEnabled: false }), hot(2.6, 2.0, 0.7), 0, 0, -0.13, MPB, { cast: false });
  add(new THREE.TorusGeometry(1.18, 0.035, 8, 40), M.gold, 0, 0, 0, MPB, { cast: false });
  for (const s of [-1, 1]) add(box(0.12, 1.5, 0.02), std({ color: s < 0 ? '#f2d24a' : '#f4f1ea', roughness: 0.6 }), s * 0.32, -1.45, 0, MPB, { cast: false }).rotation.z = s * 0.12;
  const MROPE = add(cyl(0.012, 0.012, 1, 6), M.wire, 0, 0, 0, MPAR, { cast: false });   // unit length, scaled to reach the ceiling
  // the guard's pillar: the wall calendar (W.cal), the speaker (W.music), his podium and bench
  const CAL = G(-8, 0, 3.42, MALL); add(box(0.06, 0.06, 0.04), M.steel, 0, 2.08, 0.02, CAL, { cast: false });
  const MONTHS = ['SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER', 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER'];   // W.cal.i 0-4 the season, 4-12 the wait
  const CALP = MONTHS.map((m, i) => { const g = G(0, 2.06, 0.03, CAL); add(new THREE.PlaneGeometry(0.56, 0.7), tm(NP.calendar(m, m === 'DECEMBER', ['#d9322e', '#e07a2a', '#7a4aa0', '#1f8a4e', '#2a5aa0', '#c8327a', '#3a8a6a', '#e0a030', '#5a6ab0', '#2a9ac8', '#8a5a32', '#4a4a8a', '#d9322e'][i])), 0, -0.35, 0, g, { cast: false }); return g; });
  const SPK = G(-8, 3.4, 3.4, MALL); add(box(0.5, 0.75, 0.32), M.black, 0, 0, 0.16, SPK); for (const y of [0.16, -0.14]) add(cyl(0.15, 0.15, 0.02, 20), std({ color: '#2a2c34', roughness: 0.6 }), 0, y, 0.33, SPK, { cast: false }).rotation.x = Math.PI / 2;
  const NOTES = [...Array(6)].map(() => skip(add(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: P.tex(noteTex()), transparent: true, alphaTest: 0.4, toneMapped: false }), -8, -50, 3.6, world, { cast: false })));
  { const g = G(-6.4, 0, 5.6, MALL, 0.3); add(box(1.0, 1.1, 0.6), M.wood, 0, 0.55, 0, g); add(box(1.1, 0.06, 0.7), M.woodL, 0, 1.12, 0, g, { cast: false });
    add(box(0.5, 0.02, 0.35), M.paper, 0.1, 1.16, 0, g, { cast: false }); add(cyl(0.03, 0.03, 0.2, 8), M.black, -0.3, 1.25, 0.1, g); }
  { const g = G(-5.2, 0, 3.9, MALL, 0.2); add(box(1.8, 0.08, 0.5), M.woodL, 0, 0.45, 0, g); for (const s of [-1, 1]) add(box(0.08, 0.45, 0.45), M.steel, s * 0.8, 0.22, 0, g); }   // the bench
  // a bibingka kiosk and potted palms; shoppers on the balcony (crowd cards)
  { const g = G(5.6, 0, 5.2, MALL, -0.4); add(box(1.6, 1.0, 0.8), M.red, 0, 0.5, 0, g); add(box(1.8, 0.06, 1.0), M.woodL, 0, 1.03, 0, g, { cast: false });
    for (const s of [-1, 1]) add(box(0.05, 1.2, 0.05), M.gold, s * 0.85, 1.65, 0.45, g, { cast: false }); add(box(1.9, 0.45, 0.06), tm(NP.sign(['BIBINGKA'], { bg: '#1f8a4e', seed: 55 })), 0, 2.3, 0.45, g, { cast: false });
    for (let k = 0; k < 4; k++) add(cyl(0.16, 0.16, 0.05, 16), col('#f2c86a', { roughness: 0.6 }), -0.55 + k * 0.36, 1.09, 0.1, g); }
  for (const [x, z] of [[-10.5, 7.5], [10.5, 7.5], [-3.6, -8.2], [3.6, -8.2]]) { const g = G(x, 0, z, MALL); add(cyl(0.35, 0.28, 0.6, 14), col('#b8955a', { roughness: 0.7 }), 0, 0.3, 0, g);
    for (let k = 0; k < 7; k++) { const a = k * 0.9, f = add(new THREE.ConeGeometry(0.12, 1.4, 6), M.frond, Math.cos(a) * 0.25, 1.2, Math.sin(a) * 0.25, g, { cast: false }); f.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); } }
  for (const x of [-6, 6]) upright(5, 1.4, new THREE.MeshBasicMaterial({ map: P.tex(crowdTex(60 + x)), transparent: true, alphaTest: 0.5 }), x, 5.7, -7.0, MALL);

  // ================= VILLAGE (x 100): the dawn road to Simbang Gabi =================
  const VX = 100, VIL = G(VX, 0, 0);
  plane(26, 70, M.dirt, 0, 0, -18, VIL); plane(80, 120, std({ color: '#3a5a30', roughness: 0.95 }), 0, -0.03, -20, VIL);
  const kubo = (x, z, ry, i) => { const g = G(x, 0, z, VIL, ry);
    for (const [px, pz] of [[-1.6, -1.3], [1.6, -1.3], [-1.6, 1.3], [1.6, 1.3]]) add(cyl(0.09, 0.1, 1.0, 8), M.bamboo, px, 0.5, pz, g);
    add(box(3.5, 0.12, 2.9), M.woodL, 0, 1.0, 0, g); add(box(3.4, 2.0, 2.8), M.sawali, 0, 2.06, 0, g);
    const roof = add(new THREE.ConeGeometry(2.9, 1.9, 4), M.nipa, 0, 3.95, 0, g); roof.rotation.y = Math.PI / 4; roof.scale.set(1.15, 1, 1.0);
    upright(0.9, 0.8, M.window, -0.9, 2.2, 1.41, g); for (const s of [-1, 1]) add(box(0.06, 0.9, 0.06), M.wood, -0.9 + s * 0.48, 2.2, 1.43, g, { cast: false });
    add(box(0.8, 1.7, 0.05), M.wood, 1.1, 1.95, 1.42, g, { cast: false });
    const st = G(1.1, 0, 1.6, g); for (let k = 0; k < 3; k++) add(box(0.7, 0.06, 0.28), M.bamboo, 0, 0.25 + k * 0.28, 0.6 - k * 0.24, st);
    const pp = G(-0.9, 3.0, 1.62, g); add(new THREE.ExtrudeGeometry(starShape(0.32, 0.14), { depth: 0.06, bevelEnabled: false }), std({ color: ['#d8322e', '#f2c230', '#2a8a4a', '#e07aa8'][i % 4], emissive: new THREE.Color(['#ff5a3a', '#ffd23a', '#4aca6a', '#ff8ac0'][i % 4]), emissiveIntensity: 0.9 }), 0, 0, 0, pp);
    for (const s of [-1, 1]) add(box(0.04, 0.5, 0.01), M.paper, s * 0.1, -0.5, 0.03, pp, { cast: false });
    return g; };
  [[-6.2, 6, 0.1], [6.2, 2, -0.1], [-6.4, -6, 0.05], [6.2, -9, -0.05], [-6.2, -17, 0], [6.4, -20, 0.08], [-6.6, -27, -0.1], [6.6, -30, 0]].forEach(([x, z, r], i) => kubo(x, z, (x < 0 ? Math.PI / 2 : -Math.PI / 2) + r, i));
  const palm = (x, z, h, lean, parent) => { const g = G(x, 0, z, parent, lean * 3); let px = 0, py = 0;
    for (let k = 0; k < 7; k++) { const nx = px + lean * 0.25 * (k + 1) * 0.3, ny = py + h / 7; rod([px, py, 0], [nx, ny, 0], 0.17 - k * 0.012, M.trunk, g); px = nx; py = ny; }
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, f = add(new THREE.ConeGeometry(0.5, 2.8, 4), M.frond, px + Math.cos(a) * 1.1, py - 0.35, Math.sin(a) * 1.1, g, { cast: false });
      f.rotation.order = 'YXZ'; f.rotation.set(0, -a + Math.PI / 2, 0); f.rotateX(2.0); f.scale.set(1, 1, 0.08); }   // a broad blade drooping outward
    for (let k = 0; k < 4; k++) add(sph(0.16, 8, 6), col('#5a7a2a'), px + Math.cos(k * 1.6) * 0.2, py - 0.25, Math.sin(k * 1.6) * 0.2, g);
    return g; };
  [[-10, 0, 8, 0.4], [9.5, -4, 9, -0.3], [-9.5, -12, 7.5, 0.2], [10, -15, 8.5, -0.5], [-10.5, -23, 9, 0.3], [9, -26, 7, -0.2], [-3.5, -36, 8, 0.2], [4.5, -35, 7.5, -0.3]].forEach(([x, z, h, l]) => palm(x, z, h, l, VIL));
  for (const s of [-1, 1]) for (let z = 8; z > -34; z -= 1.2) { add(cyl(0.035, 0.04, 1.0, 6), M.bamboo, s * 4.0, 0.5, z, VIL); rod([s * 4.0, 0.75, z], [s * 4.0, 0.75, z - 1.2], 0.025, M.bamboo, VIL); }
  // the church at the end of the road: stone facade, bell tower, a lit door and rose window
  const CH = G(0, 0, -42, VIL);
  add(box(12, 9, 2), M.stone, 0, 4.5, 0, CH); add(box(4, 14, 4), M.stone, -7.5, 7, 0.5, CH);
  const ped = add(new THREE.ConeGeometry(7.2, 3.0, 4), M.stone, 0, 10.4, 0, CH); ped.rotation.y = Math.PI / 4; ped.scale.set(1, 1, 0.2);
  add(new THREE.ConeGeometry(2.6, 3, 4), col('#6a3a2a'), -7.5, 15.5, 0.5, CH).rotation.y = Math.PI / 4;
  upright(2.4, 3.6, glow('#ffc070', 2.2), 0, 1.8, 1.02, CH); add(new THREE.CircleGeometry(1.0, 24), glow('#ffb860', 1.6), 0, 6.4, 1.02, CH, { cast: false });
  for (const s of [-1, 1]) { upright(0.8, 2.0, glow('#ffc070', 1.3), s * 3.6, 4.6, 1.02, CH); add(box(0.6, 9, 0.6), M.stone, s * 6.0, 4.5, 1.1, CH); }
  upright(1.0, 1.6, glow('#ffc070', 1.2), -7.5, 10.5, 2.52, CH);
  const chL = new THREE.PointLight('#ffb870', 6, 30, 1.6); chL.position.set(VX, 2.4, -38.5); world.add(chL);
  for (const [x, z] of [[-4.4, -6], [4.4, -20]]) { const l = new THREE.PointLight('#ffc080', 2.5, 9, 1.6); l.position.set(VX + x, 2.6, z); world.add(l); }

  // ================= YARD (x 200): San Fernando, the giant lantern =================
  const YX = 200, YARD = G(YX, 0, 0);
  plane(40, 50, M.conc, 0, 0, -4, YARD); plane(120, 120, std({ color: '#2a3a24', roughness: 0.95 }), 0, -0.03, -10, YARD);
  const house = (x, z, ry, i, w = 6, h = 6) => { const g = G(x, 0, z, YARD, ry);
    add(box(w, 2.8, 5), M.block, 0, 1.4, 0, g); add(box(w + 0.4, 0.2, 5.4), M.creamD, 0, 2.9, 0, g, { cast: false });
    add(box(w, h - 3.0, 5), col(['#c8a870', '#9ab8c8', '#e8d0a0', '#b8c8a0'][i % 4], { roughness: 0.75 }), 0, 3.0 + (h - 3.0) / 2, 0, g);
    for (const s of [-1, 1]) add(box(w + 0.8, 0.1, 3.3), M.yero, 0, h + 0.55, s * 1.4, g).rotation.x = -s * 0.35;
    for (const s of [-1, 1]) { const wn = G(s * w * 0.25, 4.4, 2.52, g); upright(1.4, 1.1, M.capiz, 0, 0, 0, wn); add(box(1.55, 0.08, 0.1), M.wood, 0, -0.6, 0.04, wn, { cast: false }); }
    upright(1.0, 2.1, M.wood, -w * 0.25, 1.05, 2.52, g); upright(1.4, 1.0, M.window, w * 0.25, 1.5, 2.52, g);
    const pp = G(w * 0.25, 2.3, 2.62, g); add(new THREE.ExtrudeGeometry(starShape(0.35, 0.15), { depth: 0.05, bevelEnabled: false }), std({ color: '#d8322e', emissive: new THREE.Color('#ff6a3a'), emissiveIntensity: 1.0 }), 0, 0, 0, pp);
    return g; };
  house(-11, 4, Math.PI / 2, 0); house(-11, -4, Math.PI / 2, 1, 6.5, 6.4); house(-11, -12, Math.PI / 2, 2); house(11, 5, -Math.PI / 2, 3); house(11, -3, -Math.PI / 2, 0, 6, 5.6); house(11, -11, -Math.PI / 2, 1, 6.5, 6.2);
  house(-5, -19, 0, 2, 7, 6.2); house(3, -19.5, 0, 3, 7, 5.8); house(10.5, -19, 0, 0, 6, 6);
  // power poles and wires (W.power lights the street bulbs pole by pole)
  const POLES = [[-6, 9], [-6, -1], [-6, -11], [6.5, 7], [6.5, -6]], PB = [];
  POLES.forEach(([x, z]) => { const d = x < 0 ? 1 : -1; add(cyl(0.12, 0.15, 8, 10), M.wood, x, 4, z, YARD); add(box(1.6, 0.1, 0.1), M.wood, x, 7.4, z, YARD, { cast: false });
    for (const s of [-1, 1]) add(cyl(0.04, 0.05, 0.12, 8), M.white, x + s * 0.7, 7.5, z, YARD, { cast: false });
    rod([x, 5.6, z], [x + d * 0.9, 5.9, z], 0.03, M.steel, YARD); add(cyl(0.18, 0.05, 0.12, 12), M.steel, x + d * 0.95, 5.86, z, YARD, { cast: false });
    PB.push(add(sph(0.09, 10, 8), hot(0.15, 0.14, 0.12), x + d * 0.95, 5.76, z, YARD, { cast: false })); });
  for (const [a, b] of [[0, 1], [1, 2], [3, 4], [0, 3]]) for (const s of [-1, 1]) rod([POLES[a][0] + s * 0.7, 7.5, POLES[a][1]], [POLES[b][0] + s * 0.7, 7.5, POLES[b][1]], 0.012, M.wire, YARD, 4);
  const PWR = new THREE.PointLight('#ffd9a0', 0, 9, 1.6); PWR.position.set(YX - 5, 5.5, 9); world.add(PWR);
  // the town arch at the yard's mouth
  { const g = G(0, 0, 13.5, YARD), sg = NP.sign(['SAN FERNANDO', 'PAMPANGA'], { w: 1024, h: 304, bg: '#1f4a8a', fg: '#fff6dc', border: '#f2c14e', seed: 61 });
    for (const s of [-1, 1]) add(box(0.6, 7.2, 0.6), M.stone, s * 3.9, 3.6, 0, g);
    add(box(7.4, 2.2, 0.3), lit(sg, 0.3), 0, 6.6, 0, g); }
  // the giant lantern: 20 circuits (ring r 0-3 x sector s 0-4), each with its own bulb and panel material, on a steel stand
  const LG = G(LANT.x - YX, 0, LANT.z, YARD);   // W.grow scales this
  const LF = G(0, LANT.y, 0, LG);
  for (const s of [-1, 1]) { add(box(0.18, LANT.y + 0.6, 0.18), M.steel, s * 2.0, (LANT.y + 0.6) / 2, -0.5, LG); add(box(0.4, 0.3, 1.2), M.steel, s * 2.0, 0.15, -0.5, LG); }
  add(box(4.6, 0.18, 0.18), M.steel, 0, 0.6, -0.5, LG);
  add(new THREE.CircleGeometry(3.95, 48), std({ color: '#0e0e12', roughness: 0.6 }), 0, 0, -0.12, LF);
  const HUES = ['#ff2a2a', '#ffd21e', '#2ad24a', '#2a8aff', '#ff3ad2'];
  const CIRC = []; for (let r = 0; r < 4; r++) for (let s = 0; s < 5; s++) { const base = new THREE.Color(HUES[(s + r * 2) % 5]); CIRC.push({ r, s, base, bulb: hot(1, 1, 1), panel: hot(base.r, base.g, base.b), pts: [] }); }
  const cof = (r, a) => CIRC[r * 5 + ((Math.floor((((a - Math.PI / 2 + Math.PI / 5) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (2 * Math.PI / 5)) % 5) + 5) % 5];
  const SV = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? 0.95 : 2.05; SV.push([Math.cos(a) * q, Math.sin(a) * q]); }
  for (let k = 0; k < 10; k++) { const [x0, y0] = SV[k], [x1, y1] = SV[(k + 1) % 10], n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.12);
    for (let i = 0; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; cof(0, Math.atan2(y, x)).pts.push([x, y, 0.06]); } }
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; cof(0, a).pts.push([Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0.08]); }
  for (const [r, R] of [[1, 2.4], [2, 2.9]]) { const n = Math.round(6.283 * R / 0.1); for (let i = 0; i < n; i++) { const a = i / n * 6.283; cof(r, a).pts.push([Math.cos(a) * R, Math.sin(a) * R, 0.05]); } }
  for (let i = 0; i < 20; i++) { const a = Math.PI / 2 + i / 20 * 6.283; for (let k = 0; k < 6; k++) { const R = 3.25 + k * 0.12; cof(3, a).pts.push([Math.cos(a) * R, Math.sin(a) * R, 0.04]); } }   // ring 3: twenty rays
  for (let i = 0; i < 120; i++) { const a = i / 120 * 6.283; cof(3, a).pts.push([Math.cos(a) * 3.2, Math.sin(a) * 3.2, 0.04]); }
  const bulbGeo = sph(0.05, 8, 6);
  CIRC.forEach((c) => { const im = skip(new THREE.InstancedMesh(bulbGeo, c.bulb, c.pts.length)); c.pts.forEach((p, i) => { tmpM.makeTranslation(...p); im.setMatrixAt(i, tmpM); }); LF.add(im); });
  for (let s = 0; s < 5; s++) { const a0 = Math.PI / 2 + s * 2 * Math.PI / 5, sh = new THREE.Shape();   // the star's five points (ring 0)
    sh.moveTo(0, 0); sh.lineTo(Math.cos(a0 - Math.PI / 5) * 0.95, Math.sin(a0 - Math.PI / 5) * 0.95); sh.lineTo(Math.cos(a0) * 2.05, Math.sin(a0) * 2.05); sh.lineTo(Math.cos(a0 + Math.PI / 5) * 0.95, Math.sin(a0 + Math.PI / 5) * 0.95); sh.lineTo(0, 0);
    add(new THREE.ShapeGeometry(sh), cof(0, a0).panel, 0, 0, 0, LF, { cast: false }); }
  for (const [r, r0, r1] of [[1, 2.15, 2.65], [2, 2.65, 3.15]]) for (let s = 0; s < 5; s++) { const a0 = Math.PI / 2 - Math.PI / 5 + s * 2 * Math.PI / 5;   // two annuli in five sectors
    add(new THREE.RingGeometry(r0, r1, 12, 1, a0, 2 * Math.PI / 5), cof(r, a0 + Math.PI / 5).panel, 0, 0, -0.02, LF, { cast: false }); }
  for (let i = 0; i < 20; i++) { const a = Math.PI / 2 + i / 20 * 6.283, sh = new THREE.Shape(); sh.moveTo(Math.cos(a - 0.06) * 3.15, Math.sin(a - 0.06) * 3.15); sh.lineTo(Math.cos(a) * 3.95, Math.sin(a) * 3.95); sh.lineTo(Math.cos(a + 0.06) * 3.15, Math.sin(a + 0.06) * 3.15);
    add(new THREE.ShapeGeometry(sh), cof(3, a).panel, 0, 0, -0.02, LF, { cast: false }); }
  for (const R of [2.15, 2.65, 3.15]) add(new THREE.TorusGeometry(R, 0.03, 6, 64), M.steel, 0, 0, 0.02, LF, { cast: false });
  const LL = [0, 1, 2].map(() => { const l = new THREE.PointLight('#ffffff', 0, 30, 1.6); world.add(l); return l; });
  // the work shed: posts, a yero roof, the bench with the rotor, a hanging bulb, crates of bulbs, the 1957 board
  const SHED = G(6, 0, 3, YARD);
  for (const [x, z] of [[-1.8, -1.4], [1.8, -1.4], [-1.8, 1.4], [1.8, 1.4]]) add(box(0.12, 2.7, 0.12), M.wood, x, 1.35, z, SHED);
  add(box(4.2, 0.08, 3.4), M.yero, 0, 2.75, 0, SHED, { cast: false }).rotation.x = 0.06;
  add(box(2.4, 0.07, 1.0), M.woodL, 0, 0.88, -0.1, SHED); for (const [x, z] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.3], [1.1, 0.3]]) add(box(0.07, 0.85, 0.07), M.wood, x, 0.43, z, SHED);
  add(box(0.06, 1.0, 0.8), std({ color: '#b8956a', roughness: 0.8 }), -1.75, 1.6, 0, SHED, { cast: false });
  add(box(0.5, 0.38, 0.03), tm(chalk1957()), -1.72, 1.9, 1.45, SHED, { cast: false });
  const lampG = G(0, 2.6, -0.1, SHED); rod([0, 0, 0], [0, -0.7, 0], 0.008, M.wire, lampG); add(cyl(0.05, 0.22, 0.14, 16, true), col('#2a5a3a', { roughness: 0.4, side: THREE.DoubleSide }), 0, -0.72, 0, lampG, { cast: false });
  add(sph(0.06), hot(3, 2.4, 1.4), 0, -0.8, 0, lampG, { cast: false });
  const shedL = new THREE.PointLight('#ffd09a', 5, 7, 1.6); shedL.position.set(DRUM.x, 1.75, DRUM.z - 0.1); world.add(shedL);
  for (let k = 0; k < 3; k++) { const g = G(-1.5 + k * 0.55, 0, 1.0, SHED), up = k === 1 ? 0.3 : 0; add(box(0.5, 0.3, 0.4), std({ color: '#b8956a', roughness: 0.8 }), 0, 0.15 + up, 0, g);
    for (let i = 0; i < 8; i++) add(sph(0.04, 8, 6), col(['#ffd21e', '#ff2a2a', '#2ad24a', '#2a8aff'][i % 4], { roughness: 0.2 }), -0.18 + (i % 4) * 0.12, 0.33 + up, -0.08 + ((i / 4) | 0) * 0.16, g, { cast: false }); }
  for (let k = 0; k < 3; k++) add(new THREE.TorusGeometry(0.16, 0.035, 6, 18), col(['#c8322e', '#1f1f26', '#2a5ad0'][k]), -0.7 + k * 0.15, 0.95, 0.25, SHED, { cast: false }).rotation.x = Math.PI / 2;   // coils of wire
  add(box(0.3, 0.05, 0.1), M.steel, 0.7, 0.94, 0.2, SHED, { cast: false }); add(box(0.04, 0.03, 0.22), col('#c8322e'), 0.85, 0.94, 0.25, SHED, { cast: false });
  // the rotor: 16 aluminium strips (W.roll curls the flat sheet into the drum), the drum, its hairpins and tape, the brushes
  const DR = G(DRUM.x - YX - 6, DRUM.y, DRUM.z - 3, SHED), ROT = G(0, 0, 0, DR);   // ROT spins (W.drum)
  const RR = 0.22, LEN = 0.72, NS = 16, SW = 2 * Math.PI * RR / NS;
  const DRUMM = add(cyl(RR, RR, LEN, 32), M.alu, 0, 0, 0, ROT); DRUMM.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) add(cyl(RR + 0.012, RR + 0.012, 0.02, 32), M.steel, s * LEN / 2, 0, 0, ROT, { cast: false }).rotation.z = Math.PI / 2;
  rod([-LEN / 2 - 0.2, 0, 0], [LEN / 2 + 0.25, 0, 0], 0.018, M.steel, DR);
  const CRANK = G(LEN / 2 + 0.24, 0, 0, ROT); add(box(0.03, 0.03, 0.26), M.steel, 0, 0, 0.12, CRANK); add(cyl(0.025, 0.025, 0.14, 10), M.wood, 0.07, 0, 0.24, CRANK).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) add(box(0.05, 0.3, 0.05), M.wood, s * (LEN / 2 + 0.12), -0.12, 0, DR);
  const STRIPS = [...Array(NS)].map(() => { const g = G(0, 0, 0, DR); add(box(LEN, 0.004, SW * 1.02), M.alu, 0, 0, 0, g, { cast: false }); return g; });
  const PINS = []; for (let row = 0; row < 5; row++) for (let k = 0; k < 7; k++) { const g = G(-0.26 + row * 0.13, 0, 0, ROT); g.rotation.x = (k / 7 + row * 0.11) * Math.PI * 2;
    add(box(0.012, 0.008, 0.09), M.pin, 0, RR + 0.004, 0, g, { cast: false }); add(box(0.012, 0.03, 0.006), M.pin, 0, RR - 0.01, 0.045, g, { cast: false }); PINS.push(g); }
  const TAPES = []; for (let row = 0; row < 5; row++) for (let k = 0; k < 2; k++) { const g = G(-0.26 + row * 0.13, 0, 0, ROT); g.rotation.x = (k * 0.5 + row * 0.11 + 0.07) * Math.PI * 2;
    add(box(0.05, 0.004, 0.16), M.tape, 0, RR + 0.006, 0, g, { cast: false }); TAPES.push(g); }
  for (let row = 0; row < 5; row++) { const x = -0.26 + row * 0.13, b = G(x, RR + 0.01, -0.02, DR); add(box(0.04, 0.004, 0.16), M.copper, 0, 0.02, -0.06, b, { cast: false }).rotation.x = 0.35;
    rod([x, RR + 0.09, -0.15], [x, RR + 0.04, -0.5], 0.006, M.wire, DR); }
  add(box(0.86, 0.12, 0.08), M.wood, 0, RR + 0.1, -0.16, DR);
  const SPARK = skip(add(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex, color: new THREE.Color(4, 3.4, 2), transparent: true, depthWrite: false, toneMapped: false }), 0, -50, 0, world, { cast: false }));
  // today's festival: crowd cards in rows before the lantern, bunting across the yard, the festival banner
  const FEST = G(0, 0, 0, YARD);
  [[-1.5, -4, 9], [-2.5, -1.5, 10], [-1.0, 1.0, 8], [-3.5, 3.5, 6]].forEach(([x, z, w], i) => upright(w, 2.0, new THREE.MeshBasicMaterial({ map: P.tex(crowdTex(90 + i)), transparent: true, alphaTest: 0.5 }), x, 1.0, z, FEST));
  for (let k = 0; k < 4; k++) { const z = 8 - k * 5; for (let i = 0; i < 14; i++) { const x = -6 + i * 0.95, y = 5.8 - Math.sin(i / 13 * Math.PI) * 0.6;
    const t = add(new THREE.ConeGeometry(0.18, 0.36, 3), col(['#c8322e', '#f2c230', '#2a5ad0', '#f4f1ea', '#1f8a4e'][(i + k) % 5], { roughness: 0.6 }), x, y, z, FEST, { cast: false }); t.rotation.x = Math.PI; t.scale.z = 0.15; }
    rod([-6, 5.95, z], [6.35, 5.95, z], 0.008, M.wire, FEST, 4); }
  { const sg = NP.sign(['LIGLIGAN PARUL'], { bg: '#7a1f3a', fg: '#fff3b0', border: '#f2c14e', seed: 63 }); add(box(6, 1.0, 0.12), lit(sg, 0.35), 0, 7.4, -15.6, FEST, { cast: false }); }

  // ---------- per-frame ----------
  const camQ = new THREE.Quaternion();
  const hash = (i) => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
  const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const update = (W, f, L, cam) => {
    const gk = L.glow ?? 1; glowMats.forEach((m) => { m.emissiveIntensity = m.userData.k * gk; });
    camQ.copy(cam.quaternion);
    // mall: the calendar (W.cal = { i, t }: page i on top, flipping up by t), the board, the music notes, the parol, the tree
    const cal = W.cal || { i: 0, t: 0 }; CALP.forEach((g, i) => { g.visible = i >= cal.i; g.position.z = 0.03 + (12 - i) * 0.002 + (i === cal.i ? 0.004 : 0); g.rotation.x = i === cal.i ? -sm(cal.t) * 2.9 : 0; });
    BOARD_ON.visible = !!W.board; BOARD_OFF.visible = !W.board;
    NOTES.forEach((m, i) => { const t = W.music === undefined ? -1 : ((W.music + i * 9) % 54) / 54; m.visible = t >= 0;
      if (t >= 0) { m.position.set(-8 + 0.4 + t * 1.6 + 0.2 * Math.sin(i * 2 + t * 6), 3.4 + t * 1.5, 3.62 + 0.25 * Math.cos(i)); m.scale.setScalar(0.7 + 0.6 * Math.sin(Math.PI * t)); m.quaternion.copy(camQ); m.rotateZ(0.3 * Math.sin(t * 9 + i)); } });
    MPB.rotation.z = 0.04 * Math.sin(f * 0.05); MPB.rotation.y = 0.08 * Math.sin(f * 0.031);
    const dn = W.down || 0; MPAR.position.y = 6.6 - dn * 4.6; const rl = 10 - MPAR.position.y - 1.0; MROPE.scale.y = rl; MROPE.position.y = 1.0 + rl / 2;
    const tl = W.treeOff ? 0.06 : 1; TLM.color.setRGB(2.2 * tl * (0.85 + 0.15 * Math.sin(f * 0.3)), 1.7 * tl, 0.9 * tl); tstar.material.color.setRGB(2.4 * tl + 0.3, 1.9 * tl + 0.25, 0.6 * tl + 0.1);
    // yard: the street bulbs (W.power 0..1: pole i lights past i / 5), the lantern
    const pw = W.power ?? 1; PB.forEach((m, i) => { const on = pw > i / PB.length + 0.02; m.material.color.setRGB(on ? 3.2 : 0.15, on ? 2.5 : 0.14, on ? 1.3 : 0.12); });
    PWR.intensity = pw > 0.05 ? 4 * Math.min(1, pw * 3) : 0;
    const g = W.grow ?? 1; LG.scale.setScalar(Math.max(g, 0.001)); LG.visible = g > 0.01;
    const ln = W.lant || { mode: 'off' }, sum = [0, 0, 0];
    CIRC.forEach((c, i) => { let k;
      if (ln.mode === 'on') k = 0.92 + 0.08 * Math.sin(f * 0.4 + i);
      else if (ln.mode === 'chaos') k = hash(i * 31 + Math.floor(f / 3)) < 0.5 ? 1 : 0.05;
      else if (ln.mode === 'one') k = i === ln.i ? 1 : 0.04;
      else if (ln.mode === 'dance') { const w = 0.5 + 0.5 * Math.cos(2 * Math.PI * c.s / 5 - (ln.a ?? 0) + c.r * 0.9); k = 0.06 + 0.94 * w ** 3;
        if (ln.beat !== undefined) k = Math.max(k * 0.5, c.r === Math.floor(ln.beat / 8) % 4 ? 1 : 0) * (0.55 + 0.45 * Math.exp(-(ln.beat % 8) / 3)); }
      else k = 0.04;
      k *= ln.k ?? 1;
      if (k < 0.08) c.bulb.color.setRGB(0.12, 0.11, 0.1);
      else c.bulb.color.setRGB(c.base.r * 0.6 * k + 2.0 * k, c.base.g * 0.6 * k + 1.85 * k, c.base.b * 0.6 * k + 1.5 * k);
      c.panel.color.setRGB(c.base.r * (0.08 + 1.5 * k), c.base.g * (0.08 + 1.5 * k), c.base.b * (0.08 + 1.5 * k));
      sum[0] += c.base.r * k; sum[1] += c.base.g * k; sum[2] += c.base.b * k; });
    LL.forEach((l, i) => { l.color.setRGB(0.6 + sum[0] / 20, 0.6 + sum[1] / 20, 0.6 + sum[2] / 20); l.intensity = ln.mode === 'off' ? 0 : 14 * g * (sum[0] + sum[1] + sum[2]) / 30;
      l.position.set(LANT.x + [-2.6, 2.6, 0][i] * g, (LANT.y + [2.0, 2.0, -2.8][i]) * g, LANT.z + 1.6); });
    // the rotor (W.roll 0..1 curls the sheet; W.pins: how many pins show; W.tape 0..1; W.drum: the angle)
    const roll = W.roll ?? 1; STRIPS.forEach((s, i) => { const t = sm(roll * 1.6 - (i / NS) * 0.6), a = (i / NS) * Math.PI * 2;
      const fy = 0.925 - DRUM.y, fz = (i - NS / 2 + 0.5) * SW, cy = Math.cos(a) * RR, cz = Math.sin(a) * RR;   // flat on the bench -> on the drum
      s.position.set(0, fy + (cy - fy) * t, fz + (cz - fz) * t); s.rotation.x = a * t; s.visible = roll < 1; });
    DRUMM.visible = roll >= 1; PINS.forEach((p, i) => { p.visible = roll >= 1 && i < (W.pins ?? 35); }); TAPES.forEach((p, i) => { p.visible = roll >= 1 && i < (W.tape ?? 1) * TAPES.length; });
    ROT.rotation.x = W.drum ?? 0;
    SPARK.visible = !!W.spark; if (W.spark) { SPARK.position.set(DRUM.x + W.spark.x, DRUM.y + RR + 0.03, DRUM.z - 0.04); SPARK.scale.setScalar(0.05 + 0.12 * W.spark.k); SPARK.material.opacity = W.spark.k; SPARK.quaternion.copy(camQ); }
    FEST.visible = !!W.fest; shedL.intensity = W.fest ? 1.5 : 5;
  };
  return { update };
}
