// "The Muffin Man" (traditional English nursery song, written down c. 1820).
// In G (D4 to B4). Five phrases: "Do you know the muffin man, / the muffin
// man, / the muffin man? / Do you know the muffin man / who lives on Drury
// Lane?" The opening "Oh" pickup is left out so each verse starts on the beat.
addTune('muffin-man', {
  name: { en: 'The Muffin Man', es: 'The Muffin Man (canción tradicional inglesa)' },
  bpm: 116, beatsPerBar: 4,
  lines: [
    { notes: [[62, 1.5], [67, 0.5], [67, 1], [69, 1], [71, 1.5], [67, 0.5], [67, 1]], chords: [['G', 4], ['G', 3]] }, // Do you know the muffin man,
    { notes: [[66, 1], [69, 1.5], [69, 0.5], [66, 1]], chords: [['G', 1], ['D7', 3]] },                                // the muffin man,
    { notes: [[62, 1], [67, 1.5], [67, 0.5], [67, 2]], chords: [['D7', 1], ['G', 4]] },                                // the muffin man?
    { notes: [[62, 1.5], [67, 0.5], [67, 1], [69, 1], [71, 1.5], [67, 0.5], [67, 1]], chords: [['G', 4], ['G', 3]] }, // Do you know the muffin man
    { notes: [[66, 1], [69, 1.5], [69, 0.5], [62, 1], [62, 1], [67, 4]], chords: [['G', 1], ['D7', 4], ['G', 4]] },   // who lives on Drury Lane?
  ],
  intro: [3, 4],
  outro: [3, 4],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'peer-pressure-safety',
  tune: 'muffin-man',
  v: 1,
  title: { en: 'No, Thank You!', es: '¡No, gracias!' },
  hook: { en: 'Friends can ask. I can still say no. I make my own choice.', es: 'Mis amigos pueden pedirme algo. Yo puedo decir que no. Yo decido por mí.' },
  verses: [
    {
      pics: ['pp-wall', null, null, 'pp-no-thanks', 'pp-choice'],
      en: ['Friends say, “Climb up on the wall!”', '“Up on the wall!”', '“Up on the wall!”', '“No, thank you, I don’t want to!”', 'I can make my own choice.'],
      es: ['Di|cen: “¡Sú|be|te_al mu|ro!”', '“¡Sú|be|te ya!”', '“¡Sú|be|te ya!”', '“No, gra|cias, no quie|ro, no.”', 'Yo de|ci|do por mí.'],
    },
    {
      pics: ['pp-toy', null, null, 'pp-no-thanks', 'pp-choice'],
      en: ['Friends say, “Let’s go grab that toy!”', '“Go grab that toy!”', '“Go grab that toy!”', '“No, thank you, I don’t want to!”', 'I can make my own choice.'],
      es: ['Di|cen: “¡Quí|ta|se|lo ya!”', '“¡Quí|ta|se|lo!”', '“¡Quí|ta|se|lo!”', '“No, gra|cias, no quie|ro, no.”', 'Yo de|ci|do por mí.'],
    },
    {
      pics: ['pp-once', null, null, 'pp-no-thanks', 'pp-choice'],
      en: ['Friends say, “Come on, just this once!”', '“Just this one time!”', '“Come on, come on!”', '“No, thank you, I don’t want to!”', 'I can make my own choice.'],
      es: ['Di|cen: “Só|lo u|na vez.”', '“¡Só|lo u|na!”', '“¡Va|mos, ven, ven!”', '“No, gra|cias, no quie|ro, no.”', 'Yo de|ci|do por mí.'],
    },
    {
      pics: ['pp-real-friends', 'pp-not-today', 'pp-play', 'pp-no-thanks', 'hero-cheer'],
      en: ['Real friends lis|ten when I say,', '“No, not to|day!”', '“Play some|thing else!”', '“No, thank you, I don’t want to!”', 'I can make my own choice.'],
      es: ['Los a|mi|gos me_es|cu|chan:', '“Hoy no, gra|cias.”', '“¡O|tro jue|go!”', '“No, gra|cias, no quie|ro, no.”', 'Yo de|ci|do por mí.'],
    },
  ],
});
