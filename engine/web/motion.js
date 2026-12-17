// Motion helpers: smooth, continuous, "animated" movement for cameras and cards.
// Import in story.js:  import { M } from './motion.js';
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const M = {
  smooth: (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); },           // smootherstep (glides)
  easeOut: (t) => 1 - Math.pow(1 - clamp(t), 3),                                          // fast start, soft land (reference "burst" moves)
  easeIn: (t) => Math.pow(clamp(t), 3),
  back: (t, s = 1.7) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; },        // overshoot then settle (pops, arrivals)
  anticip: (t, s = 0.12) => { t = clamp(t); return t < 0.25 ? -s * Math.sin(t / 0.25 * Math.PI) : M.back((t - 0.25) / 0.75); }, // wind-up then go
  spring: (t, freq = 3, damp = 5) => { t = Math.max(0, t); return 1 - Math.exp(-damp * t) * Math.cos(freq * 2 * Math.PI * t); },  // settle wobble (t in s)
};
/** Centripetal Catmull-Rom through 3D points; u in [0,1] over the whole path (constant-ish speed). */
export const spline = (pts, u) => {
  const n = pts.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  return p1.map((_, k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t));
};
/** Camera from keys {f,pos,look,fov,roll,ease?}. 3+ keys inside one glide use a spline (no corners).
 *  Every hold creeps (push-in) so nothing ever freezes; add kicks for impacts. */
export const camFromKeys = (K, f, { creep = 0.0012, kicks = [] } = {}) => {
  let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else {
    const i = K.findIndex((k, j) => f >= k.f && f <= K[j + 1].f), a = K[i], b = K[i + 1];
    const ease = M[b.ease || 'smooth'], t = ease((f - a.f) / (b.f - a.f));
    if (b.path) { // optional via-points for curved moves: b.path = [[x,y,z], ...]
      const pts = [a.pos, ...b.path, b.pos]; c = { pos: spline(pts, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
    } else c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
  }
  c.fov *= 1 - creep * Math.max(0, f - K[0].f) * 0.15; // gentle push-in during holds
  // kicks: impact shakes { f, a, n? } decaying over n frames (default 7). A horror jumpscare (owner, 2026-12-08): a 0.06-0.1, n 10.
  for (const k of kicks) { const d = f - k.f, n = k.n || 7; if (d >= 0 && d < n) { const s = (d % 2 ? -1 : 1) * k.a * (1 - d / n); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll = (c.roll || 0) + s * 20; } }
  return c;
};
/** Steady holds (owner, 2026-12-08: "make the camera steady when just focusing on a character, it looks dizzying when its
 *  going round and round. Its fine when moving like walking or changing camera view"; "apply it in horror").
 *  On a hold (the camera resting on a character) there is no orbit, no circling or drifting aim, and no handheld sway
 *  or roll: only a slow straight push-in (creepAt). Walks, pans and new views keep their motion and their handheld.
 *  How a story uses it (as projects/baguio does):
 *    const raw = (g) => camFromKeys(K, g, { creep: 0, kicks });          // the keyed camera
 *    const h = 1 - holdW(raw, f);                                         // 0 on a hold, 1 on a move
 *    c.pos = add(c.pos, handheld(f).map((v) => v * h)); c.roll += sway(f) * h;
 *    c.fov *= 1 - creepAt(raw, shot.a, f, shot.id);                       // the straight push-in
 *  "Never frozen" comes from the characters (blink, breathe, talk) and the push-in, never from an orbit or a float. */
export const STEADY = !(typeof location !== 'undefined' && new URLSearchParams(location.search).get('float') === '1');
const camDir = (c) => { const d = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], l = Math.hypot(...d) || 1; return d.map((x) => x / l); };
/** screen speed of a camera function cf(f) -> {pos, look, fov} between f-1 and f+1, in frame widths per frame
 *  (view turn + travel over the aim distance + zoom); a 9:16 frame, fov vertical */
export const camSpeed = (cf, f) => {
  const a = cf(f - 1), b = cf(f + 1), da = camDir(a), db = camDir(b);
  const ang = Math.acos(clamp(da[0] * db[0] + da[1] * db[1] + da[2] * db[2], -1, 1)) / 2;
  const D = Math.max(0.5, Math.hypot(b.look[0] - b.pos[0], b.look[1] - b.pos[1], b.look[2] - b.pos[2]));
  const tw = 2 * 0.5625 * Math.tan(b.fov * Math.PI / 360);
  const travel = Math.hypot(b.pos[0] - a.pos[0], b.pos[1] - a.pos[1], b.pos[2] - a.pos[2]) / 2;
  return (ang + travel / D) / tw + Math.abs(a.fov - b.fov) / 4 / b.fov;
};
export const HOLD_SPEED = 0.012;   // frame widths per frame: at or above it the camera is moving (a walk, a pan, a new view)
/** 1 on a hold, 0 on a move, a smooth blend between */
export const holdW = (cf, f) => clamp(1 - camSpeed(cf, f) / HOLD_SPEED);
/** the slow straight push-in on holds: fov narrows CREEP per held frame (0.45 %/s), at most CREEP_MAX, and eases back
 *  RELAX per moving frame (hidden in the move) so each hold starts from the keyed framing */
export const CREEP = 0.00015, CREEP_MAX = 0.08, RELAX = 0.04;
const CREEPS = new Map();
/** the push-in at frame f for a camera cf that starts at frame a; key names the shot (running sums cached per key) */
export const creepAt = (cf, a, f, key = a) => {
  if (!STEADY) return 0;
  const o = a - 8;
  let m = CREEPS.get(key);
  if (!m) CREEPS.set(key, (m = []));
  for (let g = o + m.length; g <= f; g++) {
    const h = holdW(cf, g), p = m.length ? m[m.length - 1] : 0;
    m.push(Math.min(CREEP_MAX, p * (1 - RELAX * (1 - h)) + CREEP * h));
  }
  return f < o ? 0 : m[f - o];
};
/** Idle life for a card: breathing bob + small sway, deterministic per seed. Use on EVERY on-screen character. */
export const idle = (f, seed = 1) => ({
  bob: 0.006 * Math.sin((f + seed * 11) * 0.11),
  tilt: 1.2 * Math.sin((f + seed * 7) * 0.05),
  headTilt: 1.5 * Math.sin((f + seed * 5) * 0.037 + 1),
});
/** Blink: 4-frame lid every 0.5-2.3 s. */
export const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
/** Walk: phase for step cycles + planted travel. speed m/s, stride m. */
export const walk = (f, f0, speed = 1.1, stride = 0.8) => { const t = Math.max(0, f - f0) / 30; return { dist: t * speed, phase: (t * speed / (2 * stride)) % 1 }; };
/** Round values used in card keys so canvas redraws happen only when the pose visibly changes. */
export const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
