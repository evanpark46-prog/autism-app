// "Los pollitos dicen" (traditional Spanish-language children's song). In G
// (F#4 to C5). Four short phrases, sung twice: the first four lines tell the
// verse's situation, the last four are the refrain.
addTune('los-pollitos', {
  name: { en: 'Los Pollitos Dicen (The Little Chicks Say)', es: 'Los pollitos dicen' },
  bpm: 104, beatsPerBar: 4,
  lines: [
    { notes: [[67, 0.5], [66, 0.5], [67, 0.5], [69, 0.5], [71, 1], [71, 1]], chords: [['G', 4]] },             // Los pollitos dicen
    { notes: [[69, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 1], [67, 1]], chords: [['D7', 2], ['G', 2]] },  // pío, pío, pío
    { notes: [[67, 0.5], [66, 0.5], [67, 0.5], [66, 0.5], [69, 1], [69, 1]], chords: [['G', 2], ['D', 2]] },   // cuando tienen hambre
    { notes: [[66, 0.5], [66, 0.5], [67, 0.5], [69, 0.5], [67, 1], [67, 1]], chords: [['D7', 2], ['G', 2]] },  // cuando tienen frío
    { notes: [[67, 0.5], [66, 0.5], [67, 0.5], [69, 0.5], [71, 1], [71, 1]], chords: [['G', 4]] },             // La gallina busca
    { notes: [[69, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 1], [67, 1]], chords: [['D7', 2], ['G', 2]] },  // el maíz y el trigo
    { notes: [[67, 0.5], [66, 0.5], [67, 0.5], [66, 0.5], [69, 1], [69, 1]], chords: [['G', 2], ['D', 2]] },   // les da la comida
    { notes: [[66, 0.5], [66, 0.5], [67, 0.5], [69, 0.5], [67, 1], [67, 1]], chords: [['D7', 2], ['G', 2]] },  // y les presta abrigo
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'elopement-safety',
  tune: 'los-pollitos',
  v: 1,
  title: { en: 'I Stay With My Grown-Up', es: 'Me quedo contigo' },
  hook: { en: 'Stay with your grown-up. Stop, breathe, and ask before you go.', es: 'Quédate con tu adulto. Detente, respira y pregunta antes de ir.' },
  verses: [
    {
      pics: ['elope-balloon', null, 'elope-breathe', null, 'elope-stay', 'elope-ask', null, 'elope-not-without'],
      en: ['Look! A shi|ny bal|loon!', 'I want to go see it!', 'Stop. I take a big breath.', 'I don’t run. I ask first.',
        'I stay with my grown|-up.', 'Be|fore I go, I ask:', '“Can we go to|geth|er?”', 'Not with|out my grown|-up!'],
      es: ['¡Mi|ra_un glo|bo ro|jo!', '¡Quie|ro_ir a ver|lo ya!', 'Pa|ro y res|pi|ro,', 'no co|rro: pre|gun|to.',
        'Me que|do con|ti|go,', 'an|tes de_ir, pre|gun|to:', '“¿Va|mos jun|tos a ver?”', '¡Sin un a|dul|to, no!'],
    },
    {
      pics: ['elope-ahead', 'elope-wait', 'elope-crowd', null, 'elope-stay', 'elope-ask', null, 'elope-not-without'],
      en: ['My grown|-up walks a|head.', 'I call out, “Wait for me!”', 'I hold on to a hand', 'when the place is bus|y.',
        'I stay with my grown|-up.', 'Be|fore I go, I ask:', '“Can we go to|geth|er?”', 'Not with|out my grown|-up!'],
      es: ['Mi_a|dul|to ca|mi|na.', 'Gri|to: “¡Es|pé|ra|me!”', 'Le_a|ga|rro la ma|no', 'si hay mu|cha gen|te.',
        'Me que|do con|ti|go,', 'an|tes de_ir, pre|gun|to:', '“¿Va|mos jun|tos a ver?”', '¡Sin un a|dul|to, no!'],
    },
    {
      pics: ['elope-told-stop', 'elope-freeze', null, 'elope-still', 'elope-stay', 'elope-ask', null, 'hero-cheer'],
      en: ['If my grown|-up says “Stop!”', 'I freeze! I stop! I stay!', '“O|kay! O|kay, I stopped!”', 'I wait right here, so still.',
        'I stay with my grown|-up.', 'Be|fore I go, I ask:', '“Can we go to|geth|er?”', 'Not with|out my grown|-up!'],
      es: ['Si me di|cen: “¡Al|to!”', 'yo me de|ten|go ya.', '“¡Sí, ya me de|tu|ve!”', 'Me que|do_a|quí mis|mo.',
        'Me que|do con|ti|go,', 'an|tes de_ir, pre|gun|to:', '“¿Va|mos jun|tos a ver?”', '¡Sin un a|dul|to, no!'],
    },
  ],
});
