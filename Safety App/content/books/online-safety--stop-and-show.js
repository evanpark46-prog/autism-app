/* ==========================================================================
   Hero Stories: "Stop and Show" — an ORIGINAL picture book for the Online
   Safety lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex plays a bunny garden game on the tablet next to Grandma. A big
   flashing box pops up: a present and a TAP HERE button. Alex stops, does
   not tap, and shows Grandma, who closes it: "That's a trick to get you to
   tap." Later a little chat bubble from someone Alex doesn't know says,
   "Hi! What's your name?" Alex stops and shows again. Grandma turns chat
   off. Alex's rule: when something pops up, stop and show a grown-up.

   Guidance (online safety for young children: don't tap pop-ups; never
   talk to people you don't know online; stop and show a grown-up).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/online-safety--stop-and-show/, painted from the Hero Movie world
   by videos/books/online-stop.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the couch, Alex (lavender-white bunny, yellow hoodie) holds up a tablet to show Grandma (an older bunny with glasses).',
      alt: { en: 'Alex shows Grandma the tablet.', es: 'Alex le enseña la tableta a la abuela.' } },
    play: { file: '01-play.webp',
      shows: 'Alex sits on the couch playing a game on a tablet. Grandma sits nearby with her knitting.',
      alt: { en: 'Alex plays a game.', es: 'Alex juega un juego.' } },
    game: { file: '02-game.webp',
      shows: 'Close-up of the tablet: a little garden game with carrots and a bunny watering them.',
      alt: { en: 'The garden game.', es: 'El juego del jardín.' } },
    popup: { file: '03-popup.webp',
      shows: 'Close-up of the tablet: a big flashing box covers the game, with a present, stars, and a big green button.',
      alt: { en: 'A big box pops up!', es: '¡Sale un cuadro grande!' } },
    stop: { file: '04-stop.webp',
      shows: 'Alex holds the tablet away and keeps fingers off the screen, then turns toward Grandma.',
      alt: { en: 'Alex stops.', es: 'Alex se detiene.' } },
    show: { file: '05-show.webp',
      shows: 'Grandma looks at the tablet with Alex and taps the little X to close the box.',
      alt: { en: 'Grandma closes it.', es: 'La abuela lo cierra.' } },
    chat: { file: '06-chat.webp',
      shows: 'Close-up of the tablet: a small chat bubble with a waving hand and a question mark, from a picture of someone Alex doesn’t know.',
      alt: { en: 'A message from someone new.', es: 'Un mensaje de alguien desconocido.' } },
    again: { file: '07-again.webp',
      shows: 'Alex holds the tablet up to Grandma again. Grandma smiles and nods.',
      alt: { en: 'Alex shows Grandma again.', es: 'Alex se lo enseña otra vez a la abuela.' } },
    hug: { file: '08-hug.webp',
      shows: 'Alex and Grandma give each other a high five on the couch. The tablet rests on the cushion.',
      alt: { en: 'Alex and Grandma high-five.', es: 'Alex y la abuela chocan las manos.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'play', pic: 'play',
        en: ['Alex sat on the couch with Grandma.', 'Alex played a game on the tablet.'],
        es: ['Alex estaba en el sillón con la abuela.', 'Alex jugaba un juego en la tableta.'] },
      { id: 'game', pic: 'game',
        en: ['In the game, a bunny watered carrots.', 'Grow, carrots, grow!'],
        es: ['En el juego, un conejito regaba zanahorias.', '¡Crezcan, zanahorias, crezcan!'] },
      { id: 'popup', pic: 'popup',
        en: ['Then, pop! A big box covered the game.', 'It had a present, stars, and a big button that said TAP HERE!'],
        es: ['De pronto, ¡pum! Un cuadro grande tapó el juego.', 'Tenía un regalo, estrellas y un botón grande que decía ¡TOCA AQUÍ!'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex wanted the present. But Alex did not tap.', 'Alex stopped. “Grandma, look!”'],
        es: ['Alex quería el regalo. Pero Alex no lo tocó.', 'Alex se detuvo. “¡Abuela, mira!”'] },
      { id: 'show', pic: 'show',
        en: ['“That’s a trick to make you tap,” said Grandma.', 'She tapped the little X. The box went away.'],
        es: ['“Es un truco para que lo toques”, dijo la abuela.', 'Tocó la X chiquita. El cuadro desapareció.'] },
      { id: 'chat', pic: 'chat',
        en: ['Later, a little bubble popped up.', '“Hi! What’s your name?” It was from someone Alex did not know.'],
        es: ['Más tarde, salió una burbujita.', '“¡Hola! ¿Cómo te llamas?” Era de alguien que Alex no conocía.'] },
      { id: 'again', pic: 'again',
        en: ['Alex did not answer. Alex stopped and showed Grandma again.', 'Grandma turned the chat off.'],
        es: ['Alex no contestó. Alex se detuvo y se lo enseñó otra vez a la abuela.', 'La abuela apagó el chat.'] },
      { id: 'hug', pic: 'hug',
        en: ['“You stopped and showed me,” said Grandma. “That’s just right!”', 'Stop and show. High five!'],
        es: ['“Te detuviste y me lo enseñaste”, dijo la abuela. “¡Así se hace!”', 'Para y enseña. ¡Choca esos cinco!'] },
    ],
    questions: [
      { kind: 'recall', after: 'popup', look: 'popup',
        q: { en: 'What covered the game?', es: '¿Qué tapó el juego?' },
        choices: [
          { ok: true, icon: '🎁', en: 'A big box with a present', es: 'Un cuadro grande con un regalo' },
          { icon: '🥕', en: 'A carrot', es: 'Una zanahoria' },
        ],
        hint: { en: 'Good try! Look at page {page:popup}.', es: '¡Buen intento! Mira la página {page:popup}.' },
        why: { en: 'Yes! A pop-up box covered the game.', es: '¡Sí! Un cuadro emergente tapó el juego.' } },
      { kind: 'predict', after: 'popup', reveal: 'stop',
        q: { en: 'The button says TAP HERE. What do you think Alex will do?', es: 'El botón dice TOCA AQUÍ. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '👆', en: 'Tap it', es: 'Tocarlo' },
          { clue: true, icon: '✋', en: 'Stop and show Grandma', es: 'Detenerse y enseñárselo a la abuela' },
        ],
        clueWhy: { en: 'Good thinking! Don’t tap. Show a grown-up.', es: '¡Bien pensado! No lo toques. Enséñaselo a un adulto.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'show', look: 'show',
        q: { en: 'What did Grandma tap?', es: '¿Qué tocó la abuela?' },
        choices: [
          { icon: '🟢', en: 'The big green button', es: 'El botón verde grande' },
          { ok: true, icon: '❌', en: 'The little X', es: 'La X chiquita' },
        ],
        hint: { en: 'Good try! Look at page {page:show}.', es: '¡Buen intento! Mira la página {page:show}.' },
        why: { en: 'Yes! Grandma closed the trick box.', es: '¡Sí! La abuela cerró el cuadro del truco.' } },
      { kind: 'recall', after: 'again', look: 'again',
        q: { en: 'Someone Alex didn’t know asked, “What’s your name?” What did Alex do?', es: 'Alguien que Alex no conocía preguntó: “¿Cómo te llamas?” ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '👵', en: 'Showed Grandma', es: 'Se lo enseñó a la abuela' },
          { icon: '⌨️', en: 'Typed Alex’s name', es: 'Escribió su nombre' },
        ],
        hint: { en: 'Good try! Look at page {page:again}.', es: '¡Buen intento! Mira la página {page:again}.' },
        why: { en: 'Yes! Don’t talk to people you don’t know online.', es: '¡Sí! No hables con gente que no conoces en internet.' } },
      { kind: 'feeling', after: 'hug', look: 'hug',
        q: { en: 'How did Alex feel at the end?', es: '¿Qué sintió Alex al final?' },
        choices: [
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
          { ok: true, icon: '😄', en: 'Happy and proud', es: 'Alegría y orgullo' },
        ],
        hint: { en: 'Good try! Look at page {page:hug}.', es: '¡Buen intento! Mira la página {page:hug}.' },
        why: { en: 'Yes! Alex made safe choices.', es: '¡Sí! Alex tomó decisiones seguras.' } },
    ],
    recap: [
      { kind: 'cause', look: 'show',
        q: { en: 'Why didn’t Alex tap the big button?', es: '¿Por qué Alex no tocó el botón grande?' },
        choices: [
          { ok: true, icon: '🪤', en: 'It might be a trick', es: 'Podía ser un truco' },
          { icon: '😴', en: 'Alex was sleepy', es: 'Alex tenía sueño' },
        ],
        hint: { en: 'Good try! Look at what Grandma said on page {page:show}.', es: '¡Buen intento! Mira lo que dijo la abuela en la página {page:show}.' },
        why: { en: 'Yes! Pop-ups can be tricks.', es: '¡Sí! Los cuadros que aparecen pueden ser trucos.' } },
      { kind: 'theme', look: 'again',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '👆', en: 'Tap every button', es: 'Toca todos los botones' },
          { ok: true, icon: '✋', en: 'When something pops up, stop and show a grown-up', es: 'Cuando algo aparece, detente y enséñaselo a un adulto' },
        ],
        hint: { en: 'Good try! Think about what Alex did two times.', es: '¡Buen intento! Piensa en lo que hizo Alex dos veces.' },
        why: { en: 'Yes! Stop and show.', es: '¡Sí! Para y enseña.' } },
    ],
    learned: {
      en: ['If something pops up, don’t tap it.', 'Stop and show a grown-up.', 'Don’t talk to people you don’t know online.', 'Never tell your name to someone online.'],
      es: ['Si algo aparece en la pantalla, no lo toques.', 'Detente y enséñaselo a un adulto.', 'No hables con gente que no conoces en internet.', 'Nunca le digas tu nombre a alguien en internet.'],
    },
  };

  BOOK_STORIES['online-safety--stop-and-show'] = {
    topic: 'online-safety',
    title: { en: 'Stop and Show', es: 'Para y enseña' },
    blurb: { en: 'A new story: a flashing TAP HERE box and a message from someone new pop up in Alex’s game, and Alex stops and shows Grandma.', es: 'Un cuento nuevo: un cuadro de ¡TOCA AQUÍ! y un mensaje de alguien desconocido aparecen en el juego de Alex, y Alex se detiene y se lo enseña a la abuela.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
