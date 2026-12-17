# How the ghost or monster looks: super scary

> Bundled with stickmaster from the owner's horror-story guide (2026-12-17 copy). "anithur" is the owner's other
> cartoon skill: where these pages cite its rules, the rule itself applies here. "ricksclips-style" is this skill's
> earlier name. The owner's original prompt (`owner-prompt.md`) is in the private research zip, not in this repo.

Owner, 2026-12-07: "Also to make sure to make the ghost or monsters looking super scary". These rules are Claude's
first version from that request; the owner's verdict on the first sample (below) is the check.

1. **Break the cast's style on purpose.**
   - Keep the skill's ink line, so the entity belongs to the world, but never the cast's cute face.
   - The living cast keeps its locked look: ricksclips-style's white bean heads with dot eyes; anithur's balete eyes.
   - The entity never gets the cast's head shape, brows or dot eyes.
2. **Wrong proportions, not gore.**
   - Taller than the cast (1.3-1.6 times their height) and thinner.
   - A neck or arms too long; fingers too long, or with too many joints; a head too small for the body.
   - Proportion scares more than detail.
3. **The face.**
   - Hidden until the reveal: hair over it, shadow, a cloth.
   - At the reveal:
     - hollow dark sockets with a tiny pale pinpoint, or blank eyes with no pupil;
     - no brows;
     - a mouth too long, or a dark slit that opens too far;
     - skin of the wrong tint (grey-green, blue-grey), with cracks or veins at most;
     - dark streaks under the eyes, never blood.
4. **A colour that doesn't belong.**
   - Desaturated grey-white or grey-green against the cast's warm colours.
   - Tinted by the scene's cold light, never the cast's clean white.
5. **Posture.**
   - The head tilted too far; the shoulders uneven; the arms hanging dead straight.
   - The feet off the ground, or turned the wrong way.
   - Perfectly still while the world moves.
6. **Motion.**
   - Still, then wrong: a head turn too fast, a jerk of a few frames, a crawl, a step that skips frames.
   - These happen only on the beat the script marks.
   - The only idle motion is hair and cloth drifting slowly, as if under water.
7. **Texture.** Wet hair, a stained or torn hem, dirt, bare feet. Nothing sparkly or cute.
8. **Lit differently.**
   - The entity takes the scene's light (under-light, a cold rim, deep shadow), unlike the cast.
   - In a glimpse it may be partly see-through.
   - At the reveal it is solid and sharp: a see-through ghost looks weak in the scare frame.
   - A floating entity casts no contact shadow.
9. **Folklore creatures keep their traditional traits** (check the regional variant):
   - white lady: long black hair, a long white dress, a roadside or an old tree (Balete Drive);
   - manananggal: the upper body flies on bat-like wings, the lower half left standing;
   - kapre: a dark giant in a big tree, smoking;
   - aswang: varies by region (shape-shifter, flesh-eater).

   An invented entity gets one memorable wrong feature: a head always tilted ninety degrees, a smile that never moves,
   a face with nothing on it, a mouth where the eyes should be.
10. **Never a copy** of a film or game monster: no well girl, no man in a black suit with no face, no clown.
    Folklore's long hair and white dress are fine.

## Samples

- 2026-12-07, ricksclips-style: the white lady.
  - Drawing: `horror/horror_cast.js`, `whiteLady(g, { state, t, float, tilt })`.
    Its states:
    - `glimpse`: hair only;
    - `stand`: face hidden;
    - `reveal`: one hollow eye through the hair;
    - `scare`: both sockets, the open black mouth, wet strands, the reaching hand.
  - Sheet: `projects/zz-horror-look/cast_sheet.png` (on the owner's first PC; not in this repo).
  - In 3D on a night road with a balete, in the same project's `stills3\`:
    - `f0000.jpg`: the glimpse, far down the road;
    - `f0001.jpg`: behind the narrator;
    - `f0002.jpg`: the scare.

    The contact sheet is `stills_sheet.jpg`.
  - Not approved yet: the owner's verdict decides whether these rules hold.
