// Tune: "Frère Jacques" (defined in js/song-tunes.js).
addSong({
  id: 'secrets-safety',
  tune: 'frere-jacques',
  v: 1,
  title: { en: 'Fun Surprise or Yucky Secret?', es: '¿Sorpresa o secreto feo?' },
  hook: {
    en: 'A fun surprise is OK to keep for a little while. A yucky secret? Tell a grown-up!',
    es: 'Una sorpresa divertida se guarda un ratito. ¿Un secreto feo? ¡Cuéntaselo a un adulto!',
  },
  verses: [
    {
      pics: ['secret-present', null, 'secret-for-mom', null, 'secret-surprise', null, 'secret-soon', null],
      en: ['Here’s a pres|ent,', 'here’s a pres|ent,', 'just for Mom,', 'just for Mom!',
        '“That’s a fun sur|prise!” Yay!', '“That’s a fun sur|prise!” Yay!', 'Soon she’ll know!', 'Soon she’ll know!'],
      es: ['Un re|ga|lo,', 'un re|ga|lo,', '¡sor|pre|sa!', '¡sor|pre|sa!',
        '“¡Qué sor|pre|sa! ¡Qué bien!”', '“¡Qué sor|pre|sa! ¡Qué bien!”', '¡Fal+|ta po|qui+|to!', '¡Fal+|ta po|qui+|to!'],
    },
    {
      pics: ['secret-dont-tell', null, 'secret-yucky', null, 'secret-no-yucky', null, 'secret-will-tell', null],
      en: ['“Don’t tell your mom,”', '“don’t tell your mom!”', 'Yuck|y, yuck!', 'Tum|my hurts!',
        '“No! No yuck|y se|crets!”', '“No! No yuck|y se|crets!”', 'I will tell!', 'I will tell!'],
      es: ['“No le di|gas', 'a tu ma|má.”', '¡Qué fe|o!', '¡Qué mie|do!',
        '“¡No! ¡Se|cre|tos fe+|os no!”', '“¡No! ¡Se|cre|tos fe+|os no!”', '¡Lo cuen|to!', '¡Lo cuen|to!'],
    },
    {
      pics: ['secret-see-mom', null, 'secret-say', null, 'secret-tell-mom', null, 'secret-will-tell', null],
      en: ['Here’s my grown|-up,', 'here’s my grown|-up.', 'I can say,', 'I can say:',
        '“I have a yuck|y se+|cret.”', '“I have a yuck|y se+|cret.”', 'I will tell!', 'I will tell!'],
      es: ['Ve|o_a ma|má,', 've|o_a ma|má,', 'le di|go,', 'le di|go:',
        '“Ten|go_un se|cre|to fe+|o.”', '“Ten|go_un se|cre|to fe+|o.”', '¡Lo cuen|to!', '¡Lo cuen|to!'],
    },
    {
      pics: ['secret-keep', null, 'secret-ask', null, 'secret-is-surprise', null, 'secret-fun-wait', 'secret-will-tell'],
      en: ['“Keep a se|cret?”', '“Keep a se|cret?”', 'First I ask,', 'first I ask:',
        '“Is it a sur|prise?”~', '“Is it a sur|prise?”~', 'Fun? I’ll wait.', 'Yuck|y? Tell!'],
      es: ['“¿Un se|cre|to?', '¿un se|cre|to?”', 'Pre|gun|to,', 'pre|gun|to:',
        '“¿Es u|na sor|pre|sa?”', '“¿Es u|na sor|pre|sa?”', '¿Sor+|pre|sa? ¡Bien!', '¿Fe+|o? ¡Lo cuen+|to!'],
    },
  ],
});
