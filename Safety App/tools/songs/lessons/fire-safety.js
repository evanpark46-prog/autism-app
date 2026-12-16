// "Mary Had a Little Lamb" (words 1830; tune traditional, as set by Lowell
// Mason). In F major (F4 to C5). Lines: the phrase, the echo, the phrase again
// with a pick-up word, the tag.
addTune('mary-lamb', {
  name: { en: 'Mary Had a Little Lamb', es: 'María tenía un corderito (Mary Had a Little Lamb)' },
  bpm: 104, beatsPerBar: 4,
  lines: [
    { notes: [[69, 1], [67, 1], [65, 1], [67, 1], [69, 1], [69, 1], [69, 2]], chords: [['F', 4], ['F', 4]] },
    { notes: [[67, 1], [67, 1], [67, 2], [69, 1], [72, 1], [72, 2]], chords: [['C7', 4], ['F', 4]] },
    { notes: [[69, 1], [67, 1], [65, 1], [67, 1], [69, 1], [69, 1], [69, 1], [69, 1]], chords: [['F', 4], ['F', 4]] },
    { notes: [[67, 1], [67, 1], [69, 1], [67, 1], [65, 4]], chords: [['C7', 4], ['F', 4]] },
  ],
  intro: [2, 3],
  outro: [2, 3],
  gapBeats: 4,
  rows: 2,
});

addSong({
  id: 'fire-safety',
  tune: 'mary-lamb',
  v: 1,
  title: { en: 'Get Out and Stay Out!', es: '¡Salgo y no vuelvo!' },
  hook: {
    en: 'Fire alarm? Get out and stay out! Smoke? Get low and go. Never hide. Never go back in.',
    es: '¿Alarma de humo? ¡Sal y no vuelvas! ¿Humo? Agáchate y gatea. No te escondas. No vuelvas a entrar.',
  },
  verses: [
    {
      pics: ['fire-alarm', null, 'fire-leave-toys', 'fire-get-out'],
      en: ['Beep! The smoke a|larm is on,', 'beep, beep, beep! Beep, beep, beep!', 'Beep! The smoke a|larm is on, so', 'get out and stay out!'],
      es: ['¡Bip! ¡La_a|lar|ma de hu|mo!', '¡Bip, bip, bip! ¡Bip, bip, bip!', '¡Bip! ¡La_a|lar|ma! ¡De|jo to|do,', '¡sal|go_y no vuel|vo!'],
    },
    {
      pics: ['fire-smoke', 'fire-crawl', null, 'fire-get-out'],
      en: ['Smoke! Smoke! Smoke! Get low and go!', 'Low and go, low and go!', 'Smoke! Smoke! Smoke! Get low and go, then', 'get out and stay out!'],
      es: ['¡Hu|mo, hu|mo! Me_a|ga|cho,', 'ba|ji|to, ba|ji|to.', '¡Hu|mo! Me_a|ga|cho_y ga|te|o,', '¡sal|go_y no vuel|vo!'],
    },
    {
      pics: ['fire-no-hide', null, 'fire-no-hide', 'fire-get-out'],
      en: ['I won’t hide un|der the bed,', 'I won’t hide, I won’t hide.', 'Hid|ing is not safe at all, I', 'get out and stay out!'],
      es: ['No me_es|con|do, no, no, no,', '¡ba|jo la ca|ma no!', 'No me_es|con|do, nun|ca, nun|ca,', '¡sal|go_y no vuel|vo!'],
    },
    {
      pics: ['fire-meet-spot', 'fire-no-back', null, 'fire-get-out'],
      en: ['Once I’m out, I don’t go back,', 'don’t go back, don’t go back,', 'not for toys or a|ny|thing. I', 'get out and stay out!'],
      es: ['Ya_es|toy fue|ra, no_en|tro más,', '¡no_en|tro más! ¡No_en|tro más!', 'No re|gre|so por ju|gue|tes,', '¡sal|go_y no vuel|vo!'],
    },
  ],
});
