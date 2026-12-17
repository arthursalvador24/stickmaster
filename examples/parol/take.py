"""The ONE ElevenLabs take for a project (the ElevenLabs rule in SKILL.md: send only when 100% sure, once).
Worked example from parol: copy it into projects/<slug>/ and set VOICE_ID once the owner has picked the voice.

    .venv/Scripts/python.exe projects/<slug>/take.py --text    writes Raw/take_text.txt from SCRIPT.md; sends nothing
    .venv/Scripts/python.exe projects/<slug>/take.py --usage   credits used this month (read-only, free); sends nothing
    .venv/Scripts/python.exe projects/<slug>/take.py --send    sends the one take (only after the owner's OK)

- The text is SCRIPT.md's "## Tagalog" lines, a blank line between lines. No audio tags, no digits, no brackets.
- --send refuses while VOICE_ID is unset, if Raw/voice.mp3 or Raw/take_sent.json exists (a request already went out:
  run --usage and tell the owner), or if the text differs from Raw/take_text.txt (the approved text).
- ONE request to /with-timestamps, so the word times come back free: Raw/voice.mp3 + Raw/take_alignment.json.
The key is read from the ELEVEN_API_KEY environment variable or the skill folder's .env, and never printed.
"""
import base64
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request

P = pathlib.Path(__file__).resolve().parent   # projects/<slug>/
WS = P.parent.parent                           # the skill folder, which holds .env
RAW = P / "Raw"
VOICE_ID = ""  # set per project after the owner's pick (parol used Gendesu - Story Narrator, BeHDt5BaqoX4jcnUGeDF)
MODEL = "eleven_v4"      # the Filipino library voices are verified for v4
SETTINGS = {"stability": 0.51, "similarity_boost": 0.78}  # the owner's proven Tagalog settings
API = "https://api.elevenlabs.io"


def key() -> str:
    if os.environ.get("ELEVEN_API_KEY"):
        return os.environ["ELEVEN_API_KEY"].strip()
    env = WS / ".env"
    if env.exists():
        for ln in env.read_text(encoding="utf-8").splitlines():
            if ln.startswith("ELEVEN_API_KEY="):
                return ln.split("=", 1)[1].strip()
    sys.exit("no ELEVEN_API_KEY in the environment or in the skill folder's .env; nothing was sent")


def take_text() -> str:
    s = (P / "SCRIPT.md").read_text(encoding="utf-8")
    body = re.search(r"^## Tagalog\n(.*?)\n\n## ", s, re.S | re.M).group(1)
    lines = [ln.strip() for ln in body.splitlines() if ln.strip()]
    text = "\n\n".join(lines) + "\n"
    for bad in ("*", "[", "]", "#", "_", "<", ">", "{", "}", "%", "&", "/"):
        if bad in text:
            sys.exit(f"STOP: the take text holds {bad!r}, which the voice could read aloud")
    if re.search(r"\d", text):
        sys.exit("STOP: a digit is left in the take text")
    return text


def api(path: str, H: dict, body: dict | None = None, timeout: int = 30):
    req = urllib.request.Request(API + path, headers={**H, "Content-Type": "application/json"},
                                 data=json.dumps(body).encode() if body is not None else None,
                                 method="POST" if body is not None else "GET")
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)


def main() -> None:
    text = take_text()
    if "--text" in sys.argv:
        RAW.mkdir(parents=True, exist_ok=True)
        (RAW / "take_text.txt").write_text(text, encoding="utf-8")
        print(f"wrote Raw/take_text.txt: {len(text)} characters, {text.count(chr(10) * 2) + 1} lines; nothing sent")
        return
    H = {"xi-api-key": key()}
    if "--usage" in sys.argv:
        u = api("/v1/user/subscription", H)
        print(f"credits used: {u.get('character_count')} of {u.get('character_limit')}; nothing sent")
        return
    if "--send" not in sys.argv:
        sys.exit(__doc__)
    out, sent = RAW / "voice.mp3", RAW / "take_sent.json"
    if not VOICE_ID:
        sys.exit("STOP: VOICE_ID is not set (the owner has not picked the voice); nothing was sent.")
    if out.exists():
        sys.exit(f"STOP: {out} exists. There is only one take; nothing was sent.")
    if sent.exists():
        sys.exit(f"STOP: {sent} exists: a request already went out. Run --usage and tell the owner; nothing was sent.")
    if not (RAW / "take_text.txt").exists() or (RAW / "take_text.txt").read_text(encoding="utf-8") != text:
        sys.exit("STOP: Raw/take_text.txt is missing or differs from the approved text; nothing was sent.")

    u = api("/v1/user/subscription", H)
    before, limit = u.get("character_count") or 0, u.get("character_limit") or 0
    print(f"credits used before: {before} of {limit}; this take: {len(text)} characters")
    if limit - before < len(text):
        sys.exit("STOP: not enough credits left this month; nothing was sent.")
    sent.write_text(json.dumps({"at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "credits_before": before,
                                "characters": len(text), "voice_id": VOICE_ID, "model": MODEL}), encoding="utf-8")
    print("sending the one take ...", flush=True)
    try:
        j = api(f"/v1/text-to-speech/{VOICE_ID}/with-timestamps?output_format=mp3_44100_128", H,
                {"text": text, "model_id": MODEL, "voice_settings": SETTINGS}, timeout=900)
    except (urllib.error.URLError, TimeoutError) as e:
        after = api("/v1/user/subscription", H).get("character_count")
        sys.exit(f"request failed ({e!r}); credits used went {before} -> {after}. Tell the owner; do not resend.")
    out.write_bytes(base64.b64decode(j["audio_base64"]))
    (RAW / "take_alignment.json").write_text(json.dumps(
        {"model": MODEL, "voice_id": VOICE_ID, "voice_settings": SETTINGS, "output_format": "mp3_44100_128",
         "alignment": j.get("alignment"), "normalized_alignment": j.get("normalized_alignment")},
        ensure_ascii=False), encoding="utf-8")
    end = ((j.get("alignment") or {}).get("character_end_times_seconds") or [0])[-1]
    after = api("/v1/user/subscription", H).get("character_count")
    print(f"TAKE SAVED: {out} ({out.stat().st_size} bytes), speech ends at {end:.2f} s; credits used {after - before}")


if __name__ == "__main__":
    main()
