/* ==========================================================================
   Safety Superheroes — Hero Jukebox: tune library
   Every song in the jukebox puts NEW safety words to a tune kids already
   know. A familiar melody frees the learner to focus on the words, and
   singing the same short lines again and again is the repetition that
   makes a skill stick.

   ONLY public-domain melodies go here: traditional tunes, or anything
   first published before 1929. (Not "Wheels on the Bus", "Happy Birthday",
   "Baby Shark" or anything else that's still under copyright.)

   Format (shared by js/song-core.js in the browser and the audio builder in
   tools/songs/build-songs.js):
     bpm          default tempo (a song can override it)
     beatsPerBar  4 for now
     lines[]      one sung phrase each:
                    notes:  [[midi, beats], ...]   (60 = middle C)
                    chords: [[symbol, beats], ...] (must add up to the line)
     intro/outro  which lines the band plays before the singing starts and
                  after it ends (the glockenspiel carries the tune there)
     gapBeats     a short breath between verses (the band keeps going)
     rows         how many lines show together on screen
   ========================================================================== */

const SONG_TUNES = {
  // "Frère Jacques" / "Are You Sleeping?" / "Martinillo" (traditional,
  // 18th-century France). In F major so it sits in a child's singing range
  // (C4 to D5). Every line is sung twice, which suits this audience.
  'frere-jacques': {
    name: { en: 'Frère Jacques (Are You Sleeping?)', es: 'Martinillo (Frère Jacques)' },
    bpm: 96, beatsPerBar: 4,
    lines: [
      { notes: [[65, 1], [67, 1], [69, 1], [65, 1]], chords: [['F', 4]] },
      { notes: [[65, 1], [67, 1], [69, 1], [65, 1]], chords: [['Dm', 4]] },
      { notes: [[69, 1], [70, 1], [72, 2]], chords: [['F', 2], ['C', 2]] },
      { notes: [[69, 1], [70, 1], [72, 2]], chords: [['Gm', 2], ['C', 2]] },
      { notes: [[72, 0.5], [74, 0.5], [72, 0.5], [70, 0.5], [69, 1], [65, 1]], chords: [['C7', 2], ['F', 2]] },
      { notes: [[72, 0.5], [74, 0.5], [72, 0.5], [70, 0.5], [69, 1], [65, 1]], chords: [['C7', 2], ['F', 2]] },
      { notes: [[65, 1], [60, 1], [65, 2]], chords: [['F', 1], ['C', 1], ['F', 2]] },
      { notes: [[65, 1], [60, 1], [65, 2]], chords: [['F', 1], ['C', 1], ['F', 2]] },
    ],
    intro: [6, 7],
    outro: [6, 7],
    gapBeats: 4,
    rows: 2,
  },
};

// Chord symbols the tunes use: root (MIDI pitch class, 0 = C) + intervals.
const SONG_CHORDS = {
  C: [0, [0, 4, 7]], C7: [0, [0, 4, 7, 10]], Dm: [2, [0, 3, 7]], D: [2, [0, 4, 7]], D7: [2, [0, 4, 7, 10]],
  Em: [4, [0, 3, 7]], E: [4, [0, 4, 7]], E7: [4, [0, 4, 7, 10]], F: [5, [0, 4, 7]], F7: [5, [0, 4, 7, 10]],
  G: [7, [0, 4, 7]], G7: [7, [0, 4, 7, 10]], Gm: [7, [0, 3, 7]], A: [9, [0, 4, 7]], A7: [9, [0, 4, 7, 10]],
  Am: [9, [0, 3, 7]], Bb: [10, [0, 4, 7]], Bb7: [10, [0, 4, 7, 10]], Bdim: [11, [0, 3, 6]],
};
