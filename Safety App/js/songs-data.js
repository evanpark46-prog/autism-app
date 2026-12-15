/* ==========================================================================
   Safety Superheroes — Hero Jukebox: one song per lesson
   New words to a familiar public-domain tune (js/song-tunes.js). Each song
   boils the lesson down to its one key rule, sung over and over.

   Writing lyrics: one string per tune line, in both languages.
     |   splits a word into syllables, one syllable per melody note
         ("Some|one new says,")
     ~   at the end of a syllable holds it over the next note too
     +   at the end of a syllable splits its note in two, so the next
         syllable gets the second half ("pe|rri+|to")
     _   joins two words that are sung as one syllable ("Ve_y")
   The syllables of a line must use up its notes exactly; the audio builder
   and the test both stop with an error if a line doesn't fit.

   pics: one picture per line (null = keep the previous picture). Picture
   names come from js/song-pics.js; picsByLang.es overrides them when the
   Spanish words say something different on a line. hl: for the NO / GO / TELL tiles, which
   tile lights up on each syllable of that line (keyed by line index).

   v: bump after re-rendering the audio so browsers fetch the new files.
   Audio: audio/songs/<id>/band[-slow].mp3 + lead-<lang>[-slow].mp3 (singing
   voice over the tune), rendered by
   `node tools/songs/build-songs.js <id>`.
   ========================================================================== */

const SONGS = [
  {
    id: 'stranger-safety',
    tune: 'frere-jacques',
    v: 3,
    title: { en: 'No, Go, Tell!', es: '¡Di que no!' },
    hook: { en: 'Say NO. GO to your grown-up. TELL them.', es: 'Di que NO. VE con quien te cuida. CUÉNTASELO.' },
    tiles: { en: ['NO', 'GO', 'TELL'], es: ['NO', 'VE', 'CUENTA'] },
    hl: {
      6: { en: [0, 1, 2], es: [0, 0, 0] },
      7: { en: [0, 1, 2], es: [1, 2, 2] },
    },
    verses: [
      {
        pics: ['someone-new', null, 'stranger-treat', null, 'say-no', 'run-to-grownup', 'no-go-tell', null],
        en: ['Some|one new says,', 'some|one new says,', '“Want a treat?”', '“Want a treat?”',
          '“No, thank you! I won’t go!”', 'Run and tell my grown|-up!', 'No, go, tell!', 'No, go, tell!'],
        es: ['Al|guien nue|vo,', 'al|guien nue|vo:', '“¿Un dul|ce?”', '“¿Un dul|ce?”',
          '“No, gra|cias, no me voy.”', 'Voy con quien me cui|da.', '¡Di que no!', '¡Ve_y cuen|ta!'],
      },
      {
        pics: ['someone-new', null, 'stranger-puppy', null, 'say-no', 'run-to-grownup', 'no-go-tell', null],
        en: ['Some|one new says,', 'some|one new says,', '“See my pup?”', '“See my pup?”',
          '“No, thank you! I won’t go!”', 'Run and tell my grown|-up!', 'No, go, tell!', 'No, go, tell!'],
        es: ['Al|guien nue|vo,', 'al|guien nue|vo:', '“¿Un pe|rri+|to?”', '“¿Un pe|rri+|to?”',
          '“No, gra|cias, no me voy.”', 'Voy con quien me cui|da.', '¡Di que no!', '¡Ve_y cuen|ta!'],
      },
      {
        pics: ['someone-new', null, 'stranger-car', null, 'say-no', 'run-to-grownup', 'no-go-tell', null],
        en: ['Some|one new says,', 'some|one new says,', '“Want a ride?”', '“Want a ride?”',
          '“No, thank you! I won’t go!”', 'Run and tell my grown|-up!', 'No, go, tell!', 'No, go, tell!'],
        es: ['Al|guien nue|vo,', 'al|guien nue|vo:', '“¿Te lle|vo?”', '“¿Te lle|vo?”',
          '“No, gra|cias, no me voy.”', 'Voy con quien me cui|da.', '¡Di que no!', '¡Ve_y cuen|ta!'],
      },
      {
        pics: ['who-is-that', null, 'say-no', 'run-to-grownup', 'tell-grownup', 'hero-cheer', 'no-go-tell', null],
        picsByLang: { es: ['who-is-that', null, 'say-no', 'run-to-grownup', null, 'tell-grownup', 'no-go-tell', null] },
        en: ['When I don’t know', 'who some|one is,', 'I say “NO!”', 'and I GO!',
          'Then I TELL my grown|-up.', 'I am safe and su|per!', 'No, go, tell!', 'No, go, tell!'],
        es: ['No sé quién es,', 'no sé quién es:', '¡Di|go “NO”!', '¡Y me voy!',
          'Voy con quien me cui|da', 'y le cuen|to to|do.', '¡Di que no!', '¡Ve_y cuen|ta!'],
      },
    ],
  },
];

// Songs whose audio is rendered (lesson songs from js/songs-lessons.js carry
// ready: false until then).
function songsReady(){ return SONGS.filter(s => s.ready !== false); }
function songFor(id){ return songsReady().find(s => s.id === id) || null; }
