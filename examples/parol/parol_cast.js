// New outfits/hats/props for this video's cast go here (OUTFIT.x = ..., HATS.x = ..., PROPS.x = ...)
// parol: "Bakit September Pa Lang, Pasko Na sa Pilipinas?" (2026-12-13). Our own cast in the Ricks look: a mall guard who
// lives for September, a shopper melting in the heat, Lola and a kid on the dawn walk to Simbang Gabi, the parol maker of
// 1957 (a generic maker, no likeness), two neighbours who laugh at the hairpins, and today's veteran on the rotor.
// toon.js is one module: every top-level name here starts with "parol".

// A Santa hat: red cone flopped to one side, white fur band, white pompom.
HATS.santa = (g, cx, cy, o) => { const c = o.hatCol ?? "#d42a2a";
  P(g, [[cx - 104, cy - 66], ...qc([cx - 96, cy - 150], [cx + 10, cy - 236], [cx + 150, cy - 150]), [cx + 104, cy - 66]]); fillLine(g, c, 5);
  P(g, sup(cx, cy - 62, 116, 22, 3, 3)); fillLine(g, "#f6f3ee", 5);
  ell(g, cx + 156, cy - 146, 26, 26, "#f6f3ee", 5); };

// A buri fan (pamaypay), held by the handle.
PROPS.pamaypay = (g, x, y) => {
  line(g, [[x, y + 10], [x, y - 44]], 7, "#8a5a32");
  P(g, [[x - 54, y - 44], ...qc([x - 60, y - 120], [x, y - 128], [x + 60, y - 120]), [x + 54, y - 44]]); fillLine(g, "#e6c98a", 4);
  for (let k = -3; k <= 3; k++) line(g, [[x, y - 44], [x + k * 17, y - 118]], 2, "#b8955a"); };

// A small paper parol on a bamboo stick: a five-point star of red paper, two paper tails.
const parolStar = (g, cx, cy, R, fill) => { const pts = [];
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? R * 0.45 : R; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  P(g, pts); fillLine(g, fill, 4); ell(g, cx, cy, R * 0.22, R * 0.22, "#ffe9a8", 3); };
PROPS.parolsmall = (g, x, y) => {
  line(g, [[x, y + 14], [x, y - 70]], 6, "#c9a050");
  for (const s of [-1, 1]) line(g, [[x + s * 10, y - 104], [x + s * 22, y - 30]], 5, s < 0 ? "#f2d24a" : "#e8f0f6");
  parolStar(g, x, y - 128, 58, "#d8322e"); };

// A hairpin (ipit), held up big so it reads: a black bobby pin.
PROPS.hairpin = (g, x, y) => {
  line(g, [[x - 6, y + 6], [x - 6, y - 96], ...qc([x - 6, y - 110], [x + 2, y - 118], [x + 8, y - 104]), [x + 8, y + 2]], 6, "#1e1d22");
  for (let k = 0; k < 4; k++) line(g, [[x + 8, y - 20 - k * 20], [x + 13, y - 30 - k * 20]], 4, "#1e1d22"); };

export const CAST = {
  // the mall guard: navy uniform, the Santa hat goes on every September
  guard: { o: { outfit: "uniform", top: "#27324a", pants: "#1d2333", hat: "police", hatCol: "#1d2333", hair: "#1e1714", moustache: true, shoes: "#16161c" },
    opts: { expr: "grin", L: "hang", R: "hang" },
    states: [{ o: { hat: "santa" }, expr: "beam", L: "up", R: "up", label: "santa" }, { expr: "sad", label: "January" }] },
  // the shopper in the September heat: tank top, shorts, a buri fan
  joy: { o: { outfit: "tee", top: "#f2c230", pants: "#3b7ab8", hairStyle: "ponytail", hair: "#3a2418", acc: "clip", shoes: "#f4f1ea" },
    opts: { expr: "smile", L: "hang", R: "holdUp", propR: "pamaypay" },
    states: [{ mood: "embarrassed", moodK: 1, ft: 6, label: "heat" }, { expr: "think", R: "chin", propR: null }] },
  // Lola on the dawn walk to Simbang Gabi: shawl-blue dress, grey bun held by hairpins
  lola: { o: { outfit: "dress", top: "#5a6ab0", hairStyle: "bun", hair: "#c8c4bc", acc: "pins", glasses: "round" },
    opts: { expr: "smile", L: "hang", R: "holdUp", propR: "parolsmall" },
    states: [{ mood: "embarrassed", moodK: 1, ft: 6, R: "mouth", propR: null, label: "ipit" }] },
  // the kid with his own paper star
  nonoy: { o: { kid: true, outfit: "tee", top: "#e0e8f0", pants: "#3b5b7a", hair: "#1e1714", shoes: "#f4f1ea" },
    opts: { expr: "beam", L: "hang", R: "holdUp", propR: "parolsmall" } },
  // the parol maker, 1957: white sando, flat cap, moustache
  maker: { o: { outfit: "tee", top: "#f4f1ea", pants: "#4a4a52", hat: "flatcap", hatCol: "#6b4a32", hair: "#1e1714", moustache: true, shoes: "#2a2420" },
    opts: { expr: "think", L: "hang", R: "chin" },
    states: [{ expr: "sly", R: "holdUp", propR: "hairpin", label: "hairpin" }, { expr: "grin", L: "hold", R: "hold" }] },
  // the neighbours who laugh: hair rollers, and a tito in a basketball jersey
  aling: { o: { outfit: "dress", top: "#e07aa8", hairStyle: "curly", hair: "#1e1714", acc: "rollers" },
    opts: { expr: "laugh", L: "hip", R: "holdUp", propR: "hairpin" } },
  tito: { o: { outfit: "tee", top: "#2f8a5a", pants: "#2a2a35", hair: "#1e1714", hairStyle: "bald", moustache: true, shoes: "#f4f1ea" },
    opts: { expr: "laugh", L: "hip", R: "point" } },
  // today's veteran on the rotor: grey hair, glasses, headphones
  vet: { o: { outfit: "tee", top: "#c8322e", pants: "#2a2a35", hair: "#9a958c", glasses: "round", acc: "headphones", shoes: "#2a2420" },
    opts: { expr: "smugsmile", L: "hold", R: "hold" }, states: [{ expr: "grin", L: "up", R: "hold" }] },
};
