/* ==========================================================================
   Hero Stories: "I Like What I Like" — an ORIGINAL picture book for the
   Knowing My Rights lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   On show-and-tell day Alex brings a shiny blue toy train. Gus laughs:
   "Trains are for babies!" Alex's ears droop. Alex tells Ms. Bell, who says
   everyone can like what they like, and everyone gets to be treated kindly.
   Gus says sorry and asks to see the train; they play together.

   Guidance (rights for young children: the right to be yourself and to be
   treated with kindness and respect; tell a grown-up when someone is
   unkind; sorry helps fix things).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/rights-safety--i-like-what-i-like/, painted from the Hero Movie
   world by videos/books/rights-train.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Alex (lavender-white bunny, yellow hoodie) proudly holds up a shiny blue toy train and smiles.',
      alt: { en: 'Alex and the blue train.', es: 'Alex y el tren azul.' } },
    train: { file: '01-train.webp',
      shows: 'In the classroom, Alex holds up a blue toy train for show-and-tell, smiling.',
      alt: { en: 'Show-and-tell day.', es: 'Día de mostrar y contar.' } },
    gus: { file: '02-gus.webp',
      shows: 'Gus (a raccoon in a red hoodie) laughs and points at the train.',
      alt: { en: 'Gus laughs at the train.', es: 'Gus se ríe del tren.' } },
    sad: { file: '03-sad.webp',
      shows: 'Close-up of Alex holding the train with drooping ears and a sad face.',
      alt: { en: 'Alex feels sad.', es: 'Alex se siente triste.' } },
    tell: { file: '04-tell.webp',
      shows: 'Alex talks to Ms. Bell (an elephant teacher), who bends down to listen.',
      alt: { en: 'Alex tells Ms. Bell.', es: 'Alex le cuenta a la maestra Bell.' } },
    bell: { file: '05-bell.webp',
      shows: 'Ms. Bell talks kindly to Gus and Alex, with an open hand.',
      alt: { en: 'Ms. Bell talks to everyone.', es: 'La maestra Bell habla con todos.' } },
    sorry: { file: '06-sorry.webp',
      shows: 'Gus looks down a little and says sorry to Alex.',
      alt: { en: 'Gus says sorry.', es: 'Gus pide perdón.' } },
    see: { file: '07-see.webp',
      shows: 'Gus leans in, curious, as Alex shows the train.',
      alt: { en: '“Can I see your train?”', es: '“¿Puedo ver tu tren?”' } },
    play: { file: '08-play.webp',
      shows: 'Alex and Gus laugh together beside the toy train and a little track on a play mat.',
      alt: { en: 'Alex and Gus play trains.', es: 'Alex y Gus juegan con el tren.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'train', pic: 'train',
        en: ['It was show-and-tell day.', 'Alex brought a shiny blue train.'],
        es: ['Era el día de mostrar y contar.', 'Alex trajo un tren azul y brillante.'] },
      { id: 'gus', pic: 'gus',
        en: ['Gus laughed.', '“Trains are for babies!”'],
        es: ['Gus se rio.', '“¡Los trenes son para bebés!”'] },
      { id: 'sad', pic: 'sad',
        en: ['Alex’s ears drooped.', 'Alex felt sad.'],
        es: ['A Alex se le cayeron las orejas.', 'Alex se sintió triste.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex told Ms. Bell,', '“Gus laughed at my train.”'],
        es: ['Alex le dijo a la maestra Bell:', '“Gus se rio de mi tren.”'] },
      { id: 'bell', pic: 'bell',
        en: ['Ms. Bell said, “Everyone can like what they like.', 'And everyone gets to be treated kindly.”'],
        es: ['La maestra Bell dijo: “A cada quien le puede gustar lo que le gusta.', 'Y todos merecen que los traten con amabilidad.”'] },
      { id: 'sorry', pic: 'sorry',
        en: ['Gus looked at Alex.', '“Sorry, Alex.”'],
        es: ['Gus miró a Alex.', '“Perdón, Alex.”'] },
      { id: 'see', pic: 'see',
        en: ['“Can I see your train?” asked Gus.', '“Sure!” said Alex. “It goes choo-choo!”'],
        es: ['“¿Puedo ver tu tren?”, preguntó Gus.', '“¡Claro!”, dijo Alex. “¡Hace chu-chu!”'] },
      { id: 'play', pic: 'play',
        en: ['Alex and Gus played trains together.', 'Alex likes trains, and that is okay!'],
        es: ['Alex y Gus jugaron con el tren.', 'A Alex le gustan los trenes, ¡y eso está bien!'] },
    ],
    questions: [
      { kind: 'recall', after: 'train', look: 'train',
        q: { en: 'What did Alex bring for show-and-tell?', es: '¿Qué trajo Alex para mostrar y contar?' },
        choices: [
          { ok: true, icon: '🚂', en: 'A train', es: 'Un tren' },
          { icon: '⚽', en: 'A ball', es: 'Una pelota' },
        ],
        hint: { en: 'Good try! Look at page {page:train}.', es: '¡Buen intento! Mira la página {page:train}.' },
        why: { en: 'Yes! A shiny blue train.', es: '¡Sí! Un tren azul y brillante.' } },
      { kind: 'feeling', after: 'sad', look: 'sad',
        q: { en: 'How did Alex feel when Gus laughed?', es: '¿Cómo se sintió Alex cuando Gus se rio?' },
        choices: [
          { icon: '😄', en: 'Happy', es: 'Feliz' },
          { ok: true, icon: '😢', en: 'Sad', es: 'Triste' },
        ],
        hint: { en: 'Good try! Look at Alex’s ears on page {page:sad}.', es: '¡Buen intento! Mira las orejas de Alex en la página {page:sad}.' },
        why: { en: 'Yes! Alex felt sad.', es: '¡Sí! Alex se sintió triste.' } },
      { kind: 'recall', after: 'tell', look: 'tell',
        q: { en: 'Who did Alex tell?', es: '¿A quién le contó Alex?' },
        choices: [
          { ok: true, icon: '👩‍🏫', en: 'Ms. Bell', es: 'A la maestra Bell' },
          { icon: '🤐', en: 'Nobody', es: 'A nadie' },
        ],
        hint: { en: 'Good try! Look at page {page:tell}.', es: '¡Buen intento! Mira la página {page:tell}.' },
        why: { en: 'Yes! Alex told a grown-up.', es: '¡Sí! Alex le contó a una adulta.' } },
      { kind: 'predict', after: 'bell', reveal: 'sorry',
        q: { en: 'Ms. Bell talked to Gus. What do you think Gus will do?', es: 'La maestra Bell habló con Gus. ¿Qué crees que hará Gus?' },
        choices: [
          { icon: '😂', en: 'Laugh more', es: 'Reírse más' },
          { clue: true, icon: '🙏', en: 'Say sorry', es: 'Pedir perdón' },
        ],
        clueWhy: { en: 'Good thinking! Saying sorry helps fix things.', es: '¡Bien pensado! Pedir perdón ayuda a arreglar las cosas.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'see', look: 'see',
        q: { en: 'What did Gus ask?', es: '¿Qué preguntó Gus?' },
        choices: [
          { icon: '🏠', en: 'To go home', es: 'Si podía irse a casa' },
          { ok: true, icon: '🚂', en: 'To see the train', es: 'Si podía ver el tren' },
        ],
        hint: { en: 'Good try! Look at page {page:see}.', es: '¡Buen intento! Mira la página {page:see}.' },
        why: { en: 'Yes! Gus wanted to see the train.', es: '¡Sí! Gus quería ver el tren.' } },
    ],
    recap: [
      { kind: 'cause', look: 'tell',
        q: { en: 'Why did Alex tell Ms. Bell?', es: '¿Por qué Alex le contó a la maestra Bell?' },
        choices: [
          { ok: true, icon: '😢', en: 'Gus laughed, and Alex felt sad', es: 'Gus se rio y Alex se sintió triste' },
          { icon: '🍪', en: 'Alex wanted a snack', es: 'Alex quería un refrigerio' },
        ],
        hint: { en: 'Good try! Look at page {page:gus}.', es: '¡Buen intento! Mira la página {page:gus}.' },
        why: { en: 'Yes! When someone is unkind, tell a grown-up.', es: '¡Sí! Cuando alguien no es amable, cuéntale a un adulto.' } },
      { kind: 'theme', look: 'bell',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🚫', en: 'Only some toys are okay to like', es: 'Solo algunos juguetes pueden gustar' },
          { ok: true, icon: '💛', en: 'You can like what you like, and everyone should be kind', es: 'Te puede gustar lo que te gusta, y todos deben ser amables' },
        ],
        hint: { en: 'Good try! Think about what Ms. Bell said.', es: '¡Buen intento! Piensa en lo que dijo la maestra Bell.' },
        why: { en: 'Yes! Like what you like, and be kind.', es: '¡Sí! Te puede gustar lo que te gusta, y hay que ser amables.' } },
    ],
    learned: {
      en: ['You can like what you like.', 'Everyone has the right to be treated kindly.', 'If someone is unkind, tell a grown-up.', 'Saying sorry helps fix things.', 'Sharing what you love can make new friends.'],
      es: ['Te puede gustar lo que te gusta.', 'Todos tienen derecho a que los traten con amabilidad.', 'Si alguien no es amable, cuéntale a un adulto.', 'Pedir perdón ayuda a arreglar las cosas.', 'Compartir lo que te gusta puede darte nuevas amistades.'],
    },
  };

  BOOK_STORIES['rights-safety--i-like-what-i-like'] = {
    topic: 'rights-safety',
    title: { en: 'I Like What I Like', es: 'Me gusta lo que me gusta' },
    blurb: { en: 'A new story: Gus laughs at Alex’s toy train. Ms. Bell says everyone can like what they like, and everyone gets to be treated kindly.', es: 'Un cuento nuevo: Gus se ríe del tren de Alex. La maestra Bell dice que a cada quien le puede gustar lo que le gusta, y que todos merecen amabilidad.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
