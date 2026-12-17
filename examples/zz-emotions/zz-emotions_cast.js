// zz-emotions: the look sample for the owner's emotion colours, new faces and acting (2026-12-08). Not a video.
// One column per state (cast_sheet.mjs `states`). The colours only appear when a story passes opts.mood: build it
// with T.mood(name, k, frame). Rows 1-2: every mood at full strength; row 3: anger rising (red climbs, then burns
// hot from 0.6); row 4: the new faces on their own, still white.

export const CAST = {
  male: { o: { outfit: 'hoodie', top: '#3a5f8a', pants: '#2a2730', hair: '#1e1714' }, opts: { L: 'hang', R: 'hang' },
    states: [{ mood: 'anger', moodK: 1, ft: 6 }, { mood: 'furious', moodK: 1, ft: 6 }, { mood: 'fear', moodK: 1, ft: 6 }, { mood: 'disgust', moodK: 1, ft: 6 },
      { mood: 'shy', moodK: 1, ft: 6 }, { mood: 'love', moodK: 1, ft: 6 }, { mood: 'sad', moodK: 1, ft: 6 },
      { mood: 'embarrassed', moodK: 1, ft: 6 }, { mood: 'surprise', moodK: 1, ft: 6 }, { mood: 'cold', moodK: 1, ft: 6 }] },
  female: { o: { outfit: 'dress', top: '#e2577a', hairStyle: 'ponytail', hair: '#2b1d16', acc: 'clip' }, opts: { L: 'hang', R: 'hang' },
    states: [{ mood: 'anger', moodK: 1, ft: 6 }, { mood: 'furious', moodK: 1, ft: 6 }, { mood: 'fear', moodK: 1, ft: 6 }, { mood: 'disgust', moodK: 1, ft: 6 },
      { mood: 'shy', moodK: 1, ft: 6 }, { mood: 'love', moodK: 1, ft: 6 }, { mood: 'sad', moodK: 1, ft: 6 },
      { mood: 'embarrassed', moodK: 1, ft: 6 }, { mood: 'surprise', moodK: 1, ft: 6 }, { mood: 'cold', moodK: 1, ft: 6 }] },
  anger_rising: { o: { outfit: 'hoodie', top: '#3a5f8a', pants: '#2a2730', hair: '#1e1714' }, opts: { L: 'hang', R: 'hang' },
    states: [{ label: 'calm' }, { mood: 'anger', moodK: 0.2, ft: 6, label: '0.2' }, { mood: 'anger', moodK: 0.4, ft: 6, label: '0.4' },
      { mood: 'anger', moodK: 0.6, ft: 6, label: '0.6' }, { mood: 'anger', moodK: 0.8, ft: 6, label: '0.8 hot' },
      { mood: 'anger', moodK: 1, ft: 6, label: '1.0 burning' }] },
  checks: { o: { outfit: 'hoodie', top: '#3a5f8a', pants: '#2a2730', hair: '#1e1714' }, opts: { L: 'hang', R: 'hang' },
    states: [{ o: { gloss: false }, label: 'flat (old)' }, { label: 'glossy (new)' }, { o: { gloss: false }, mood: 'anger', moodK: 1, ft: 6, label: 'anger flat' },
      { mood: 'anger', moodK: 1, ft: 6, blink: 1, label: 'anger+blink' }, { mood: 'fear', moodK: 1, ft: 6, talk: 1, label: 'fear+talk' },
      { mood: 'sad', moodK: 1, ft: 6, expr: 'cry', blink: 1, label: 'cry+blink' }, { mood: 'furious', moodK: 1, ft: 6, blink: 1, label: 'furious+blink' },
      { mood: 'love', moodK: 1, ft: 6, talk: 0.8, label: 'love+talk' }] },
  new_faces: { o: { outfit: 'tee', top: '#f2b733', pants: '#3b5b9a', hairStyle: 'spiky', hair: '#2b1d16' }, opts: { L: 'hang', R: 'hang' },
    states: [{ expr: 'rage' }, { expr: 'panic' }, { expr: 'blank' }, { expr: 'scared' }, { expr: 'disgust' },
      { expr: 'sad' }, { expr: 'cry' }, { expr: 'shy' }, { expr: 'love' }, { expr: 'cold' }, { expr: 'furious' }] },
};
