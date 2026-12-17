// parol: "Bakit September Pa Lang, Pasko Na sa Pilipinas?" (2026-12-13). Our own story, script, cast and sets in the Ricks
// look; the narration is ONE ElevenLabs take (Raw/voice.mp3, never re-voiced). 40 pictures in 71.7 s, each change on a spoken
// word (work/words.json, the take's own alignment): a = word + 3 with XF 6, so the dissolve's middle lands on the word. Hard
// cuts only on the "Pero" turns, the quoted line, its reaction face and the closing sting (RULEBOOK 53). Camera: owner rule 9.
import { CAST } from './cast.js';
import { LANT, DRUM } from './world.js';
export const FPS = 30, XF = 6;
export const SHOTS = [
  { id: 'hook', a: 0, b: 122, light: 'mall' },             // 1 "Alam n'yo bang tayo ang may pinakamahabang Pasko sa buong mundo?"
  { id: 'pinas', a: 123, b: 168, light: 'mall' },          // 2 "Dito kasi sa Pilipinas,"
  { id: 'sept', a: 169, b: 235, light: 'mall' },           // 3 "September pa lang, Pasko na,"
  { id: 'jan', a: 236, b: 292, light: 'mall' },            // 4 "at January na bago matapos."
  { id: 'sept1', a: 293, b: 340, light: 'mall' },          // 5 "Pagpatak ng September one,"
  { id: 'songs', a: 341, b: 391, light: 'mall' },          // 6 "may Christmas songs na sa mall,"
  { id: 'heat', a: 392, b: 457, light: 'heat', xf: 0 },    // 7 "kahit pang-beach pa ang init sa labas."   (hard cut to her question)
  { id: 'why', a: 458, b: 496, light: 'mall' },            // 8 "Ba't ang aga?"
  { id: 'parol', a: 497, b: 556, light: 'mall' },          // 9 "Nagsimula kasi 'to sa parol."
  { id: 'dawn', a: 557, b: 618, light: 'dawn' },           // 10 "Noon, naglalakad ang mga tao sa dilim"
  { id: 'road', a: 619, b: 671, light: 'dawn' },           // 11 "papuntang Simbang Gabi,"
  { id: 'star', a: 672, b: 712, light: 'dawn' },           // 12 "bitbit ang bituing gawa"
  { id: 'paper', a: 713, b: 756, light: 'dawn' },          // 13 "sa papel at kawayan."
  { id: 'y1930', a: 757, b: 799, light: 'dusk' },          // 14 "Around nineteen thirty,"
  { id: 'power', a: 800, b: 855, light: 'dusk' },          // 15 "umabot ang kuryente sa San Fernando,"
  { id: 'pamp', a: 856, b: 880, light: 'dusk' },           // 16 "Pampanga,"
  { id: 'grow', a: 881, b: 972, light: 'night' },          // 17 "at do'n nagsimulang lumaki nang lumaki ang mga parol."
  { id: 'houses', a: 973, b: 1024, light: 'night' },       // 18 "Mas mataas na sila sa bahay,"
  { id: 'bulbs', a: 1025, b: 1075, light: 'night', xf: 0 },// 19 "at libo-libo ang bombilya."   (hard cut on "Pero")
  { id: 'how', a: 1076, b: 1114, light: 'night' },         // 20 "Pero pa'no mo"
  { id: 'chaos', a: 1115, b: 1179, light: 'night' },       // 21 "pasasayawin ang libo-libong ilaw?"
  { id: 'y1957', a: 1180, b: 1227, light: 'shed' },        // 22 "Noong nineteen fifty-seven,"
  { id: 'roll', a: 1228, b: 1272, light: 'shed' },         // 23 "ginulong ni Rodolfo David"
  { id: 'rollc', a: 1273, b: 1321, light: 'shed' },        // 24 "ang aluminum na parang drum,"
  { id: 'pins', a: 1322, b: 1401, light: 'shed' },         // 25 "tapos nilagyan ng hairpin at masking tape."
  { id: 'switch', a: 1402, b: 1462, light: 'shed' },       // 26 "Bawat hairpin, parang switch."
  { id: 'turn', a: 1463, b: 1504, light: 'shed' },         // 27 "Pag pinihit mo 'yong drum,"
  { id: 'dance', a: 1505, b: 1576, light: 'night' },       // 28 "sumasayaw ang ilaw sa buong parol."
  { id: 'laugh', a: 1577, b: 1605, light: 'shed', xf: 0 }, // 29 "Natawa ang iba."   (hard cut to the quoted line)
  { id: 'quote', a: 1606, b: 1678, light: 'shed', xf: 0 }, // 30 "\"Hairpin? Hindi computer 'yan,"   (hard cut to Lola's face)
  { id: 'lola', a: 1679, b: 1715, light: 'shed', xf: 0 },  // 31 "ipit 'yan ni Lola!\""   (hard cut on "Pero")
  { id: 'today', a: 1716, b: 1782, light: 'fest' },        // 32 "Pero hanggang ngayon, mas gusto pa rin ng mga"
  { id: 'vet', a: 1783, b: 1843, light: 'fest' },          // 33 "beterano na pihitin 'yon sa kamay,"
  { id: 'beat', a: 1844, b: 1876, light: 'fest' },         // 34 "sakto sa beat."
  { id: 'dj', a: 1877, b: 1908, light: 'fest' },           // 35 "Parang DJ,"
  { id: 'table', a: 1909, b: 1977, light: 'fest' },        // 36 "pero higanteng parol ang turntable."
  { id: 'down', a: 1978, b: 2046, light: 'jan' },          // 37 "Kaya pag natapos ang Pasko sa January,"
  { id: 'relax', a: 2047, b: 2073, light: 'jan' },         // 38 "relax lang."
  { id: 'eight', a: 2074, b: 2111, light: 'jan', xf: 0 },  // 39 "Eight months na lang,"   (hard cut to the sting)
  { id: 'again', a: 2112, b: 2149, light: 'mall' },        // 40 "September na ulit."
];
export const TOTAL = SHOTS[SHOTS.length - 1].b + 1;
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const byId = (sid, f) => (sid && SHOTS.find((s) => s.id === sid)) || shotAt(f);   // the engine asks for the NEXT shot during a dissolve
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };

// ---------- light: the Ricks look (soft key, hemisphere fill, glossy reflections, glow, no ink). exp = exposure ----------
const IN = { az: 150, el: 60, sky: '#fff4e4', ground: '#6a5444', hemi: 0.95, sun: '#fff0d8', sunI: 2.6, fog: '#e8dcc8', fogNear: 40, fogFar: 160,
  skyTop: '#7aa8e0', skyHor: '#e8e0d0', envTop: '#fff4e4', envHor: '#c8a888', envBot: '#4a3a30', envK: 0.8,
  sat: 0.98, exp: 1.2, knee: 0.6, top: 0.95, sharp: 1.5, glow: 1, bloom: 0.65, bloomThr: 1.3, vig: 0.2, ink: 0, shadowExt: 14, sunSize: 0 };
const NIGHT = { az: 210, el: 42, sky: '#4a5a9a', ground: '#18142a', hemi: 0.85, sun: '#a8b8ff', sunI: 0.8, fog: '#141838', fogNear: 25, fogFar: 110,
  skyTop: '#060a22', skyHor: '#1e2350', envTop: '#4a5a9a', envHor: '#2a2a5a', envBot: '#0c0e20', envK: 0.65, sat: 1.05, exp: 1.55, knee: 0.6, top: 0.95, sharp: 1.5, glow: 1, bloom: 0.8, bloomThr: 1.15, vig: 0.3, ink: 0, shadowExt: 16, sunSize: 0 };
export const LIGHTS = {
  mall: { ...IN },
  heat: { ...IN, az: 120, el: 50, sun: '#ffe2b0', sky: '#fff0d0', exp: 1.3, sat: 1.05, bloom: 0.8, bloomThr: 1.2, vig: 0.25 },
  jan: { ...IN, sky: '#e8eef8', sun: '#f4f4ff', ground: '#5a5a60', exp: 1.1, sat: 0.85, vig: 0.3, envTop: '#eef0f8', envHor: '#a8a8b8' },
  dawn: { ...NIGHT, sky: '#6a6ab0', skyTop: '#0e1240', skyHor: '#7a4a7a', envHor: '#5a3a6a', fog: '#2a2050', fogNear: 18, fogFar: 70, exp: 1.6, bloom: 0.85 },
  dusk: { ...IN, az: 250, el: 18, sky: '#9a88c8', ground: '#4a3040', hemi: 0.8, sun: '#ffa868', sunI: 1.8, fog: '#5a4060', fogNear: 25, fogFar: 110,
    skyTop: '#2a2a6a', skyHor: '#f08a5a', envTop: '#ffc8a0', envHor: '#a86a7a', envBot: '#2a1a28', envK: 0.7, exp: 1.3, sat: 1.05, vig: 0.25, shadowExt: 18 },
  night: { ...NIGHT },
  shed: { ...NIGHT, az: 160, hemi: 0.9, exp: 1.6, shadowExt: 5 },
  fest: { ...NIGHT, hemi: 1.0, exp: 1.6, sat: 1.1, bloom: 0.9, bloomThr: 1.1, skyHor: '#2a2060' },
};
// the light drifts +-12 % across each shot, alternating up and down (the carpet twin's measured fix for a flat luma IQR)
export const lightFor = (S, f) => { const L = { ...LIGHTS[S.light] }, t = cl(((f ?? S.a) - S.a) / Math.max(1, S.b - S.a));
  L.exp = (L.exp ?? 1) * (1 + 0.24 * (SHOTS.indexOf(S) % 2 ? -1 : 1) * (t - 0.5)); return L; };

// ---------- the action ----------
const VX = 100, YX = 200;
const WALK = (f) => -1 - (f - 557) / 30 * 1.05;   // the dawn walkers' z on the road (1 m/s toward the church)
const ANG = (f) => f < 1463 ? (f - 1322) * 0.03 : f < 1844 ? (f - 1463) * 0.16 : Math.floor((f - 1844) / 15) * 0.9 + sm(((f - 1844) % 15) / 5) * 0.9;   // the drum
const BEAT = (f) => (f - 1844) % 32;

// ---------- camera: keys [frame, pos, look, fov, ease], straight between keys and straight on past both ends ----------
const CAMS = {
  hook: { K: [[0, [2.2, 7.2, 12.5], [0.4, 3.6, -2], 56], [126, [1.3, 3.0, 8.6], [0.2, 2.6, -1.5], 46]] },   // fly in over the atrium to the tree and the parol
  pinas: { K: [[117, [-0.2, 1.35, 8.8], [-2.4, 1.6, 3.6], 46], [172, [-0.7, 1.3, 8.2], [-2.5, 1.55, 3.6], 44]] },
  sept: { K: [[163, [-6.8, 1.5, 8.0], [-7.35, 1.4, 3.5], 44], [239, [-7.1, 1.55, 6.6], [-7.4, 1.45, 3.5], 40]] },   // in on the calendar and the guard
  jan: { K: [[230, [-7.25, 1.74, 4.85], [-7.95, 1.72, 3.42], 36], [276, [-7.35, 1.74, 4.6], [-7.95, 1.72, 3.42], 34], [300, [-2.2, 4.6, 11.2], [-4.6, 2.0, 0.5], 52, 1], [310, [-2.1, 4.65, 11.4], [-4.6, 2.0, 0.5], 52.4]] },   // the months fly by, then a fast pull-back
  sept1: { K: [[287, [4.2, 1.15, 5.0], [4.8, 4.4, -6.6], 46], [344, [3.9, 1.3, 3.6], [4.9, 4.6, -6.6], 41]] },   // up at the board
  songs: { K: [[335, [-5.2, 2.0, 8.2], [-7.4, 2.5, 3.6], 46], [395, [-5.7, 2.2, 7.4], [-7.6, 2.7, 3.6], 43]] },
  heat: { K: [[392, [1.0, 1.35, 3.6], [2.9, 1.6, 9.6], 46], [426, [1.35, 1.4, 4.6], [3.2, 1.8, 10.5], 44], [446, [2.6, 1.9, 8.0], [4.5, 2.4, 12.5], 34, 1], [460, [2.62, 1.92, 8.1], [4.5, 2.4, 12.5], 33.6]] },   // her at the doors, then in on the 34 degrees
  why: { K: [[458, [2.1, 1.45, 4.9], [2.55, 1.35, 8.2], 44], [500, [2.2, 1.45, 5.3], [2.55, 1.35, 8.2], 42]] },
  parol: { K: [[491, [1.4, 3.2, 7.2], [3.2, 6.0, 1.2], 48], [532, [2.4, 4.9, 4.6], [3.2, 6.4, 1.2], 40, 1], [560, [2.5, 5.0, 4.3], [3.2, 6.45, 1.2], 38.5]] },   // up and in on the parol
  dawn: { K: [[551, [VX + 2.0, 1.45, WALK(551) + 4.6], [VX + 0.1, 1.15, WALK(551) - 3], 46], [622, [VX + 1.8, 1.5, WALK(622) + 4.3], [VX + 0.1, 1.15, WALK(622) - 3], 45]] },   // follow the walkers from behind
  road: { K: [[613, [VX + 3.2, 4.8, WALK(613) + 7], [VX, 2.2, -36], 50], [675, [VX + 2.6, 5.8, WALK(675) + 6], [VX, 2.6, -38], 48]] },   // up over the road to the church
  star: { K: [[666, [VX + 1.4, 1.15, WALK(666) - 2.3], [VX + 0.4, 1.0, WALK(666)], 44], [716, [VX + 1.2, 1.15, WALK(716) - 2.0], [VX + 0.4, 1.02, WALK(716)], 41]] },   // the kid's star, from ahead of him
  paper: { K: [[707, [VX - 2.2, 2.75, -2.6], [VX - 4.78, 3.0, -5.1], 40], [760, [VX - 2.8, 2.85, -3.3], [VX - 4.78, 3.0, -5.1], 34]] },   // a window parol: paper and bamboo
  y1930: { K: [[751, [YX - 3.0, 1.0, 13.6], [YX - 5.4, 5.6, 9], 48], [803, [YX - 3.4, 1.1, 13.0], [YX - 5.6, 5.8, 9], 45]] },   // up at the bare pole at dusk
  power: { K: [[794, [YX + 3.2, 2.6, 16], [YX - 1.5, 3.6, 0], 46], [859, [YX + 4.8, 4.4, 20.5], [YX - 1.2, 3.8, -1], 52]] },   // the street lights up pole by pole
  pamp: { K: [[850, [YX, 3.0, 31], [YX, 6.4, 13.5], 44], [884, [YX + 0.3, 3.8, 28], [YX, 6.5, 13.5], 42]] },
  grow: { K: [[875, [YX + 0.6, 1.9, 0.5], [YX, 1.6, -10], 46], [904, [YX + 0.7, 2.0, 1.4], [YX, 1.9, -10], 47], [940, [YX + 1.0, 3.2, 7.2], [YX, 3.9, -10], 52, 1], [990, [YX + 2.0, 3.6, 9.4], [YX, 4.1, -10], 54]] },   // pull back as it grows
  houses: { K: [[967, [YX + 4.2, 0.7, 4.2], [YX, 5.4, -12], 54], [1028, [YX + 3.0, 0.75, 4.6], [YX, 5.6, -12], 53]] },   // low, so it towers over the roofs
  bulbs: { K: [[1019, [YX + 1.5, 5.9, -6.4], [YX + 0.8, 6.1, -10], 38], [1076, [YX - 0.6, 5.7, -6.5], [YX - 1.0, 5.9, -10], 37]] },   // a slow truck along the bulbs
  how: { K: [[1076, [YX + 0.6, 1.45, -1.2], [YX - 0.4, 2.2, -8], 46], [1118, [YX + 0.4, 1.5, -1.6], [YX - 0.5, 2.3, -8], 44]] },
  chaos: { K: [[1109, [YX, 2.4, 0.5], [YX, 4.4, -10], 50], [1183, [YX, 3.7, -3.8], [YX, 4.5, -10], 44]] },
  y1957: { K: [[1174, [YX + 4.9, 1.7, 6.7], [YX + 4.3, 1.86, 4.45], 40], [1231, [YX + 4.55, 1.82, 5.6], [YX + 4.28, 1.88, 4.45], 33]] },   // in on the 1957 board
  roll: { K: [[1222, [YX + 6.7, 1.55, 5.8], [YX + 6.05, 1.15, 2.6], 44], [1276, [YX + 6.5, 1.5, 5.3], [YX + 6.05, 1.12, 2.6], 42]] },
  rollc: { K: [[1267, [YX + 6.6, 1.62, 4.5], [YX + 6.0, 1.0, 2.8], 40], [1325, [YX + 6.5, 1.58, 4.2], [YX + 6.0, 1.02, 2.8], 37]] },
  pins: { K: [[1316, [YX + 6.45, 1.6, 4.0], [YX + 6.0, 1.13, 2.9], 38], [1405, [YX + 6.3, 1.52, 3.65], [YX + 6.0, 1.15, 2.9], 34]] },
  switch: { K: [[1396, [YX + 6.15, 1.66, 3.5], [YX + 5.95, 1.33, 2.85], 34], [1466, [YX + 6.0, 1.62, 3.4], [YX + 5.9, 1.33, 2.85], 32]] },   // a pin under a brush: a switch
  turn: { K: [[1457, [YX + 7.7, 1.6, 5.3], [YX + 6.2, 1.25, 2.6], 44], [1508, [YX + 7.4, 1.58, 4.95], [YX + 6.2, 1.25, 2.6], 42]] },
  dance: { K: [[1499, [YX + 7.2, 1.6, 5.0], [YX + 6.1, 1.25, 2.6], 42], [1508, [YX + 7.18, 1.6, 5.05], [YX + 6.1, 1.25, 2.6], 42.2], [1540, [YX + 3.4, 3.8, 12.5], [YX, 4.5, -10], 55, 1], [1580, [YX + 3.3, 3.85, 12.8], [YX, 4.5, -10], 55.4]] },   // the fast pull-back to the whole lantern
  laugh: { K: [[1577, [YX + 3.4, 1.3, 9.8], [YX + 3.8, 1.15, 4.9], 44], [1606, [YX + 3.45, 1.3, 9.4], [YX + 3.8, 1.15, 4.9], 43]] },
  quote: { K: [[1606, [YX + 3.1, 1.55, 6.9], [YX + 3.2, 1.55, 4.6], 40], [1679, [YX + 3.15, 1.55, 6.55], [YX + 3.2, 1.56, 4.6], 37]] },
  lola: { K: [[1679, [YX + 5.3, 1.5, 7.1], [YX + 4.9, 1.52, 4.9], 40], [1716, [YX + 5.25, 1.5, 6.8], [YX + 4.9, 1.53, 4.9], 38]] },
  today: { K: [[1716, [YX + 0.3, 1.9, 16.5], [YX, 4.4, -10], 50], [1786, [YX + 0.2, 2.5, 12.6], [YX, 4.6, -10], 47]] },   // today's festival
  vet: { K: [[1777, [YX + 7.5, 1.55, 5.5], [YX + 6.2, 1.3, 2.6], 44], [1847, [YX + 7.15, 1.52, 4.9], [YX + 6.2, 1.3, 2.6], 41]] },
  beat: { K: [[1838, [YX + 6.65, 1.45, 3.75], [YX + 6.0, 1.15, 2.9], 36], [1880, [YX + 6.5, 1.43, 3.6], [YX + 6.0, 1.15, 2.9], 34]] },
  dj: { K: [[1871, [YX + 6.9, 1.62, 4.95], [YX + 6.3, 1.55, 2.2], 40], [1912, [YX + 6.75, 1.6, 4.7], [YX + 6.3, 1.55, 2.2], 38]] },
  table: { K: [[1903, [YX + 6.4, 1.6, 4.7], [YX + 6.2, 1.35, 2.3], 40], [1912, [YX + 6.38, 1.6, 4.75], [YX + 6.2, 1.35, 2.3], 40.2], [1945, [YX + 2.2, 3.6, 17.5], [YX, 4.5, -10], 56, 1], [1981, [YX + 2.1, 3.65, 17.8], [YX, 4.5, -10], 56.4]] },
  down: { K: [[1972, [-0.6, 1.6, 8.8], [2.3, 2.8, 1.2], 48], [2050, [-0.1, 1.55, 8.0], [2.4, 2.4, 1.2], 45]] },
  relax: { K: [[2041, [-4.0, 1.2, 7.6], [-5.2, 0.95, 3.9], 44], [2077, [-4.3, 1.18, 7.2], [-5.2, 0.95, 3.9], 42]] },
  eight: { K: [[2074, [-7.35, 1.75, 4.8], [-7.95, 1.72, 3.42], 36], [2112, [-7.4, 1.74, 4.55], [-7.95, 1.72, 3.42], 34]] },
  again: { K: [[2112, [-4.4, 1.5, 8.8], [-7.0, 1.6, 3.8], 46], [2150, [-4.8, 1.55, 8.0], [-7.0, 1.65, 3.8], 43]] },
};
const path = (K, f) => { let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++;
  const [fa, pa, la, va] = K[i], [fb, pb, lb, vb, e] = K[i + 1]; let t = (f - fa) / (fb - fa);
  if (e) { t = cl(t); t = e === 2 ? 1 - (1 - t) * (1 - t) : e === 3 ? t * t : t * t * (3 - 2 * t); }   // 1 smooth, 2 ease-out, 3 ease-in
  return { pos: lerp3(pa, pb, t), look: lerp3(la, lb, t), fov: va + (vb - va) * t }; };
// degrees the camera orbits its subject over a shot: the slow slide that gives parallax (rule 9)
const ARC = { grow: 10, pinas: -12, sept: 10, sept1: 8, songs: -12, why: 10, star: 12, paper: -10, y1930: 8, houses: 14, how: -10, y1957: 8, roll: 12, rollc: -14, pins: 12, switch: -10,
  turn: 12, laugh: -12, quote: 10, lola: -10, today: 8, vet: 12, beat: -14, dj: 12, down: 10, relax: -12, eight: 6, again: -10 };
const KICK = { again: 2112, quote: 1606 };   // a small camera kick on the sting and the quoted line
export const camAt = (f, sid) => { const S = byId(sid, f), c = { ...path(CAMS[S.id].K, f), roll: 0, cinf: 0, flash: 0 };
  const arc = ARC[S.id]; if (arc) { const r = ((f - S.a) / (S.b - S.a) - 0.5) * arc * Math.PI / 180, dx = c.pos[0] - c.look[0], dz = c.pos[2] - c.look[2];
    c.pos = [c.look[0] + dx * Math.cos(r) + dz * Math.sin(r), c.pos[1], c.look[2] - dx * Math.sin(r) + dz * Math.cos(r)]; }
  const k0 = KICK[S.id]; if (k0 !== undefined && f >= k0) { const k = Math.exp(-(f - k0) / 3); c.roll = 1.2 * k * Math.sin((f - k0) * 2.1); }
  if (S.id === 'beat' || S.id === 'dj') { const b = (f - 1844) % 15; c.roll += 0.35 * Math.exp(-b / 2.5) * Math.sin(b * 1.9); }   // the camera thumps on the beat
  c.focusD = dist(c.pos, c.look); return c; };
const CINF = { sept: 2, jan: 2, why: 1.5, parol: 1.5, star: 2.5, paper: 3, y1957: 3, rollc: 1.5, pins: 2, switch: 2, beat: 4, eight: 3, bulbs: 2, quote: 1.5, lola: 1.5 };
export const dofAt = (f, sid) => ({ focus: camAt(f, sid).focusD, cinf: CINF[byId(sid, f).id] || 0, near: 1 });

// ---------- actors ----------
const S1 = 1.15, C = CAST;
const rk = (T, name, o, opts, pos, extra = {}) => ({ key: name + JSON.stringify(opts) + JSON.stringify(o), draw: (p) => { p.g.translate(300, 975); T.rick(p.g, o, opts); },
  x: pos[0], y: pos[1] ?? 0, z: pos[2], s: S1, ...extra });
export const actorsAt = (f, T, sid) => {
  const S = byId(sid, f), id = S.id, out = [];
  const put = (name, c, opts, pos, ...fx) => out.push(T.act(rk(T, name, c.o, { ...c.opts, ...opts }, pos, { order: 3 }), ...fx));
  const putO = (name, c, o, opts, pos, ...fx) => out.push(T.act(rk(T, name, { ...c.o, ...o }, { ...c.opts, ...opts }, pos, { order: 3 }), ...fx));
  const sit = (name, c, o, opts, pos, ...fx) => { const oo = { ...c.o, ...o }, op = { ...c.opts, ...opts, pose: 'sit' };   // the sit pose draws 168 px higher on the card
    out.push(T.act({ ...rk(T, name, oo, op, pos, { order: 3, blob: false }), key: name + '-sit' + JSON.stringify(op) + JSON.stringify(oo), draw: (p) => { p.g.translate(300, 975 - 168); T.rick(p.g, oo, op); } }, ...fx)); };
  const ph = ((f >> 1) % 8) / 8, santa = { hat: 'santa' };
  if (id === 'hook') {
    const jw = cl((f - 0) / 120); put('joy', C.joy, { expr: 'beam', look: -1, walk: ph }, [1.9 - 0.9 * jw, 0, 6.6 - 2.2 * jw], T.walkBob(ph));
    putO('guard', C.guard, santa, { expr: 'beam', R: 'wave', look: 1 }, [-2.6, 0, 3.6], T.walkBob(((f >> 2) % 8) / 8, 0.3));
  } else if (id === 'pinas') {
    putO('guard', C.guard, santa, { expr: 'grin', L: 'hip', R: 'thumb', look: 1 }, [-2.6, 0, 3.6]);
    put('joy', C.joy, { expr: 'smile', look: -1 }, [0.4, 0, 4.2]);
  } else if (id === 'sept') {   // the guard by the September page; the Santa hat goes on at "Pasko na"
    putO('guard', C.guard, f >= 205 ? santa : {}, f < 205 ? { expr: 'grin', R: 'point', look: -1 } : { expr: 'beam', L: 'up', R: 'up', look: -1 }, [-6.75, 0, 3.8], f >= 205 ? T.hop(f, 205, 0.5) : null);
  } else if (id === 'jan') {
    putO('guard', C.guard, santa, { expr: f < 262 ? 'beam' : 'grin', L: 'hip', R: 'wave', look: -1 }, [-6.6, 0, 3.8]);
    put('joy', C.joy, { expr: 'smile', look: 1, walk: ph }, [-3.5 + (f - 236) / 30 * 0.8, 0, 6.5], T.walkBob(ph));
  } else if (id === 'sept1') {   // the board lights up over her head; she hops
    put('joy', C.joy, f < 317 ? { expr: 'neutral', look: 1 } : { expr: 'shock', L: 'up', R: 'holdUp', look: 1 }, [3.6, 0, 0.6], f >= 317 ? T.hop(f, 317, 0.5) : null);
    putO('guard', C.guard, santa, { expr: 'beam', L: 'up', R: 'up', look: -1 }, [5.6, 0, -0.4], T.hop(f, 322, 0.4));
  } else if (id === 'songs') {   // under the speaker the guard dances; she covers her ears
    putO('guard', C.guard, santa, { expr: 'beam', L: ((f >> 3) & 1) ? 'up' : 'hip', R: ((f >> 3) & 1) ? 'hip' : 'up', look: 1 }, [-7.0, 0, 4.4], T.hop(f, 341 + 16 * Math.floor((f - 341) / 16), 0.25));
    put('joy', C.joy, { expr: 'shock', L: 'mouth', R: 'mouth', propR: null, look: -1 }, [-5.6, 0, 5.4], T.tremble(f, 0.4));
  } else if (id === 'heat') {   // at the glass doors, melting, fanning herself
    put('joy', C.joy, { ...T.mood('embarrassed', 1, f), R: 'holdUp', propR: 'pamaypay', look: 1 }, [2.6, 0, 8.3], T.tremble(f, 0.25));
  } else if (id === 'why') {
    put('joy', C.joy, { expr: 'think', R: 'chin', propR: null, L: 'holdUp', propL: 'pamaypay', look: -1 }, [2.55, 0, 8.2]);
  } else if (id === 'parol') {
    put('joy', C.joy, { expr: 'smile', look: 1 }, [1.6, 0, 3.8]);
  } else if (id === 'dawn' || id === 'road' || id === 'star') {   // the dawn walk: Lola and the kid lead, the neighbours ahead
    const z = WALK(f), p2 = (((f + 3) >> 1) % 8) / 8;
    put('lola', C.lola, { expr: 'smile', look: 1, walk: ph }, [VX - 0.35, 0, z], T.walkBob(ph, 0.7));
    put('nonoy', C.nonoy, { expr: 'beam', look: -1, walk: p2 }, [VX + 0.45, 0, z + 0.3], T.walkBob(p2));
    if (id !== 'star') { put('tito', C.tito, { expr: 'smile', L: 'hang', R: 'holdUp', propR: 'parolsmall', look: 1, walk: p2 }, [VX - 0.6, 0, z - 4.2], T.walkBob(p2));
      put('aling', C.aling, { expr: 'smile', L: 'hang', R: 'holdUp', propR: 'parolsmall', look: -1, walk: ph }, [VX + 0.5, 0, z - 4.8], T.walkBob(ph)); }
  } else if (id === 'y1930') {
    put('maker', C.maker, { expr: 'think', R: 'point', look: -1 }, [YX - 4.3, 0, 10.6]);
  } else if (id === 'power') {
    put('maker', C.maker, f < 820 ? { expr: 'think', R: 'point', look: -1 } : { expr: 'beam', L: 'up', R: 'up', look: -1 }, [YX - 4.3, 0, 10.6], f >= 820 ? T.hop(f, 820, 0.4) : null);
  } else if (id === 'grow') {
    const sh = f >= 904; put('maker', C.maker, sh ? { expr: 'shock', L: 'up', R: 'up', look: 1 } : { expr: 'smile', look: 1 }, [YX - 2.6, 0, -6.4], sh ? T.recoil(f, 904, -1) : null);
  } else if (id === 'houses') {
    put('maker', C.maker, { expr: 'beam', L: 'hip', R: 'point', look: 1 }, [YX - 1.6, 0, -6.6]);
  } else if (id === 'how') {
    put('maker', C.maker, { expr: 'think', R: 'chin', look: -1 }, [YX - 0.9, 0, -5.9]);
  } else if (id === 'chaos') {
    put('maker', C.maker, { expr: 'panic', L: 'up', R: 'up', look: 1 }, [YX - 0.9, 0, -5.9], T.tremble(f, 0.8));
  } else if (['roll', 'rollc', 'pins', 'turn', 'dance'].includes(id)) {   // the maker at his bench, behind the drum
    const o = id === 'roll' ? { expr: 'sly', L: 'hold', R: 'hold', look: 1 } : id === 'pins' ? { expr: 'sly', R: 'holdUp', propR: 'hairpin', look: 1 } : id === 'rollc' ? { expr: 'think', L: 'hold', R: 'hold', look: 1 }
      : { expr: 'grin', L: 'hold', R: 'hold', look: 1 };
    put('maker', C.maker, o, [DRUM.x + 0.9, 0, DRUM.z - 0.35]);
  } else if (id === 'laugh' || id === 'quote' || id === 'lola') {   // the neighbours laugh at the hairpins; Lola touches her bun
    put('aling', C.aling, id === 'quote' ? { expr: f < 1634 ? 'smirk' : 'laugh', R: 'holdUp', propR: 'hairpin', look: 1 } : { expr: 'laugh', look: 1, walk: 0.25 }, [YX + 3.2, 0, 4.6], id === 'laugh' ? T.laugh(f, 1580, 1) : null);
    put('tito', C.tito, { expr: 'laugh', L: 'hip', R: id === 'lola' ? 'point' : 'hip', look: 1, walk: 0.25 }, [YX + 4.0, 0, 5.3], id === 'laugh' ? T.laugh(f, 1584, -1) : null);
    put('lola', C.lola, id === 'lola' ? { ...T.mood('embarrassed', 1, f), R: 'mouth', propR: null, L: 'hang', look: -1 } : { expr: 'smile', R: 'hang', propR: null, look: -1 }, [YX + 4.9, 0, 4.9], id === 'lola' ? T.hop(f, 1684, 0.3) : null);
  } else if (id === 'today') {
    put('vet', C.vet, { expr: 'smugsmile', look: -1 }, [YX + 3.4, 0, -4.5]);
  } else if (['vet', 'beat', 'dj', 'table'].includes(id)) {   // today's veteran on the rotor, headphones on
    const up = id === 'dj' && ((f >> 3) & 1); put('vet', C.vet, { expr: id === 'vet' ? 'smugsmile' : 'grin', L: up ? 'up' : 'hold', R: 'hold', look: 1 }, [DRUM.x + 0.9, 0, DRUM.z - 0.35], id === 'beat' || id === 'dj' ? T.hop(f, 1844 + 15 * Math.floor((f - 1844) / 15), 0.12) : null);
  } else if (id === 'down') {   // January: the parol comes down, the guard sees it off
    put('guard', C.guard, { expr: 'sad', L: 'hang', R: 'wave', look: 1 }, [1.3, 0, 3.4]);
  } else if (id === 'relax') {
    put('guard', C.guard, { expr: 'smugsmile', L: 'hip', R: 'holdUp', propR: 'pamaypay', look: 1 }, [-4.6, 0, 4.4], T.walkBob(((f >> 2) % 8) / 8, 0.3));
  } else if (id === 'eight') {
    putO('guard', C.guard, {}, { expr: 'smirk', R: 'holdUp', look: -1 }, [-6.75, 0, 3.8], T.tremble(f, 0.3));
  } else if (id === 'again') {
    putO('guard', C.guard, santa, { expr: 'beam', L: 'up', R: 'up', look: 1 }, [-7.0, 0, 4.3], T.hop(f, 2114, 0.8));
    put('joy', C.joy, { expr: 'shock', L: 'mouth', R: 'mouth', propR: null, look: -1 }, [-5.4, 0, 5.4], T.recoil(f, 2116, 1));
  }
  return out;
};

// ---------- world state ----------
export const worldAt = (f, sid) => {
  const S = byId(sid, f), id = S.id, n = SHOTS.indexOf(S);
  const W = { cal: { i: 0, t: 0 }, board: n >= 4 && n < 9 ? 1 : 0, power: 1, grow: 1, lant: { mode: 'on' }, roll: 1, pins: 35, tape: 1, drum: 0 };
  if (id === 'hook' || id === 'pinas') W.board = 1;
  if (id === 'jan') { const t = cl((f - 240) / 34) * 4; W.cal = { i: Math.min(4, Math.floor(t)), t: t >= 4 ? 0 : t % 1 }; }
  if (id === 'sept1') W.board = f >= 314 ? 1 : 0;
  if (n >= 3 && n <= 8) W.music = f - 293;
  if (id === 'hook' || id === 'pinas' || id === 'sept') W.music = f;
  if (id === 'y1930') { W.power = 0; W.lant = { mode: 'off' }; W.grow = 0; }
  if (id === 'power') { W.power = cl((f - 806) / 36); W.lant = { mode: 'off' }; W.grow = 0; }
  if (id === 'pamp') { W.lant = { mode: 'off' }; W.grow = 0; }
  if (id === 'grow') W.grow = f < 904 ? 0.2 : f < 923 ? 0.2 + 0.28 * sm((f - 904) / 8) : 0.48 + 0.52 * sm((f - 923) / 12);
  if (id === 'chaos') W.lant = { mode: 'chaos' };
  if (id === 'how') W.lant = { mode: 'on', k: 0.85 };
  if (['y1957', 'roll', 'rollc', 'pins', 'switch', 'turn', 'laugh', 'quote', 'lola'].includes(id)) { W.lant = { mode: 'on', k: 0.7 }; W.drum = ANG(f); }
  if (id === 'roll' || id === 'rollc') { W.roll = cl((f - 1236) / 70); W.pins = 0; W.tape = 0; }
  if (id === 'pins') { W.pins = Math.floor(cl((f - 1330) / 44) * 35); W.tape = cl((f - 1368) / 24); }
  if (id === 'y1957') { W.roll = 0; W.pins = 0; W.tape = 0; }
  if (id === 'switch') { const p = (f - 1402) % 12; W.spark = p < 4 ? { x: -0.13 + 0.13 * (((f - 1402) / 12 | 0) % 3 - 1), k: 1 - p / 4 } : null; W.lant = { mode: 'one', i: ((f - 1402) / 12 | 0) % 20 }; }
  if (id === 'turn' || id === 'dance') { W.drum = ANG(f); W.lant = { mode: 'dance', a: ANG(f) * 1.6 }; }
  if (['today', 'vet', 'beat', 'dj', 'table'].includes(id)) { W.fest = 1; W.drum = ANG(f); W.lant = f >= 1844 ? { mode: 'dance', a: ANG(f) * 1.6, beat: (f - 1844) % 32 } : { mode: 'dance', a: (f - 1716) * 0.25 }; }
  if (id === 'beat' || id === 'dj' || id === 'table') { const b = (f - 1844) % 15; W.spark = b < 3 ? { x: 0, k: 1 - b / 3 } : null; }
  if (id === 'down' || id === 'relax' || id === 'eight') { W.cal = { i: 4, t: 0 }; W.treeOff = 1; W.board = 0; }
  if (id === 'down') W.down = sm((f - 1990) / 50);
  if (id === 'relax') W.down = 1;
  if (id === 'eight') { W.down = 1; const t = cl((f - 2080) / 28) * 8; W.cal = { i: 4 + Math.min(8, Math.floor(t)), t: t >= 8 ? 0 : t % 1 }; }
  if (id === 'again') { W.cal = { i: 12, t: 0 }; W.board = 1; W.music = f - 2112; }
  return W;
};
