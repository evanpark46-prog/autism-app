// "This Old Man" (traditional nursery song, published 1906). In F major so it
// sits in a child's range (F4 to D5). Lines follow the sung phrases:
// This old man, / he played one, / He played knick-knack / on my thumb,
// with a knick-knack paddywhack, / give a dog a bone, / This old man came / rolling home.
addTune('this-old-man', {
  name: { en: 'This Old Man', es: 'This Old Man (canción tradicional)' },
  bpm: 112, beatsPerBar: 4,
  lines: [
    { notes: [[72, 1], [69, 1], [72, 2]], chords: [['F', 4]] },
    { notes: [[72, 1], [69, 1], [72, 2]], chords: [['F', 4]] },
    { notes: [[74, 1], [72, 1], [70, 1], [69, 1]], chords: [['Bb', 2], ['F', 2]] },
    { notes: [[67, 0.5], [69, 0.5], [70, 3]], chords: [['C7', 4]] },
    { notes: [[69, 0.5], [70, 0.5], [72, 1], [65, 1], [65, 0.5], [65, 0.5], [65, 1]], chords: [['F', 4]] },
    { notes: [[65, 0.5], [67, 0.5], [69, 0.5], [70, 0.5], [72, 2]], chords: [['Bb', 2], ['F', 2]] },
    { notes: [[72, 1], [67, 1], [67, 1], [70, 1]], chords: [['F', 1], ['C7', 3]] },
    { notes: [[69, 1], [67, 1], [65, 2]], chords: [['C7', 2], ['F', 2]] },
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'awareness-safety',
  tune: 'this-old-man',
  v: 1,
  title: { en: 'Look Up! Look Around!', es: '¡Mira a tu alrededor!' },
  hook: { en: 'Look up. Look around. Notice what is near you.', es: 'Levanta la vista. Mira a tu alrededor.' },
  verses: [
    {
      pics: ['aware-parking', null, 'aware-toy-away', null, 'aware-look-around', 'hero-cheer', 'aware-look-up', null],
      en: ['Park|ing lot!', 'Cars go by!', 'I can put my', 'toy a|way.',
        'I can look up, look a|round,', 'I am safe and sound!', 'Look up! Look up!', 'Look a|round!'],
      es: ['Hay ca|rros', 'por a|quí.', 'Yo guar|do mi', 'ju|gue|te.',
        'Yo le|van|to la vis|ta_y', 'mi|ro_al|re|de|dor.', '¡Mi|ra_a|rri|ba!', '¡Mi|ra bien!'],
    },
    {
      pics: ['aware-car-backing', null, 'aware-wait', null, 'aware-look-around', 'hero-cheer', 'aware-look-up', null],
      en: ['Back|ing up!', 'Beep, beep, beep!', 'I will wait for', 'it to pass.',
        'I can look up, look a|round,', 'I am safe and sound!', 'Look up! Look up!', 'Look a|round!'],
      es: ['¡Un ca|rro!', '¡Bip, bip, bip!', 'Yo es|pe|ro_a', 'que pa|se.',
        'Yo le|van|to la vis|ta_y', 'mi|ro_al|re|de|dor.', '¡Mi|ra_a|rri|ba!', '¡Mi|ra bien!'],
    },
    {
      pics: ['aware-cars-fast', null, 'aware-hold-hand', null, 'aware-look-around', 'hero-cheer', 'aware-look-up', null],
      en: ['Cars go fast,', 'zoom, zoom, zoom!', 'Can I hold your', 'hand? Let’s go!',
        'I can look up, look a|round,', 'I am safe and sound!', 'Look up! Look up!', 'Look a|round!'],
      es: ['¡Qué ve|loz!', '¡Zum, zum, zum!', 'Pa|pá, ¿me das', 'la ma|no?',
        'Yo le|van|to la vis|ta_y', 'mi|ro_al|re|de|dor.', '¡Mi|ra_a|rri|ba!', '¡Mi|ra bien!'],
    },
    {
      pics: ['aware-dog-bark', null, 'aware-uh-oh', 'aware-hold-hand', 'aware-look-around', 'hero-cheer', 'aware-look-up', null],
      picsByLang: { es: ['aware-dog-bark', null, 'aware-uh-oh', null, 'aware-look-around', 'hero-cheer', 'aware-look-up', null] },
      en: ['Big dog barks!', 'Woof! Woof! Woof!', 'Some|thing feels wrong.', 'Stay with Dad!',
        'I can look up, look a|round,', 'I am safe and sound!', 'Look up! Look up!', 'Look a|round!'],
      es: ['¡Un pe|rro!', '¡Guau, guau, guau!', 'Al|go no se', 'sien|te bien.',
        'Yo le|van|to la vis|ta_y', 'mi|ro_al|re|de|dor.', '¡Mi|ra_a|rri|ba!', '¡Mi|ra bien!'],
    },
  ],
});
