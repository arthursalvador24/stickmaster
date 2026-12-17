// Self-check for the acting helpers in rick_ext.js (owner rule 8). Run from the workspace after build_toon.py:
//   node scripts/check_acting.mjs projects/<slug>
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const T = await import(pathToFileURL(path.resolve(process.argv[2] || 'projects/zz-emotions', 'web/toon.js')).href);
const sign = (x) => Math.sign(Math.round(x * 1e6));
// tremble: ~3-4 Hz, never a frame-to-frame buzz, small (about 4% of the head width)
const r = Array.from({ length: 300 }, (_, f) => T.tremble(f).roll);
let turns = 0; for (let f = 2; f < 300; f++) { const a = sign(r[f] - r[f - 1]), b = sign(r[f - 1] - r[f - 2]); if (a && b && a !== b) turns++; }
const hz = turns / 2 / (300 / 30); assert.ok(hz > 2.5 && hz < 7, `tremble turns ${hz.toFixed(1)} times a second`);
assert.ok(Math.max(...r.map(Math.abs)) < 0.02, 'tremble roll stays under 0.02 rad');
// walkBob: up only, at most 3 cm, on the ground at the start of a cycle
const b = Array.from({ length: 16 }, (_, i) => T.walkBob(i / 16).dy);
assert.ok(b.every((d) => d >= 0) && Math.max(...b) <= 0.03 && b[0] === 0, 'walkBob bobs up, at most 3 cm');
// recoil: nothing before the hit, knocked back at once, settled by 30 frames
assert.equal(T.recoil(9, 10), null); assert.ok(Math.abs(T.recoil(10, 10).roll) > 0.2); assert.ok(Math.abs(T.recoil(40, 10)?.roll ?? 0) < 0.01);
// hop: crouch, air, then done by frame 18
assert.ok(T.hop(1, 0).sq > 0 && T.hop(7, 0).dy > 0.2 && T.hop(18, 0) === null, 'hop crouches, flies and ends by frame 18');
// mood: k in tenths and clamped; ft on twos, never below 48, repeating every 48 frames (all effect periods divide 48)
assert.equal(T.mood('anger', 0.47, 101).moodK, 0.5); assert.equal(T.mood('anger', 7).moodK, 1); assert.equal(T.mood('anger', -1).moodK, 0);
for (let f = 0; f < 200; f++) { const a = T.mood('fear', 1, f).ft; assert.ok(a >= 48 && a < 96 && a % 2 === 0); assert.equal(a, T.mood('fear', 1, f + 48).ft); assert.equal(a, T.mood('fear', 1, f | 1).ft); }
// act: adds the moves onto the card and skips null or false
const c = T.act({ y: 0 }, { dy: 0.1, roll: 0.2 }, null, false, { roll: 0.1, sq: 0.1 });
assert.ok(Math.abs(c.y - 0.1) < 1e-9 && Math.abs(c.roll - 0.3) < 1e-9 && c.s > 1 && c.sy < 1);
console.log(`acting helpers OK (tremble ${hz.toFixed(1)} Hz)`);
