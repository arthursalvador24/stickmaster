// generated from ../parol_cast.js: the CAST table only; the drawing code is in toon.js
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
