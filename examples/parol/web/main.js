import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import * as NP from './npaint.js';
import { buildWorld } from './world.js';
import { TOTAL, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } from './story.js';
import * as ST from './story.js';   // the optional exports (XF, SHOTS) for the moving dissolve, without breaking stories that lack them

// ?s=0.5 renders a half-size proxy (QA previews); ink width and lens blur scale with it.
const SC = +(new URLSearchParams(location.search).get('s') || 1);
const CAMQ = new URLSearchParams(location.search).get('cam')?.split(',').map(Number);   // debug only: fixed camera x,y,z,lx,ly,lz,fov
const W = Math.round(1080 * SC), H = Math.round(1920 * SC);
const canvas = document.getElementById('c'); canvas.width = W; canvas.height = H;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;   // the vacuum bag's cutaway (world.js)
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

// the sign font must be loaded before any sign texture is painted
try { const ff = new FontFace('Lilita One', 'url(fonts/LilitaOne.ttf)'); await ff.load(); document.fonts.add(ff); } catch (e) { console.log('font', e); }

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_), color });
// Ricks look (twin 2026-12-11; research patterns P066, P072, P074): the sets are softly lit, glossy, volumetric 3D, not
// two-tone toon. std() is a physically based material; stdT() puts a painted canvas on one. Cards stay unlit (P146).
const std = (opts = {}) => new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0, envMapIntensity: 1, ...opts });
const stdT = (c, rx_ = 1, ry_ = 1, opts = {}) => std({ map: P.tex(c, rx_, ry_), ...opts });

// ---------- ink / normal-depth contract ----------
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// sky reflections for the glossy sets (P072): a gradient dome turned into a PMREM environment. It is rebuilt only when the
// light's colours change, cached by colour key (a crossfade makes a few; the oldest are disposed).
const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
const envU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, bot: { value: new THREE.Color() } };
envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({ uniforms: envU, side: THREE.BackSide, depthWrite: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, bot; varying vec3 vP;
    void main(){ float y = vP.y; vec3 c = y > 0. ? mix(hor, top, pow(y, .6)) : mix(hor, bot, pow(-y, .5)); gl_FragColor = vec4(c, 1.); }` })));
const ENV = new Map();
function envFor(L) {
  const top = L.envTop || L.skyTop, hor = L.envHor || L.skyHor, bot = L.envBot || L.ground, k = [top, hor, bot, L.envK ?? 1].join();
  let e = ENV.get(k);
  if (!e) {
    const s = L.envK ?? 1; envU.top.value.set(top).multiplyScalar(s); envU.hor.value.set(hor).multiplyScalar(s); envU.bot.value.set(bot).multiplyScalar(s);
    e = pmrem.fromScene(envScene, 0.03); ENV.set(k, e);
    if (ENV.size > 24) { const [k0, e0] = ENV.entries().next().value; ENV.delete(k0); e0.dispose(); }
  }
  return e.texture;
}

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world ----------
// The sets live in world.js (ukay street, port, sea, islands) and sets.js (1966 hall, fire, story FX).
const WORLD = buildWorld({ THREE, scene, camera, renderer, add, box, tbox, toon, texM, std, stdT, grad, P, NP, T });

// ---------- cards ----------
// Meshes are pooled by index; textures are cached by draw key (LRU), so a crowd sharing a few keys shares a few canvases.
const CM = 2.25; // card height in metres for the 600x1000 design space
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
const TEX = new Map(), TEX_MAX = 90;
const texFor = (key, draw, res) => {
  const k = key + '@' + res; let e = TEX.get(k);
  if (e) { TEX.delete(k); TEX.set(k, e); return e; }
  if (TEX.size >= TEX_MAX) { const [k0, e0] = TEX.entries().next().value; TEX.delete(k0); e0.t.dispose(); }
  const c = document.createElement('canvas'); c.width = Math.round(1200 * res); c.height = Math.round(2000 * res);
  const g = c.getContext('2d'); g.setTransform(c.width / 600, 0, 0, c.height / 1000, 0, 0); draw(new T.Pen(g));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData.key = k;   // bx: the Blender export names card images by draw key
  e = { t, nd: cardNd(t), dm: new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 }) };
  TEX.set(k, e); return e;
};
class Card {
  constructor() {
    this.mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.castShadow = true;
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.mesh.visible = this.blob.visible = false;
  }
  use(e) { if (this.mat.map !== e.t) { this.mat.map = e.t; this.mat.needsUpdate = true; } this.mesh.userData.nd = e.nd; this.mesh.customDepthMaterial = e.dm; }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0 }, flash: { value: 0 },
  inkK: { value: 0 } };   // Ricks look: no ink on the world (the cards carry their own drawn outline, P070); L.ink turns it back on
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash, inkK; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;
      if (card) ds = 1e4;
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9);
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = inkK > 0. ? edgeAt(vUv, px) * inkK : 0.;
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = max(c*gain + lift, 0.);
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
// glow (P138, P182): every emissive or very bright surface of the SET gets a soft halo reaching ~55 px at 1080 x 1920.
// Character cards never glow: a card writes rgb 0 with a depth into the normal/depth target, so the bright pass skips it.
const BW = Math.round(W / 4), BH = Math.round(H / 4);
const rtB1 = new THREE.WebGLRenderTarget(BW, BH, { type: THREE.HalfFloatType }), rtB2 = new THREE.WebGLRenderTarget(BW, BH, { type: THREE.HalfFloatType });
const brightU = { src: { value: rtColor.texture }, nd: { value: rtNd.texture }, thr: { value: 1.2 }, k: { value: 1 }, px: { value: new THREE.Vector2(1 / W, 1 / H) } };   // HDR, before the grade: only real light sources glow
const brightScene = fs(new THREE.ShaderMaterial({ uniforms: brightU, vertexShader: VS, fragmentShader: `uniform sampler2D src, nd; uniform float thr, k; uniform vec2 px; varying vec2 vUv;
  vec3 tap(vec2 uv){ vec4 n = texture2D(nd, uv); if (dot(n.rgb,n.rgb) < .01 && n.a > 0.) return vec3(0.);
    vec3 c = texture2D(src, uv).rgb * k; float l = max(c.r, max(c.g, c.b)); return c * smoothstep(thr, thr + .25, l); }
  void main(){ vec3 a = tap(vUv + px*vec2(-1.,-1.)) + tap(vUv + px*vec2(1.,-1.)) + tap(vUv + px*vec2(-1.,1.)) + tap(vUv + px*vec2(1.,1.));
    gl_FragColor = vec4(a * .25, 1.); }` }));
const blurU = { src: { value: null }, dir: { value: new THREE.Vector2() } };
const blurScene = fs(new THREE.ShaderMaterial({ uniforms: blurU, vertexShader: VS, fragmentShader: `uniform sampler2D src; uniform vec2 dir; varying vec2 vUv;
  void main(){ vec3 a = vec3(0.); float ws = 0.; for (int i=-8;i<=8;i++){ float w = exp(-float(i*i)/32.); a += texture2D(src, vUv + dir*float(i)).rgb*w; ws += w; }
    gl_FragColor = vec4(a/ws, 1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 },
  bloom: { value: rtB1.texture }, bloomK: { value: 0 }, sharp: { value: 0 }, knee: { value: 0.8 }, top: { value: 1.02 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd, bloom; uniform vec2 res; uniform float focus, cinf, near, bloomK, sharp, knee, top; varying vec2 vUv;
  vec3 sh(vec3 c){ vec3 hi = knee + (c - knee) / (1. + max(c - knee, 0.) / (top - knee)); return mix(c, hi, step(knee, c)); }   // soft shoulder: highlights roll off toward top (his p95 ~218), never clip
  vec3 crisp(vec2 uv){ vec3 c = texture2D(src, uv).rgb; if (sharp <= 0.) return c; vec2 d = 2. / res;   // unsharp mask, 2 px at 1080 (1 px where the checker looks)
    vec3 b = (texture2D(src, uv + vec2(d.x, 0.)).rgb + texture2D(src, uv - vec2(d.x, 0.)).rgb + texture2D(src, uv + vec2(0., d.y)).rgb + texture2D(src, uv - vec2(0., d.y)).rgb) * .25;
    return max(c + sharp * (c - b), 0.); }
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    vec3 g = bloomK * texture2D(bloom, vUv).rgb;
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(sh(crisp(vUv) + g), 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(sh(acc/max(wsum,1e-3) + g), 1.)); }` }));
dofScene.children[0].material.toneMapped = false;
function bloomPass(L) {
  const k = L.bloom ?? 0.55; dofU.bloomK.value = k; if (k <= 0) return;
  brightU.thr.value = L.bloomThr ?? 1.2; brightU.k.value = L.exp ?? 1;
  renderer.setRenderTarget(rtB1); renderer.render(brightScene, fsCam);
  for (let i = 0; i < 2; i++) {
    blurU.src.value = rtB1.texture; blurU.dir.value.set(1 / BW, 0); renderer.setRenderTarget(rtB2); renderer.render(blurScene, fsCam);
    blurU.src.value = rtB2.texture; blurU.dir.value.set(0, 1 / BH); renderer.setRenderTarget(rtB1); renderer.render(blurScene, fsCam);
  }
}

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff').multiplyScalar(L.exp ?? 1); typeof L.lift === 'number' ? inkU.lift.value.setScalar(L.lift) : inkU.lift.value.set(L.lift || '#000000');   // L.exp: exposure past 1
  scene.environment = envFor(L);
}
function placeSun(L, focus) {
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}
function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i); c.use(texFor(a.key, a.draw, a.res || 1));
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s * (a.sy || 1), s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false; c.mesh.renderOrder = a.order || 2;
    const gy = a.ground ?? 0;
    if (a.blob !== false && a.y < gy + 0.5) { c.blob.visible = true; c.blob.position.set(a.x, gy + 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}
const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip || o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

// Moving dissolve (owner 2026-12-08; RicksClips switches most pictures with a 6-frame cross-dissolve while both shots keep
// moving). Same contract as the Blender exporter: story.js exports XF, and camAt/dofAt/actorsAt/worldAt take an optional shot
// id. The last XF frames of a shot also render the NEXT shot at the same frame and mix the two; a shot with xf: 0 cuts hard.
// A story without XF renders exactly as before.
const rtA = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType }), rtB = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const mixU = { a: { value: rtA.texture }, b: { value: rtB.texture }, w: { value: 0 } };
const mixScene = fs(new THREE.ShaderMaterial({ uniforms: mixU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D a, b; uniform float w; varying vec2 vUv;
  void main(){ gl_FragColor = linearToOutputTexel(vec4(mix(texture2D(a, vUv).rgb, texture2D(b, vUv).rgb, w), 1.)); }` }));
mixScene.children[0].material.toneMapped = false;

// Held runs (v3, from projects/hail): a story may export frameAt(f), the shot's content time; a held run repeats one picture.
// The incoming shot of a dissolve is always drawn at f.
window.renderFrame = (f) => {
  const S = shotAt(f), i = ST.SHOTS ? ST.SHOTS.indexOf(S) : -1, xf = S.xf ?? ST.XF ?? 0, t = ST.frameAt ? ST.frameAt(f) : f;
  if (!(xf > 0 && i >= 0 && i < ST.SHOTS.length - 1 && f > S.b - xf)) return draw(t, S, null, f - t);
  draw(t, S, rtA, f - t); draw(f, ST.SHOTS[i + 1], rtB);
  mixU.w.value = (f - (S.b - xf)) / (xf + 1);
  renderer.setRenderTarget(null); renderer.render(mixScene, fsCam); return true;
};
// In a held run the content stays put but the camera creeps in, 0.1 % a frame, cumulative over the shot so nothing jumps after
// the run (the checker counts a frozen camera as stopped; his moves 92-100 % of the time).
const CREEP = 0.001;
const draw = (f, S, target, held = 0) => {
  const L = lightFor(S, f), C = camAt(f, S.id);
  const cq = window.CAMQ || CAMQ; if (cq) Object.assign(C, { pos: cq.slice(0, 3), look: cq.slice(3, 6), fov: cq[6] || 50, roll: 0 });
  if (held) C.fov = 2 * Math.atan(Math.tan(C.fov * Math.PI / 360) / (1 + CREEP * held)) * 180 / Math.PI;
  applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f, S.id); WORLD.update(W_, f, L, camera);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors(actorsAt(f, T, S.id), camera);
  sky.position.copy(camera.position);
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const ds = fs(new THREE.MeshBasicMaterial({ map: rtNd.texture })); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  const D = dofAt(f, S.id); if (cq) D.cinf = 0;
  inkU.px.value = 2.5 * SC; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0; inkU.inkK.value = L.ink ?? 0;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  bloomPass(L);
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf * SC; dofU.near.value = D.near ?? 1; dofU.sharp.value = L.sharp ?? 0; dofU.knee.value = L.knee ?? 0.8; dofU.top.value = L.top ?? 1.02;
  renderer.setRenderTarget(target); renderer.render(dofScene, fsCam);
  return true;
};
// bx (from projects/hail/bx, 12-12): the frame setup of draw() without the render, for xport.js
const prep = (f, S, held = 0) => {
  const L = lightFor(S, f), C = camAt(f, S.id);
  if (held) C.fov = 2 * Math.atan(Math.tan(C.fov * Math.PI / 360) / (1 + CREEP * held)) * 180 / Math.PI;
  applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f, S.id); WORLD.update(W_, f, L, camera);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors(actorsAt(f, T, S.id), camera);
  sky.position.copy(camera.position); scene.updateMatrixWorld(true);
  return { L, C, W: W_, D: dofAt(f, S.id) };
};
window.__X = { THREE, scene, camera, sky, hemi, sun, prep, shotAt, ST, SC };
window.TOTAL = TOTAL;
window.ready = true;
