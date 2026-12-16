// "Twinkle, Twinkle, Little Star" = "Ah! vous dirai-je, maman" (French
// folk tune, 1761) = "Estrellita, ¿dónde estás?". In D major (D4 to B4).
// Shape: A A B B A A (lines 0-1 = lines 4-5, line 2 = line 3).
addTune('twinkle', {
  name: { en: 'Twinkle, Twinkle, Little Star', es: 'Estrellita, ¿dónde estás?' },
  bpm: 104, beatsPerBar: 4,
  lines: [
    { notes: [[62, 1], [62, 1], [69, 1], [69, 1], [71, 1], [71, 1], [69, 2]], chords: [['D', 4], ['G', 2], ['D', 2]] },
    { notes: [[67, 1], [67, 1], [66, 1], [66, 1], [64, 1], [64, 1], [62, 2]], chords: [['G', 2], ['D', 2], ['A7', 2], ['D', 2]] },
    { notes: [[69, 1], [69, 1], [67, 1], [67, 1], [66, 1], [66, 1], [64, 2]], chords: [['D', 2], ['G', 2], ['D', 2], ['A7', 2]] },
    { notes: [[69, 1], [69, 1], [67, 1], [67, 1], [66, 1], [66, 1], [64, 2]], chords: [['D', 2], ['G', 2], ['D', 2], ['A7', 2]] },
    { notes: [[62, 1], [62, 1], [69, 1], [69, 1], [71, 1], [71, 1], [69, 2]], chords: [['D', 4], ['G', 2], ['D', 2]] },
    { notes: [[67, 1], [67, 1], [66, 1], [66, 1], [64, 1], [64, 1], [62, 2]], chords: [['G', 2], ['D', 2], ['A7', 2], ['D', 2]] },
  ],
  intro: [4, 5],
  outro: [5],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'lost-safety',
  tune: 'twinkle',
  v: 1,
  title: { en: 'I’m Lost, Please Help Me', es: 'Me perdí, ayúdeme' },
  hook: {
    en: 'Find a worker and say, “I’m lost. Please help me.” Then stay right there.',
    es: 'Busca a un trabajador y di: “Me perdí. Ayúdeme.” Y quédate ahí.',
  },
  verses: [
    {
      pics: ['lost-where', 'lost-no-hide', 'lost-worker', 'lost-ask', 'lost-stay', 'lost-family'],
      en: ['Where’s my grown|-up? I can’t see!', 'I won’t run, and I won’t hide.', 'Find a work|er, then I say:', '“I’m~ lost!~ Please help me!”',
        'I will stay right here, right here,', 'then I see my fam|i|ly!'],
      es: ['¿Dón|de_es|tá mi fa|mi|lia?', 'No me_es|con|do ni me voy.', 'Bus|co_a un tra|ba|ja|dor:', '“Me per|dí. A|yú|de|me.”',
        'Me voy a que|dar a|quí,', '¡y ve|o_a mi fa|mi|lia!'],
    },
    {
      pics: ['lost-zoo', 'lost-stay-put', 'lost-worker', 'lost-ask', 'lost-stay', 'lost-family'],
      en: ['At the zoo, where did they go?', 'I won’t wan|der off a|lone.', 'Find a work|er, then I say:', '“I’m~ lost!~ Please help me!”',
        'I will stay right here, right here,', 'then I see my fam|i|ly!'],
      es: ['En el zo|o, ¿dón|de_es|tán?', 'No me mue|vo de a|quí.', 'Bus|co_a un tra|ba|ja|dor:', '“Me per|dí. A|yú|de|me.”',
        'Me voy a que|dar a|quí,', '¡y ve|o_a mi fa|mi|lia!'],
    },
    {
      pics: ['lost-crowd', 'lost-breathe', 'lost-worker', 'lost-ask', 'lost-stay', 'lost-family'],
      en: ['Lots of peo|ple! Where’s my dad?', 'Take a breath. I’ll be o|kay.', 'Find a work|er, then I say:', '“I’m~ lost!~ Please help me!”',
        'I will stay right here, right here,', 'then I see my fam|i|ly!'],
      es: ['¡Cuán|ta gen|te! ¿Y pa|pá?', 'Yo res|pi|ro_y es|toy bien.', 'Bus|co_a un tra|ba|ja|dor:', '“Me per|dí. A|yú|de|me.”',
        'Me voy a que|dar a|quí,', '¡y ve|o_a mi fa|mi|lia!'],
    },
  ],
});
