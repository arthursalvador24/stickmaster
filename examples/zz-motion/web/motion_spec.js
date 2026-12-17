// zz-motion strip: walk (side, belly build, toward camera), jump, bend-and-lift, vacuum push. Every 2nd frame shown.
const GUS = { outfit: 'tee', top: '#e8792b', pants: '#e8792b', hairStyle: 'hair', hair: '#3a2418' };
const COP = { outfit: 'uniform', hat: 'police', build: 'belly' };
export default (T) => {
  const n = 16, rows = [];
  const walk = (label, o, opts, k = 1, every = 2) => ({ label, frames: Array.from({ length: n }, (_, i) => { const f = i * every, p = T.gait(f * 0.03);
    return { o, opts: { ...opts, stride: p }, fx: [T.step(p, k), T.idle(f, label, 0.5)], label: 'f' + f }; }) });
  rows.push(walk('walk, std, side (on ones: every 2nd frame shown)', GUS, { expr: 'smile', look: 1 }));
  rows.push(walk('walk, belly build, clipboard', COP, { expr: 'stern', look: 1, R: 'hold', propR: 'clipboard' }, 1.6));
  rows.push(walk('walk toward camera', GUS, { expr: 'grin', look: 0 }));
  rows.push({ label: 'jump (wind-up, push, air, land)', frames: Array.from({ length: n }, (_, i) => { const f = i * 3, J = T.jump(f, 0, 0.35, 14);
    return { o: GUS, opts: { expr: f < 10 ? 'grin' : 'beam', look: 1, ...(J?.pose || {}) }, fx: [J], label: 'f' + f }; }) });
  rows.push({ label: 'bend over, grab, lift (his guard and the mattress)', frames: Array.from({ length: n }, (_, i) => { const f = i * 2, e = (x) => x * x * (3 - 2 * x);
    const c = e(Math.min(1, f / 12)), up = e(Math.max(0, Math.min(1, (f - 16) / 10)));
    return { o: COP, opts: { expr: 'stern', look: 1, crouch: Math.round(0.8 * c * 20) / 20, lean: Math.round(38 * c - 10 * up), reachR: [Math.round(80 + 90 * c), Math.round(-330 + 260 * c - 140 * up)] }, fx: [T.idle(f, 'cop', 0.5)], label: 'f' + f }; }) });
  rows.push({ label: 'vacuum push (shuffle, hand on the handle, lean)', frames: Array.from({ length: n }, (_, i) => { const f = i * 2, stroke = Math.sin(f * 2 * Math.PI / 24), p = T.gait(f * 0.012, 1.15, 0.4);
    return { o: GUS, opts: { expr: 'smile', look: 1, stride: p, strideLen: 0.4, lean: Math.round(8 + 6 * stroke), reachR: [Math.round(150 + 50 * stroke), -360], reachL: [Math.round(120 + 50 * stroke), -330] }, fx: [T.step(p, 0.6)], label: 'f' + f }; }) });
  return { tile: 0.24, rows };
};
