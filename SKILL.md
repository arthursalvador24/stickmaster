---
name: stickmaster
description: Makes a 40-65 s vertical YouTube Short in the stickmaster style (2D bean-head stick characters acting inside a detailed 3D world, one continuous camera flight, narrated and captioned; the Ricks Clips look) with the kit that lives in this skill's own folder. Use it whenever the owner asks for a stickmaster short, a "Ricks Clips style", "Ricks-style" or ricksclips short or video, a money, heist, loophole, scam, clever-trick, fun-fact or history story short in that style, a horror or ghost story short in that style (white lady, entity, jumpscare), wants a cast sheet, stills, QA or a render for one, asks to continue, fix or deliver one, or runs /stickmaster, even without naming the skill. English by default, Tagalog on request. Not for the owner's other cartoon skills (anithur, Paano kung, this-town, blocky-short, cartoon-3d-short) when those are installed.
effort: high
---

# stickmaster: a Ricks Clips style Short

This skill folder is also the kit: the Ricks Clips Style Kit (MIT, by @caesarscales; see `LICENSE`,
`THIRD_PARTY_NOTICES.md` and `docs/00_KIT_README.md`) plus the owner's additions. It turns an original story into a
1080x1920, 30 fps Short:
- 2D bean-head characters drawn in code (`characters/rick.js`, locked style);
- a detailed 3D world, built and rendered in the three.js browser engine (the default) or in Blender EEVEE (option B);
- an ElevenLabs narrator, word timing, 1-2 word captions, real music and SFX.

We copy the **style** only. Story, script, characters and shots are always our own.

**Two stops for the owner:**
1. The script, title, voice, settings and credit cost (step 2). Nothing goes to ElevenLabs before this OK.
2. The new cast's design sheet (step 7).

"Skip the approval" skips stop 2 only. Stop 1 stays, because of the ElevenLabs rule (owner rule 1), unless the owner
hands over finished lines with the voice and settings.

## The workspace is this folder

- Every path below is relative to the folder that holds this SKILL.md (installed as `~/.claude/skills/stickmaster/`).
  Run every command from it, or from a project inside it.
- Git tracks only the code. Each machine keeps its own copies of these, all git-ignored: `.env`, `.venv/`,
  `node_modules/`, `projects/`, the audio in `SFX/`, `Voiceovers/`, `reference/`, `characters/sheets/`,
  `research/` and `LOCAL.md`.
- **`LOCAL.md`** (if present) holds this machine's facts: the Blender path, a GPU render PC, the ElevenLabs plan,
  the pick-up folder. Read it before step 1. Template: `LOCAL.example.md`.
- **Private study** (restored from the owner's research zip, never committed): `reference/`, `characters/sheets/`
  and `research/`. The skill works without them. When one is missing, skip the compare-against-it step and say so.
- Never commit or push anything from the private folders, `projects/`, `Voiceovers/` or the SFX audio. The repo is
  public.

## First run on a new machine

Only when `.venv/` or `node_modules/` is missing. Ask the owner before installing anything.
1. **Python 3.12 venv:** `uv venv .venv --python 3.12`, then `uv pip install --python .venv -r requirements.txt`
   (or `py -3.12 -m venv .venv` and `.venv/Scripts/python.exe -m pip install -r requirements.txt`). Whisper fetches its
   `base.en` model on first use.
2. **Node 20+:** `npm ci` installs Playwright. `tools/render_pc.mjs` and both `export.mjs` use Microsoft Edge first, so
   they need no download. `tools/render.mjs`, `scripts/cast_sheet.mjs` and `scripts/motion_strip.mjs` launch
   Playwright's own Chromium: install it once with `npx playwright install chromium`, with the owner's OK.
3. **ffmpeg** on the PATH. **Blender 5.x** only for option B (step 9); note its path in `LOCAL.md`.
4. **Key:** the owner copies `.env.example` to `.env` and puts the ElevenLabs key in it. Never open or print `.env`.
5. **Sounds:** restore `SFX/` from the owner's zip, or download again from the links in `SFX/mixkit/SOURCES.md` and
   `SFX/music_log.md`.
6. **Machine facts:** copy `LOCAL.example.md` to `LOCAL.md` and fill it in with the owner.
7. **Check:** `PYTHONUTF8=1 .venv/Scripts/python.exe tools/new_project.py zz-check`, then
   `.venv/Scripts/python.exe tools/build_toon.py projects/zz-check`, `node scripts/check_acting.mjs projects/zz-check`
   and `node scripts/cast_sheet.mjs projects/zz-check` (an empty CAST draws an empty sheet). `projects/zz-check/` is a
   throwaway the owner can delete.

## Read first (every video)

| file | when |
|---|---|
| `RULEBOOK.md` | always. Mandatory rules and the PRE-DELIVERY CHECKLIST; it wins over the other docs (but not over the owner's rules below) |
| `docs/01_STYLE_BIBLE.md`, `docs/05_LESSONS_AND_FEEDBACK.md`, `docs/07_RICKS_DEEP_STUDY.md` | before planning anything |
| `docs/02_SCRIPT_WRITING.md`, `docs/03_HOOK_WRITING.md` | before writing the script |
| `docs/08_SET_QUALITY_CELYXI_STUDY.md`, `blender/README.md` | before building sets |
| `docs/04_PIPELINE.md` | the kit's own step list (this skill adapts it) |
| `references/horror/HORROR_STORY.md`, then `screen.md` and `entities.md` next to it | horror type: before the idea (owner rule 7) |
| `research/ricksclips-2026-12/RICKS_STUDY_2026-12.md` (private, if restored) | before planning; section 14 holds the camera measurements behind owner rule 9 |

## Where things are

| what | where |
|---|---|
| one video | `projects/<slug>/` (made by `tools/new_project.py`) |
| locked character renderer | `characters/rick.js` + `rick_ext.js`; per video `projects/<slug>/<slug>_cast.js` |
| worked examples (code only, no media) | `examples/` (see `examples/README.md`) |
| style references (private study) | `reference/ricks-study/`, `reference/celyxi/`, `characters/sheets/` |
| twin research (private study) | `research/twin/` (the twin tools, the twin stories, `TWIN_LESSONS.md`) |
| music + SFX (real downloaded files only) | `SFX/`, music in `SFX/music/`, log in `SFX/music_log.md`, sources in `SFX/mixkit/SOURCES.md` |
| every voice take, kept | `Voiceovers/<slug>.mp3` |
| cast design sheet | `node scripts/cast_sheet.mjs projects/<slug>` |
| pick-up folder | `~/Videos/cartoons/<slug>/` (on Windows `%USERPROFILE%\Videos\cartoons\<slug>\`) unless `LOCAL.md` names another |
| POST file layout | `references/post-format.md` |
| horror kit: entity drawings, starter set, tested night light | `horror/` (`horror_cast.js`, `horror_world.js`, `horror_story_sample.js`) |

## Running the kit

- **Python:** `PYTHONUTF8=1 .venv/Scripts/python.exe tools/<x>.py ...` (Windows; `.venv/bin/python` elsewhere), from
  this folder.
  - A bare `python` may be another version without the kit's packages. The docs' `python3` means this venv.
  - The kit opens files without an encoding; PYTHONUTF8 keeps non-ASCII cast or script text from breaking it.
- **Node:** run from this folder or a project inside it, so `playwright` resolves from `node_modules`.
- **Blender:** the path is in `LOCAL.md`. The kit's code runs on 5.2 and 5.3. `Material.use_nodes`
  DeprecationWarnings are harmless until Blender 6.
- **Never run the `.bat` files** (`tools/RENDER.bat`, `blender/RENDER_BLENDER.bat`): they end in `pause` and hang the
  shell. Run their commands directly (steps 12-13). Never run `kit/tools/setup.sh`: it deletes and clones, and the kit
  already ships what it fetches.
- Long renders go in the background; never poll them.

## Owner rules that override the kit

1. **ElevenLabs: send only when 100% sure, once.** Every text-to-speech request (and every other credit-spending
   request: sound effects, speech-to-speech, dubbing) costs the owner's credits. Read-only calls such as the usage
   check cost nothing.
   - **Final text first.** Send nothing until the owner has approved the exact lines, the voice, the settings and any
     audio tags or voice-only respellings. If anything is open, ask. Never send "to hear how it sounds".
   - **Check it before the send.** Build the text with a script from the approved lines, diff it against them, and make
     sure it holds nothing the voice would read aloud by mistake: markdown, stray brackets, or digits without an
     approved spoken form.
   - **One request.** Send the whole approved script once. Save the audio (and its timestamps) the moment it comes
     back and reuse that file from then on. The sending script refuses to run when that file exists (`tools/tts.py`;
     the `take.py` in `examples/parol/`).
   - **Never the same lines twice.** No retakes, re-runs, tests or samples. Fix timing, caption or mix problems
     without the API. A new take only when the owner asks for one in so many words.
   - **After a failed or timed-out request:** check usage (`GET /v1/user/subscription`, `character_count`) before
     anything else. If it went up, the take was charged: tell the owner and don't resend. If not, fix the cause, then
     send once.
   - `tools/tts.py` refuses to run when its output file exists. Never delete or rename a take to get around that. It
     also creates the output folder and checks it is writable BEFORE the paid request.
   - Model and settings are hard-coded in `tts.py`: `eleven_v3`, stability 0.35, similarity 0.8, style 0.45, speed
     1.05. They are part of what the owner approves; change them only with the owner's OK. `eleven_v4` bills about
     0.4 credit a character.
   - RULEBOOK 48(d) asks to "audition every voice": only with ElevenLabs' free library previews or voices the owner
     already knows. Never generate a paid sample.
2. **Key:** `tts.py` and `take.py` read `ELEVEN_API_KEY` from the environment or this folder's `.env`. Never open,
   print or commit it. The plan (credits a month, reset day) is in `LOCAL.md`; check usage for free before quoting a
   cost.
3. **Pick-up folder:** the final mp4 goes to the pick-up folder, never overwriting (`_v2`, `_v3`).
   - Next to it goes a POST file in the layout of `references/post-format.md`, in the short's language.
   - The kit's `{Raw,Claude,Rendered}` folders live inside `projects/<slug>/`.
4. **Originality:** original stories and scripts only. Never copy a Ricks Clips script, character or shot.
   - `reference/`, `characters/sheets/` and `research/` are private study material: never upload, publish, commit or
     send them.
   - Film or book retellings use our own words and credit the source in the POST file.
5. **Language:** English by default, the style's language. Tagalog only on request. Then use the owner's
   filipino-voice skill if it is installed (github.com/arthursalvador24/ani-skills): tell the story in spoken
   Filipino, don't translate it line by line, and check it with its `flowcheck.py --kind fact|fiction`.
6. **Page logo:** ask the owner before the first delivery whether the channel gets a logo.
7. **Horror type** (a ghost, an entity, a curse, a scare). The owner wants slow, suspenseful pacing (the camera never
   changes angle every few seconds; fast moves only on important or suspense moments and jumpscares) and a ghost or
   monster that looks super scary.
   - Read `references/horror/HORROR_STORY.md` first, then `screen.md` (pacing, scares, sound, light) and `entities.md`
     (the entity's look). They set the story craft, the scare pacing and the entity; this skill keeps the format,
     length, cast style, voice and both stops.
   - They replace these RULEBOOK rules; the rest stand:
     - **A2** (money lane): horror is its own lane. **A3:** the title must not spoil the twist.
     - **B5-B7:** hook, skeleton and rhythm come from the horror guide (a development every 8-12 s, not a joke every
       10 s). **B11:** quiet tags (`[whispers]`, `[nervous]`) and a close, quiet narrator, not a lively 12-semitone read.
     - **C15-C16:** a low drone with no melody, silence before each scare, a stinger on each scare frame, sparse
       motivated SFX, no whooshes on slow moves (screen.md section 4). C17 (-14 LUFS) stands.
     - **Every jumpscare: a loud sound and a camera shake.**
       - The stinger hits 3-6 LU above the nearby voice, at -2 dBTP measured on the final AAC.
       - On the same frame, a `camFromKeys` kick `{ f, a: 0.06-0.1, n: 10 }` decays over 8-12 frames.
       - Details: screen.md section 2, "Hit".
     - **D18, D20:** the cast keeps the locked style and pure white faces, except a mood beat (rule 8). The entity
       breaks the style on purpose and takes the scene's cold `tint` on its card. **D21:** extras only where the story
       has them; a lone lead is the point.
     - **E25, F28-F31:** no new thing every second, no fast move into every composition, no new composition every
       2.2 s. Instead, long takes (screen.md section 1):
       - one slow, motivated creep per beat, and never a frozen camera;
       - **steady on a character** (circling reads as dizzying): a hold has no orbit, no circling or drifting aim, and no
         handheld sway or roll, only a slow straight push-in. Walks, pans and new views keep their motion. Use
         `engine/web/motion.js` (STEADY, holdW, creepAt; new projects get it);
       - a new angle only at a place or time jump (a 3-6 frame crossfade) or a scare cut;
       - a quick 18-40 frame move only on the hook's jolt, the midpoint reveal, the scares and the final sting;
       - hard cuts: the scare cuts, at most 3.
     - **G34-G35, G37:** a readable night, not a bright one. Target: mean luma 27, 2nd percentile 7, 98th percentile 78
       (0-255 luma on the stills), lit by fill, never by lifting the blacks. A night at 11 / 0.7 was far too dark.
       2-3 hue families; a sign only when it carries a clue.
     - **H39:** frame 0 shows the hook, but the camera jolts only if the hook is a jolt. **H41:** the biggest scare at
       the climax, then the ending's sting.
     - **52-54:** horror keeps the light arc (at least 3 light states, switched on the time words) but not the L* >= 40
       floor, since G34 above sets its night. Hard cuts stay the scare cuts (53 does not apply). The face roles (54)
       apply only when the story has a winner and a loser.
     - **QA:** `qa_motion.py preview.mp4 --horror` (step 11). If it fails a slow night creep that follows this rule, the
       pacing rule wins. Report the failing rows; never speed the camera up or add an orbit or float to pass. Give the
       characters more life (blink, breathe, lips) instead.
   - The narrator has no name and no intro line.
8. **Emotion colours, hats, hair and gloss.** The owner wants faces that change colour with the emotion (red anger
   that burns hot, fear that shakes and turns the face half dark purple, green disgust, pink shy or in-love cheeks, and
   others), red glowing eyes when furious, a glossy 2.5D shine and shadow on the characters, and hats, hair colours
   and accessories (hairclips and the like).
   - This overrides RULEBOOK D20 ("Faces stay PURE WHITE") and its checklist line **on an emotion beat only**: a face
     takes a colour when the story passes `mood`, never by default, and the scene light still never tints a face. The
     colours are the owner's upgrade; the studied channel keeps every head white.
   - The owner named anger, fear, disgust and shy/love; sad, embarrassed, surprise and cold were added and the owner
     can strike them.
   - **Gloss is the default** (`rick.js`, `STYLE.gloss = 1`). A cast file sets `STYLE.gloss = 0` above its `CAST` for
     the old flat look; `o.gloss` overrides it per character.
   - **furious:** the face darkens toward the chin, the eyes burn red and glow, the teeth show.
   - **Hats** are drawn our own way: `police` (service cap), `ranger` (campaign hat), `starcap` (a ball cap with a
     star; `o.emblem` colours it). Never copy a reference character, only the kind of hat.
   - **The look is not approved yet** (moods, gloss, hats, hair). Until it is, put the moods a story uses on its STOP 2
     sheet (a `states` row, step 7). Code and names: steps 7 and 8.
9. **Camera for non-horror videos.** Measured frame by frame on two of the channel's Shorts (the private study,
   section 14).
   - **Full shot by default:** the whole body fills about 40% of the frame height, with room around it to see the
     place. Distance = 1.68 / (fill x 2 x tan(fov / 2)) for an adult card (1.68 m tall at s 1.15): about 5.1 m at fov
     45. Aim at y ~1.15, so the head sits ~44% down the frame and the feet ~77%.
   - **Follow slowly:** the camera never parks. It slides about 6% of the frame a second and pushes in about 5-15% a
     second, a little slower than the character walks.
   - **Objects:** push in on the story object just enough (+20-37% over about 0.7 s), hold about 0.5 s, then pull back.
   - **The whole place:** now and then a fast pull-back (about 1 s, -40% or more), up and out over the whole place.
   - **Switching pictures:** a 6-frame moving dissolve while both shots keep moving (story.js `XF = 6`; step 8). Switch
     on a word onset, usually a clause's place, time or subject word. A hard cut goes only to a quoted line's speaker,
     a reaction face or the new subject on "but" (RULEBOOK 53); a cut is a shot with `xf: 0`. Light changes follow
     RULEBOOK 52 and faces RULEBOOK 54.
   - A calmer, darker pace (about 42 picture beats a minute against the default's 57, a camera that mostly holds,
     3 hard cuts) suits a quiet, dark beat.
   - Against the RULEBOOK: **28** stays (the camera never parks, slow drift and roll), except that a moving dissolve,
     not a fast eased move, brings in most compositions. **29** stays as the QA gate for a full video (a new
     composition every 2.2 s or less, at most 10 hard cuts, all on dialogue, mean L* >= 40). **31** stays (alternate
     the scale; never two mediums in a row): the full shot is the default size and the fast pull-back is the wide.
   - A short camera sample can fail the QA rows for having too few pictures: a video needs more pictures, not a
     faster camera.
   - **What the speed measures count:** camera speed is the whole picture's slide, so a pan or a truck reads as speed
     and a lens zoom as zoom rate. An orbit with the aim locked on the subject reads as spin, not speed. To slide a
     far background faster past a walker, let the aim ride the walker while the camera trucks slower than he walks.
   - Matching a measured clip shot by shot (twinning) has its own lessons: `research/twin/TWIN_LESSONS.md` (private).
   - Horror keeps rule 7.

## Steps

1. **Idea and title** (RULEBOOK A).
   - A story with a person, a trick and a twist, never an explainer.
   - Write 3 titles on the hit patterns and pick the most impossible-sounding.
   - Search YouTube for copycats (the agent-reach skill if installed, otherwise a web search). If the topic is
     saturated, find a fresher angle.
   - Horror: owner rule 7; read the horror guide before picking the idea.
2. **Script** (docs/02, docs/03, RULEBOOK B).
   - Triple hook; skeleton; a joke about every 10 s; 145-250 words; every clause actable; v3 audio tags.
   - Scaffold: `PYTHONUTF8=1 .venv/Scripts/python.exe tools/new_project.py <slug>`, then
     `mkdir -p projects/<slug>/{Raw,Claude,Rendered,work}` (new_project.py makes only `web/`; tighten_voice.py and
     captions.py don't create folders). Then write `projects/<slug>/script.txt`.
   - Price it with a dry run: `.venv/Scripts/python.exe tools/tts.py projects/<slug>/script.txt projects/<slug>/Raw/voice.mp3 --voice <ID>`
     prints the character count and cost, and sends nothing.
   - Horror: write it to the horror guide's structure and run its checks; mark the scares in the script notes.
   - **STOP 1:** show the script, the 3 titles with your pick, the voice (name and id), the model and settings, and
     the cost. Wait for the OK.
3. **Voice:** check the text against the approved lines. Then the same command plus `--yes`, once.
   - Copy the take to `Voiceovers/<slug>.mp3` at once.
4. **Tighten:** `tools/tighten_voice.py projects/<slug>/Raw/voice.mp3 projects/<slug>/Raw/voice_tight.wav --speed 1.0`.
   - Silence-only trimming; it never clips a word. Prefer a shorter script over `--speed`.
   - **Tagalog (or any non-English) video:** don't use tts.py, tighten or timing.py. timing.py loads Whisper
     `base.en`, still prints `source=whisper` on Tagalog, and returns garbage words.
     - Copy `examples/parol/take.py` and `words.py` into the project and set `VOICE_ID`. That is one
       `/with-timestamps` request (eleven_v4; the Filipino library voices are verified for v4, not v3), so the times
       come back free and captions keep the script's own spelling. `take.py --text`, then `--usage`, then `--send`
       once, after STOP 1.
     - Skip tightening: it shifts every time.
5. **Timing:** `tools/timing.py projects/<slug>/Raw/voice_tight.wav projects/<slug>/script.txt --out projects/<slug>/work`.
   - The first line must read `source=whisper`. Otherwise faster-whisper failed and it silently used the rough
     silence-based fallback; fix that before going on.
   - Paste the word start frames into `BEATS` in story.js.
6. **Captions:** `tools/captions.py projects/<slug>/work/words.json projects/<slug>/captions.ass --fix "heard=meant"`.
   - Read every word back.
7. **Cast** (RULEBOOK D): a NEW cast every video.
   - New OUTFIT/HATS/PROPS code goes above the `export const CAST` line in `<slug>_cast.js`.
   - List the characters as `CAST = { name: { o: { outfit, hat, hairStyle, ... }, opts: { expr, L, R, ... } } }`.
   - Built-in names: outfits `tee suit trench lab toga overalls`; hats `cap fedora hardhat straw pilot beanie tophat
     laurel`; FACES and ARM POSES in docs/01.
   - In `rick_ext.js` (owner rule 8):
     - moods: `opts.mood` = `anger fear disgust shy love sad embarrassed surprise cold furious`, with `moodK` (0-1;
       anger's red climbs the face up to 0.6, then burns hot) and `ft` (the frame, for steam, blush, tears and sweat).
       Build all three with `T.mood(name, k, f)`. Each mood brings its own face unless `expr` is set.
     - The 48-frame cycle: `T.mood` sets `ft = 48 + (f on twos, mod 48)`, so every mood effect repeats every 48
       frames and a held mood reuses at most 24 textures. A new mood effect's period must divide 48.
     - faces (still white): `rage panic blank scared disgust sad cry shy love cold furious`.
     - hats (`o.hat`, `o.hatCol`): `bucket beret salakot party chef crown bandana grad police ranger starcap`. These
       sit ON the character's own hair (its front hair is drawn first); the kit's old hats replace the hair.
     - hairstyles (`o.hairStyle`): the kit's `hair bun long pigtails curly spiky bald`, plus `bob ponytail bowl buns`;
       `o.scrunchie` colours the ties.
     - hair colours (`o.hair`): black `#1e1714`, dark brown `#3a2418`, brown `#6b4226`, chestnut `#8a5a32`, auburn
       `#9a3b22`, ginger `#c8642a`, blonde `#e0b85a`, platinum `#efe3c2`, grey `#9a958c`, pink `#f07aa8`.
     - gloss: on by default; `STYLE.gloss = 0` above `CAST` for the flat look, `o.gloss` per character.
     - accessories (`o.acc`: a name, a list, or `{ k, col, side }`): `clip pins bow headband flower rollers shades
       pencil earrings headphones`.
     - On the sheet, show moods and accessories with `states`, one column each:
       `maya: { o, opts, states: [{ mood: 'fear', moodK: 1, ft: 6 }, { o: { acc: 'bow' }, label: 'bow' }] }`.
     - Colour moods read in a wide shot (heads about 7% of the frame width): fear, cold, disgust, sad and furious
       read. Anger and love were not checked that small. Shy, embarrassed and surprise are marks only and need a
       medium shot.
   - Then run `tools/build_toon.py projects/<slug>` (writes `web/toon.js`, and `web/cast.js`, the CAST table that
     story.js imports) and `node scripts/cast_sheet.mjs projects/<slug>` (writes `cast_sheet.png`).
   - Compare with `characters/sheets/` and `reference/ricks-study/chars.jpg` when the private study is restored.
   - Horror entity: copy `horror/horror_cast.js` into `projects/<slug>/`.
     - build_toon.py bundles every `*_cast.js`, so `T.whiteLady(g, { state, t, float, tilt })` reaches toon.js.
     - List it in CAST as `whitelady: { fn: 'whiteLady', states: [{ state: 'glimpse' }, { state: 'stand' }, { state: 'reveal' }, { state: 'scare' }], bg: '#1b2030' }`.
       The cast sheet draws one column per state on that background.
     - A new entity goes in its own `<name>_cast.js` the same way: one closure with every helper inside (toon.js is
       one module, so top-level names must not collide), origin at the feet, 1.3-1.6 times the cast's height, and
       entities.md's rules.
   - **STOP 2:** show the sheet. Wait for the OK.
   - Re-run `build_toon.py` after ANY edit to rick.js, rick_ext.js or the cast file.
8. **Action timeline, then world and story** (RULEBOOK E, F, H).
   - Word by word: every clause gets a story action AND a camera move. At least 4 of the 7 motion layers per shot.
   - Write the world section of `web/main.js` (between `// ---------- world ----------` and `// ---------- cards ----------`)
     and `web/story.js`, or a `web/world.js` that main.js imports (the examples do).
   - **Which engine:** new_project.py copies `engine/web/main_template.js` (the kit's inked look, with the moving
     dissolve). `examples/parol/web/main.js` is the newer engine the last deliveries used: softly lit glossy sets with
     no ink on the world, the light drift, and the Blender export hook. Start from it for the soft look.
   - `web/story_reference.js` is the kit's worked example, but it calls the OLD kit characters (`T.romanFront` and
     friends), which the new `toon.js` does not have. Use its structure (SHOTS, camAt, dofAt, LIGHTS, actorsAt, fxAt,
     worldAt) and draw people with `T.rick(g, o, opts)` (origin at the feet: x centre, y 975 of a 600x1000 card).
     `examples/parol/web/story.js` is a full original story in the current structure.
   - **Acting** (owner rule 8). `T.act(card, ...effects)` moves the whole card, so it costs no new texture;
     `examples/zz-emotions/web/story.js` shows each one in use.
     - `T.tremble(f, k)`: the fear shake, about 4 turns a second (3.8 Hz plus a 6.5 Hz overtone), about 4% of the head
       width.
     - `T.hop(f, f0, h)`: an 18-frame surprise hop (crouch, up, land).
     - `T.laugh(f, f0, dir)`: 5 frames back, 6 forward, then a forward hold; add `walk: 0.25` to opts for the knee-up.
       `dir` follows the way the character faces.
     - `T.recoil(f, f0, k)`: a hit or shock knocks the card back, then it settles.
     - `T.walkBob(phase)`: the head bob per step (~6-7% of the head).
     - Use them on a story beat, never on every word (docs/07: a squash on every word reads as jitter). Frame for them:
       a laugh's lean moves the head about half a head width.
     - A mood card redraws on twos, about one texture every 2 frames per character. A 6 s test needed 189 textures,
       at most 47 in any second (the engine's cache holds 90), so keep moods to their beat.
     - Self-check: after `build_toon.py`, run `node scripts/check_acting.mjs projects/<slug>`. It asserts the acting
       helpers (the tremble 2.5-7 Hz and small, walkBob, recoil, hop, the mood's 48-frame `ft`, act).
   - **Body types and real motion: the rig.** The owner wants characters that move like the channel's: bouncing, some
     fat or with a big flabby body, bending knees and elbows, hands that really touch what they use (a vacuum must not
     run by itself), and proper jumps. `rick.js` has a second drawing path, opt-in, so older videos draw exactly as
     before.
     - `STYLE.rig = 1` above `CAST` turns it on for a whole cast; `o.build`, `o.fat` or any rig opt turns it on per card.
     - Builds (`o.build`): `std slim tall big` (the barrel) `belly` (a pot belly on long legs) `stout` (short and wide);
       `o.fat` 0-1 swells any build. Clothes stretch with the body. Give every cast a mix of builds.
     - Knees and elbows: `opts.stride` 0-1 (the walk cycle, two steps; take it from `T.gait(metres walked, scale,
       strideLen)` so the planted foot holds), `strideLen` (0.45 a shuffle, 1.5 a run), `crouch` 0-1, `lean` (degrees),
       `tuck` (feet up, in the air), `dangle` (a seated card's swinging shins), `armSwing`. An old `walk` maps to stride.
     - Hands on things: `opts.reachL` / `reachR` in card units. `T.toCard(card after T.act, worldPoint, camAt(f, sid).pos)`
       turns a 3D grip into them, so the hand rides a handle, a rope, a rim or a fuse as the camera sees it. Side-on,
       both arms reach from the middle of the body, elbows back. Keep the grip 0.25 m or more clear of the body, or
       the hand sits on the belly with the grip hidden behind it. The other card must be nearer the camera when a hand
       touches it.
     - Card moves (no new drawing): `T.idle(f, name, k)` breath and sway on every stander; `T.step(stride, k)` the
       waddle and footfall squash (1.5 for heavy builds); `T.settle(f, f0, dir)` the rock after a stop;
       `T.jump(f, f0, h)` wind-up, push, tucked air, landing (merge its `.pose` into opts; h 0.15-0.2 m keeps the head
       in a full shot); `T.pop` rises into the frame.
     - A walker faces the way it moves on screen, never a fixed `look`: a fixed look moonwalks when the camera sits on
       the other side.
     - Faces turn: under the rig, `look` turns the face into a 3/4 view (22 units at look +-1) and `crouch` / `lean`
       drop it toward the work, so a character looks at what it handles. `opts.faceX` / `faceY` override it (0, 0 = a
       front face). A `chin` or `mouth` hand follows the turned face.
     - Seated cards: the sit pose hangs the legs below the card's origin, so a seat draws with
       `translate(300, 975 - 168)` and a card 0.435 m below the seat (keep its own texture key). Drawn at 975, the legs
       drop through the seat. Put the card at the seat's edge nearest the camera, so the shins hang in front of it.
     - Keep the action in frame for its whole length: check the take-off and landing frames too. A camera that trucks
       past a standing character pushes it out at the edge.
     - Test bench: `examples/zz-motion/` (copy it to `projects/zz-motion/`, run build_toon.py, then the cast sheet shows
       every build and pose) and `node scripts/motion_strip.mjs projects/<slug> <spec.js in web/>`, which draws an
       action frame by frame (`examples/zz-motion/web/motion_spec.js`). Full worked stories with hands on props are the
       private twin stories in `research/twin/`.
     - Blender: cards are baked drawings, so the rig exports as is. `blender/web/export_page.js` and `scene.py`
       (`parts/f_drive.py`) also carry roll, squash and flip (not run yet).
   - **Picture changes (the moving dissolve):** story.js exports `XF` (frames) with `SHOTS`, and `camAt`, `dofAt`,
     `actorsAt`, `worldAt` and `fxAt` take an optional shot id (`sid`). The engine renders the last `XF` frames of a
     shot twice, with the next shot at the same frame, and mixes them; a shot with `xf: 0` cuts hard; a story without
     `XF` renders as before (checked byte-identical). Non-horror: `XF = 6` (owner rule 9). Horror's 3-6 frame crossfade
     can use the same per-shot `xf`.
   - Horror:
     - Mark `SCARE` (its frame), `HOLD` (its length) and `GLIMPSE` (where the entity hides) in the timeline
       (screen.md section 2). The camera keys follow owner rule 7.
     - Entity cards: `blob: false, shadow: false` when it floats.
     - `res: 2` (a sharper card for close-ups) is NOT memory-tested on a moving render. Don't use it until a test
       passes; use `res: 1`.
     - Make it see-through (`alpha` 0.85 or more) only when it is far: the ink pass skips set lines behind any card.
9. **Sets** (RULEBOOK 22b, 49, docs/08). **Default: three.js.**
   - **A. three.js (default):** build every set in real 3D geometry, with the engine's ink (or the soft look's
     light), depth-of-field and grade passes and the painted textures from `paint.js` (more painters in
     `examples/parol/web/npaint.js`).
     - Same bar as docs/08: real architecture, a textured ground with clutter, props in every corner, something alive,
       haze and depth of field, and story-driven light.
     - Only the characters are flat cards; every prop and FX is real geometry.
   - **B. Blender (the kit's route):** copy `blender/` into `projects/<slug>/blender/`. Put story.js and the built
     toon.js in its `web/`. Build the sets in its `parts/d_sets_example.py`, with the same `set` names and X offsets as
     story.js. Then, inside that folder: `node export.mjs data`, then `../../../.venv/Scripts/python.exe build.py`.
   - **C. The bx route (three.js sets, rendered in Blender on a GPU PC):** `examples/parol/bx/`. The page builds the
     scene as in A; `bx/export.mjs` (Edge) snapshots set, cards, lights and camera per frame range into a data folder,
     and `bx/render_bx.py` rebuilds and renders it with EEVEE, applying the engine's own grade.
     - Needs the export hook in main.js (`t.userData.key`, `prep`, `window.__X`; parol's main.js has it) and
       `web/xport.js`.
     - From the project: `node bx/export.mjs 0-400 bx/data_a` (one data folder per chunk), copy the project to the
       render PC, then there `blender -b --factory-startup -P render_bx.py -- data_a out_full` with `BX_SAMPLES=64`.
     - Measured on an RTX 3080: about 3.4 s a frame at 64 samples (2,150 frames in about 2 h).
     - Copy frames back with a tar stream (`ssh <host> "tar -cf - -C <dir> --exclude=*.exr ." | tar -xf - -C frames_bx`);
       `scp -r` of thousands of frames over Wi-Fi hung and failed.
   - **Horror set (three.js):** start from the sample night road (a balete with hanging roots, candles, lamp pools,
     fog), then change the place.
     - Copy `examples/zz-horror-look/web/{main.js,npaint.js,world.js}` into the new project's `web/`, and
       `tools/fonts/` into `web/fonts/`. That main.js imports `world.js` and `story.js`. A copy of the set is kept as
       `horror/horror_world.js`.
     - Lamp pools are real `THREE.SpotLight`s in world.js. The toon sets take their light; the cards stay unlit.
     - Start the light from `LIGHTS.horror` in `horror/horror_story_sample.js`. Keep `sunSize: 0` at night: the
       engine's sun halo (main.js sky shader) greys the whole night sky around a visible moon.
10. **Stills of EVERY shot** (RULEBOOK 43).
    - Pick one frame from the middle of each shot.
    - three.js (default): from the project folder, `node ../../tools/render.mjs stills "f1,f2,..."`.
    - Blender (option B): `blender -b -P scene.py -- --data data --out stills --frames f1,f2,...`.
    - Contact sheet: `tools/sheet.py <stills dir> sheet.jpg`. Look at it against `reference/ricks-study/` and
      `reference/celyxi/` when restored.
    - Check for: no empty, hat-only, cropped or over-zoomed frames; nothing through walls; faces pure white, except a
      mood beat (owner rule 8).
    - Horror:
      - Check the reveal ladder across the stills: glimpse, then partial, then the reveal.
      - Measure the night (mean luma, 2nd and 98th percentile) against owner rule 7's target. The floor (p2) is the
        fairest column, since white faces lift the mean.
11. **QA gate** (RULEBOOK 48): render a low-res moving preview of the WHOLE video, then
    `tools/study/qa_motion.py preview.mp4` until PASS.
    - Horror: add `--horror`. The never-frozen-camera rows stay gates; composition change, cuts, local motion and
      moving area become advisory, with horror targets: a new composition no more often than every 4 s, at most 3
      scare cuts.
12. **Mix** (RULEBOOK C, 50): real files from `SFX/` only. Music must be new each video (check and update
    `SFX/music_log.md`).
    - If nothing fits, find 3 free-licence options (Pixabay, Mixkit, Freesound CC) and add the chosen one with its
      licence.
    - Levels: music ~20 dB under the voice, ~8 SFX per 10 s at about -12 dB, master -14 LUFS, true peak -2 dBTP, end
      ~0.3 s after the last word.
    - Write `projects/<slug>/Claude/mix.wav`. `examples/parol/mix.py` is a reusable cue-table mixer for real files
      (frame, file, trim, max seconds), with self-check asserts. `kit/example/soldier/audio.py` synthesizes its
      sounds; we use real files.
    - Measure loudness in a separate ffmpeg run (ebur128). Never run loudnorm and the AAC encode in one ffmpeg run:
      that combination has hung ffmpeg.
    - Horror: screen.md section 4 replaces the light, playful music and the cartoon foley.
13. **Full render + finish.**
    - three.js (default): from `projects/<slug>/` (it renders `./web`), `RESUME=1 node ../../tools/render_pc.mjs frames 0-LAST`.
      Time a 30-frame run first and tell the owner the full render time.
    - Blender (option B): in the project's `blender/`, `blender -b -P scene.py -- --data data --out frames --frames 0-LAST --engine EEVEE --samples 16 --resume`.
      The bx route: step 9 C.
    - Then the ffmpeg finish (`examples/parol/finish.sh`: glow screen 0.4, `ass=captions.ass:fontsdir=../../tools/fonts`,
      the mix, x264 crf 18, AAC 192k), output to `projects/<slug>/Rendered/<slug>.mp4`.
    - Delete nothing: a re-render goes to a new frames folder.
14. **Deliver:** tick the RULEBOOK PRE-DELIVERY CHECKLIST line by line.
    - Horror: the checklist's QA line passes with `--horror`, and owner rule 7 replaces its look and motion lines.
    - Then copy the mp4 and the POST file to the pick-up folder.
15. **After upload:** add new corrections to `docs/05_LESSONS_AND_FEEDBACK.md` (RULEBOOK 46).
    - Stats go in a `docs/06_*.md`, which the kit names but does not ship; create it the first time.

## Status (what is checked, what is not)

- Changed in the kit by the owner's additions: `tools/tts.py` (two guards: refuses an existing output file, checks the
  output folder before the paid request), `tools/study/qa_motion.py` (`--horror`; without it the output is
  byte-identical), `characters/rick.js` (gloss, the rig), `characters/rick_ext.js` (moods, faces, hats, hairstyles,
  accessories, acting helpers), `engine/web/main_template.js` and `motion.js` (moving dissolve, steady holds),
  `blender/web/export_page.js` and `parts/f_drive.py` (roll, squash, flip), RULEBOOK 52-54 (light arc, hard cuts,
  face roles) and docs/01 line 57.
- Checked on the first PC (Windows, no GPU): the full three.js route end to end (voice, timing, captions, cast, world,
  stills, QA, mix, render at ~0.15 s a frame in Edge, finish); the Tagalog take.py + words.py route; the bx route on
  an RTX 3080 render PC (a full 72 s video); `check_acting.mjs`; a story without `XF` renders byte-identical.
- Not checked: `res: 2` cards on a moving render; the Blender rig carry (roll, squash, flip); the kit's own Blender
  route (option B) on a real story.
- Not approved by the owner yet: the mood colours, gloss, new hats and hair colours; the horror sample's look and
  night levels.
- This repo has not been installed and run on a second machine yet: expect the first run (above) to surface gaps.
