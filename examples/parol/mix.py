# parol mix: the one voice take (NOT tightened: the captions use its own alignment) + music bed + SFX hits (real Mixkit files in ../../SFX), mastered to -14 LUFS / -2 dBTP.
# Run from the workspace: PYTHONUTF8=1 .venv/Scripts/python.exe projects/parol/mix.py
# RULEBOOK C: music ~20 dB under the voice, ~8 SFX per 10 s at ~-12 dB, end ~0.3 s after the last word.
# Cue frames come from work/words.json (the take's own alignment) and story.js SHOTS (the a frame of each shot).
import subprocess, numpy as np, soundfile as sf, pyloudnorm as pyln
from pathlib import Path

SR, FPS = 48000, 30
HERE = Path(__file__).resolve().parent; SFX = HERE.parent.parent / 'SFX'
TOTAL_F = 2150; N = int(TOTAL_F / FPS * SR)
MUSIC, MUSIC_START = SFX / "music" / "mixkit_506.mp3", 7.0   # "Fun and Games" (Mixkit id 506): steadiest 72 s from its 7 s (level std 1.22 dB) against Classical Jazz (id 460, 3.23 dB)
def load(p, start=0.0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(start), '-i', str(p)] + (['-t', str(dur)] if dur else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    a = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
    assert len(a), f'empty decode: {p}'
    return a

def rms_db(a):  # level of the active part (ignores silence), for clips too short for LUFS
    m = np.abs(a).mean(1); act = a[m > m.max() * 0.05] if m.max() > 0 else a
    return 20 * np.log10(np.sqrt(np.mean(act ** 2)) + 1e-9)

# cue table: (frame, file, dB relative to the SFX target, max seconds or None)
BEAT = [(f, 'punch_soft', -7, None) for f in range(1844, 1970, 15)]   # the veteran turns the drum on the beat (shots beat, dj, table)
CUES = [
    # L1 the hook: longest Christmas in the world; September already Christmas, January before it ends (the month flips 240-274)
    (0, 'whoosh_cine', -2, None), (8, 'xmas_bell', -6, 2.0), (94, 'sparkle', -4, None), (123, 'whoosh_quick', -3, None),
    (166, 'page_turn', -2, None), (202, 'sleigh', -6, 1.6), (236, 'whoosh_air', -3, None),
    (245, 'page_turn', -4, None), (257, 'page_turn', -4, None), (268, 'page_turn', -3, None),
    # L2 September one: the LED board lights (314), Christmas songs in the mall, beach heat outside (hard cut 392)
    (293, 'whoosh_swoosh', -3, None), (314, 'sparkle', -1, None), (343, 'xmas_bell', -4, 1.5), (392, 'hit_bass', -1, None),
    (397, 'toy_whistle', -6, None), (426, 'fire_crackle', -9, 1.2),
    # L3 why so early? the parol; walking in the dark to Simbang Gabi with a paper and bamboo star
    (458, 'pop_bubble', -2, None), (468, 'boing', -3, None), (497, 'whoosh_cine', -2, None), (532, 'sparkle', -3, None),
    (557, 'whoosh_air', -3, None), (571, 'baguio/steps_quiet', -7, 2.0), (640, 'church_bell', -7, 2.0), (672, 'whoosh_quick', -3, None),
    (684, 'sparkle', -3, None), (713, 'paper_slide', -3, None), (724, 'paper_slice', -4, None),
    # L4 1930 power reaches San Fernando; the lanterns grow and grow
    (757, 'whoosh_cine', -2, None), (794, 'baguio/tube_hum', -8, 2.0), (810, 'pop_cluster', -4, None), (856, 'whoosh_swoosh', -3, None),
    (881, 'whoosh_sweep', -3, None), (904, 'pop_long', -3, None), (923, 'pop_long', -2, None),
    # L5 taller than houses, thousands of bulbs (hard cut 1025); how do you make them dance? (chaos)
    (973, 'whoosh_air', -3, None), (1025, 'hit_bass', -1, None), (1030, 'pop_cluster', -3, None), (1076, 'whoosh_quick', -3, None),
    (1115, 'baguio/buzz_glitch', -6, 0.8), (1150, 'pop_hard', -3, None),
    # L6 1957: Rodolfo David rolls aluminum into a drum, hairpins and masking tape
    (1180, 'whoosh_cine', -2, None), (1222, 'whoosh_wind', -5, 1.5), (1273, 'coins_handle', -6, 1.2), (1322, 'whoosh_quick', -3, None),
    (1349, 'pop_bubble', -2, None), (1363, 'stamp', -3, None), (1380, 'paper_slice', -4, None),
    # L7 every hairpin a switch (spark ticks); turn the drum and the light dances across the parol
    (1402, 'whoosh_swoosh', -3, None), (1408, 'service_bell', -4, None), (1435, 'baguio/glitch_small', -6, 0.5), (1446, 'baguio/glitch_small', -7, 0.5),
    (1460, 'creak_open', -6, 1.0), (1463, 'whoosh_air', -4, None), (1499, 'sparkle', -1, None), (1505, 'whoosh_cine', -3, None), (1522, 'xmas_bell', -5, 1.5),
    # L8 the others laughed (hard cuts 1577, 1606, 1679): "Hairpin? That's no computer, that's Lola's hair clip!"
    (1571, 'crowd_laugh', -6, 1.6), (1577, 'hit_bass', -2, None), (1606, 'punch_cartoon', -3, None), (1634, 'men_laugh', -7, 1.2),
    (1679, 'boing', -3, None), (1694, 'kid_giggle', -6, 1.0),
    # L9 to this day the veterans turn it by hand, on the beat; a DJ with a giant parol for a turntable
    (1716, 'whoosh_cine', -2, None), (1783, 'whoosh_quick', -3, None), (1877, 'whoosh_swoosh', -4, None), (1884, 'toy_whistle', -5, None),
    (1909, 'whoosh_quick', -4, None), (1944, 'fireworks', -6, 1.8),
    # L10 Christmas ends in January, relax (hard cut 2074): eight months to go, September again (the hop 2114)
    (1978, 'whoosh_air', -3, None), (2003, 'sleigh', -6, 1.2), (2047, 'pop_bubble', -3, None), (2074, 'hit_bass', -1, None),
    (2078, 'tick_timer', -6, 1.2), (2112, 'xmas_bell', -2, 2.0), (2114, 'boing', -2, None), (2126, 'sparkle', -3, None),
] + BEAT
CUES.sort(key=lambda c: c[0])
# ---- voice: the one take, NOT tightened (work/words.json and captions.ass are timed to Raw/voice.mp3), never re-voiced
vpath = HERE / 'Raw' / 'voice.mp3'
v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(vpath), '-af', 'acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2',
                                  '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
voice = np.zeros((N, 2), np.float32); voice[:min(N, len(v))] = v[:N]
meter = pyln.Meter(SR); vL = meter.integrated_loudness(voice)
v_rms = rms_db(voice)

# ---- music: ~20 dB under the voice, fades in over 0.4 s and out over the last 1.2 s
m = load(MUSIC, MUSIC_START, TOTAL_F / FPS + 0.5)[:N]
music = np.zeros((N, 2), np.float32); music[:len(m)] = m
music *= 10 ** ((vL - 20 - meter.integrated_loudness(music)) / 20)
fi, fo = int(0.4 * SR), int(1.2 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]; music[-fo:] *= np.linspace(1, 0, fo)[:, None]

# ---- SFX: each hit levelled to ~12 dB under the voice (by active RMS), then the cue's own trim
sfx = np.zeros((N, 2), np.float32); cache = {}
for f, name, trim, maxd in CUES:
    if name not in cache: cache[name] = load(next((SFX / name).glob('*.mp3')) if '/' in name else SFX / 'mixkit' / f'{name}.mp3')   # 'baguio/x' = the one file in SFX/baguio/x/
    a = cache[name]
    if maxd: a = a[:int(maxd * SR)].copy(); fl = min(len(a), int(0.25 * SR)); a[-fl:] *= np.linspace(1, 0, fl)[:, None]
    a = a * 10 ** ((v_rms - 12 + trim - rms_db(a)) / 20)
    i = int(f / FPS * SR); j = min(N, i + len(a)); sfx[i:j] += a[:j - i]

mix = voice + music + sfx
# ---- master: -14 LUFS integrated, then a soft limiter keeps true peak (4x oversampled) under -2 dBTP
mix *= 10 ** ((-14 - meter.integrated_loudness(mix)) / 20)
def true_peak(a):
    up = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-ar', str(SR * 4), '-f', 'f32le', '-'],
                                      input=a.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32)
    return 20 * np.log10(np.abs(up).max() + 1e-9)
ceil = 10 ** (-2.3 / 20)
for _ in range(6):
    tp = true_peak(mix)
    if tp <= -2.0: break
    mix = np.tanh(mix / ceil) * ceil   # soft clip at the ceiling, then re-level
    mix *= 10 ** ((-14 - meter.integrated_loudness(mix)) / 20)
out = HERE / 'Claude' / 'mix.wav'; out.parent.mkdir(exist_ok=True)
assert not out.exists(), f'{out} exists: write a new name (_v2), never overwrite'
sf.write(out, mix, SR, subtype='PCM_24')
hits = sum(1 for k, c in enumerate(CUES) if k == 0 or c[0] - CUES[k - 1][0] > 3)   # cues 1-3 frames apart are heard as one hit
mL, mTP = meter.integrated_loudness(mix), true_peak(mix)
print(f'voice {vL:.1f} LUFS | music {meter.integrated_loudness(music):.1f} | {len(CUES)} cues = {hits} hits ({hits / (TOTAL_F / FPS) * 10:.1f} per 10 s)')
print(f'master {mL:.2f} LUFS, true peak {mTP:.2f} dBTP, {len(mix) / SR:.2f} s -> {out}')
assert abs(mL + 14) < 0.2 and mTP <= -2.0, 'master off target'
