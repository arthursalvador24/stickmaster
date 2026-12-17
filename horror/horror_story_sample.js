// zz-horror-look: three stills of the white lady sample on the horror road (world.js), 2026-12-07. Not a video:
// frame 0, 1 and 2 are one still each (render: node ../../tools/render.mjs stills "0,1,2" from the project folder).
//   f0 GLIMPSE     Daniel walks home, phone out; far down the road, under lamp B, she stands in the road.
//   f1 BEHIND YOU  Daniel stops by the balete; she stands at its roots right behind him, one eye through the hair.
//   f2 SCARE       the snap-in: her face and the reaching hand, the balete behind her, the candles' light from below.
// The reveal ladder (horror-story references/screen.md section 3): glimpse, then partial, then the scare.
import { CAST } from './cast.js';
export const FPS = 30, TOTAL = 3;
export const SHOTS = [{ id: 'glimpse', a: 0, b: 0 }, { id: 'behind', a: 1, b: 1 }, { id: 'scare', a: 2, b: 2 }];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

// ---------- light: a readable horror night (cold moon base, warm practicals; the entity in her own cold tint) ----------
export const LIGHTS = {
  horror: { az: 320, el: 30, sky: '#86a2d0', ground: '#262c40', hemi: 1.6, sun: '#a9c0e8', sunI: 1.1, fog: '#182537', fogNear: 6, fogFar: 72,
    // no moon disc: main.js's sun halo (0.35 * pow(cos, 24)) is a daylight glow; in frame it greys the whole night sky
    skyTop: '#0a1222', skyHor: '#243650', sunSize: 0, sat: 0.95, gain: '#f2f6ff', lift: '#04070c', glow: 1.0, vig: 0.34, shadowExt: 18 },
};
export const lightFor = () => ({ ...LIGHTS.horror });

// ---------- camera: one framing per still ----------
const CAMS = {
  glimpse: { pos: [-1.0, 1.6, 7.6], look: [-0.6, 1.55, -20], fov: 38, roll: 0, cinf: 4, focus: [-0.7, 1.3, 4.3] },
  behind: { pos: [1.15, 1.5, -3.5], look: [2.4, 1.6, -10.2], fov: 34, roll: -2, cinf: 6, focus: [1.6, 1.4, -6.3] },
  // on the line from the balete through her, so the trunk and its hanging roots stand right behind her
  scare: { pos: [1.86, 1.25, -8.77], look: [3.3, 1.98, -10.4], fov: 44, roll: -5, cinf: 7, focus: [3.3, 1.98, -10.4] },
};
export const camAt = (f) => { const c = { ...CAMS[shotAt(f).id] }; c.focusD = dist(c.pos, c.focus || c.look); c.flash = 0; return c; };
export const dofAt = (f) => { const c = camAt(f); return { focus: c.focusD, cinf: c.cinf ?? 6 }; };

// ---------- actors (2D cards): Daniel from the cast sheet; the white lady from horror_cast.js ----------
const S1 = 1.15;   // card scale: Daniel ~1.66 m, the white lady ~2.24 m (1.35 times his height)
const D = CAST.daniel;
const rk = (T, name, o, opts, pos, extra = {}) => ({ key: name + JSON.stringify(opts), draw: (p) => { p.g.translate(300, 975); T.rick(p.g, o, opts); },
  x: pos[0], y: pos[1] ?? 0, z: pos[2], s: S1, ...extra });
// the entity floats: no contact blob, no cast shadow
const wl = (T, opts, pos, extra = {}) => ({ key: 'wl' + JSON.stringify(opts), draw: (p) => { p.g.translate(300, 975); T.whiteLady(p.g, opts); },
  x: pos[0], y: pos[1] ?? 0, z: pos[2], s: S1, blob: false, shadow: false, ...extra });
const HER = [3.3, 0, -10.4];   // at the balete's roots, by the candles
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id === 'glimpse') {
    out.push(rk(T, 'daniel', D.o, { ...D.opts, expr: 'bored', look: 0.2, walk: 0.3 }, [-0.7, 0, 4.3], { order: 3, res: 2 }));
    out.push(wl(T, { state: 'stand', t: 0.2 }, [-1.2, 0, -24.5], { tint: '#9fb4cc', alpha: 0.85, order: 2 }));
  } else if (S.id === 'behind') {
    out.push(rk(T, 'daniel', D.o, { ...D.opts, expr: 'nervous', look: 0.6 }, [1.6, 0, -6.3], { order: 3, res: 2 }));
    out.push(wl(T, { state: 'reveal', t: 0.5 }, HER, { tint: '#b6c6d8', order: 2 }));
  } else {
    out.push(wl(T, { state: 'scare', t: 0.7 }, HER, { tint: '#dce6f0', order: 3, res: 2 }));
  }
  return out;
};

// ---------- world state: lamp B's flicker (1 = on), lamp A's dimmer ----------
export const worldAt = () => ({ flickerB: 1, dimA: 1 });
