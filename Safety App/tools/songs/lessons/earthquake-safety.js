// Tune: "Frère Jacques" (defined in js/song-tunes.js).
addSong({
  id: 'earthquake-safety',
  tune: 'frere-jacques',
  v: 1,
  title: { en: 'Drop, Cover, Hold On!', es: '¡Agáchate, cúbrete y sujétate!' },
  hook: {
    en: 'The ground shakes? DROP down, COVER your head, HOLD ON until it stops.',
    es: '¿Tiembla? AGÁCHATE, CÚBRETE la cabeza y SUJÉTATE hasta que pare.',
  },
  tiles: { en: ['DROP', 'COVER', 'HOLD ON'], es: ['AGÁCHATE', 'CÚBRETE', 'SUJÉTATE'] },
  hl: {
    4: { en: [0, 1, 1, 1, 2, 2], es: [0, 0, 0, 0, 1, 1, 1] },
    5: { en: [0, 1, 1, 1, 2, 2], es: [2, 2, 2, 2, 2, 2] },
  },
  verses: [
    {
      pics: ['quake-shake', null, 'quake-rumble', null, 'quake-tiles', null, 'quake-hold', 'quake-stops'],
      en: ['Ground is shak|ing,', 'ground is shak|ing!', 'Rum|ble, boom!', 'Rum|ble, boom!',
        'Drop, cov|er, and hold on!', 'Drop, cov|er, and hold on!', 'Hold on tight', 'till it stops!'],
      es: ['Tiem|bla_el pi|so,', 'tiem|bla_el pi|so.', '¡Bum, bum, bum!', '¡Bum, bum, bum!',
        '¡A|gá|cha|te, cú|bre+|te', 'y_su|jé|ta|te muy bien!', 'Me que|do', 'has+|ta que pa+|re.'],
    },
    {
      pics: ['quake-table', null, 'quake-under', null, 'quake-tiles', null, 'quake-hold', 'quake-stops'],
      en: ['Find a ta|ble,', 'find a ta|ble,', 'crawl un|der,', 'crawl un|der!',
        'Drop, cov|er, and hold on!', 'Drop, cov|er, and hold on!', 'Hold on tight', 'till it stops!'],
      es: ['U|na me|sa,', 'u|na me|sa,', '¡de|ba|jo!', '¡de|ba|jo!',
        '¡A|gá|cha|te, cú|bre+|te', 'y_su|jé|ta|te muy bien!', 'Me que|do', 'has+|ta que pa+|re.'],
    },
    {
      pics: ['quake-no-table', null, 'quake-cover-head', null, 'quake-tiles', null, 'quake-cover-head', 'quake-stops'],
      en: ['No ta|ble near?', 'No ta|ble near?', 'Cov|er head,', 'cov|er neck!',
        'Drop, cov|er, and hold on!', 'Drop, cov|er, and hold on!', 'Hold on tight', 'till it stops!'],
      es: ['¿No hay me|sa?', '¿No hay me|sa?', '¡Ca|be|za', 'y cue|llo!',
        '¡A|gá|cha|te, cú|bre+|te', 'y_su|jé|ta|te muy bien!', 'Me que|do', 'has+|ta que pa+|re.'],
    },
  ],
});
