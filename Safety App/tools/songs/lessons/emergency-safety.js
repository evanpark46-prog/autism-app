// "London Bridge Is Falling Down" (traditional English, 17th century or older).
// In F major (F4 to D5). Lines: the phrase, the echo, the phrase again, the tag.
addTune('london-bridge', {
  name: { en: 'London Bridge Is Falling Down', es: 'El puente de Londres (London Bridge)' },
  bpm: 108, beatsPerBar: 4,
  lines: [
    { notes: [[72, 1.5], [74, 0.5], [72, 1], [70, 1], [69, 1], [70, 1], [72, 2]], chords: [['F', 4], ['F', 4]] },
    { notes: [[67, 1], [69, 1], [70, 2], [69, 1], [70, 1], [72, 2]], chords: [['C7', 4], ['F', 4]] },
    { notes: [[72, 1.5], [74, 0.5], [72, 1], [70, 1], [69, 1], [70, 1], [72, 2]], chords: [['F', 4], ['F', 4]] },
    { notes: [[67, 2], [72, 2], [69, 1], [65, 3]], chords: [['C7', 4], ['F', 4]] },
  ],
  intro: [2, 3],
  outro: [2, 3],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'emergency-safety',
  tune: 'london-bridge',
  v: 1,
  title: { en: 'Call 9-1-1', es: '¡Llama al 911!' },
  hook: {
    en: 'Someone is hurt? Call 9-1-1. Say “I need help. Someone is hurt.” Stay on the phone.',
    es: '¿Alguien está lastimado? Llama al 911. Di: “Necesito ayuda.” No cuelgues.',
  },
  verses: [
    {
      pics: ['sos-dad-fell', null, 'sos-dad-fell', 'sos-911'],
      en: ['Dad|dy fell and can’t get up,', 'can’t get up, can’t get up.', 'Dad|dy fell and can’t get up!', 'Call nine-|one-|one!'],
      es: ['Pa|pá se ca|yó, ¡ay, no!', 'se ca|yó, se ca|yó.', 'Pa|pá se ca|yó, ¡ay, no!', '¡Nue|ve_u|no_u|no!'],
    },
    {
      pics: ['sos-phone', 'sos-911', 'sos-dial', 'sos-can-do'],
      en: ['Get the phone and call for help:', 'nine-|one-|one, nine-|one-|one.', '“I need to call nine-|one-|one!”', 'I can do it!'],
      es: ['Bus|co_el te|lé|fo|no ya:', 'nue|ve, u|no, u|no.', 'Mar|co nue|ve_u|no, u|no.', '¡Yo sí pue|do!'],
    },
    {
      pics: ['sos-talk', 'sos-hurt', 'sos-talk', 'sos-hurt'],
      en: ['Tell the help|er what is wrong:', '“I need help! Some|one’s hurt!”', 'Tell the help|er what is wrong:', '“Some|one is hurt!”'],
      es: ['Le di|go lo que pa|só:', '“¡Ne|ce|si|to_a|yu|da!”', '“Al|guien_es|tá las|ti|ma|do.”', '¡Ven|gan pron|to!'],
    },
    {
      pics: ['sos-stay-on', null, 'sos-stay-on', 'sos-help-coming'],
      en: ['Don’t hang up! Stay on the phone,', 'on the phone, on the phone.', '“O|kay! I’ll stay on the phone.”', 'Help is com|ing!'],
      es: ['No cuel|go_el te|lé|fo|no,', '¡no cuel|go, no cuel|go!', '“Me que|do_al te|lé|fo|no.”', '¡Vie|ne_a|yu|da!'],
    },
  ],
});
