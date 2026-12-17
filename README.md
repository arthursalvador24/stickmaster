# stickmaster

A Claude Code skill, with the kit it runs, that makes 40-65 s vertical Shorts: 2D bean-head stick characters acting
inside a detailed 3D world, one continuous camera flight, narrated and captioned. It is built on the
[Ricks Clips Style Kit](docs/00_KIT_README.md) by @caesarscales (MIT) and adds mood colours, a character rig, a horror
mode, a Tagalog voice route, a Blender-on-a-GPU-PC render route and worked examples.

Copy the style; write your own stories, scripts, characters and shots.

## Install on a new machine

1. Clone it into Claude Code's skills folder. The skill folder is also the workspace:
   ```bash
   git clone https://github.com/arthursalvador24/stickmaster.git ~/.claude/skills/stickmaster
   ```
   On Windows that is `%USERPROFILE%\.claude\skills\stickmaster`.
2. Follow "First run on a new machine" in [SKILL.md](SKILL.md): a Python 3.12 venv from `requirements.txt`, `npm ci`,
   ffmpeg, the ElevenLabs key in `.env` (from `.env.example`) and the machine facts in `LOCAL.md` (from
   `LOCAL.example.md`).
3. Optional: extract the owner's private research zip into this folder. Its `RESTORE.md` says where each part goes.
   Every folder it adds is git-ignored.
4. In Claude Code, ask for a stickmaster short, a Ricks-style short, or run `/stickmaster`.

## Needs

- Python 3.12, Node 20+, ffmpeg.
- Microsoft Edge (Windows) for the frame renders; Playwright's Chromium for stills and cast sheets.
- An ElevenLabs account for the narration (one paid take per video; see the rule in SKILL.md).
- Blender 5.x only for the Blender routes; a GPU PC makes them practical.

## What is here, and what is not

| in this repo | kept out (per machine, or in the private zip) |
|---|---|
| `SKILL.md`: the skill | `.env` (the API key), `LOCAL.md` (machine facts) |
| the kit: `characters/`, `engine/`, `tools/`, `blender/`, `kit/`, `docs/`, `RULEBOOK.md`, `CLAUDE.md` | `.venv/`, `node_modules/` |
| `scripts/`: cast sheet, acting check, motion strip | `projects/`: every video's frames, audio and renders |
| `horror/`: entity drawings, starter set, night light | `Voiceovers/`: the paid voice takes |
| `references/`: the horror guide, the POST file layout | `SFX/` audio (licensed downloads; `SFX/mixkit/SOURCES.md` and `SFX/music_log.md` list where to get them) |
| `examples/`: code of finished projects, no media | `reference/`, `characters/sheets/`, `research/`: the private style study |

## Credits and licences

- The Ricks Clips Style Kit, MIT, Copyright (c) 2026 @caesarscales: see [LICENSE](LICENSE) and the kit's own
  [readme](docs/00_KIT_README.md).
- three.js (MIT), claude-animated-shorts (MIT) and the Lilita One font (SIL OFL): see
  [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- The style study describes the look of the Ricks Clips YouTube channel. This project is not affiliated with or
  endorsed by that channel.
