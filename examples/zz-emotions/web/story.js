// zz-emotions v3: a 12 s silent sample of the owner's camera notes for non-horror videos (2026-12-08), built from two RicksClips
// Shorts measured frame by frame (the private study, research/ricksclips-2026-12/RICKS_STUDY_2026-12.md, section 14). Not a video.
// From the project folder: RESUME=1 node ../../tools/render_pc.mjs frames3 0-359   (v2's story is in the session's regress folder)
//   f0-89    walk:   FULL body (~40% of the frame height, room around him to see the place); he walks and gets angry, and the
//                    camera trucks after him a little slower than he walks
//   f90-179  letter: she holds a letter; a 0.7 s push of +33% onto it (~16% of the frame width, her face in), a 0.5 s hold, a 1 s
//                    pull back out to her blush
//   f180-269 place:  a medium on him, furious, then a 1.1 s pull-back up and out to the whole road: the mood lineup at wide size
//   f270-359 end:    a full two-shot and a slow push in
// Every picture change is a 6-frame moving dissolve (XF): the last 6 frames of a shot mix into the next while both cameras move.
import { CAST } from './cast.js';
export const FPS = 30, TOTAL = 360, XF = 6;
export const SHOTS = [{ id: 'walk', a: 0, b: 89, light: 'day' }, { id: 'letter', a: 90, b: 179, light: 'day' },
  { id: 'place', a: 180, b: 269, light: 'day' }, { id: 'end', a: 270, b: 359, light: 'day' }];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const byId = (sid, f) => (sid && SHOTS.find((s) => s.id === sid)) || shotAt(f);   // the engine asks for the NEXT shot during a dissolve
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// ---------- light: ukay's day ----------
export const LIGHTS = {
  day: { az: 140, el: 55, sky: '#cfe0ff', ground: '#9a8a6a', hemi: 1.25, sun: '#fff3dc', sunI: 2.3, fog: '#cfe0f4', fogNear: 60, fogFar: 420, skyTop: '#3f86e0', skyHor: '#cfe6fa', sat: 1.14, glow: 0.08, vig: 0.2, shadowExt: 22 },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });

// ---------- camera: keys [frame, pos, look, fov, eased]. Straight lines between keys unless eased, and straight on past both
// ends, so the camera never parks and both shots keep moving through a dissolve. fov 45: a 1.68 m adult fills 40% of the frame
// height at 5.1 m (distance = 1.68 / (fill * 2 * tan(fov / 2))). Look at y 1.15: head ~44% down the frame, feet ~77%. ----------
const CAMS = {   // speeds from 07: the camera slides ~6% of the frame per second and pushes 5-15% per second in every shot
  walk: { K: [[0, [3.9, 1.2, -14.35], [-1.5, 1.15, -14.5], 45], [89, [3.1, 1.2, -15.95], [-1.5, 1.15, -16.05], 45]], cinf: 4 },   // 38% -> 44% fill, trucking
  letter: { K: [[90, [2.1, 1.22, -17.15], [-1.1, 1.2, -17.2], 45], [100, [2.05, 1.22, -17.17], [-1.1, 1.2, -17.2], 45],
    [121, [1.3, 1.22, -17.3], [-1.1, 1.2, -17.3], 45, 1], [136, [1.25, 1.22, -17.31], [-1.1, 1.2, -17.3], 45],   // +33% onto the letter, hold
    [166, [3.1, 1.2, -17.05], [-1.1, 1.15, -17.1], 45, 1], [185, [3.0, 1.2, -17.1], [-1.1, 1.15, -17.1], 45]], cinf: 5 },   // and back out
  place: { K: [[180, [2.1, 1.28, -16.0], [-1.5, 1.25, -16.05], 45], [195, [1.75, 1.28, -16.02], [-1.5, 1.25, -16.05], 45],
    [229, [0.6, 7.2, 6.0], [-0.9, 0.6, -14.5], 45, 1], [275, [0.45, 6.75, 4.5], [-0.9, 0.55, -14.8], 45]], cinf: 2 },   // pull-back, then drift in
  end: { K: [[270, [3.6, 1.2, -16.2], [-1.3, 1.15, -16.45], 45], [359, [2.8, 1.2, -16.75], [-1.3, 1.15, -16.6], 45]], cinf: 4 },   // +20% and a truck
};
const path = (K, f) => { let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++;
  const [fa, pa, la, va] = K[i], [fb, pb, lb, vb, e] = K[i + 1]; let t = (f - fa) / (fb - fa);
  if (e) { t = Math.max(0, Math.min(1, t)); t = t * t * (3 - 2 * t); }
  return { pos: lerp3(pa, pb, t), look: lerp3(la, lb, t), fov: va + (vb - va) * t }; };
export const camAt = (f, sid) => { const S = byId(sid, f), K = CAMS[S.id], c = { ...path(K.K, f), roll: 0, cinf: K.cinf, flash: 0 };
  c.focusD = dist(c.pos, c.look); return c; };
export const dofAt = (f, sid) => { const c = camAt(f, sid); return { focus: c.focusD, cinf: c.cinf }; };

// ---------- actors ----------
const S1 = 1.15, M = CAST.male, F = CAST.female;
const rk = (T, name, o, opts, pos, extra = {}) => ({ key: name + JSON.stringify(opts), draw: (p) => { p.g.translate(300, 975); T.rick(p.g, o, opts); },
  x: pos[0], y: pos[1] ?? 0, z: pos[2], s: S1, ...extra });
const HEZ = (f) => -14.2 - 1.85 * Math.max(0, Math.min(1, f / 84));   // he walks 1.85 m (0.66 m/s) and stops at the end of shot 1
const SHE = [-1.1, 0, -17.05];   // 1 m from him, so a full two-shot holds both with room
// the lineup for the whole-place wide: left half of the road, out of every side shot, and off the pull-back's path
const LINEUP = [
  ['fear', [-2.0, 0, -9.2], { outfit: 'tee', top: '#3f8f6f', pants: '#2a2730', hat: 'police', hair: '#1e1714' }],
  ['disgust', [-0.7, 0, -9.9], { outfit: 'dress', top: '#f2b733', hairStyle: 'buns', hair: '#c8642a' }],
  ['sad', [-2.1, 0, -11.0], { outfit: 'tee', top: '#c23b33', pants: '#3b3f52', hat: 'ranger', hair: '#3a2418' }],
  ['cold', [-0.8, 0, -11.4], { outfit: 'dress', top: '#4a8a6a', hairStyle: 'long', hair: '#efe3c2' }],
  ['embarrassed', [-0.9, 0, -20.6], { outfit: 'tee', top: '#2f6fb0', pants: '#3b3f52', hat: 'starcap', hair: '#1e1714' }],
  ['anger', [0.4, 0, -21.2], { outfit: 'dress', top: '#6b4fa0', hairStyle: 'pigtails', hair: '#f07aa8' }],
];
export const actorsAt = (f, T, sid) => {
  const S = byId(sid, f), out = [];
  const he = (opts, z, ...fx) => out.push(T.act(rk(T, 'he', M.o, { ...M.opts, look: 1, ...opts }, [-1.5, 0, z], { order: 3 }), ...fx));
  const she = (opts, ...fx) => out.push(T.act(rk(T, 'she', F.o, { ...F.opts, look: -1, R: 'holdUp', propR: 'envelope', ...opts }, SHE, { order: 3 }), ...fx));
  if (S.id === 'walk') {
    const ph = ((f >> 1) % 8) / 8, walking = f < 84;   // 8 leg phases on twos: a step cycle of 16 frames
    he({ ...T.mood('anger', (f - 12) / 48, f), ...(walking ? { walk: ph } : {}) }, HEZ(f), walking && T.walkBob(ph));
  } else if (S.id === 'letter') {
    he(T.mood('anger', 1, f), HEZ(f));
    she(f < 125 ? {} : f < 150 ? T.mood('shy', 1, f) : T.mood('love', 1, f));
  } else if (S.id === 'place') {
    he(T.mood('furious', 1, f), HEZ(f));
    she(T.mood('love', 1, f));
    LINEUP.forEach(([m, p, o], i) => out.push(rk(T, 'x' + i, o, { L: 'hang', R: 'hang', look: p[0] < -1.5 ? 1 : -1, ...T.mood(m, 1, f + i * 7) }, p, { order: 2 })));
  } else {
    he({ expr: 'laugh' }, HEZ(f), T.laugh(f, 276, 1));
    she(T.mood('love', 1, f));
  }
  return out;
};

// ---------- world state (the road's lamps, steady and nearly dark by day) ----------
export const worldAt = () => ({ flickerB: 1, dimA: 1 });
