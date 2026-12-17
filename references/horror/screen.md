# Horror on screen: pacing, scares, sound, light

> Bundled with stickmaster from the owner's horror-story guide (2026-12-17 copy). "anithur" is the owner's other
> cartoon skill: where these pages cite its rules, the rule itself applies here. "ricksclips-style" is this skill's
> earlier name. The owner's original prompt (`owner-prompt.md`) is in the private research zip, not in this repo.

For every video skill that makes a horror short. Each skill's own engine and numbers still apply where this file is
silent. Lines marked † are Claude's starting values (2026-12-07), not measured on a horror render yet; tune them per
video and log what worked in the skill's lessons file.

## 1. Camera pacing (the owner's rules)

- Owner, 2026-12-05 (anithur): "i dont want the type that it changes camera angle every few sec, specially on horror
  type animations, it removes the suspense on the story."
- Owner, 2026-12-07 (for ricksclips-style, horror type): "copy the pacing of my skills anithur, not too fast, only on
  important or suspense moments or jumpscares."

The rules, as in anithur's director brief (rule 4):

- **Long takes.** One slow, motivated move carries each beat: a straight creep in, a follow as someone walks, a pan or
  crane to a new view.
  - Its speed peaks about 40 % of the way in: a soft start and a longer settle.
  - Curved moves go through via-points (a spline), never a corner.
- **Steady on a character.** Owner, 2026-12-08, on baguio: "can you make the camera steady when just focusing on a
  character, it looks dizzying when its going round and round. Its fine when moving like walking or changing camera
  view." Then "use steady camera on the next video", "apply it in horror".
  - While the camera rests on a character (talking, listening, reacting, staring), it holds still or pushes in slowly
    in a straight line.
  - What a hold must not have:
    - an orbit or arc around the person;
    - a circling or drifting aim (a "float");
    - handheld sway or roll.
  - Walks, follows, pans and moves to a new view keep their motion, with handheld if the skill uses it.
  - A scare's snap-in and an impact shake are moves, not holds.
  - Working code: the ricksclips kit's `engine/web/motion.js` (`STEADY`, `holdW`, `CREEP`). It is proved in
    `projects/baguio` (sample `Videos\cartoons\baguio\Steady_Camera_Sample.mp4`).
- **The angle changes only** at a jump in place or time (a 3-6 frame crossfade) or at a scare cut the script asks
  for.
  - Never a new angle every few seconds.
  - Never a new subject on every word.
- **Hold and creep.** In horror the dread builds inside one take. Even a hold creeps: no frozen camera for 4 frames or
  more.
  - The creep is a slow straight push-in (about 0.5 % of the frame a second).
  - The picture stays alive through the characters and the world: blinks, breathing, lips, hair, fog, a flicker.
  - A "never frozen" or dead-frame motion check is never passed with an orbit or a float on a hold. Add life to the
    characters instead.
- **Fast is only for the moments that matter:**
  - the hook's jolt;
  - the midpoint reveal;
  - the jumpscare or jumpscares;
  - the final sting.

  A quick reveal move takes 18-40 frames. Every other move spans its whole beat.
- **Inside a take, life goes on:** breathing, hair and cloth, fog drift, a flickering bulb, insects round a lamp, rain.
  It is the picture that stays patient, not the world.

## 2. The scare †

1. **Build:**
   - 2-4 s of slow creep toward where the thing will be (a doorway, the dark behind the narrator, a window);
   - the sound thins to room tone or silence for the last 0.5-1.5 s.
2. **Hit:**
   - a hard cut or a 4-8 frame snap-in to the entity;
   - it lands on the stinger's frame: picture and sound together, and on the word if the narration has one.
   - **Every jumpscare gets a loud sound and a camera shake.** Owner, 2026-12-08: "also whenever there is a jumpscare,
     add a loud sound, shake the camera to scare teh viewers".
     - **Loud:** the stinger (a slam, a scream, a hit) is the loudest moment of its scene.
       - It hits 3-6 LU above the narration's loudest word nearby. Measure the momentary loudness with ebur128.
       - The quiet before it makes it jump.
       - It is limited only by the true-peak ceiling: -2 dBTP, measured on the final AAC file. A saturated hit can
         overshoot after AAC (baguio's slam hit +0.6). The fix is a narrow dip on the overshoot and AAC at 320k, not a
         quieter stinger.
     - **Shake:** it starts on the hit frame, is strongest on frames 1-3, and decays to nothing in 8-12 frames
       (about 0.3-0.4 s).
       - The shake moves the picture about 2-4 % of the frame width, plus 1-3° of roll, flipping direction every frame
         or two.
       - It is a move, so the steady-hold rule doesn't stop it.
       - In the ricksclips kit, use `camFromKeys` kicks `{ f, a, n }` with `a` about 0.06-0.1 and `n` 10 († baguio's slam used
         0.03 and reads small). In anithur, use its impact shake (sign flip every frame, about 7 frames), made
         stronger for a jumpscare.
     - The thing itself still lands on the same frame: picture, sound and shake together.
3. **Hold** on the entity for 0.5-1.2 s: long enough to see the face, too short to study it.
4. **Release:** cut to the narrator's reaction or to black. When the light comes back, the space is empty.
5. **How many:**
   - 1-3 scares in a Short, with the biggest at the climax;
   - every scare belongs to the central mystery (owner: a scare unrelated to the mystery is not a hook);
   - no fake-out scares (the cat) unless the fake-out is itself a clue.
6. **Mark them in the shot plan:** `SCARE` (with its frame), `HOLD` (a silent beat, with its length) and `GLIMPSE`
   (where the entity hides in a shot, for the viewer to spot).

## 3. The reveal ladder †

Show less, for longer: glimpse, then partial, then reveal, then gone.

1. **Glimpse:**
   - far, in shadow or fog, with its back turned or half hidden;
   - easy to miss: the viewer may spot it before the narrator does (a visual clue).
2. **Partial:**
   - closer: in a doorway, behind a tree, at the edge of a light;
   - never fully lit, the face hidden by hair or shadow.
3. **Reveal:**
   - the face, at the climax or the jumpscare;
   - under a hard, unnatural light: under-light, a flashlight, lightning.
4. **Gone:** the light comes back and the space is empty, or the false-safety sting.

Don't show the full face before the climax.

## 4. Sound †

- **Ambience bed, always:** room tone, crickets, rain, a ticking clock, an electric fan.
- **The pattern sound is the motif.** Three knocks, the 3:03 ring: the same file each time, and changed only when the
  story changes the pattern.
- **Music:**
  - a low drone or pad with no melody under the dread;
  - a cue change at the midpoint reveal;
  - silence before each scare.
- **Stingers:**
  - a stinger on each scare frame;
  - the loudest hit of the video at the climax scare;
  - the final sting gets a stinger or a cut to dead silence.
- **SFX are sparse and motivated:** footsteps, a creak, breathing, scratching, cloth, a door. No cartoon foley, and no
  whooshes on slow moves.
- **The voice:** close and quiet. No music under whispered lines.
- **Loudness:** the skill's own master target (-14 LUFS) still holds. Horror gets its punch from the quiet parts
  before the hits, and from loud jumpscare hits.
  - Owner, 2026-12-08: every jumpscare gets "a loud sound". Section 2 has the numbers: 3-6 LU above the nearby voice,
    -2 dBTP on the final AAC.
  - Other SFX stay under the voice.

## 5. Light and look †

- **Night stays readable.**
  - anithur measured a good reference night at bright 27, floor 7, top 78 (`lookmeasure.py`).
  - Its sawi night measured 11 / 0.7 and was far too dark.
  - Lift with coloured fill light or a floor under dark colours, never by raising the grade's black point.
- **Three kinds of light:**
  - one cold base (moonlight blue or teal);
  - one warm practical as the key (a candle, a sari-sari store bulb, a flashlight, a phone screen);
  - the entity's own wrong light (a sick green-white, a cold white), or none at all.
- **Fog or haze in the distance** gives a glimpse somewhere to hide. The dark places where something could be are the
  frame's real subject.
- **Flicker is a tool:** a failing bulb or a lightning flash shows the thing, then takes it away.
- **A moon in frame keeps a tight glow.** A daylight-sized sun halo in a night sky greys the whole frame around it.
  Found in the ricksclips engine, 2026-12-07; there, the disc stays off.
- **Fewer colours than a comedy short:** 2-3 hue families, not 4 or more.

## 6. Composition †

- **Leave room:** empty space behind the narrator makes the viewer search it.
- **Frames inside the frame:** doorways, windows, mirrors, the gap under a bed or a cabinet. That is where the entity
  appears.
- **Angles:**
  - a low angle for threat, a high angle for helplessness;
  - a slow Dutch tilt for wrongness, never a comedy short's decorative roll;
  - handheld wobble only in a POV shot (the narrator's phone).
- **Close-ups:**
  - the narrator's eyes and the thing they are looking at;
  - a slow push to an extreme close-up is allowed as the dread peaks.
