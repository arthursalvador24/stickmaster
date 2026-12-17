// zz-motion: the rig test (owner 2026-12-12): builds, jointed limbs, walk on ones, crouch, reach, jump. Not a story.
STYLE.rig = 1;
export const CAST = {
  builds: { o: { outfit: 'tee', top: '#e8792b', pants: '#e8792b', hairStyle: 'hair', hair: '#3a2418' }, opts: { expr: 'neutral' },
    states: [{ label: 'std' }, { o: { build: 'slim' }, label: 'slim' }, { o: { build: 'tall' }, label: 'tall' }, { o: { build: 'big' }, label: 'big' },
      { o: { build: 'belly', outfit: 'uniform', hat: 'police' }, label: 'belly' }, { o: { build: 'stout' }, label: 'stout' }, { o: { kid: 1 }, label: 'kid' }, { o: { fat: 0.7 }, label: 'fat 0.7' }] },
  poses: { o: { outfit: 'uniform', hat: 'police' }, opts: { expr: 'stern', look: 1 },
    states: [{ label: 'stand' }, { crouch: 0.6, label: 'crouch .6' }, { crouch: 0.8, lean: 40, reachR: [150, -260], label: 'bend+reach' }, { tuck: 0.6, L: 'up', R: 'up', label: 'tuck' },
      { stride: 0, label: 'stride 0' }, { stride: 0.25, label: 'stride .25' }, { pose: 'sit', look: 1, label: 'sit side' }, { pose: 'sit', look: 0, dangle: 0.2, label: 'sit front' }] },
};
