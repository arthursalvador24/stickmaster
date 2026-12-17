# Horror story guide

> Bundled with stickmaster from the owner's horror-story guide (2026-12-17 copy). "anithur" is the owner's other
> cartoon skill: where these pages cite its rules, the rule itself applies here. "ricksclips-style" is this skill's
> earlier name. The owner's original prompt (`owner-prompt.md`) is in the private research zip, not in this repo.


The owner's horror-writer prompt, adapted so every story and video skill can use it. Owner, 2026-12-07: "save this
as readme or maybe skill, so when i create a horror stories, it will need to check it for guide and also available for
my other skills and can adapt. Also check for what can be improve here."

- `owner-prompt.md` (private zip): the owner's prompt, word for word (first pasted 2026-11-22, again 2026-12-07). Where
  this file reads differently, the prompt is the owner's intent; this file only adds what the prompt lacked.
- `screen.md`: camera pacing, scares, the reveal ladder, sound and light. Read it before any shot plan.
- `entities.md`: how a ghost or monster looks, super scary. Read it before designing one.
- Lines marked † are Claude's improvements from the 2026-12-07 review, not the owner's words. The owner may strike any.

## How a calling skill uses this guide

1. Read this file before writing or reviewing a horror script. Read `screen.md` before the shot plan and `entities.md`
   before the entity's design sheet.
2. **The calling skill keeps:** the format and length, its locked art style, the voice pipeline, its approval stops,
   the language default, the page logo or opener.
   **This guide sets:** the story, hook, clues, twist, scare pacing and the entity's look.
3. The owner's standing rules hold here too:
   - ElevenLabs: the approved text only, once (CLAUDE.md).
   - No Daniel in horror (owner, 2026-12-09: "no need to introduce him as daniel in horror storry lets drop it, its
     only for dramas"). The first-person narrator has no name and no intro line; the hook leads straight into the story.
   - Every Tagalog line follows the filipino-voice skill.
   - Horror camera: long takes, hold and creep (`screen.md`).

## 1. Inputs and defaults (owner §1)

- Inputs: story idea; subgenre (psychological, supernatural, paranormal, urban legend, analog horror, creature,
  mystery, folklore); duration.
- Defaults:
  - first-person POV;
  - natural conversational Tagalog;
  - set in the Philippines;
  - very creepy, suspenseful and disturbing;
  - an unexpected, memorable ending tied to earlier events.
- When details are missing, decide them yourself instead of asking.
- † **Duration:** the owner's number when given; otherwise the calling skill's default (anithur 60-70 s, never under
  60 s for a pasted story; ricksclips-style 40-65 s). The prompt's "3-5 minutes" default fits a long film. A film over
  3:00 also gets Shorts parts cut at cliffhangers (anithur stage 9).

## 2. The hook: the first 3 seconds (owner §2)

- Start in medias res, inside the disturbing situation. Nothing comes first: no greeting, weather, biography or ghost
  trivia.
- The hook states the story's one central mystery, so the viewer asks: what happened, why, what happens next?
  A frightening moment unrelated to the mystery is not a hook.
- Good:
  - "Tatlong araw nang may natutulog sa tabi ko. Ang problema, mag-isa lang ako sa bahay."
  - "Nakita ko ang nanay ko sa kusina. Pero nasa kabaong siya noon."
  - "May tumatawag sa cellphone ko gamit ang sarili kong numero."
  - "Tuwing gabi, may isang taong nakatayo sa bubong namin. At kamukha niya ako."
  - "Akala ko daga lang ang nasa kisame. Hanggang may bumulong ng pangalan ko."
- Bad: "Noong unang panahon...", "May ikukuwento ako sa inyo.", "Sa isang madilim na gabi...", "Alam n'yo ba na
  maraming multo sa Pilipinas?"
- † **3 seconds is about 7 spoken words** (our Tagalog takes run about 140 words a minute). So:
  - the first clause must already be wrong;
  - the picture shows the disturbing situation from the first frame;
  - the sentence completes the mystery by about 6 s.
- No name and no intro line after the hook (owner, 2026-12-09): the Daniel intro is for dramas only.

## 3. One mystery, discovered (owner §3-4)

"Do not just show the horror. Make the audience discover it."

- One central question, which the ending answers. No unrelated supernatural events.
- Clues arrive gradually: enough to form theories, never enough to solve it early.
- The retention engine:
  - **curiosity gaps:** a question whose answer waits;
  - **escalating discoveries:** each more disturbing or significant than the last;
  - **information reversals:** the viewer must rethink what they believed;
  - **visual clues the viewer can spot before the narrator:** a shadow moving the wrong way, a missing reflection, an
    extra person in the background, a clock stuck at the same time, a photo that changes;
  - **false safety:** an escape, then the danger again in an unexpected way;
  - **a meaningful pattern** (three knocks, a call at 3:03 AM, a voice from another room, a door always open): set it
    early, change it at the critical moment.
- **A meaningful development every 15-25 s** in a 3-5 minute story. † In a Short, every 8-12 s (a 60 s Short holds 4-5).
- No forced cliffhangers or random jumpscares. Every development advances the plot, reveals a clue, deepens the danger
  or the bond.

## 4. The six parts (owner §5), † with timings that scale

| Part | Job | † share of the runtime | † 60 s Short |
|---|---|---|---|
| 1 Hook | the mystery, from inside the disturbing moment | first 3-10 % | 0-6 s |
| 2 Setup | who, where, someone they love; short, familiar, believable | to ~15 % | 6-12 s |
| 3 Conflict | something that should not exist; a logical explanation fails | to ~30 % | 12-20 s |
| 4 Escalation | at least 3 developments; the rule or pattern; a major revelation near the middle | to ~75 % | 20-45 s |
| 5 Climax | face to face with the horror: a choice, a cost or the truth; it pays off the clues | to ~90 % | 45-54 s |
| 6 Ending | a realization, twist or callback that makes line 1 worse; not over-explained | the rest | 54-60 s |

† At most 3 beats after the climax (anithur's curvecheck "look" rule).

## 5. Stakes (owner §6)

- Give the protagonist:
  - someone they love;
  - something they fear losing;
  - a reason to stay;
  - a personal link to the mystery.
- No stupid choices to force the horror: every decision makes sense from what they know. A mistake has a reason the
  viewer understands.

## 6. Filipino horror (owner §7)

- Written in Filipino from the first line, never translated (filipino-voice §0).
- **Places:** provincial and ancestral houses, barangay streets, jeepneys and UV Express vans, sari-sari stores,
  boarding houses, hospitals, cemeteries, markets, schools, rural highways, family gatherings, wakes.
- **Beings:** aswang, manananggal, kapre, engkanto, white lady, multo, duwende, doppelgangers, unidentified entities,
  haunted objects, unexplained family traditions.
- Never present an invented superstition as a real Filipino belief. Original fiction may invent rules, plainly as
  fiction.
- † A traditional creature keeps its traditional traits. Check the regional variant before writing it (`entities.md`).
- † Call it a true story only when it is. A follower's submission is told as theirs and credited in the POST file, as
  in earlier runs.

## 7. Make it feel real (owner §8)

- **Sound:** nails on wood, heavy breathing, footsteps stopping outside the door, teeth clicking, whispers from an
  empty room, a phone buzzing in silence.
- **Body:** freezing skin, unnatural breathing, a presence too close, something touching the hair, the bed sinking
  beside them.
- **Wrong behaviour:** a smile that doesn't reach the eyes, a walk that moves wrong, a head turning too far, a familiar
  voice with unfamiliar words, a reflection moving on its own.
- Not blood, gore and screaming: psychological discomfort works better.
- † Every sensory line must be something the picture or the sound can carry:
  - a sound becomes a planned SFX cue;
  - a sensation becomes a visible action (the mattress dent creeping toward him);
  - wrong behaviour becomes the entity's animation (`entities.md`).

## 8. The twist (owner §9)

| Twist | What it is |
|---|---|
| identity | the monster is someone they know |
| protection | the entity was protecting them |
| time | it already happened, and they are repeating it |
| reality | they were wrong about where they were or who was with them |
| replacement | someone already took their place |
| callback | an opening detail returns with a new meaning |

- Use a twist only when it belongs. Plant at least two subtle clues before it.
- It should surprise on the first viewing and satisfy on the second.
- † Keep a **clue ledger** in the script sheet: each clue, the line or shot that plants it, the line that pays it off.
- † In a Short, the last line or image can lead back into line 1, so the replay rewards the viewer.

## 9. Narration (owner §10)

- The clean Tagalog narration is the master script.
- Natural everyday Filipino, first person.
- Vary sentence length: slower in mysterious discoveries, shorter in panic.
- Natural transitions. No exposition, no repeated descriptions. The picture says what the narrator doesn't need to.
- Real Filipino dialogue.
- The voice is a person telling a frightening experience, not a newscaster or a movie trailer.
- † "Short, complete sentences" means complete, not choppy:
  - calm passages keep filipino-voice's flow (`flowcheck.py --kind fiction`: about 7-11.5 words a sentence, joined by
    tapos, pero, kaya, kasi);
  - only panic runs short;
  - the owner has rejected caption-like fragments before (filipino-voice §0).

## 10. Length and cost (owner §11)

- **Planning guide** (conversational Tagalog), estimates only, not guaranteed runtimes:

  | Length | Words |
  |---|---|
  | 1 min | 120-150 |
  | 2 min | 240-300 |
  | 3 min | 360-450 |
  | 4 min | 480-600 |
  | 5 min | 600-750 |

- Never filler. A naturally short story stays short.
- † **Measured on our Tagalog ElevenLabs takes:**
  - ukay (Kuya Manny): 155 words in 66.2 s, about 140 words a minute, 14.6 characters a second;
  - balete (Mark): 2,396 characters in 175.6 s, about 13.6 characters a second.

  Plan a horror script at about 130 words a minute, because it has pauses.
- † **Cost:** about 6.2 characters a word; eleven_v4 bills about 0.4 credit a character.
  - 60 s ≈ 840 characters ≈ 340 credits;
  - 3 minutes ≈ 1,000 credits (balete used 958).

  Quote it at the calling skill's approval stop.

## 11. For the animation (owner §12)

- Write scenes the animation can show:
  - strong silhouettes and recognisable objects;
  - clear actions;
  - suspenseful angles;
  - clues in the background;
  - continuity between shots.
- Never lean on abstractions that are hard to picture.
- † The calling skill's locked style decides the look:
  - ricksclips-style: bean-head cards in an inked 3D world;
  - anithur: 2.5D cards in a toon world.

  The prompt's list (rounded characters, thin limbs, bold outlines, flat colourful places, atmospheric light,
  controlled shadows) is the aim, not a style to swap in.
- Camera, scares, sound and light: `screen.md`. The entity: `entities.md`.

## 12. Quality control (owner §13)

- **Hook:** interesting at once? States the real mystery? Catches in 3 s?
- **Story:** one clear mystery? Every scene contributes? Real stakes? The danger rising?
- **Retention:** developments throughout? Clues spread naturally? A strong midpoint? A reason to keep watching?
- **Horror:** a distinctive threat? More than a jumpscare? Unsettling sensory detail? A climax that delivers?
- **Twist:** two or more earlier clues? Makes sense? Changes what came before? A memorable last line?
- **Filipino:** natural Tagalog? Believable characters? An authentic setting? Invented beliefs clearly fiction?
- † **Measured:**
  - `flowcheck.py --kind fiction` (filipino-voice);
  - the story-curve shape check, where the calling skill uses it;
  - two or more clues in the ledger before the twist;
  - every scare tied to the mystery;
  - every HOLD and SCARE beat marked in the shot plan (`screen.md`).

If it fails anything important, revise before showing it.

## 13. What to hand the owner (owner §14)

1. Three titles, the strongest marked (pick). † No title gives the twist away.
2. The concept in one sentence.
3. The hook and the retention strategy.
4. Duration and word count; † characters and credit cost.
5. Characters, with voice directions.
6. Locations.
7. A six-part shot plan; † with the HOLD and SCARE beats (`screen.md`) and the clue ledger.
8. The clean Tagalog narration.
9. ElevenLabs narration with emotion tags, only when asked; † and only tags the chosen model accepts (ukay and
   sinaing on eleven_v4 used none).
10. Character and scene continuity rules.
11. The exact hook and final line.
12. The self-check results.

- No images, video or audio unless asked.
- Never mark the script approved; wait for the owner's OK.
- † Inside a video skill, this is that skill's script stop, in its format (anithur's SCRIPT.md, ricksclips-style's
  STOP 1).

## Final directive (owner)

Create a horror story that begins with something impossible, makes the audience care about the person experiencing
it, slowly reveals something terrifying, and ends with a revelation that makes the opening even more disturbing.
"The viewer should not keep watching because we told them to. They should keep watching because they need to know
what happens next."
