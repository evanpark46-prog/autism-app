/* ==========================================================================
   Hero Stories: "The Mean Message" — an ORIGINAL picture book for the
   Cyberbullying lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex plays a puzzle game on the tablet next to Dad. A message pops up
   from someone in the game: "You're SO bad at this! Ha ha!" Alex's ears
   droop. Alex doesn't write back. Alex stops and tells Dad. Dad blocks the
   player: "Mean words online are never okay, and it's not your fault."
   Then Alex sends a friend a kind message: a heart and "Great job!"

   Guidance (cyberbullying for young children: if words on a screen make
   you feel bad, don't write back; tell a grown-up; block; it's not your
   fault; use kind words online).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/cyberbullying-safety--the-mean-message/, painted from the Hero
   Movie world by videos/books/cyber-mean.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the couch, Alex (lavender-white bunny, yellow hoodie) holds a tablet and leans on Dad (a grown-up bunny), who smiles kindly.',
      alt: { en: 'Alex and Dad.', es: 'Alex y papá.' } },
    play: { file: '01-play.webp',
      shows: 'Alex sits on the couch playing a puzzle game on a tablet. Dad sits nearby reading a book.',
      alt: { en: 'Alex plays a game.', es: 'Alex juega un juego.' } },
    mean: { file: '02-mean.webp',
      shows: 'Close-up of the tablet: a puzzle of colored shapes. A message pops up with an angry face, a thumbs-down and laughing marks.',
      alt: { en: 'A mean message.', es: 'Un mensaje feo.' } },
    sad: { file: '03-sad.webp',
      shows: 'Alex looks at the tablet with a sad face and droopy ears.',
      alt: { en: 'Alex feels sad.', es: 'Alex se siente mal.' } },
    stop: { file: '04-stop.webp',
      shows: 'Alex puts the tablet down on the cushion, hands off the screen.',
      alt: { en: 'Alex does not write back.', es: 'Alex no contesta.' } },
    tell: { file: '05-tell.webp',
      shows: 'Alex shows Dad the tablet. Dad puts his book down and listens.',
      alt: { en: 'Alex tells Dad.', es: 'Alex le dice a papá.' } },
    block: { file: '06-block.webp',
      shows: 'Close-up of the tablet: the angry face picture has a big red circle with a line through it.',
      alt: { en: 'Dad blocks the player.', es: 'Papá bloquea al jugador.' } },
    hug: { file: '07-hug.webp',
      shows: 'Dad gives Alex a hug on the couch. Alex’s ears are back up.',
      alt: { en: 'Dad hugs Alex.', es: 'Papá abraza a Alex.' } },
    kind: { file: '08-kind.webp',
      shows: 'Close-up of the tablet: Alex’s message to a friend shows a big heart, a star and a thumbs-up.',
      alt: { en: 'Alex sends kind words.', es: 'Alex manda palabras bonitas.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'play', pic: 'play',
        en: ['Alex played a puzzle game on the tablet.', 'Dad sat close by, reading a book.'],
        es: ['Alex jugaba un juego de rompecabezas en la tableta.', 'Papá estaba cerca, leyendo un libro.'] },
      { id: 'mean', pic: 'mean',
        en: ['Then a message popped up from someone in the game.', '“You’re SO bad at this! Ha ha!”'],
        es: ['Entonces apareció un mensaje de alguien del juego.', '“¡Juegas FATAL! ¡Ja, ja!”'] },
      { id: 'sad', pic: 'sad',
        en: ['Alex’s ears drooped.', 'The mean words made Alex feel sad inside.'],
        es: ['A Alex se le bajaron las orejas.', 'Las palabras feas hicieron que Alex se sintiera triste por dentro.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex did not write back.', 'Alex put the tablet down.'],
        es: ['Alex no contestó.', 'Alex dejó la tableta.'] },
      { id: 'tell', pic: 'tell',
        en: ['“Dad, someone wrote something mean to me.”', 'Dad put his book down and looked.'],
        es: ['“Papá, alguien me escribió algo feo.”', 'Papá dejó su libro y miró.'] },
      { id: 'block', pic: 'block',
        en: ['Dad pressed BLOCK.', 'Now that player could not send Alex any more messages.'],
        es: ['Papá tocó BLOQUEAR.', 'Ahora ese jugador ya no le podía mandar mensajes a Alex.'] },
      { id: 'hug', pic: 'hug',
        en: ['“Mean words online are never okay,” said Dad. “And it is not your fault.”', '“You did the right thing. You told me.”'],
        es: ['“Las palabras feas en internet nunca están bien”, dijo papá. “Y no es tu culpa.”', '“Hiciste lo correcto. Me lo dijiste.”'] },
      { id: 'kind', pic: 'kind',
        en: ['Then Alex sent a message to a friend.', 'A big heart, a star, and “Great job!” Kind words feel good.'],
        es: ['Luego Alex le mandó un mensaje a un amigo.', 'Un corazón grande, una estrella y “¡Muy bien!” Las palabras bonitas se sienten bien.'] },
    ],
    questions: [
      { kind: 'recall', after: 'mean', look: 'mean',
        q: { en: 'What did the message say?', es: '¿Qué decía el mensaje?' },
        choices: [
          { ok: true, icon: '😠', en: 'Something mean', es: 'Algo feo' },
          { icon: '🎂', en: 'Happy birthday', es: 'Feliz cumpleaños' },
        ],
        hint: { en: 'Good try! Look at page {page:mean}.', es: '¡Buen intento! Mira la página {page:mean}.' },
        why: { en: 'Yes! The message was mean.', es: '¡Sí! El mensaje era feo.' } },
      { kind: 'feeling', after: 'sad', look: 'sad',
        q: { en: 'How did the mean words make Alex feel?', es: '¿Cómo se sintió Alex con las palabras feas?' },
        choices: [
          { icon: '😄', en: 'Happy', es: 'Feliz' },
          { ok: true, icon: '😢', en: 'Sad', es: 'Triste' },
        ],
        hint: { en: 'Good try! Look at Alex’s ears on page {page:sad}.', es: '¡Buen intento! Mira las orejas de Alex en la página {page:sad}.' },
        why: { en: 'Yes! Mean words can hurt.', es: '¡Sí! Las palabras feas pueden lastimar.' } },
      { kind: 'predict', after: 'stop', reveal: 'tell',
        q: { en: 'Alex put the tablet down. What do you think Alex will do next?', es: 'Alex dejó la tableta. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '👨', en: 'Tell Dad', es: 'Decirle a papá' },
          { icon: '😠', en: 'Write something mean back', es: 'Contestar algo feo' },
        ],
        clueWhy: { en: 'Good thinking! Tell a grown-up.', es: '¡Bien pensado! Dile a un adulto.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'block', look: 'block',
        q: { en: 'What did Dad press?', es: '¿Qué tocó papá?' },
        choices: [
          { icon: '🎵', en: 'Play music', es: 'Poner música' },
          { ok: true, icon: '⛔', en: 'Block', es: 'Bloquear' },
        ],
        hint: { en: 'Good try! Look at page {page:block}.', es: '¡Buen intento! Mira la página {page:block}.' },
        why: { en: 'Yes! Blocking stops the mean messages.', es: '¡Sí! Bloquear detiene los mensajes feos.' } },
      { kind: 'recall', after: 'kind', look: 'kind',
        q: { en: 'What did Alex send to a friend?', es: '¿Qué le mandó Alex a un amigo?' },
        choices: [
          { ok: true, icon: '❤️', en: 'Kind words and a heart', es: 'Palabras bonitas y un corazón' },
          { icon: '👎', en: 'A thumbs-down', es: 'Un pulgar abajo' },
        ],
        hint: { en: 'Good try! Look at page {page:kind}.', es: '¡Buen intento! Mira la página {page:kind}.' },
        why: { en: 'Yes! Be kind online.', es: '¡Sí! Sé amable en internet.' } },
    ],
    recap: [
      { kind: 'cause', look: 'hug',
        q: { en: 'Was the mean message Alex’s fault?', es: '¿El mensaje feo fue culpa de Alex?' },
        choices: [
          { icon: '👍', en: 'Yes', es: 'Sí' },
          { ok: true, icon: '🙅', en: 'No, it was not Alex’s fault', es: 'No, no fue culpa de Alex' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:hug}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:hug}.' },
        why: { en: 'Yes! Mean words are never your fault.', es: '¡Sí! Las palabras feas nunca son tu culpa.' } },
      { kind: 'theme', look: 'tell',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'If words online feel mean, tell a grown-up', es: 'Si unas palabras en internet se sienten feas, dile a un adulto' },
          { icon: '🙊', en: 'Keep mean messages a secret', es: 'Guarda en secreto los mensajes feos' },
        ],
        hint: { en: 'Good try! Think about who Alex told.', es: '¡Buen intento! Piensa en a quién le dijo Alex.' },
        why: { en: 'Yes! Tell a grown-up, and be kind online.', es: '¡Sí! Dile a un adulto, y sé amable en internet.' } },
    ],
    learned: {
      en: ['If words on a screen make you feel bad, don’t write back.', 'Tell a grown-up.', 'Grown-ups can help you block mean players.', 'Mean words are never your fault.', 'Use kind words online.'],
      es: ['Si unas palabras en la pantalla te hacen sentir mal, no contestes.', 'Dile a un adulto.', 'Los adultos te pueden ayudar a bloquear a jugadores groseros.', 'Las palabras feas nunca son tu culpa.', 'Usa palabras bonitas en internet.'],
    },
  };

  BOOK_STORIES['cyberbullying-safety--the-mean-message'] = {
    topic: 'cyberbullying-safety',
    title: { en: 'The Mean Message', es: 'El mensaje feo' },
    blurb: { en: 'A new story: a mean message pops up in Alex’s game. Alex doesn’t write back, tells Dad, and sends a friend kind words instead.', es: 'Un cuento nuevo: aparece un mensaje feo en el juego de Alex. Alex no contesta, le dice a papá y le manda palabras bonitas a un amigo.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
