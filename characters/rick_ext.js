
// ---------- story additions, same locked look (thick FC ink, soft shade, painted detail) ----------
OUTFIT.dress = (g, b, o) => {
  const c = o.top ?? "#8a4f7d"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  // white collar, buttons, belt, skirt pleats
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 6], [b.cx + s * 40, b.y0 - 6], [b.cx + s * 30, b.y0 + 26]]); fillLine(g, "#f6f1e6", 3); }
  for (const k of [50, 80]) ell(g, b.cx, b.y0 + k, 5, 5, "#f6f1e6", 2.5);
  g.fillStyle = mulc(c, 0.7); g.fillRect(b.x0 - 20, b.y0 + 108, b.w + 40, 14); line(g, [[b.x0 - 20, b.y0 + 108], [b.x1 + 20, b.y0 + 108]], 2.5); line(g, [[b.x0 - 20, b.y0 + 122], [b.x1 + 20, b.y0 + 122]], 2.5);
  for (let i = -2; i <= 2; i++) line(g, [[b.cx + i * 22, b.y0 + 130], [b.cx + i * 30, b.y1 + 10]], 2.2, mulc(c, 0.72));
};
HATS.flatcap = (g, cx, cy, o) => { const c = o.hatCol ?? "#6b5a48"; g.save(); g.translate(cx, cy - 12); g.rotate(-5 * D2R);
  const top = [[-84, -62], ...qc([-84, -62], [-92, -128], [10, -126]), ...qc([10, -126], [104, -120], [96, -62]), ...qc([96, -62], [10, -74], [-84, -62])];
  softShade(g, top, 0, -100, 95, c, mulc(c, 0.7)); clip(g, top, () => { for (let i = -5; i <= 5; i++) line(g, [[i * 18, -130], [i * 20, -60]], 1.6, mulc(c, 0.8)); });
  inkRing(g, top, 9, 0.3, Math.PI * 0.5, FC); ell(g, 6, -124, 8, 5, mulc(c, 0.85), 3.5);
  const vis = [...qc([-66, -66], [10, -78], [86, -66]), ...qc([86, -66], [20, -46], [-66, -66])]; softShade(g, vis, 0, -60, 70, mulc(c, 0.9), mulc(c, 0.62)); inkRing(g, vis, 8, 0.3, Math.PI * 0.5, FC); g.restore(); };
HATS.bowler = (g, cx, cy, o) => { const c = o.hatCol ?? "#2a2428"; g.save(); g.translate(cx, cy - 14); g.rotate(-4 * D2R);
  const dome = [[-74, -70], ...qc([-74, -70], [-80, -170], [0, -168]), ...qc([0, -168], [80, -170], [74, -70])];
  softShade(g, dome, 0, -120, 85, c, mulc(c, 0.6)); clip(g, dome, () => { g.fillStyle = "#4a2a2e"; g.fillRect(-90, -96, 180, 22); line(g, [[-30, -150], [-20, -110]], 6, mulc(c, 1.8)); }); inkRing(g, dome, 9, 0.3, Math.PI * 0.5, FC);
  const br = sup(0, -70, 112, 15, 2, 2); softShade(g, br, 0, -70, 110, mulc(c, 1.1), mulc(c, 0.7)); inkRing(g, br, 8, 0.3, Math.PI * 0.5, FC); g.restore(); };
HATS.gendarme = (g, cx, cy, o) => { const c = "#26304d"; g.save(); g.translate(cx, cy - 10);
  const top = [[-82, -62], [-90, -146], ...qc([-90, -146], [0, -158], [90, -146]), [82, -62]]; softShade(g, top, 0, -110, 95, c, mulc(c, 0.65));
  clip(g, top, () => { g.fillStyle = "#b52a32"; g.fillRect(-100, -150, 200, 16); g.fillStyle = "#e5c158"; g.fillRect(-100, -86, 200, 8); }); inkRing(g, top, 9, 0.3, Math.PI * 0.5, FC);
  ell(g, 0, -114, 11, 13, "#e5c158", 4);
  const vis = [...qc([-70, -64], [0, -72], [70, -64]), ...qc([70, -64], [0, -40], [-70, -64])]; softShade(g, vis, 0, -58, 70, "#141826", "#0b0d16"); inkRing(g, vis, 8, 0.3, Math.PI * 0.5, FC); g.restore(); };
OUTFIT.uniform = (g, b, o) => { OUTFIT.suit(g, b, { ...o, top: "#26304d", tie: "#141826", trim: "#e5c158" }); for (const k of [120, 150, 180]) ell(g, b.cx, b.y0 + k, 5, 5, "#e5c158", 2.5); P(g, [[b.cx + 30, b.y0 + 40], [b.cx + 52, b.y0 + 40], [b.cx + 52, b.y0 + 62], [b.cx + 41, b.y0 + 70], [b.cx + 30, b.y0 + 62]]); fillLine(g, "#e5c158", 2.5); };
OUTFIT.apron = (g, b, o) => { OUTFIT.tee(g, b, o); P(g, [[b.cx - 46, b.y0 + 40], [b.cx + 46, b.y0 + 40], [b.cx + 56, b.y1 + 20], [b.cx - 56, b.y1 + 20]]); fillLine(g, "#f1ece0", 3); line(g, [[b.cx - 46, b.y0 + 40], [b.cx - 40, b.y0 - 10]], 3); line(g, [[b.cx + 46, b.y0 + 40], [b.cx + 40, b.y0 - 10]], 3); P(g, [[b.cx - 22, b.y0 + 110], [b.cx + 22, b.y0 + 110], [b.cx + 22, b.y0 + 140], [b.cx - 22, b.y0 + 140]]); fillLine(g, "#e6dfd0", 2.5); };
PROPS.envelope = (g, x, y) => { P(g, [[x - 34, y - 22], [x + 34, y - 22], [x + 34, y + 22], [x - 34, y + 22]]); fillLine(g, "#efe3c4", 4, FC); line(g, [[x - 34, y - 22], [x, y + 4], [x + 34, y - 22]], 3.5, FC); ell(g, x, y + 4, 7, 7, "#b52a32", 2.5); P(g, [[x - 20, y - 30], [x + 18, y - 30], [x + 18, y - 22], [x - 20, y - 22]]); fillLine(g, "#7fae5a", 2.5, FC); };
PROPS.bill = (g, x, y) => { P(g, [[x - 26, y - 30], [x + 26, y - 30], [x + 30, y + 190], [x - 22, y + 196]]); fillLine(g, "#fbf6e8", 4, FC); for (let i = 0; i < 12; i++) line(g, [[x - 16, y - 14 + i * 16], [x + 16 + (i % 3) * 3, y - 14 + i * 16]], 3, "#8a8a9a"); g.fillStyle = "#c0392b"; g.font = "bold 30px sans-serif"; g.fillText("$$$", x - 22, y + 184); ell(g, x, y - 32, 30, 8, "#e8dfc8", 3.5); };
PROPS.cash = (g, x, y) => { for (let i = 0; i < 3; i++) { P(g, [[x - 34, y - 14 + i * 7], [x + 34, y - 18 + i * 7], [x + 36, y + 10 + i * 7], [x - 32, y + 14 + i * 7]]); fillLine(g, "#8fbf6a", 3.5, FC); } ell(g, x, y + 4, 9, 9, "#5f8a3c", 2.5); };
PROPS.cigar = (g, x, y) => { line(g, [[x, y], [x + 34, y + 6]], 11, FC); line(g, [[x, y], [x + 34, y + 6]], 6.5, "#7a4a2a"); ell(g, x + 36, y + 6, 5, 5, "#ff8a3d", 0); };

// ================= owner 2026-12-08: emotions, new faces, hats, hairstyles, hair accessories, acting =================
// "when they feel fear, they change color depending on emotions. Like red for anger then burns hot. When feeling fear,
// theyre shaking, turning half dark purple on face. Disgust turns green. Feeling shy or inlove turns pink or blushing on
// cheeks occasional. And others." RicksClips himself keeps heads white (checked 12-08): the colours are the owner's upgrade.
// opts.mood: anger | fear | disgust | shy | love | sad | embarrassed | surprise | cold. opts.moodK 0..1 (anger: red rises
// up the face until 0.6, then burns hot); opts.ft = frame for the moving parts. Build the three with T.mood(name, k, f).
// The shaking is not drawn: put T.tremble(f) on the card with T.act, so it costs no texture. Head space below: head
// centre (cx, cy), radius ~100; the face is drawn 1.2x, so eyes sit at (cx +-32, cy - 10), cheeks (cx +-62, cy + 16).

// ---------- new eyes, mouths, faces ----------
const mHeart = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y + r * 0.9); g.bezierCurveTo(x - r * 1.5, y - r * 0.2, x - r * 0.7, y - r * 1.25, x, y - r * 0.45);
  g.bezierCurveTo(x + r * 0.7, y - r * 1.25, x + r * 1.5, y - r * 0.2, x, y + r * 0.9); g.closePath(); };
Object.assign(EYES, {
  blank: (g, x, y) => { ell(g, x, y + 2, 17, 11, "#fff", 5.5); ell(g, x, y + 3, 4.5, 4.5, FC, 0); line(g, [[x - 18, y - 5], [x + 18, y - 5]], 6, FC); },
  pin: (g, x, y) => { ell(g, x, y, 17, 18, "#fff", 6); ell(g, x, y + 2, 3.2, 3.2, FC, 0); },
  droop: (g, x, y, s) => { g.save(); P(g, [[x - s * 22, y - 8], [x + s * 22, y + 3], [x + s * 22, y + 30], [x - s * 22, y + 30]]); g.clip(); ell(g, x, y + 1, 9, 11.5, FC, 0); g.restore(); line(g, [[x - s * 14, y - 6], [x + s * 14, y + 1]], 6, FC); },
  down: (g, x, y) => { ell(g, x, y + 7, 7, 7.5, FC, 0); line(g, qc([x - 13, y], [x, y - 5], [x + 13, y]), 5.5, FC); },
  heart: (g, x, y) => { mHeart(g, x, y + 2, 14); fillLine(g, "#ff4f7b", 4, FC); },
  sob: (g, x, y) => { const p = []; for (let i = 0; i <= 7; i++) p.push([x + 2.5 * Math.sin(i * 1.1), y + 6 + i * 5]); line(g, p, 9, "rgba(143,208,245,0.9)");
    line(g, qc([x - 15, y + 5], [x, y - 11], [x + 15, y + 5]), 7.5, FC); },   // squeezed shut with a tear stream: closed eyes alone read as a yawn
  glow: (g, x, y, s) => { g.beginPath(); g.ellipse(x, y + 3, 15, 10, 0, 0, 2 * Math.PI); fillLine(g, "#ff3d1a", 3, "#7a1408"); ell(g, x - 2, y + 2, 7, 4.5, "#ffe08a", 0);
    line(g, [[x + s * 20, y - 10], [x - s * 17, y + 1]], 7.5, FC); },   // furious: a burning eye under a hard lid
});
Object.assign(RMOUTH, {
  teeth: (g, x, y) => { const r = sup(x, y + 10, 30, 12, 5, 5); P(g, r); fillLine(g, "#fff", 0);
    clip(g, r, () => { line(g, [[x - 30, y + 10], [x + 30, y + 10]], 3, FC); for (let i = -2; i <= 2; i++) line(g, [[x + i * 11, y - 4], [x + i * 11, y + 24]], 3, FC); }); P(g, r); fillLine(g, null, 5.5, FC); },
  wobble: (g, x, y) => { const p = []; for (let i = 0; i <= 16; i++) { const t = i / 16, u = 2 * t - 1; p.push([x - 22 + 44 * t, y + 1 + 9 * u * u + 2.4 * Math.sin(t * Math.PI * 5)]); } line(g, p, 5.5, FC); },
  bleh: (g, x, y) => { P(g, sup(x + 9, y + 16, 11, 13, 2, 2.6)); fillLine(g, "#e86e78", 4.5, FC); line(g, qc([x - 24, y + 10], [x, y - 2], [x + 24, y + 8]), 6.5, FC); },
  wail: (g, x, y) => { const m = [...qc([x - 34, y + 22], [x, y - 14], [x + 34, y + 22]), ...qc([x + 34, y + 22], [x, y + 62], [x - 34, y + 22])];
    P(g, m); fillLine(g, FC, 0); clip(g, m, () => ell(g, x, y + 44, 18, 10, "#d8566a", 0)); P(g, m); fillLine(g, null, 6, FC); },
});
// rage (gritted teeth), panic (squeezed eyes, yell), blank (the realization stare) are the reaction faces seen in his videos
Object.assign(FACES, {
  rage:    { eyes: ["half", "half"],   brows: [[16, -8, -2], [16, -8, -2]], mouth: "teeth" },
  panic:   { eyes: ["chev", "chev"],   brows: [[-12, 2, 4], [-12, 2, 4]],   mouth: "wail" },   // "open" here read as laughing
  blank:   { eyes: ["blank", "blank"], brows: [[-2, -2, 5], [-2, -2, 5]],   mouth: "wobble" },
  scared:  { eyes: ["pin", "pin"],     brows: [[-14, 4, 3], [-14, 4, 3]],   mouth: "wobble" },
  disgust: { eyes: ["half", "smug"],   brows: [[12, -2, 0], [4, -8, 3]],    mouth: "bleh" },
  sad:     { eyes: ["droop", "droop"], brows: [[-12, 5, 2], [-12, 5, 2]],   mouth: "frown" },
  cry:     { eyes: ["sob", "sob"],     brows: [[-14, 4, 2], [-14, 4, 2]],   mouth: "wail" },
  shy:     { eyes: ["down", "down"],   brows: [[-6, 0, 5], [-6, 0, 5]],     mouth: "tiny" },
  love:    { eyes: ["heart", "heart"], brows: [[-6, -4, 8], [-6, -4, 8]],   mouth: "smile" },
  cold:    { eyes: ["blank", "blank"], brows: [[-12, 4, 3], [-12, 4, 3]],   mouth: "teeth" },
  furious: { eyes: ["glow", "glow"],   brows: [[20, -10, -3], [20, -10, -3]], mouth: "teeth" },   // owner 12-08: "when they are furious, red eyes glowing"
});

// ---------- emotion colours and marks ----------
const mRGBA = (h, a) => { const n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")"; };
const mBand = (g, cx, ya, yb, col, stops) => { const gr = g.createLinearGradient(0, ya, 0, yb); for (const [t, a] of stops) gr.addColorStop(t, mRGBA(col, a)); g.fillStyle = gr; g.fillRect(cx - 120, ya, 240, yb - ya); };
const mBlush = (g, cx, cy, k) => { if (k <= 0.02) return; for (const s of [-1, 1]) { const x = cx + s * 62, y = cy + 16;
  ell(g, x, y, 21, 11.5, mRGBA("#ff6f91", 0.75 * k), 0); for (let j = -1; j <= 1; j++) line(g, [[x + j * 8 - 4, y + 6], [x + j * 8 + 4, y - 6]], 3, mRGBA("#e0436e", 0.9 * k)); } };
const mDrop = (g, x, y, r, col = "#8fd0f5") => { P(g, [[x, y - 1.6 * r], ...qc([x + 0.9 * r, y - 0.2 * r], [x + r, y + r], [x, y + r]), ...qc([x, y + r], [x - r, y + r], [x - 0.9 * r, y - 0.2 * r])]); fillLine(g, col, Math.max(2, r * 0.3), FC); };
const mVein = (g, x, y, r, a) => { for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) line(g, qc([x + sx * r * 0.3, y + sy * r], [x + sx * r * 0.3, y + sy * r * 0.3], [x + sx * r, y + sy * r * 0.3]), r * 0.34, mRGBA("#d8202a", a)); };
const mShiver = (g, cx, cy, ft, a) => { if ((ft >> 1) & 1) return; for (const s of [-1, 1]) for (const dy of [-16, 16]) line(g, qc([cx + s * 116, cy + dy - 14], [cx + s * 127, cy + dy], [cx + s * 116, cy + dy + 14]), 4.5, mRGBA("#2b1f1c", a)); };
Object.assign(MOODS, {
  anger: { face: "rage",
    skin: (g, cx, cy, k, ft) => { const rise = Math.min(1, k / 0.6), heat = Math.max(0, (k - 0.6) / 0.4), top = cy + 96 - 182 * rise;
      const c = mix("#f26552", "#d81e10", heat), a = 0.84 * (1 - 0.1 * heat * (0.5 + 0.5 * Math.sin(ft * Math.PI / 6)));
      mBand(g, cx, top, cy + 100, c, [[0, 0], [Math.min(1, 30 / Math.max(30, cy + 100 - top)), a], [1, a]]);
      if (heat > 0) { const gr = g.createRadialGradient(cx, cy + 46, 6, cx, cy + 46, 112); gr.addColorStop(0, mRGBA("#ffc23a", 0.5 * heat)); gr.addColorStop(1, mRGBA("#ffc23a", 0)); g.fillStyle = gr; g.fillRect(cx - 120, cy - 100, 240, 200); } },
    fx: (g, cx, cy, k, ft) => { const heat = Math.max(0, (k - 0.6) / 0.4);
      if (k >= 0.35) mVein(g, cx + 62, cy - 40, 15 * (1 + 0.12 * Math.sin(ft * Math.PI / 4)), Math.min(1, (k - 0.3) * 3));
      if (heat > 0) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const p = (ft / 16 + i / 3 + (s > 0 ? 0.17 : 0)) % 1, r = (9 + 24 * p) * Math.sqrt(heat);   // steam
        ell(g, cx + s * (78 + 46 * p), cy - 84 - 96 * p, r, r * 0.85, mRGBA("#f6f3ef", 0.95 * (1 - p)), 0); g.lineWidth = 3; g.strokeStyle = mRGBA("#8f857e", 0.9 * (1 - p)); g.stroke(); }
      if (heat > 0.5) for (let i = -1; i <= 1; i++) { const p = []; for (let j = 0; j <= 10; j++) p.push([cx + i * 34 + 7 * Math.sin(j * 0.9 + ft * Math.PI / 6 + i), cy - 138 - j * 6]); line(g, p, 4, mRGBA("#ff7a2a", (heat - 0.5) * 1.5)); } } },
  fear: { face: "scared",   // the upper half goes dark purple; the shaking is T.tremble on the card
    skin: (g, cx, cy, k) => { mBand(g, cx, cy - 100, cy + 30, "#5a2f9e", [[0, 0.95 * k], [0.55, 0.9 * k], [0.72, 0.7 * k], [0.88, 0.3 * k], [1, 0]]);   // mid-dark, so the dark brows still read on it
      for (const s of [-1, 1]) for (const [x, y1] of [[16, -66], [40, -68], [66, -6], [86, 4]]) line(g, [[cx + s * x, cy - 100], [cx + s * x, cy + y1]], 4.5, mRGBA("#2a1150", 0.7 * k)); },
    fx: (g, cx, cy, k, ft) => { mShiver(g, cx, cy, ft, k); if (k >= 0.3) mDrop(g, cx + 88, cy - 40 + 26 * ((ft / 48) % 1), 9); } },
  disgust: { face: "disgust",
    skin: (g, cx, cy, k) => { mBand(g, cx, cy - 22, cy + 100, "#6fae2e", [[0, 0], [0.35, 0.6 * k], [1, 0.86 * k]]);
      for (const s of [-1, 1]) for (const dx of [26, 40, 54]) { const p = []; for (let j = 0; j <= 8; j++) p.push([cx + s * dx + 3 * Math.sin(j * 1.3), cy + 2 + j * 3]); line(g, p, 3.5, mRGBA("#3d7a18", 0.8 * k)); } } },
  shy: { face: "shy", fx: (g, cx, cy, k, ft) => mBlush(g, cx, cy, k * (ft ? 0.78 + 0.22 * Math.sin(ft * 2 * Math.PI / 48) : 1)) },   // the blush comes and goes
  love: { face: "love",
    skin: (g, cx, cy, k) => mBand(g, cx, cy - 100, cy + 100, "#ff8fb0", [[0, 0.12 * k], [1, 0.3 * k]]),
    fx: (g, cx, cy, k, ft) => { mBlush(g, cx, cy, k); for (let i = 0; i < 3; i++) { const p = (ft / 48 + i / 3) % 1, a = k * Math.min(1, p * 6) * (1 - p);
      if (a > 0.02) { g.save(); g.globalAlpha = a; mHeart(g, cx - 40 + i * 44 + 10 * Math.sin(p * 6 + i), cy - 118 - 110 * p, 11 + 7 * p); fillLine(g, "#ff4f7b", 3.5, FC); g.restore(); } } } },
  sad: { face: "sad",
    skin: (g, cx, cy, k) => mBand(g, cx, cy - 100, cy + 10, "#4a78c8", [[0, 0.7 * k], [0.45, 0.45 * k], [0.8, 0.18 * k], [1, 0]]),
    fx: (g, cx, cy, k, ft) => { for (const s of [-1, 1]) { line(g, [[cx + s * 32, cy + 6], [cx + s * 36, cy + 40]], 7, mRGBA("#8fd0f5", 0.8 * k)); const p = (ft / 24 + (s > 0 ? 0.5 : 0)) % 1; if (k > 0.3) mDrop(g, cx + s * (34 + 6 * p), cy + 14 + 70 * p, 7); } } },
  embarrassed: { face: "blank",   // his loser at the realization: the sweat drop grows, then slides
    fx: (g, cx, cy, k, ft) => { mBlush(g, cx, cy, k); const t = ft ? ft % 48 : 24; mDrop(g, cx + 70, cy - 74 + 18 * Math.max(0, (t - 12) / 36), 6 + 8 * Math.min(1, t / 12) * k); } },
  surprise: { face: "shock",
    fx: (g, cx, cy, k, ft) => { const L = (22 + 10 * ((ft >> 1) & 1)) * k; for (const a of [-150, -122, -96, -84, -58, -30]) { const r = a * D2R, c = Math.cos(r), s = Math.sin(r); line(g, [[cx + c * 116, cy - 22 + s * 110], [cx + c * (116 + L), cy - 22 + s * (110 + L)]], 5.5, FC); } } },
  furious: { face: "furious",   // the face darkens toward the chin and the eyes burn red through it (owner's reference, 12-08)
    skin: (g, cx, cy, k) => mBand(g, cx, cy - 100, cy + 100, "#2a2236", [[0, 0.04 * k], [0.45, 0.22 * k], [1, 0.55 * k]]),
    fx: (g, cx, cy, k, ft) => { const pulse = 0.85 + 0.15 * Math.sin(ft * Math.PI / 6);
      for (const s of [-1, 1]) { const x = cx + s * 32, y = cy - 8, gr = g.createRadialGradient(x, y, 3, x, y, 48);
        gr.addColorStop(0, mRGBA("#ff6a2a", 0.9 * k * pulse)); gr.addColorStop(0.4, mRGBA("#ff2a10", 0.4 * k * pulse)); gr.addColorStop(1, mRGBA("#ff2a10", 0));
        g.fillStyle = gr; g.fillRect(x - 48, y - 48, 96, 96); } } },
  cold: { face: "cold",
    skin: (g, cx, cy, k) => mBand(g, cx, cy - 100, cy + 100, "#7fc4f0", [[0, 0.72 * k], [1, 0.42 * k]]),
    fx: (g, cx, cy, k, ft) => { mShiver(g, cx, cy, ft, k); for (const [x, y] of [[-112, -96], [108, -110], [122, -40]]) for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, r = 9 * k; line(g, [[cx + x - Math.cos(a) * r, cy + y - Math.sin(a) * r], [cx + x + Math.cos(a) * r, cy + y + Math.sin(a) * r]], 3, "#4a9ad8"); } } },
});

// ---------- more hats (offsets baked in, like flatcap and bowler: the hat line sits at about y -72 so the brows show) ----------
Object.assign(HATS, {
  bucket: (g, cx, cy, o) => { const c = o.hatCol ?? "#c9b07a";
    const cr = [[cx - 76, cy - 74], ...qc([cx - 76, cy - 74], [cx - 74, cy - 150], [cx, cy - 150]), ...qc([cx, cy - 150], [cx + 74, cy - 150], [cx + 76, cy - 74])];
    softShade(g, cr, cx, cy - 110, 90, c, mulc(c, 0.72)); clip(g, cr, () => { g.fillStyle = mulc(c, 0.8); g.fillRect(cx - 90, cy - 94, 180, 16); }); inkRing(g, cr, 9, 0.3, Math.PI * 0.5, FC);
    const br = [...qc([cx - 108, cy - 72], [cx, cy - 96], [cx + 108, cy - 72]), [cx + 118, cy - 62], ...qc([cx + 118, cy - 62], [cx, cy - 76], [cx - 118, cy - 62])];
    softShade(g, br, cx, cy - 72, 110, mulc(c, 0.95), mulc(c, 0.68)); g.setLineDash([6, 5]); line(g, qc([cx - 100, cy - 68], [cx, cy - 84], [cx + 100, cy - 68]), 2.2, mulc(c, 0.55)); g.setLineDash([]); inkRing(g, br, 8, 0.3, Math.PI * 0.5, FC); },
  beret: (g, cx, cy, o) => { const c = o.hatCol ?? "#b3283a"; g.save(); g.translate(cx + 10, cy - 106); g.rotate(-10 * D2R);
    const d = sup(0, 0, 96, 34, 2.4, 2.2); softShade(g, d, 0, -6, 96, c, mulc(c, 0.7)); inkRing(g, d, 9, 0.3, Math.PI * 0.5, FC);
    line(g, [[0, -32], [3, -48]], 9, FC); line(g, [[0, -32], [3, -48]], 4.5, mulc(c, 1.1)); g.restore(); },
  salakot: (g, cx, cy, o) => { const c = o.hatCol ?? "#d8b25e";   // the Filipino wide woven hat
    const sh = [...qc([cx - 152, cy - 84], [cx - 88, cy - 150], [cx, cy - 172]), ...qc([cx, cy - 172], [cx + 88, cy - 150], [cx + 152, cy - 84]), ...qc([cx + 152, cy - 84], [cx, cy - 60], [cx - 152, cy - 84])];
    softShade(g, sh, cx, cy - 120, 140, c, mulc(c, [0.8, 0.7, 0.55]));
    clip(g, sh, () => { for (let i = -5; i <= 5; i++) line(g, [[cx, cy - 172], [cx + i * 32, cy - 64]], 2.2, mulc(c, 0.7)); for (const y of [-140, -112]) line(g, qc([cx - 160, cy + y + 50], [cx, cy + y], [cx + 160, cy + y + 50]), 1.8, mulc(c, 0.75)); });
    inkRing(g, sh, 9, 0.3, Math.PI * 0.5, FC); ell(g, cx, cy - 172, 10, 7, mulc(c, 0.75), 3.5); },
  party: (g, cx, cy, o) => { const c = o.hatCol ?? "#4fb3e8"; g.save(); g.translate(cx + 6, cy - 80); g.rotate(9 * D2R);
    const cn = [[-58, 0], [0, -150], [58, 0], ...qc([58, 0], [0, 12], [-58, 0])];
    softShade(g, cn, 0, -60, 90, c, mulc(c, 0.7)); clip(g, cn, () => { g.fillStyle = "#ffd34e"; for (let i = 0; i < 4; i++) { P(g, [[-80, -12 - i * 38], [80, -40 - i * 38], [80, -26 - i * 38], [-80, 2 - i * 38]]); g.fill(); } });
    inkRing(g, cn, 8, 0.3, Math.PI * 0.5, FC); ell(g, 0, -154, 16, 16, "#ff5c8a", 4); g.restore(); },
  chef: (g, cx, cy, o) => { const c = o.hatCol ?? "#fbfbf8";
    for (const [x, y, r] of [[-50, -150, 44], [50, -150, 44], [0, -176, 52]]) ell(g, cx + x, cy + y, r, r * 0.9, c, LW);
    const bd = [[cx - 74, cy - 72], [cx - 70, cy - 132], [cx + 70, cy - 132], [cx + 74, cy - 72]]; P(g, bd); fillLine(g, mulc(c, 0.94));
    clip(g, bd, () => { for (const x of [-36, 0, 36]) line(g, [[cx + x, cy - 130], [cx + x * 1.05, cy - 74]], 2, mulc(c, 0.8)); }); P(g, bd); fillLine(g, null); },
  crown: (g, cx, cy, o) => { const c = o.hatCol ?? "#f2c14e";
    const cr = [[cx - 78, cy - 74], [cx - 84, cy - 140], [cx - 50, cy - 112], [cx - 26, cy - 150], [cx, cy - 116], [cx + 26, cy - 150], [cx + 50, cy - 112], [cx + 84, cy - 140], [cx + 78, cy - 74]];
    softShade(g, cr, cx, cy - 110, 90, c, mulc(c, [0.85, 0.7, 0.45])); clip(g, cr, () => { g.fillStyle = mulc(c, 0.8); g.fillRect(cx - 90, cy - 96, 180, 22); }); inkRing(g, cr, 8, 0.3, Math.PI * 0.5, FC);
    for (const [x, col] of [[-44, "#d8344a"], [0, "#3a7bd5"], [44, "#2fa86a"]]) ell(g, cx + x, cy - 85, 7, 7, col, 3); },
  bandana: (g, cx, cy, o) => { const c = o.hatCol ?? "#c0392b";
    const d = [...qc([cx - 102, cy - 62], [cx - 106, cy - 142], [cx, cy - 138]), ...qc([cx, cy - 138], [cx + 106, cy - 142], [cx + 102, cy - 62]), ...qc([cx + 102, cy - 62], [cx, cy - 80], [cx - 102, cy - 62])];
    softShade(g, d, cx, cy - 100, 100, c, mulc(c, 0.72)); clip(g, d, () => { for (let r = 0; r < 3; r++) for (let i = -3; i <= 3; i++) ell(g, cx + i * 30 + (r % 2) * 15, cy - 126 + r * 22, 5, 5, "#f8f1e6", 0); });
    inkRing(g, d, 9, 0.3, Math.PI * 0.5, FC); for (const [dx, dy, rot] of [[114, -74, 0.5], [118, -52, 1.1]]) ell(g, cx + dx, cy + dy, 22, 9, mulc(c, 0.9), 4, rot); ell(g, cx + 100, cy - 70, 11, 10, c, 4); },
  grad: (g, cx, cy, o) => { const c = o.hatCol ?? "#1f2330";
    const cap = [...qc([cx - 80, cy - 72], [cx - 84, cy - 124], [cx, cy - 124]), ...qc([cx, cy - 124], [cx + 84, cy - 124], [cx + 80, cy - 72]), ...qc([cx + 80, cy - 72], [cx, cy - 84], [cx - 80, cy - 72])];
    softShade(g, cap, cx, cy - 100, 90, c, mulc(c, 0.7)); inkRing(g, cap, 8, 0.3, Math.PI * 0.5, FC);
    P(g, [[cx - 128, cy - 124], [cx + 6, cy - 158], [cx + 134, cy - 128], [cx, cy - 100]]); fillLine(g, mulc(c, 1.3), 6);
    ell(g, cx + 3, cy - 128, 7, 5, "#e5c158", 3); line(g, qc([cx + 3, cy - 128], [cx + 70, cy - 122], [cx + 92, cy - 112]), 3.5, "#e5c158"); line(g, [[cx + 92, cy - 112], [cx + 94, cy - 74]], 4, "#e5c158"); ell(g, cx + 94, cy - 66, 6, 10, "#e5c158", 3); },
});

// ---------- more hairstyles (o.hairStyle; a hat hides the front part, as with the others) ----------
// owner 12-08 "add some hats like this": a police service cap, a ranger (campaign) hat, a ball cap with a star
HATS.police = (g, cx, cy, o) => { const c = o.hatCol ?? "#1d2840";
  const crown = [[cx - 90, cy - 76], ...qc([cx - 90, cy - 76], [cx - 96, cy - 104], [cx - 118, cy - 122]), ...qc([cx - 118, cy - 122], [cx, cy - 158], [cx + 118, cy - 122]), ...qc([cx + 118, cy - 122], [cx + 96, cy - 104], [cx + 90, cy - 76])];
  softShade(g, crown, cx, cy - 112, 110, c, mulc(c, 0.6)); inkRing(g, crown, 9, 0.3, Math.PI * 0.5, FC);
  P(g, [[cx - 91, cy - 100], [cx + 91, cy - 100], [cx + 90, cy - 76], [cx - 90, cy - 76]]); fillLine(g, "#0f141f", 5, FC);
  P(g, [[cx, cy - 122], [cx + 13, cy - 112], [cx + 9, cy - 94], [cx, cy - 88], [cx - 9, cy - 94], [cx - 13, cy - 112]]); fillLine(g, "#e5c158", 3.5, FC);
  const vis = [...qc([cx - 84, cy - 78], [cx, cy - 86], [cx + 84, cy - 78]), ...qc([cx + 84, cy - 78], [cx, cy - 46], [cx - 84, cy - 78])];
  P(g, vis); fillLine(g, "#0d0f15", 7, FC); line(g, qc([cx - 52, cy - 70], [cx - 6, cy - 61], [cx + 40, cy - 70]), 3.5, "rgba(255,255,255,0.6)"); };
HATS.ranger = (g, cx, cy, o) => { const c = o.hatCol ?? "#9a7444", br = sup(cx, cy - 74, 152, 26, 2, 2);
  softShade(g, br, cx, cy - 74, 150, mulc(c, 0.92), mulc(c, 0.6)); inkRing(g, br, 8, 0.3, Math.PI * 0.5, FC);
  const cr = [[cx - 72, cy - 80], ...qc([cx - 72, cy - 80], [cx - 78, cy - 132], [cx - 42, cy - 150]), [cx, cy - 170], [cx + 42, cy - 150], ...qc([cx + 42, cy - 150], [cx + 78, cy - 132], [cx + 72, cy - 80])];
  softShade(g, cr, cx, cy - 120, 100, c, mulc(c, 0.62));
  clip(g, cr, () => { g.fillStyle = mulc(c, 0.5); g.fillRect(cx - 90, cy - 104, 180, 22); line(g, [[cx, cy - 170], [cx, cy - 122]], 4, mulc(c, 0.62)); for (const s of [-1, 1]) line(g, qc([cx + s * 42, cy - 150], [cx + s * 30, cy - 132], [cx + s * 34, cy - 112]), 3.5, mulc(c, 0.62)); });
  inkRing(g, cr, 9, 0.3, Math.PI * 0.5, FC); };
HATS.starcap = (g, cx, cy, o) => { HATS.cap(g, cx, cy - 14, { ...o, hatCol: o.hatCol ?? "#22305a" }); const x = cx - 12, y = cy - 112, p = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 7 : 17; p.push([x + r * Math.cos(a), y + r * Math.sin(a)]); } P(g, p); fillLine(g, o.emblem ?? "#f4f1ea", 3, FC); };

// a new hat sits ON the hair (the old kit hats replace it): draw the character's own front hair first, at its FIT offset
const mHairDy = { hair: 10, bun: 10, long: 10, pigtails: 10, curly: 10, spiky: 6 };   // shortcut: copies rick.js FIT's hair rows; change both together
for (const k of ["bucket", "beret", "salakot", "party", "chef", "crown", "bandana", "grad", "police", "ranger", "starcap"]) { const hat = HATS[k];
  HATS[k] = (g, cx, cy, o) => { const hs = o.hairStyle ?? (o.hair ? "hair" : null); if (hs && hs !== "bald" && HATS[hs]) HATS[hs](g, cx, cy - (mHairDy[hs] ?? 0), o); hat(g, cx, cy, o); }; }
HATS.bob = (g, cx, cy, o) => { const c = o.hair ?? "#2b1d17", y = cy - 8;
  const pts = [...qc([cx - 108, y + 10], [cx - 116, y - 128], [cx, y - 122]), ...qc([cx, y - 122], [cx + 116, y - 128], [cx + 108, y + 10]), [cx + 88, y + 8], [cx + 84, y - 62], [cx - 84, y - 62], [cx - 88, y + 8]];
  softShade(g, pts, cx, y - 70, 110, c, mulc(c, 0.7)); P(g, pts); fillLine(g, null); line(g, qc([cx - 40, y - 104], [cx + 10, y - 114], [cx + 56, y - 98]), 4, mulc(c, 1.6)); };
HAIR_BEHIND.bob = (g, cx, cy, o) => { const c = o.hair ?? "#2b1d17", pts = sup(cx, cy - 20, 118, 92, 2.4, 4); softShade(g, pts, cx, cy, 120, c, mulc(c, 0.7)); P(g, pts); fillLine(g, null); };
HATS.ponytail = (g, cx, cy, o) => HATS.hair(g, cx, cy - 10, o);
HAIR_BEHIND.ponytail = (g, cx, cy, o) => { const c = o.hair ?? "#3a2418", t = [...qc([cx + 84, cy - 112], [cx + 190, cy - 116], [cx + 168, cy + 30]), ...qc([cx + 168, cy + 30], [cx + 136, cy - 36], [cx + 92, cy - 74])];
  softShade(g, t, cx + 130, cy - 50, 90, c, mulc(c, 0.7)); inkRing(g, t, 9, 0.3, Math.PI * 0.5, FC); ell(g, cx + 100, cy - 96, 14, 18, o.scrunchie ?? "#ff5c8a", 4, 0.6); };
HATS.bowl = (g, cx, cy, o) => { const c = o.hair ?? "#4a2e1e";
  const pts = [...qc([cx - 110, cy - 4], [cx - 122, cy - 140], [cx, cy - 134]), ...qc([cx, cy - 134], [cx + 122, cy - 140], [cx + 110, cy - 4]), [cx + 92, cy - 4], [cx + 88, cy - 68], [cx - 88, cy - 68], [cx - 92, cy - 4]];
  softShade(g, pts, cx, cy - 80, 110, c, mulc(c, 0.7)); P(g, pts); fillLine(g, null); for (const x of [-60, -30, 0, 30, 60]) line(g, [[cx + x, cy - 112], [cx + x * 1.1, cy - 76]], 2.5, mulc(c, 0.65)); };
HATS.buns = (g, cx, cy, o) => { HATS.hair(g, cx, cy - 10, o); for (const s of [-1, 1]) ell(g, cx + s * 58, cy - 112, 13, 8, o.scrunchie ?? "#ff5c8a", 3.5, s * 0.7); };
HAIR_BEHIND.buns = (g, cx, cy, o) => { for (const s of [-1, 1]) ell(g, cx + s * 70, cy - 118, 34, 32, o.hair ?? "#2b211c"); };

// ---------- hair accessories: o.acc = 'clip' | ['clip', 'earrings'] | [{ k: 'bow', col: '#e8384f', side: -1 }] ----------
// Generic items of our own. Hair ones (clip, pins, bow, headband, flower, rollers, shades) want a hairStyle and no hat.
const mSide = (a) => a.side ?? 1, mCol = (a, d) => a.col ?? d;
Object.assign(ACC, {
  clip: (g, cx, cy, o, a) => { const s = mSide(a); g.save(); g.translate(cx + s * 56, cy - 88); g.rotate(s * -0.55); P(g, sup(0, 0, 21, 7.5, 4, 4)); fillLine(g, mCol(a, "#ff5c8a"), 3.5, FC); line(g, [[-12, -2], [10, -2]], 2.2, "rgba(255,255,255,0.7)"); g.restore(); },
  pins: (g, cx, cy, o, a) => { const s = mSide(a), c = mCol(a, "#e5c158"); for (const r of [-0.35, 0.35]) { g.save(); g.translate(cx + s * 60, cy - 84); g.rotate(s * -0.5 + r); line(g, [[-22, 0], [22, 0]], 10, FC); line(g, [[-21, 0], [21, 0]], 5, c); g.restore(); } },
  bow: (g, cx, cy, o, a) => { const s = mSide(a), c = mCol(a, "#e8384f"); g.save(); g.translate(cx + s * 50, cy - 112); g.rotate(s * 0.35);
    for (const d of [-1, 1]) { P(g, [[0, 0], ...qc([d * 12, -26], [d * 40, -30], [d * 38, 0]), ...qc([d * 38, 0], [d * 40, 26], [d * 12, 24])]); fillLine(g, c, 4, FC); }
    ell(g, 0, 0, 9, 10, mulc(c, 0.8), 3.5); g.restore(); },
  headband: (g, cx, cy, o, a) => { const p = qc([cx - 100, cy - 44], [cx, cy - 196], [cx + 100, cy - 44], 24); line(g, p, 19, FC); line(g, p, 12, mCol(a, "#ffcf3a")); },
  flower: (g, cx, cy, o, a) => { const s = mSide(a), c = mCol(a, "#ff6b6b"), x = cx + s * 92, y = cy - 56;
    for (let i = 0; i < 5; i++) { const r = i * 2 * Math.PI / 5 - Math.PI / 2; ell(g, x + Math.cos(r) * 13, y + Math.sin(r) * 13, 12, 9, c, 3, r); } ell(g, x, y, 7, 7, "#ffd34e", 3); },
  rollers: (g, cx, cy, o, a) => { const c = mCol(a, "#ff8fb3"); for (const [x, y, r] of [[-50, -116, -0.3], [0, -130, 0], [50, -116, 0.3]]) { g.save(); g.translate(cx + x, cy + y); g.rotate(r);
    P(g, sup(0, 0, 20, 13, 4, 4)); fillLine(g, c, 4, FC); for (const dx of [-8, 0, 8]) line(g, [[dx, -11], [dx, 11]], 2, mulc(c, 0.78)); g.restore(); } },
  shades: (g, cx, cy, o, a) => { const c = mCol(a, "#e8463a"); for (const s of [-1, 1]) { P(g, sup(cx + s * 30, cy - 104, 24, 15, 2.6, 2)); fillLine(g, "#3b4258", 5.5, c); line(g, [[cx + s * 22, cy - 110], [cx + s * 34, cy - 104]], 2.5, "rgba(255,255,255,0.6)"); } line(g, [[cx - 6, cy - 106], [cx + 6, cy - 106]], 4.5, c); },   // bright frame: dark frames vanished on dark hair
  pencil: (g, cx, cy, o, a) => { const s = mSide(a); g.save(); g.translate(cx + s * 96, cy - 50); g.rotate(s * 0.45); P(g, [[-6, -46], [6, -46], [6, 30], [0, 44], [-6, 30]]); fillLine(g, "#f5c02e", 3.5, FC); P(g, [[-6, -56], [6, -56], [6, -46], [-6, -46]]); fillLine(g, "#ff8fa3", 3, FC); g.restore(); },
  earrings: (g, cx, cy, o, a) => { for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 100, cy + 26, 8, 10, 0, 0, 2 * Math.PI); g.lineWidth = 7.5; g.strokeStyle = FC; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = mCol(a, "#e5c158"); g.stroke(); } },
  headphones: (g, cx, cy, o, a) => { const c = mCol(a, "#2b2f3d"), p = qc([cx - 104, cy - 20], [cx, cy - 210], [cx + 104, cy - 20], 24); line(g, p, 17, FC); line(g, p, 10, c);
    for (const s of [-1, 1]) { P(g, sup(cx + s * 106, cy - 8, 16, 28, 3, 3)); fillLine(g, c, 4.5, FC); P(g, sup(cx + s * 98, cy - 8, 7, 20, 3, 3)); fillLine(g, "#ff5c8a", 3, FC); } },
});

// ---------- acting: card-level moves, pure functions of the frame (no texture redraws) ----------
// Measured on RicksClips at 30 fps, 12-08 (eye-judged from 30 fps crops): walkers and runners bob ~6% of the head height
// per step; a laugh leans back ~5 f, then forward with a knee up (pass walk: 0.25 for the knee); panic jitters the head
// ~4% of its width at 3-4 Hz; an impact knocks the body back. Nobody bounces on every word: use these on a story beat
// (docs/07: beat-pulsed nods and squash read as jitter). Apply: T.act(card, T.tremble(f), ...). Each move gives
// dy (m, added to y), roll (rad, tilts the card about its feet; the sign follows the card's facing) and sq (+ squash, - stretch).
export const act = (c, ...fx) => { for (const e of fx) if (e) { c.y = (c.y || 0) + (e.dy || 0); c.roll = (c.roll || 0) + (e.roll || 0);
  if (e.sq) { c.s = (c.s || 1) * (1 + e.sq); c.sy = (c.sy || 1) * (1 - e.sq) / (1 + e.sq); } } return c; };
// tremble: ~3.8 Hz plus a 6.5 Hz overtone, ~4% of the head width (12-08: the first version ran ~9 Hz with per-frame noise and buzzed)
export const tremble = (f, k = 1) => ({ roll: k * 0.014 * (0.7 * Math.sin(f * 0.79) + 0.3 * Math.sin(f * 1.37 + 1.3)), dy: k * 0.003 * Math.sin(f * 1.13 + 0.5) });
export const walkBob = (phase, k = 1) => ({ dy: k * 0.026 * Math.abs(Math.sin(2 * Math.PI * phase)) });
export const hop = (f, f0, h = 0.25) => { const t = f - f0; if (t < 0 || t >= 18) return null;
  if (t < 3) return { sq: 0.12 * t / 3 };                                                         // crouch
  if (t < 11) { const u = (t - 3) / 8; return { dy: h * 4 * u * (1 - u), sq: -0.08 * Math.abs(2 * u - 1) }; }   // air: stretched near the ground
  if (t < 14) return { sq: 0.14 * (1 - (t - 11) / 3) };                                           // landing squash
  return { sq: -0.03 * Math.sin(Math.PI * (t - 14) / 4) }; };                                     // settle
export const laugh = (f, f0, dir = 1) => { const t = f - f0; if (t < 0) return null; const e = (x) => x * x * (3 - 2 * x);
  if (t < 5) return { roll: dir * 0.2 * e(t / 5) };                                               // lean back
  if (t < 11) return { roll: dir * (0.2 - 0.32 * e((t - 5) / 6)) };                               // into the forward lean
  return { roll: -dir * 0.12, dy: 0.012 * Math.abs(Math.sin((t - 11) * 0.9)) }; };               // hold it, bobbing with the laugh
export const recoil = (f, f0, k = 1) => { const t = f - f0; return t < 0 || t > 30 ? null : { roll: k * 0.26 * Math.exp(-t / 6) * Math.cos(t * 0.55) }; };
// mood opts with the texture cost bounded: k in tenths, the moving parts on twos (a new card texture every 2 frames at most)
export const mood = (name, k = 1, f = 0) => ({ mood: name, moodK: Math.round(Math.max(0, Math.min(1, k)) * 10) / 10, ft: 48 + ((f - (f & 1)) % 48) });   // every mood effect repeats every 48 frames (all periods divide 48), so a held mood reuses <= 24 textures

// ================= motion like his (owner 2026-12-12): life between the beats, footfalls, jumps, hands on things =================
// "how they move, how they bounce ... how they move fluidly" / "how they touch things ... How they jump". Measured on his
// 07 and 02: the head moves against the set on every frame (no holds), a walker's head bobs ~6.5% of its width per step
// (one step every ~12 frames), a sitting body rocks in slow eased swings. Card moves cost no texture; .pose fields go in opts.
const hash01 = (v) => { let h = 2166136261; for (const ch of String(v)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
const q2 = (v) => Math.round(v * 20) / 20;   // pose values in 0.05 steps, so a held pose shares its texture
// idle: a standing or sitting body breathes and shifts its weight (~1 deg sway, ~0.7% breath, 2.6 s and 3.2 s cycles).
// seed (a name) keeps a crowd out of step. k 0.5 = calm, 2-4 = his rocking cellmate.
export const idle = (f, seed = 0, k = 1) => { const p = hash01(seed) * 6.283;
  return { roll: k * (0.016 * Math.sin(f * 6.283 / 78 + p) + 0.006 * Math.sin(f * 6.283 / 43 + 1.7 * p)), sq: k * 0.007 * Math.sin(f * 6.283 / 96 + 2.3 * p) }; };
// step: with opts.stride p, the waddle onto the planted foot and a small squash at each footfall (heavy builds: k 1.5-2)
export const step = (p, k = 1) => ({ roll: -k * 0.04 * Math.sin(2 * Math.PI * p), sq: k * 0.03 * Math.max(0, Math.cos(4 * Math.PI * p)) ** 6 });
// gait: the stride phase from the distance walked (m), so the planted foot doesn't slide; 24 drawings a cycle (two steps).
// s = card scale, len = opts.strideLen. A step is 0.55 x the leg: 255 units of 2.25 mm at scale s.
export const gait = (dist, s = 1.15, len = 1) => { const stepM = 0.55 * 255 * 0.00225 * s * len; return Math.round((((dist / (2 * stepM)) % 1 + 1) % 1) * 24) % 24 / 24; };
// settle: the rock forward and back after a stop (dir = the way it walked)
export const settle = (f, f0, dir = 1, k = 1) => { const t = f - f0; return t < 0 || t > 24 ? null : { roll: -dir * k * 0.07 * Math.exp(-t / 5) * Math.sin(t * 0.55) }; };
// jump: wind-up (crouch, arms back, squash), push-off (stretch, arms up), air (knees tucked), landing (squash, knees soak
// it up, a rebound). h = metres, air = frames aloft; 7 + 3 + air + 14 frames in all. Card moves plus .pose: merge it into opts.
export const jump = (f, f0, h = 0.35, air = 14) => { const t = f - f0; if (t < 0) return null; const e = (x) => x * x * (3 - 2 * x);
  if (t < 7) { const u = e(t / 7); return { sq: 0.06 * u, pose: { crouch: q2(0.7 * u), armSwing: q2(-0.9 * u) } }; }
  if (t < 10) { const u = (t - 7) / 3; return { dy: 0.2 * h * u, sq: 0.06 * (1 - u) - 0.09 * u, pose: { crouch: q2(0.7 * (1 - u)), L: 'up', R: 'up' } }; }
  if (t < 10 + air) { const u = (t - 10) / air; return { dy: h * (0.2 * (1 - u) + Math.sin(Math.PI * u) * (1 - 0.2 * (1 - u))), sq: -0.07 * (1 - u) ** 2,
    pose: { tuck: q2(0.6 * Math.sin(Math.PI * Math.min(1, u * 1.3))), L: u < 0.5 ? 'up' : 'wave', R: u < 0.5 ? 'up' : 'wave' } }; }
  const w = t - 10 - air; if (w > 14) return null;
  return { sq: 0.1 * Math.exp(-w / 3.5) * Math.cos(w * 0.7), pose: { crouch: q2(0.55 * Math.exp(-w / 4)), armSwing: q2(0.4 * Math.exp(-w / 5)) } }; };
// pop: rises from below into place and settles with an overshoot (his soldier popping up into the frame)
export const pop = (f, f0, h = 0.6) => { const t = f - f0; if (t < 0) return { dy: -h }; if (t > 30) return null; return { dy: -h * Math.exp(-t / 4) * Math.cos(t * 0.36) }; };
// toCard: a world point -> the card's own units (x right, y up negative, from the feet), for opts.reachL / reachR: the hand
// lands on the point as the camera sees it. a = the card as it will be drawn (x, y, z, s, sy, flip, roll: after T.act),
// cam = the camera position [x, y, z] of the pass being drawn (camAt(f, sid).pos), CM = the engine's card height.
export const toCard = (a, P, cam, CM = 2.25) => {
  const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z) + (a.yaw || 0), rx = Math.cos(yaw), rz = -Math.sin(yaw), nx = Math.sin(yaw), nz = Math.cos(yaw);
  const dx = P[0] - cam[0], dy = P[1] - cam[1], dz = P[2] - cam[2], den = dx * nx + dz * nz;
  const t = Math.abs(den) < 1e-9 ? 1 : ((a.x - cam[0]) * nx + (a.z - cam[2]) * nz) / den;   // where the sight line through P meets the card
  const X = cam[0] + dx * t - a.x, Y = cam[1] + dy * t - (a.y || 0), Z = cam[2] + dz * t - a.z;
  const u = X * rx + Z * rz, r = a.roll || 0, uu = u * Math.cos(r) + Y * Math.sin(r), vv = -u * Math.sin(r) + Y * Math.cos(r), m = CM / 1000;
  return [Math.round(uu / (m * (a.s || 1)) * (a.flip ? -1 : 1) / 2) * 2, Math.round(-vv / (m * (a.s || 1) * (a.sy || 1)) / 2) * 2]; };
