// "Oh My Darling, Clementine" (Percy Montrose, 1884). In F, 3/4 (C4 to C5).
// The melody is sung twice a verse: the first time tells the situation, the
// second time is the refrain. The "Oh my" / "You are" pickups are left out so
// each half starts on the beat ("DAR-ling, oh my DAR-ling...").
addTune('clementine', {
  name: { en: 'Oh My Darling, Clementine', es: 'Clementina (Oh My Darling, Clementine)' },
  bpm: 120, beatsPerBar: 3,
  lines: [
    { notes: [[65, 1.5], [60, 0.5], [69, 0.5], [69, 0.5], [69, 1.5], [65, 0.5]], chords: [['F', 3], ['F', 2]] },                    // (Oh my) darling, oh my darling,
    { notes: [[65, 0.5], [69, 0.5], [72, 1.5], [72, 0.5], [70, 0.5], [69, 0.5], [67, 3]], chords: [['F', 4], ['C7', 3]] },          // oh my darling Clementine,
    { notes: [[70, 1.5], [70, 0.5], [69, 0.5], [67, 0.5], [69, 1.5], [65, 0.5]], chords: [['C7', 3], ['F', 2]] },                   // (you are) lost and gone forever,
    { notes: [[65, 0.5], [69, 0.5], [67, 1.5], [60, 0.5], [64, 0.5], [67, 0.5], [65, 3]], chords: [['F', 1], ['C7', 3], ['F', 3]] }, // dreadful sorry Clementine.
    { notes: [[65, 1.5], [60, 0.5], [69, 0.5], [69, 0.5], [69, 1.5], [65, 0.5]], chords: [['F', 3], ['F', 2]] },
    { notes: [[65, 0.5], [69, 0.5], [72, 1.5], [72, 0.5], [70, 0.5], [69, 0.5], [67, 3]], chords: [['F', 4], ['C7', 3]] },
    { notes: [[70, 1.5], [70, 0.5], [69, 0.5], [67, 0.5], [69, 1.5], [65, 0.5]], chords: [['C7', 3], ['F', 2]] },
    { notes: [[65, 0.5], [69, 0.5], [67, 1.5], [60, 0.5], [64, 0.5], [67, 0.5], [65, 3]], chords: [['F', 1], ['C7', 3], ['F', 3]] },
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 3,
  rows: 2,
});

addSong({
  id: 'safehelper-safety',
  tune: 'clementine',
  v: 1,
  title: { en: 'Find a Safe Helper', es: 'Busco un ayudante' },
  hook: { en: 'Lost? Stop and look for a helper with a name tag, a uniform or a badge.', es: '¿Te perdiste? Detente y busca a alguien con gafete, uniforme o placa.' },
  verses: [
    {
      pics: ['help-lost', null, 'help-look', 'help-who', 'help-helper', 'help-tags', 'help-walk-up', 'help-excuse-me'],
      en: ['Look|ing, I am look|ing,', 'I can’t find my mom or dad.', 'Stop, then look for help|ers,', 'who can help me? Who is safe?',
        'Help|er, find a help|er', 'with a name tag or a badge.', 'Walk right up and tell them,', '“Hi! Ex|cuse me, I need help!”'],
      es: ['Bus|co, bus|co, ¿dón|de?', '“No_en|cuen|tro_a mi fa|mi|lia.”', 'Pa|ro, bus|co_a|yu|da,', '¿y quién me pue|de_a|yu|dar?',
        'Bus|co_un a|yu|dan|te', 'que tra|ba|je por a|quí,', 'lle|go y le di|go:', '“¡A|yú|de|me, por fa|vor!”'],
    },
    {
      pics: ['help-store', null, 'help-name-tag', 'help-call', 'help-helper', 'help-tags', 'help-walk-up', 'help-excuse-me'],
      en: ['Store work|ers can help me,', 'look for one who works right here.', 'See the name tag? That one!', '“Can you call my mom or dad?”',
        'Help|er, find a help|er', 'with a name tag or a badge.', 'Walk right up and tell them,', '“Hi! Ex|cuse me, I need help!”'],
      es: ['Gen|te de la tien|da', 'lle|van su ga|fe|te, ¡sí!', '¡Bus|co_un ga|fe~|te!', '“¿Pue|de lla|mar a ma|má?”',
        'Bus|co_un a|yu|dan|te', 'que tra|ba|je por a|quí,', 'lle|go y le di|go:', '“¡A|yú|de|me, por fa|vor!”'],
    },
    {
      pics: ['help-officer', null, 'help-officer-talk', null, 'help-helper', 'help-tags', 'help-walk-up', 'hero-cheer'],
      en: ['Of|fi|cers can help me,', 'with a u|ni|form and badge.', '“Of|fi|cer, I need help!”', 'Then I tell them who I am.',
        'Help|er, find a help|er', 'with a name tag or a badge.', 'Walk right up and tell them,', '“Hi! Ex|cuse me, I need help!”'],
      es: ['Un_o|fi|cial a|yu|da', 'con u|ni|for|me_y pla|ca.', '“¡O|fi|cial, a|yu|da!”', 'Y le di|go mi nom|bre.',
        'Bus|co_un a|yu|dan|te', 'que tra|ba|je por a|quí,', 'lle|go y le di|go:', '“¡A|yú|de|me, por fa|vor!”'],
    },
  ],
});
