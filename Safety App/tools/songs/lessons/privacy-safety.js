// "Here We Go Round the Mulberry Bush" (traditional; printed in the 1800s).
// In F major (C4 to C5). The 6/8 lilt is written on the band's straight
// beat: three eighths -> 0.5 + 0.25 + 0.25, quarter + eighth -> 0.75 + 0.25.
// Sung through twice per verse:
// Here we go round the mulberry bush, (the) / mulberry bush, the mulberry bush,
// Here we go round the mulberry bush, (so) / early in the morning.
addTune('mulberry-bush', {
  name: { en: 'Here We Go Round the Mulberry Bush', es: 'Here We Go Round the Mulberry Bush (canción tradicional)' },
  bpm: 92, beatsPerBar: 4,
  lines: [
    { notes: [[65, 0.5], [65, 0.25], [65, 0.25], [65, 0.75], [69, 0.25], [72, 0.5], [72, 0.25], [69, 0.25], [65, 0.75], [65, 0.25]], chords: [['F', 4]] },
    { notes: [[67, 0.5], [67, 0.25], [64, 0.25], [60, 0.75], [60, 0.25], [69, 0.5], [69, 0.25], [67, 0.25], [65, 1]], chords: [['C7', 2], ['F', 2]] },
    { notes: [[65, 0.5], [65, 0.25], [65, 0.25], [65, 0.75], [69, 0.25], [72, 0.5], [72, 0.25], [69, 0.25], [65, 0.75], [65, 0.25]], chords: [['F', 4]] },
    { notes: [[67, 0.5], [67, 0.25], [67, 0.25], [60, 0.75], [64, 0.25], [65, 1], [65, 1]], chords: [['C7', 2], ['F', 2]] },
    { notes: [[65, 0.5], [65, 0.25], [65, 0.25], [65, 0.75], [69, 0.25], [72, 0.5], [72, 0.25], [69, 0.25], [65, 0.75], [65, 0.25]], chords: [['F', 4]] },
    { notes: [[67, 0.5], [67, 0.25], [64, 0.25], [60, 0.75], [60, 0.25], [69, 0.5], [69, 0.25], [67, 0.25], [65, 1]], chords: [['C7', 2], ['F', 2]] },
    { notes: [[65, 0.5], [65, 0.25], [65, 0.25], [65, 0.75], [69, 0.25], [72, 0.5], [72, 0.25], [69, 0.25], [65, 0.75], [65, 0.25]], chords: [['F', 4]] },
    { notes: [[67, 0.5], [67, 0.25], [67, 0.25], [60, 0.75], [64, 0.25], [65, 1], [65, 1]], chords: [['C7', 2], ['F', 2]] },
  ],
  intro: [6, 7],
  outro: [6, 7],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'privacy-safety',
  tune: 'mulberry-bush',
  v: 1,
  title: { en: 'Knock and Wait', es: 'Toco y espero' },
  hook: { en: 'Knock and wait. Private means just for me. My body belongs to me.', es: 'Toca y espera. Lo privado es solo para mí. Mi cuerpo es mío.' },
  verses: [
    {
      pics: ['priv-knock', 'priv-wait', 'priv-knock', 'priv-may-i', 'priv-just-me', null, null, 'priv-my-body'],
      en: ['This is the way we knock~ and wait,~', 'knock~ and wait, we knock~ and wait.', 'This is the way we knock~ and wait,~', '“Knock,~ knock! May I come in?”',
        'Pri|vate is pri|vate, just~ for me,~', 'just~ for me, it’s just~ for me.', 'Pri|vate is pri|vate, just~ for me,~', 'Yes,~ my bod|y is mine!'],
      es: ['¡Toc, toc! Yo to|co~ y es|pe|ro,', 'to|co_y es|pe|ro, to|co_y es|pe+|ro.', '¡Toc, toc! Yo to|co~ y es|pe|ro.', '“¡Toc,~ toc! ¿Pue|do pa|sar?”',
        'Mi cuer|po_es mí|o, sí, sí, es mí|o,', 'sí, sí, es mí|o, sí, sí, es mí+|o.', 'Mi cuer|po_es mí|o, sí, sí, es mí|o.', '¡Sí,~ mi cuer|po_es mí|o!'],
    },
    {
      pics: ['priv-close-door', null, null, 'priv-changing', 'priv-just-me', null, null, 'priv-my-body'],
      en: ['This is the way we close~ the door,~', 'close~ the door, we close~ the door.', 'This is the way we close~ the door,~', '“Please~ wait! I am chang|ing!”',
        'Pri|vate is pri|vate, just~ for me,~', 'just~ for me, it’s just~ for me.', 'Pri|vate is pri|vate, just~ for me,~', 'Yes,~ my bod|y is mine!'],
      es: ['Cie|rro la puer|ta~ y me cam|bio,', 'cie|rro la puer|ta, cie|rro la puer+|ta.', 'Cie|rro la puer|ta~ y me cam|bio.', '“¡Es|pe~|ra, por fa|vor!”',
        'Mi cuer|po_es mí|o, sí, sí, es mí|o,', 'sí, sí, es mí|o, sí, sí, es mí+|o.', 'Mi cuer|po_es mí|o, sí, sí, es mí|o.', '¡Sí,~ mi cuer|po_es mí|o!'],
    },
    {
      pics: ['priv-ask-friend', null, null, 'priv-picture', 'priv-just-me', null, null, 'priv-my-body'],
      en: ['This is the way we ask~ a friend,~', 'ask~ a friend, we ask~ a friend.', 'This is the way we ask~ a friend,~', '“Can~ I take your pic|ture?”',
        'Pri|vate is pri|vate, just~ for me,~', 'just~ for me, it’s just~ for me.', 'Pri|vate is pri|vate, just~ for me,~', 'Yes,~ my bod|y is mine!'],
      es: ['Pi|do per|mi|so~ a mi_a|mi|go,', 'pi|do per|mi|so, pi|do per|mi+|so.', 'Pi|do per|mi|so~ a mi_a|mi|go:', '“¿Te~ to|mo_u|na fo|to?”',
        'Mi cuer|po_es mí|o, sí, sí, es mí|o,', 'sí, sí, es mí|o, sí, sí, es mí+|o.', 'Mi cuer|po_es mí|o, sí, sí, es mí|o.', '¡Sí,~ mi cuer|po_es mí|o!'],
    },
    {
      pics: ['priv-cover-up', null, null, 'priv-private-parts', 'priv-just-me', null, null, 'priv-my-body'],
      en: ['This is the way we cov~|er up,~', 'cov~|er up, we cov~|er up.', 'This is the way we cov~|er up:~', 'Pri~|vate parts stay cov|ered.',
        'Pri|vate is pri|vate, just~ for me,~', 'just~ for me, it’s just~ for me.', 'Pri|vate is pri|vate, just~ for me,~', 'Yes,~ my bod|y is mine!'],
      es: ['Cu|bro mi cuer|po~ con la ro|pa,', 'cu|bro mi cuer|po, cu|bro mi cuer+|po.', 'Cu|bro mi cuer|po~ con la ro|pa:', 'Mis~ par|tes pri|va|das.',
        'Mi cuer|po_es mí|o, sí, sí, es mí|o,', 'sí, sí, es mí|o, sí, sí, es mí+|o.', 'Mi cuer|po_es mí|o, sí, sí, es mí|o.', '¡Sí,~ mi cuer|po_es mí|o!'],
    },
  ],
});
