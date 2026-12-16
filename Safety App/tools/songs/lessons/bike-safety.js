// "Old MacDonald Had a Farm" (traditional; earliest printed form 1917). In G
// so it sits in a child's range (D4 to B4). The "E-I-E-I-O" line comes back
// three times a verse, which is where the song's one rule goes; the
// "with a moo moo here" lines are the part each verse changes.
addTune('old-macdonald', {
  name: { en: 'Old MacDonald Had a Farm', es: 'El viejo MacDonald tenía una granja' },
  bpm: 128, beatsPerBar: 4,
  lines: [
    { notes: [[67, 1], [67, 1], [67, 1], [62, 1], [64, 1], [64, 1], [62, 2]], chords: [['G', 4], ['C', 2], ['G', 2]] }, // Old MacDonald had a farm
    { notes: [[71, 1], [71, 1], [69, 1], [69, 1], [67, 4]], chords: [['G', 2], ['D7', 2], ['G', 4]] },                   // E-I-E-I-O
    { notes: [[67, 1], [67, 1], [67, 1], [62, 1], [64, 1], [64, 1], [62, 2]], chords: [['G', 4], ['C', 2], ['G', 2]] }, // And on that farm he had a cow
    { notes: [[71, 1], [71, 1], [69, 1], [69, 1], [67, 4]], chords: [['G', 2], ['D7', 2], ['G', 4]] },                   // E-I-E-I-O
    { notes: [[62, 0.5], [62, 0.5], [67, 1], [67, 1], [67, 1]], chords: [['G', 4]] },                                   // With a moo moo here
    { notes: [[62, 0.5], [62, 0.5], [67, 1], [67, 1], [67, 1]], chords: [['G', 4]] },                                   // and a moo moo there
    { notes: [[67, 0.5], [67, 0.5], [67, 1], [67, 0.5], [67, 0.5], [67, 1]], chords: [['G', 4]] },                      // here a moo, there a moo
    { notes: [[67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 1], [67, 1]], chords: [['G', 2], ['D7', 2]] },           // everywhere a moo moo
    { notes: [[67, 1], [67, 1], [67, 1], [62, 1], [64, 1], [64, 1], [62, 2]], chords: [['G', 4], ['C', 2], ['G', 2]] }, // Old MacDonald had a farm
    { notes: [[71, 1], [71, 1], [69, 1], [69, 1], [67, 4]], chords: [['G', 2], ['D7', 2], ['G', 4]] },                   // E-I-E-I-O
  ],
  intro: [9],
  outro: [8, 9],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'bike-safety',
  tune: 'old-macdonald',
  v: 1,
  title: { en: 'Helmet On First!', es: '¡Primero el casco!' },
  hook: { en: 'Helmet on first, every ride, even short ones.', es: 'Primero el casco, siempre, aunque el paseo sea corto.' },
  verses: [
    {
      pics: ['bike-ride', 'bike-helmet', 'bike-buckle', 'bike-helmet', 'bike-click', null, 'bike-tug', null, 'bike-ride', 'bike-helmet'],
      en: ['Ev|ery time I ride my bike,', '“Hel|met on~ first!”', 'On my head, I buck|le up.', '“Hel|met on~ first!”',
        'With a click, click here,', 'and a tug, tug there,', 'here a click, there a tug,', 'ev|ery|where a click, click!',
        'Ev|ery time I ride my bike,', '“Hel|met on~ first!”'],
      es: ['Siem|pre que voy en bi|ci,', '“¡Pri|me|ro_el cas|co!”', 'Me lo pon|go_y ha|ce “¡clic!”', '“¡Pri|me|ro_el cas|co!”',
        'Clic, clic por a|cá,', 'clic, clic por a|llá,', 'clic a|cá, clic a|llá,', '¡bien a|bro|cha|di|to!',
        'Siem|pre que voy en bi|ci,', '“¡Pri|me|ro_el cas|co!”'],
    },
    {
      pics: ['bike-ride', 'bike-helmet', 'bike-short-ride', 'bike-helmet', 'bike-short-long', null, null, 'bike-short-ride', 'bike-ride', 'bike-helmet'],
      en: ['Ev|ery time I ride my bike,', '“Hel|met on~ first!”', 'Just a short ride down the street?', '“Hel|met on~ first!”',
        'Short ride? Hel|met on!', 'Long ride? Hel|met on!', 'Near or far, short or long,', 'hel|met for short rides too!',
        'Ev|ery time I ride my bike,', '“Hel|met on~ first!”'],
      es: ['Siem|pre que voy en bi|ci,', '“¡Pri|me|ro_el cas|co!”', '¿Un pa|se|o cor|ti|to?', '“¡Pri|me|ro_el cas|co!”',
        '¿Cor|to? ¡Cas|co, sí!', '¿Lar|go? ¡Cas|co, sí!', 'Cer|ca, le|jos, cor|to,', '¡siem|pre con mi cas|co!',
        'Siem|pre que voy en bi|ci,', '“¡Pri|me|ro_el cas|co!”'],
    },
    {
      pics: ['bike-ride', 'bike-helmet', 'bike-car', 'bike-stop', 'bike-stop', 'bike-look', null, null, 'bike-ride', 'hero-cheer'],
      en: ['Ev|ery time I ride my bike,', '“Hel|met on~ first!”', 'If a car is com|ing by,', '“Stop! A car!” I say!',
        'With a stop, stop here,', 'and a look, look there,', 'here a stop, there a look,', 'ev|ery|where a look, look!',
        'Ev|ery time I ride my bike,', '“Hel|met on~ first!”'],
      es: ['Siem|pre que voy en bi|ci,', '“¡Pri|me|ro_el cas|co!”', 'Si un ca|rro se_a|cer|ca,', '“¡Al|to! ¡Un ca|rro!”',
        'Al|to por a|cá,', 'mi|ro por a|llá,', 'pa|ro y mi|ro bien,', '¡es|pe|ro que pa|se!',
        'Siem|pre que voy en bi|ci,', '“¡Pri|me|ro_el cas|co!”'],
    },
  ],
});
