// "Row, Row, Row Your Boat" (traditional; first printed 1852). The 6/8 lilt is
// written as a dotted (swung) 4/4 so it sits on the band's straight beat:
// each 6/8 bar = 2 beats, "row your" = .75 + .25, "mer-ri-ly" = .5 + .25 + .25.
// In D major (D4 to D5). The verse sings the tune twice through (8 lines).
addTune('row-boat', {
  name: { en: 'Row, Row, Row Your Boat', es: 'Rema, rema tu barquito (Row, Row, Row Your Boat)' },
  bpm: 92, beatsPerBar: 4,
  lines: [
    { notes: [[62, 1], [62, 1], [62, 0.75], [64, 0.25], [66, 1]], chords: [['D', 4]] },
    { notes: [[66, 0.75], [64, 0.25], [66, 0.75], [67, 0.25], [69, 2]], chords: [['D', 2], ['G', 2]] },
    { notes: [[74, 0.5], [74, 0.25], [74, 0.25], [69, 0.5], [69, 0.25], [69, 0.25], [66, 0.5], [66, 0.25], [66, 0.25], [62, 0.5], [62, 0.25], [62, 0.25]], chords: [['D', 4]] },
    { notes: [[69, 0.75], [67, 0.25], [66, 0.75], [64, 0.25], [62, 2]], chords: [['A7', 2], ['D', 2]] },
    { notes: [[62, 1], [62, 1], [62, 0.75], [64, 0.25], [66, 1]], chords: [['D', 4]] },
    { notes: [[66, 0.75], [64, 0.25], [66, 0.75], [67, 0.25], [69, 2]], chords: [['D', 2], ['G', 2]] },
    { notes: [[74, 0.5], [74, 0.25], [74, 0.25], [69, 0.5], [69, 0.25], [69, 0.25], [66, 0.5], [66, 0.25], [66, 0.25], [62, 0.5], [62, 0.25], [62, 0.25]], chords: [['D', 4]] },
    { notes: [[69, 0.75], [67, 0.25], [66, 0.75], [64, 0.25], [62, 2]], chords: [['A7', 2], ['D', 2]] },
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'street-safety',
  tune: 'row-boat',
  v: 1,
  title: { en: 'Stop at the Curb', es: '¡Alto en la orilla!' },
  hook: {
    en: 'STOP at the curb. HOLD my grown-up’s hand. LOOK left, right, left. Then WALK.',
    es: 'ALTO en la orilla. DAME la mano. MIRA izquierda, derecha, izquierda. Y CAMINA.',
  },
  verses: [
    {
      pics: ['street-cars', null, 'street-what', null, 'street-stop-curb', 'street-hold-hand', 'street-look', 'street-walk'],
      en: ['Zoom, zoom! Cars go by!', 'Here’s a bu|sy street.', 'What do I do?~~ What do I do?~~', 'I know what to do!',
        'Stop, stop at the curb.', 'Hold my hand, please.~', 'Look~~ left,~~ right,~~ left.~~', 'Then I walk, don’t run!'],
      es: ['¡Zum, zum! ¡Bip, bip, bip!', '¡Cuán|tos ca|rros hay!', '¿Qué ha|go yo?~~ ¿Qué ha|go yo?~~', '¡Ya sé qué ha|cer!',
        '¡Al|to! Me de|ten+|go.', 'Da|me la ma|no.', 'Mi|ro iz|quier|da, de|re|cha, iz|quier|da.~', 'Ca|mi|no, no co+|rro.'],
    },
    {
      pics: ['street-friend', null, 'street-want-run', null, 'street-stop-curb', 'street-hold-hand', 'street-look', 'street-walk'],
      en: ['Look! My friend is there!', 'Way a|cross the street.', 'I want to run,~~ I want to run,~~', 'but I walk, don’t run!',
        'Stop, stop at the curb.', 'Hold my hand, please.~', 'Look~~ left,~~ right,~~ left.~~', 'Then I walk, don’t run!'],
      es: ['¡Mi|ra, mi_a|mi|go!', 'Al o|tro la|do.', '¡Quie|ro co|rrer!~~ ¡Quie|ro co|rrer!~~', 'Pe|ro no co|rro.',
        '¡Al|to! Me de|ten+|go.', 'Da|me la ma|no.', 'Mi|ro iz|quier|da, de|re|cha, iz|quier|da.~', 'Ca|mi|no, no co+|rro.'],
    },
    {
      pics: ['street-ball', null, 'street-stay-curb', 'street-ask', 'street-stop-curb', 'street-hold-hand', 'street-look', 'street-walk'],
      en: ['Oh no! There’s my ball,', 'rol|ling in the street!', 'Stay on the curb,~~ stay on the curb.~~', '“Can you get it, please?”',
        'Stop, stop at the curb.', 'Hold my hand, please.~', 'Look~~ left,~~ right,~~ left.~~', 'Then I walk, don’t run!'],
      es: ['¡Ay! ¡Mi pe|lo|ta!', 'Ro|da_a la ca|lle.', 'Me que|do_a|quí,~~ me que|do_a|quí.~~', '¿Me_a|yu|das, por fa+|vor?',
        '¡Al|to! Me de|ten+|go.', 'Da|me la ma|no.', 'Mi|ro iz|quier|da, de|re|cha, iz|quier|da.~', 'Ca|mi|no, no co+|rro.'],
    },
  ],
});
