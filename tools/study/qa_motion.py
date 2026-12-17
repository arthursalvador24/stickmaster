"""QA gate (thresholds = what 75% of the 19 Ricks videos achieve): measure one of OUR renders against the Ricks targets (docs/07 section 1).
Usage: python3 tools/study/qa_motion.py preview.mp4 [--horror]
Runs the same frame-by-frame measurements used on the 19 Ricks videos and prints PASS/FAIL per target.
Run it on a preview (even a low-res or partial render) BEFORE the full PC render. If it fails: add story actions,
reactors, background life, parallax, and faster composition changes. Don't just make the camera move more.
--horror (added 2026-12-07 for the owner's horror pacing: long takes, fast moves only on the scares): the
camera must still never freeze (moving, dead-frame and dead-stretch rows stay gates), but a long take may hold one
composition while the dread builds, and each scare may be a hard cut. Those rows turn advisory, with horror targets
that are Claude's starting values, not measured. Without the flag the output is exactly as before.
2026-12-08 (the owner's OK to the December study, RULEBOOK 52-53): hard cuts up to 10 (the newer hits use 6-10, on
dialogue), and a mean L* row (CIE L*, sRGB D65, the study's formula): the hits measure 41-46, the two weak uploads 25-32.
Horror skips the L* row; its night target lives in the skill's rule 7.
"""
import sys, subprocess, os, json, tempfile, numpy as np
HORROR = '--horror' in sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); v = os.path.abspath([a for a in sys.argv[1:] if not a.startswith('--')][0])
tmp = tempfile.mkdtemp(); npz = os.path.join(tmp, 'm.npz')
subprocess.run([sys.executable, os.path.join(here, 'motion.py'), v, npz], check=True)
z = np.load(npz); D = {k: z['data'][:, i] for i, k in enumerate(z['cols'])}; N = len(D['diff']); FPS = 30
cam = np.maximum(D['glob_mag'], np.abs(D['scale'] - 1) * 90); loc = D['moving_frac']
ok = np.ones(N, bool)
dead = (cam <= 0.08) & (loc <= 0.01); runs, r = [], 0
for x in dead: r = r + 1 if x else 0; runs.append(r)
# composition changes (cuts + dissolves + whips)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'scale=36:64:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout
V = np.frombuffer(raw, np.uint8).reshape(-1, 64, 36, 3).astype(np.float32)
H = np.array([np.concatenate([np.histogram(f[..., c], 16, (0, 256))[0] for c in range(3)]) / f[..., 0].size for f in V])
d1 = np.abs(H[1:] - H[:-1]).sum(1); d8 = np.abs(H[8:] - H[:-8]).sum(1); ev = []; i = 0
while i < len(d8):
    if d8[i] > 0.9:
        j = i
        while j < len(d8) and d8[j] > 0.9: j += 1
        seg = d1[i:j + 8]; ev.append('cut' if seg.max() / max(seg.sum(), 1e-6) > 0.5 else 'soft'); i = j + 8
    else: i += 1
dur = N / FPS
lin = np.where(V / 255 <= 0.04045, V / 255 / 12.92, ((V / 255 + 0.055) / 1.055) ** 2.4) @ np.array([0.2126, 0.7152, 0.0722], np.float32)
LSTAR = float(np.mean(116 * np.where(lin > 216 / 24389, np.cbrt(lin), (24389 / 27 * lin + 16) / 116) - 16))
res = [
    ('anything moving %', 100 * np.mean((cam > 0.08) | (loc > 0.01)), '>=', 95),
    ('local (non-camera) moving %', 100 * np.mean(loc > 0.01), '>=', 91),
    ('dead frames %', 100 * np.mean(dead), '<=', 4.5),
    ('longest dead stretch s', max(runs) / FPS, '<=', 0.7),
    ('avg moving area %', 100 * loc.mean(), '>=', 30),
    ('composition change every s', dur / max(len(ev), 1), '<=', 2.2),
    ('hard cuts', ev.count('cut'), '<=', 10),
    ('mean L* (brightness)', LSTAR, '>=', 40),
]
advisory = [
    ('camera roll frames %', 100 * np.mean(np.abs(D['rot']) > 0.03), '>=', 25),
    ('pull-back frames %', 100 * np.mean(D['scale'] < 0.9992), '>=', 14),
]
if HORROR:
    soft = {'local (non-camera) moving %', 'avg moving area %', 'composition change every s', 'hard cuts', 'mean L* (brightness)'}
    advisory = [r for r in res if r[0] in ('local (non-camera) moving %', 'avg moving area %')] + [
        ('composition change every s', dur / max(len(ev), 1), '>=', 4),     # long takes: no new angle every few seconds
        ('hard cuts (scare cuts only)', ev.count('cut'), '<=', 3),          # 1-3 scares per Short (horror-story screen.md)
    ] + [r for r in advisory if r[0] != 'camera roll frames %']             # no decorative roll in horror (a slow Dutch tilt only)
    res = [r for r in res if r[0] not in soft]
    print('horror mode: only the never-frozen-camera rows are gates')
fails = 0
for name, val, op, tgt in res:
    good = val >= tgt if op == '>=' else val <= tgt; fails += not good
    print(f"{'PASS' if good else 'FAIL'}  {name:30s} {val:7.2f}   (target {op} {tgt})")
for name, val, op, tgt in advisory:
    good = val >= tgt if op == '>=' else val <= tgt
    print(f"{'ok  ' if good else 'LOW ' if op == '>=' else 'HIGH'}  {name:30s} {val:7.2f}   (advisory {op} {tgt})")
fix = ('give every hold a slow creep (never freeze the camera) and keep the world alive: hair, cloth, fog, flicker' if HORROR
       else 'add story actions / reactors / background life / parallax')
print('\nRESULT:', 'PASS' if not fails else f'{fails} FAIL(S): {fix}, then re-check')
