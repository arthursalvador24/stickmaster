"""Word times from the take's own ElevenLabs alignment (no Whisper: the kit's timing.py is English-only).

    .venv/Scripts/python.exe projects/parol/words.py [take_text.txt] [take_alignment.json] [out_dir]

Defaults: Raw/take_text.txt, Raw/take_alignment.json, work/. The alignment has one entry per character of the text
that was sent, so every word keeps the approved spelling and gets the start of its first character and the end of
its last. Writes words.json ([{w, s, e}], what tools/captions.py reads) and phrases.json (split at , . ; : ! ?).
"""
import json
import pathlib
import re
import sys

P = pathlib.Path(__file__).resolve().parent
a = sys.argv[1:]
text_p = pathlib.Path(a[0]) if len(a) > 0 else P / "Raw" / "take_text.txt"
al_p = pathlib.Path(a[1]) if len(a) > 1 else P / "Raw" / "take_alignment.json"
out = pathlib.Path(a[2]) if len(a) > 2 else P / "work"

text = text_p.read_text(encoding="utf-8")
al = json.loads(al_p.read_text(encoding="utf-8"))["alignment"]
chars, S, E = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
if "".join(chars) != text:
    sys.exit(f"STOP: the alignment's characters ({len(chars)}) are not the take text ({len(text)})")

words = []
for m in re.finditer(r"\S+", text):
    i, j = m.start(), m.end() - 1
    while j > i and not chars[j].isalnum():   # end on the last spoken letter, not the punctuation
        j -= 1
    words.append({"w": m.group(), "s": round(S[i], 3), "e": round(E[j], 3)})

phr, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r"[,.;:!?\"]$", w["w"]):
        phr.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]}); cur = []
if cur:
    phr.append({"text": " ".join(x["w"] for x in cur), "s": cur[0]["s"], "e": cur[-1]["e"]})

out.mkdir(parents=True, exist_ok=True)
(out / "words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
D = E[-1]
(out / "phrases.json").write_text(json.dumps({"duration": D, "frames30": int(round(D * 30)), "source": "elevenlabs-alignment",
                                              "phrases": phr}, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"source=elevenlabs-alignment words={len(words)} duration={D:.2f}s frames={int(round(D * 30))}")
for p in phr[:6]:
    print(f"{p['s']:6.2f}-{p['e']:6.2f}  f{int(p['s'] * 30):4d}  {p['text']}")
