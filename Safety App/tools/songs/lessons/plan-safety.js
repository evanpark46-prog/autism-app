// "The Farmer in the Dell" (traditional, first printed 1883). In F major
// (F4 to D5). The 6/8 skip is written as dotted quarter + sixteenth
// (0.75 + 0.25) so it sits on the band's straight beat; the pickup notes are
// left out so every line starts on the beat. Sung through twice per verse:
// The farmer in the dell, / the farmer in the dell, / hi-ho, the derry-o, / the farmer in the dell.
addTune('farmer-dell', {
  name: { en: 'The Farmer in the Dell', es: 'The Farmer in the Dell (canción tradicional)' },
  bpm: 92, beatsPerBar: 4,
  lines: [
    { notes: [[65, 0.75], [65, 0.25], [65, 0.75], [65, 0.25], [65, 2]], chords: [['F', 4]] },
    { notes: [[69, 0.75], [69, 0.25], [69, 0.75], [69, 0.25], [69, 2]], chords: [['F', 4]] },
    { notes: [[72, 0.75], [74, 0.25], [72, 0.75], [69, 0.25], [65, 2]], chords: [['Bb', 1], ['F', 3]] },
    { notes: [[69, 0.75], [69, 0.25], [67, 0.75], [67, 0.25], [65, 2]], chords: [['F', 1], ['C7', 1], ['F', 2]] },
    { notes: [[65, 0.75], [65, 0.25], [65, 0.75], [65, 0.25], [65, 2]], chords: [['F', 4]] },
    { notes: [[69, 0.75], [69, 0.25], [69, 0.75], [69, 0.25], [69, 2]], chords: [['F', 4]] },
    { notes: [[72, 0.75], [74, 0.25], [72, 0.75], [69, 0.25], [65, 2]], chords: [['Bb', 1], ['F', 3]] },
    { notes: [[69, 0.75], [69, 0.25], [67, 0.75], [67, 0.25], [65, 2]], chords: [['F', 1], ['C7', 1], ['F', 2]] },
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'plan-safety',
  tune: 'farmer-dell',
  v: 1,
  title: { en: 'Ask Before I Go', es: 'Pido permiso' },
  hook: { en: 'Wait! Ask your grown-up before you go anywhere.', es: '¡Espera! Pide permiso antes de ir a cualquier lugar.' },
  verses: [
    {
      pics: ['plan-invite', null, 'plan-wait', 'plan-ask-dad', 'plan-ask', null, 'plan-wait', 'plan-ask'],
      en: ['Come and play with me!', 'Come and play right now!', 'Wait! I have to ask:', '“Can I go? Please, please?”',
        'Ask be|fore I go,', 'ask be|fore I go.', 'Wait! I need to ask!', 'Ask be|fore I go!'],
      es: ['¡Ven, ju|gue|mos ya!', '¡Ven, ju|gue|mos ya!', 'Voy a pre|gun|tar:', '“¿Pue|do_ir, por fa|vor?”',
        '¡Pi~|do per|mi+|so!', '¡Pi~|do per|mi+|so!', '¡Ten|go que+ pre|gun|tar!', '¡Pi~|do per|mi+|so!'],
    },
    {
      pics: ['plan-where', null, 'plan-friend-house', 'plan-come-home', 'plan-ask', null, 'plan-wait', 'plan-ask'],
      en: ['Tell where I will be,', 'tell where I will be:', 'At my friend’s house, Dad!', 'Then I’ll come back home.',
        'Ask be|fore I go,', 'ask be|fore I go.', 'Wait! I need to ask!', 'Ask be|fore I go!'],
      es: ['Di|go_a dón|de voy,', 'di|go_a dón|de voy:', '“A su ca|sa voy.', 'Lue|go vuel|vo, ¿sí?”',
        '¡Pi~|do per|mi+|so!', '¡Pi~|do per|mi+|so!', '¡Ten|go que+ pre|gun|tar!', '¡Pi~|do per|mi+|so!'],
    },
    {
      pics: ['plan-park', null, 'plan-call-home', null, 'plan-ask', null, 'plan-wait', 'plan-ask'],
      en: ['“Let’s go to the park!”', '“Let’s go to the park!”', 'Can we call home first?', 'Can we call home first?',
        'Ask be|fore I go,', 'ask be|fore I go.', 'Wait! I need to ask!', 'Ask be|fore I go!'],
      es: ['“¡Va|mos~ al par+|que!”', '“¡Va|mos~ al par+|que!”', 'Ten|go que lla|mar', 'a mi ca|sa, ¿sí?',
        '¡Pi~|do per|mi+|so!', '¡Pi~|do per|mi+|so!', '¡Ten|go que+ pre|gun|tar!', '¡Pi~|do per|mi+|so!'],
    },
    {
      pics: ['plan-come-home', null, 'plan-im-home', null, 'plan-ask', null, 'plan-wait', 'plan-ask'],
      en: ['When I get back home,', 'when I get back home,', '“Hi, Mom! I am home!”', '“Hi, Dad! I am home!”',
        'Ask be|fore I go,', 'ask be|fore I go.', 'Wait! I need to ask!', 'Ask be|fore I go!'],
      es: ['A mi ca|sa voy,', 'a mi ca|sa voy.', '“¡Ya lle|gué, ma|má!”', '“¡Ya lle|gué, pa|pá!”',
        '¡Pi~|do per|mi+|so!', '¡Pi~|do per|mi+|so!', '¡Ten|go que+ pre|gun|tar!', '¡Pi~|do per|mi+|so!'],
    },
  ],
});
