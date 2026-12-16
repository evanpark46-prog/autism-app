// "Skip to My Lou" (traditional American play-party song, 1840s). In G major
// (F#4 to D5). One tune line per sung phrase:
// Lou, Lou, / skip to my Lou, / Lou, Lou, / skip to my Lou,
// Lou, Lou, / skip to my Lou, / skip to my Lou, my / darling.
addTune('skip-to-my-lou', {
  name: { en: 'Skip to My Lou', es: 'Skip to My Lou (canción tradicional)' },
  bpm: 120, beatsPerBar: 4,
  lines: [
    { notes: [[71, 2], [67, 2]], chords: [['G', 4]] },
    { notes: [[71, 1], [71, 0.5], [71, 0.5], [74, 2]], chords: [['G', 4]] },
    { notes: [[69, 2], [66, 2]], chords: [['D7', 4]] },
    { notes: [[69, 1], [69, 0.5], [69, 0.5], [72, 2]], chords: [['D7', 4]] },
    { notes: [[71, 2], [67, 2]], chords: [['G', 4]] },
    { notes: [[71, 1], [71, 0.5], [71, 0.5], [74, 2]], chords: [['G', 4]] },
    { notes: [[69, 1], [69, 0.5], [71, 0.5], [69, 1], [66, 1]], chords: [['D7', 4]] },
    { notes: [[67, 2], [67, 2]], chords: [['G', 4]] },
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'bullying-safety',
  tune: 'skip-to-my-lou',
  v: 1,
  title: { en: 'Stop! I Don’t Like That!', es: '¡Basta! No me gusta' },
  hook: { en: 'Say STOP. Walk away. Tell a grown-up.', es: 'Di ¡BASTA! Aléjate. Avísale a un adulto.' },
  verses: [
    {
      pics: ['bully-names', null, 'bully-laugh', null, 'bully-stop', 'bully-dont-like', 'bully-walk-away', 'bully-tell'],
      en: ['Mean names!', 'Call|ing me names!', 'Ha, ha!', 'Laugh|ing at me.',
        'Stop! Stop!', 'I don’t like that!', 'I will walk a|way', 'and tell!'],
      es: ['¡Ay, no!', '¡Nom|bres fe|os!', '¡Ja, ja!', '¡Bur|las y más!',
        '¡Bas|ta!', '¡No me gus|ta!', 'Me|jor me_a|le|jo', '¡y_a|vi+|so!'],
    },
    {
      pics: ['bully-poke', null, 'bully-push', null, 'bully-stop', 'bully-dont-like', 'bully-walk-away', 'bully-tell'],
      en: ['Poke! Poke!', 'Pok|ing in line.', 'Push! Push!', 'Push|ing me, too.',
        'Stop! Stop!', 'I don’t like that!', 'I will walk a|way', 'and tell!'],
      es: ['¡Ay! ¡Ay!', 'Me pi|ca_a mí.', '¡Ay! ¡Ay!', 'Me_em|pu|ja_a mí.',
        '¡Bas|ta!', '¡No me gus|ta!', 'Me|jor me_a|le|jo', '¡y_a|vi+|so!'],
    },
    {
      pics: ['bully-every-day', null, 'bully-tell', null, 'bully-stop', 'bully-dont-like', 'bully-walk-away', 'bully-tell'],
      en: ['Mean, mean,', 'ev|er|y day!', 'Teach|er,', 'I need your help!',
        'Stop! Stop!', 'I don’t like that!', 'I will walk a|way', 'and tell!'],
      es: ['¡Siem|pre!', '¡Ca|da dí|a!', 'Pro|fe,', '¿me_a|yu|da, sí?',
        '¡Bas|ta!', '¡No me gus|ta!', 'Me|jor me_a|le|jo', '¡y_a|vi+|so!'],
    },
    {
      pics: ['bully-not-my-fault', null, 'hero-cheer', null, 'bully-stop', 'bully-dont-like', 'bully-walk-away', 'bully-tell'],
      en: ['Not me!', 'It’s not my fault!', 'Not me!', 'It’s not my fault!',
        'Stop! Stop!', 'I don’t like that!', 'I will walk a|way', 'and tell!'],
      es: ['¡Yo no!', 'No_es mi cul|pa.', '¡Yo no!', 'No_es mi cul|pa.',
        '¡Bas|ta!', '¡No me gus|ta!', 'Me|jor me_a|le|jo', '¡y_a|vi+|so!'],
    },
  ],
});
