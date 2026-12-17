// xport.js (hail cannon-yard Blender test, 12-12). Loaded by ../export.mjs into this copy of the hail page. It runs the
// engine's frame setup (main.js prep: draw() without the render) over a frame range and snapshots the scene, so a Blender
// script (../bl/render_bx.py) rebuilds the same set, cards, lights and camera and renders them with EEVEE, not WebGL.
// What never changes in the range goes out once (scene.json + geo.bin); what moves, shows, hides or changes material
// goes out per view (views.json). A dissolve frame has two views: the outgoing shot at its content time t, the incoming
// shot at f, mixed with weight w (main.js renderFrame).
const X = window.__X, { scene, sky, hemi, sun, ST } = X;

const objs = [], objIx = new Map(), mats = [], matIx = new Map(), texs = [], texIx = new Map();
const cardFiles = new Map(), cardOwner = new Map(), views = [], plan = [];
let pend = [];

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
const lin = (c) => [c.r, c.g, c.b];
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const visW = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
const isStorm = (m) => { try { return String(m.customProgramCacheKey()).startsWith('storm'); } catch (e) { return false; } };
const matList = (o) => (Array.isArray(o.material) ? o.material : [o.material]);
const reg = (map, arr, o) => { if (!map.has(o)) { map.set(o, arr.length); arr.push(o); } return map.get(o); };

const cardFile = (t) => {
  const k = t.userData.key; let f = cardFiles.get(k);
  if (f) return f;
  f = 'c_' + hash(k); while (cardOwner.has(f) && cardOwner.get(f) !== k) f += 'x';
  cardOwner.set(f, k); f += '.webp'; cardFiles.set(k, f);
  pend.push([f, t.image.toDataURL('image/webp', 0.95)]); return f;
};
const matState = (m) => {
  let mk = null;
  if (m.map) mk = m.map.userData.key ? 'card:' + cardFile(m.map) : 'tex:' + reg(texIx, texs, m.map);
  return [...(m.color ? lin(m.color) : [1, 1, 1]).map(r6), r6(m.opacity ?? 1), ...(m.emissive ? lin(m.emissive) : [0, 0, 0]).map(r6), r6(m.emissiveIntensity ?? 0), mk];
};

// the views of frames a..b: one per frame, two in a dissolve (main.js renderFrame)
export function planViews(a, b) {
  for (let f = a; f <= b; f++) {
    const S = X.shotAt(f), i = ST.SHOTS.indexOf(S), xf = S.xf ?? ST.XF ?? 0, t = ST.frameAt ? ST.frameAt(f) : f;
    if (xf > 0 && i >= 0 && i < ST.SHOTS.length - 1 && f > S.b - xf) {
      const w = (f - (S.b - xf)) / (xf + 1);
      plan.push({ f, part: 0, w: 1 - w, S, t, held: f - t }, { f, part: 1, w, S: ST.SHOTS[i + 1], t: f, held: 0 });
    } else plan.push({ f, part: 0, w: 1, S, t, held: f - t });
  }
  return plan.length;
}

export function run(i0, i1) {
  pend = [];
  for (let i = i0; i < Math.min(i1, plan.length); i++) {
    const { f, part, w, S, t, held } = plan[i];
    const { L, C, W, D } = X.prep(t, S, held);
    const vis = [], M = [], ms = {}, dr = {}, inst = {}, pts = [];
    scene.traverse((o) => {
      if (o.isPointLight) { pts.push([o.name || o.uuid, ...lin(o.color).map(r6), r6(o.intensity), o.distance, o.decay, ...o.getWorldPosition(new X.THREE.Vector3()).toArray().map(r6)]); return; }
      if (!o.isMesh || o === sky || o.material?.isShaderMaterial || !visW(o)) return;
      const k = reg(objIx, objs, o); vis.push(k); for (const v of o.matrixWorld.elements) M.push(v);
      for (const m of matList(o)) { const j = reg(matIx, mats, m); if (!(j in ms)) ms[j] = matState(m); }
      const g = o.geometry; if (g.drawRange.start !== 0 || g.drawRange.count !== Infinity) dr[k] = [g.drawRange.start, g.drawRange.count === Infinity ? -1 : g.drawRange.count];
      if (o.isInstancedMesh) inst[k] = [o.count, o.instanceMatrix.version, o.instanceColor ? o.instanceColor.version : -1];
    });
    views.push({ f, part, w: r6(w), shot: S.id, t, held,
      cam: { m: X.camera.matrixWorld.elements.map(r6), fov: r6(X.camera.fov), near: X.camera.near, far: X.camera.far },
      L, C: { flash: C.flash || 0, roll: C.roll || 0 }, D, front: W.front ?? -1e5,
      fog: [...lin(scene.fog.color).map(r6), scene.fog.near, scene.fog.far],
      sun: [...lin(sun.color).map(r6), r6(sun.intensity), ...sun.position.toArray().map(r6), ...sun.target.position.toArray().map(r6)],
      hemi: [...lin(hemi.color).map(r6), ...lin(hemi.groundColor).map(r6), r6(hemi.intensity)],
      pts, vis, M: new Float32Array(M), ms, dr, inst });
  }
  return pend;
}

// ---------- after the last view: what is static, the binary, the JSON ----------
let BIN = null, SCENE = null, VIEWS = null;
const parts = []; let off = 0;
const put = (ta) => { const pad = (4 - (off % 4)) % 4; if (pad) { parts.push(new Uint8Array(pad)); off += pad; } const o = off; parts.push(new Uint8Array(ta.buffer, ta.byteOffset, ta.byteLength)); off += ta.byteLength; return [o, ta.length]; };
const f32 = (a) => {
  if (!a) return null;
  if (!a.isInterleavedBufferAttribute && a.array instanceof Float32Array && !a.normalized) return a.array.slice(0, a.count * a.itemSize);
  const o = new Float32Array(a.count * a.itemSize);
  for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) o[i * a.itemSize + c] = a.getComponent ? a.getComponent(i, c) : [a.getX, a.getY, a.getZ, a.getW][c].call(a, i);
  return o;
};
export function finish() {
  const nO = objs.length, first = new Array(nO).fill(-1), dyn = new Array(nO).fill(false), seen = new Array(nO).fill(0);
  views.forEach((v, vi) => v.vis.forEach((k, j) => {
    seen[k]++;
    if (first[k] < 0) { first[k] = vi; return; }
    const a = views[first[k]], ja = a.vis.indexOf(k);
    for (let e = 0; e < 16; e++) if (Math.abs(a.M[ja * 16 + e] - v.M[j * 16 + e]) > 1e-5) { dyn[k] = true; break; }
    if (JSON.stringify(a.dr[k]) !== JSON.stringify(v.dr[k]) || JSON.stringify(a.inst[k]) !== JSON.stringify(v.inst[k])) dyn[k] = true;
  }));
  for (let k = 0; k < nO; k++) if (seen[k] !== views.length) dyn[k] = true;
  const mFirst = {}, mDyn = new Set();
  views.forEach((v) => { for (const j in v.ms) { const s = JSON.stringify(v.ms[j]); if (!(j in mFirst)) mFirst[j] = s; else if (mFirst[j] !== s) mDyn.add(+j); } });
  // geometry, instances
  const geoIx = new Map(), geos = [];
  const geoOf = (g) => {
    if (geoIx.has(g)) return geoIx.get(g);
    const A = g.attributes, idx = g.index ? Uint32Array.from(g.index.array.subarray(0, g.index.count)) : null;
    const d = { n: A.position.count, pos: put(f32(A.position)), nrm: A.normal ? put(f32(A.normal)) : null, uv: A.uv ? put(f32(A.uv)) : null,
      col: A.color ? put(f32(A.color)) : null, colN: A.color ? A.color.itemSize : 0, idx: idx ? put(idx) : null, groups: g.groups.map((q) => [q.start, q.count, q.materialIndex ?? 0]), type: g.type };
    geoIx.set(g, geos.length); geos.push(d); return geos.length - 1;
  };
  const oOut = objs.map((o, k) => {
    const v = views[first[k]], j = v.vis.indexOf(k);
    const d = { k, name: o.name || '', type: o.isInstancedMesh ? 'inst' : 'mesh', geo: geoOf(o.geometry), mats: matList(o).map((m) => matIx.get(m)), arr: Array.isArray(o.material),
      cast: !!o.castShadow, order: o.renderOrder || 0, ndSkip: !!o.userData.ndSkip, skyish: !!o.userData.sky, dyn: dyn[k] };
    if (!dyn[k]) { d.m = Array.from(v.M.subarray(j * 16, j * 16 + 16)).map(r6); if (v.dr[k]) d.dr = v.dr[k]; }
    if (o.isInstancedMesh) { d.inst = { count: o.count, mat: put(o.instanceMatrix.array.slice(0, o.count * 16)), col: o.instanceColor ? put(o.instanceColor.array.slice(0, o.count * 3)) : null }; if (o.userData.yard0) d.yard0 = o.userData.yard0; }
    return d;
  });
  const mOut = mats.map((m, j) => {
    const tx = (t) => (t ? reg(texIx, texs, t) : null);
    return { j, type: m.type, map: m.map && !m.map.userData.key ? tx(m.map) : null, card: !!(m.map && m.map.userData.key), emissiveMap: tx(m.emissiveMap),
      roughness: m.roughness ?? null, metalness: m.metalness ?? null, transparent: !!m.transparent, alphaTest: m.alphaTest || 0, side: m.side,
      vertexColors: !!m.vertexColors, flat: !!m.flatShading, fog: m.fog !== false, depthWrite: m.depthWrite !== false, storm: isStorm(m),
      detail: tx(m.userData.detail), glowK: m.userData.k ?? null, dyn: mDyn.has(j), state: JSON.parse(mFirst[j] || 'null') };
  });
  const tOut = texs.map((t, i) => ({ i, file: `t_${i}.png`, srgb: t.colorSpace === 'srgb', wrapS: t.wrapS === 1000 ? 'repeat' : t.wrapS === 1002 ? 'mirror' : 'clamp', wrapT: t.wrapT === 1000 ? 'repeat' : t.wrapT === 1002 ? 'mirror' : 'clamp',
    rep: [t.repeat.x, t.repeat.y], off: [t.offset.x, t.offset.y], rot: t.rotation, flipY: t.flipY, w: t.image?.width, h: t.image?.height }));
  const total = new Uint8Array(off); let p = 0; for (const a of parts) { total.set(a, p); p += a.byteLength; }
  BIN = total;
  SCENE = JSON.stringify({ objs: oOut, mats: mOut, geos, texs: tOut, nViews: views.length });
  VIEWS = JSON.stringify(views.map((v) => {
    const o = [];
    v.vis.forEach((k, j) => { if (dyn[k]) o.push([k, ...Array.from(v.M.subarray(j * 16, j * 16 + 16)).map(r6)]); });
    const ms = {}; for (const j in v.ms) if (mDyn.has(+j)) ms[j] = v.ms[j];
    const dr = {}; for (const k in v.dr) if (dyn[+k]) dr[k] = v.dr[k];
    return { f: v.f, part: v.part, w: v.w, shot: v.shot, t: v.t, held: v.held, cam: v.cam, L: v.L, C: v.C, D: v.D, front: v.front, fog: v.fog, sun: v.sun, hemi: v.hemi, pts: v.pts, objs: o, ms, dr };
  }));
  return { objs: nO, dyn: dyn.filter(Boolean).length, mats: mats.length, mDyn: mDyn.size, texs: texs.length, bin: BIN.length, scene: SCENE.length, views: VIEWS.length, cards: cardFiles.size };
}
export const sceneJSON = () => SCENE;
export const viewsChunk = (i, n) => VIEWS.slice(i * n, (i + 1) * n);
export function tex(i) {
  const t = texs[i], im = t.image; let c = im;
  if (!(im instanceof HTMLCanvasElement)) { c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); }
  return c.toDataURL('image/png');
}
export function binChunk(i, n) {
  const a = BIN.subarray(i * n, Math.min(BIN.length, (i + 1) * n)); let s = '';
  for (let k = 0; k < a.length; k += 0x8000) s += String.fromCharCode.apply(null, a.subarray(k, k + 0x8000));
  return btoa(s);
}
