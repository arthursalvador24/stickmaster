# Worked examples (code only)

Each folder holds the code of a project made on the first PC, without frames, audio, voice takes or renders. To run
one, scaffold a project with `tools/new_project.py <slug>`, copy the folder's files over `projects/<slug>/`, then run
`tools/build_toon.py projects/<slug>`. The scripts expect to sit in `projects/<slug>/` (they reach the kit through
`../../`). The parol, zz-horror-look and zz-emotions engines load `fonts/LilitaOne.ttf` from `web/`: copy
`tools/fonts/` into the project's `web/fonts/`. `build_toon.py` also writes `web/cast.js`, the CAST table the stories
import.

## parol: a full original Short (Tagalog, delivered 2026-12-13)

"Bakit September Pa Lang, Pasko Na sa Pilipinas?": the Philippines' long Christmas and the giant lantern rotor.
- `web/main.js`: the newest engine, the soft glossy look (no ink on the world), the moving dissolve, the light drift
  and the Blender export hook (`prep`, `window.__X`).
- `web/story.js`, `web/world.js`, `parol_cast.js` (and `web/cast.js`, its CAST table): a whole story in the current
  structure (SHOTS, XF, camAt, lights, actors), its sets and its cast.
- `web/npaint.js`: painted textures, all our own and deterministic.
- `take.py` + `words.py`: the one-request ElevenLabs take with timestamps, and the word times from its alignment (the
  route for Tagalog or any non-English video). `VOICE_ID` is empty on purpose: set it per project after the owner's
  pick. Parol's own take is not here and must never be voiced again.
- `mix.py`: the cue-table mixer (frame, file, trim, max seconds) for real SFX files, with self-check asserts. Its cues
  name files in `SFX/mixkit/` and the music in `SFX/music/`.
- `finish.sh`: the ffmpeg finish (glow screen 0.4, captions, crf 18, AAC 192k). It checks the frame count (2150 for
  parol) and never overwrites.
- `bx/export.mjs`, `bx/render_bx.py`, `web/xport.js`: the bx route, three.js sets rendered with Blender EEVEE on a GPU
  PC (SKILL.md step 9 C).
- `script.txt`, `SCRIPT.md`: the narration and the script notes.

## zz-horror-look: the horror look sample (not a video)

A night road with a balete, candles, two spot-lit lamps and fog, the white lady and one living character.
- `web/main.js` (imports `world.js` and `story.js`), `web/world.js`, `web/npaint.js`.
- `web/story.js` is `horror/horror_story_sample.js`; copy it in as `web/story.js`. Copy `horror/horror_cast.js` into
  the project too: it draws the white lady. `zz-horror-look_cast.js` is the living cast.

## zz-emotions: moods and acting (not a video)

- `web/story.js`: every acting helper and mood in use, and the non-horror camera rules (full shot, slow follow,
  6-frame dissolves).
- `web/main.js`: an earlier engine with the moving dissolve. It also needs `world.js` and `npaint.js`: copy them in
  from `zz-horror-look/web/` (the same files).
- `zz-emotions_cast.js`: a cast with mood states for the sheet.

## zz-motion: the rig test bench (not a video)

- `zz-motion_cast.js`: every build and pose on one cast sheet (`node scripts/cast_sheet.mjs projects/zz-motion`).
- `web/motion_spec.js`: an action frame by frame for `node scripts/motion_strip.mjs projects/zz-motion motion_spec.js`.
