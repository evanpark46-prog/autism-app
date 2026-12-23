/* ==========================================================================
   Hero Stories: "Knock, Knock!" — an ORIGINAL picture book for the Privacy
   lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Little cousin Mia stays the night. At bedtime Alex closes the bedroom
   door to put on pajamas, and Mia opens it without knocking. Alex says,
   "Please knock and wait. I need privacy right now." Mia closes the door,
   knocks, and waits for "Come in!" In the morning Dad's door is closed, so
   Alex knocks and waits too: everyone gets privacy, even family.

   Guidance (privacy for young children: getting dressed and the bathroom
   are private times; it's okay to ask people to knock; we knock too).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/privacy-safety--knock-knock/, painted from the Hero Movie world
   by videos/books/priv-knock.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the bedroom, Alex (lavender-white bunny, yellow hoodie) stands by the closed door and knocks, with little knock marks by the door.',
      alt: { en: 'Alex knocks on a door.', es: 'Alex toca a la puerta.' } },
    play: { file: '01-play.webp',
      shows: 'Alex and little cousin Mia (a small bunny) build a tower of blocks on the green rug in Alex’s bedroom.',
      alt: { en: 'Alex and Mia build a tower.', es: 'Alex y Mia construyen una torre.' } },
    pajamas: { file: '02-pajamas.webp',
      shows: 'Alex stands by the closed bedroom door, holding folded blue pajamas.',
      alt: { en: 'Alex closes the door.', es: 'Alex cierra la puerta.' } },
    peek: { file: '03-peek.webp',
      shows: 'The bedroom door is open. Mia stands in the doorway holding a little toy bunny. Alex, still holding the pajamas, looks surprised.',
      alt: { en: 'Mia opens the door.', es: 'Mia abre la puerta.' } },
    say: { file: '04-say.webp',
      shows: 'Alex holds up a hand and talks to Mia in a kind, calm way. Mia nods in the doorway.',
      alt: { en: 'Alex asks Mia to knock.', es: 'Alex le pide a Mia que toque.' } },
    knock: { file: '05-knock.webp',
      shows: 'Alex, now in blue pajamas, looks at the closed door. Little marks show a knock on the door.',
      alt: { en: 'Knock, knock!', es: '¡Toc, toc!' } },
    come: { file: '06-come.webp',
      shows: 'Alex in pajamas holds the door open. Mia comes in with the toy bunny, smiling.',
      alt: { en: 'Mia comes in.', es: 'Mia entra.' } },
    dadDoor: { file: '07-dad-door.webp',
      shows: 'In the morning, Alex knocks on Dad’s closed door and waits, with little knock marks by the door.',
      alt: { en: 'Alex knocks on Dad’s door.', es: 'Alex toca a la puerta de papá.' } },
    dad: { file: '08-dad.webp',
      shows: 'Dad (a grown-up bunny) opens the door with a big smile. Alex and Mia grin.',
      alt: { en: 'Dad says, “Come in!”', es: 'Papá dice: “¡Pasen!”' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'play', pic: 'play',
        en: ['Cousin Mia came to stay the night.', 'Alex and Mia built a tall block tower.'],
        es: ['La prima Mia vino a quedarse a dormir.', 'Alex y Mia construyeron una torre alta de bloques.'] },
      { id: 'pajamas', pic: 'pajamas',
        en: ['Bedtime! Alex went to put on pajamas.', 'Alex closed the bedroom door.'],
        es: ['¡Hora de dormir! Alex fue a ponerse la pijama.', 'Alex cerró la puerta del cuarto.'] },
      { id: 'peek', pic: 'peek',
        en: ['The door opened. There was Mia!', '“Alex, look at my toy bunny!”'],
        es: ['La puerta se abrió. ¡Ahí estaba Mia!', '“¡Alex, mira mi conejito de peluche!”'] },
      { id: 'say', pic: 'say',
        en: ['“Please knock and wait,” said Alex. “I need privacy right now.”', '“Okay!” said Mia, and she closed the door.'],
        es: ['“Por favor, toca y espera”, dijo Alex. “Ahora necesito privacidad.”', '“¡Está bien!”, dijo Mia, y cerró la puerta.'] },
      { id: 'knock', pic: 'knock',
        en: ['Alex put on pajamas. Then, knock, knock!', '“Just a minute!” said Alex.'],
        es: ['Alex se puso la pijama. Y luego, ¡toc, toc!', '“¡Un momento!”, dijo Alex.'] },
      { id: 'come', pic: 'come',
        en: ['Alex opened the door. “Come in!”', '“Thank you for knocking, Mia.”'],
        es: ['Alex abrió la puerta. “¡Pasa!”', '“Gracias por tocar, Mia.”'] },
      { id: 'dadDoor', pic: 'dadDoor',
        en: ['In the morning, Dad’s door was closed.', 'Alex knocked and waited. Knock, knock!'],
        es: ['En la mañana, la puerta de papá estaba cerrada.', 'Alex tocó y esperó. ¡Toc, toc!'] },
      { id: 'dad', pic: 'dad',
        en: ['“Come in!” said Dad.', 'Knock and wait. Everyone gets privacy!'],
        es: ['“¡Pasen!”, dijo papá.', 'Toca y espera. ¡Todo el mundo merece privacidad!'] },
    ],
    questions: [
      { kind: 'recall', after: 'pajamas', look: 'pajamas',
        q: { en: 'What did Alex do before putting on pajamas?', es: '¿Qué hizo Alex antes de ponerse la pijama?' },
        choices: [
          { ok: true, icon: '🚪', en: 'Closed the door', es: 'Cerró la puerta' },
          { icon: '🪟', en: 'Opened the window', es: 'Abrió la ventana' },
        ],
        hint: { en: 'Good try! Look at page {page:pajamas}.', es: '¡Buen intento! Mira la página {page:pajamas}.' },
        why: { en: 'Yes! Getting dressed is a private time.', es: '¡Sí! Cambiarse de ropa es un momento privado.' } },
      { kind: 'predict', after: 'peek', reveal: 'say',
        q: { en: 'Mia walked right in. What do you think Alex will say?', es: 'Mia entró sin tocar. ¿Qué crees que dirá Alex?' },
        choices: [
          { icon: '🤐', en: 'Nothing at all', es: 'Nada' },
          { clue: true, icon: '✊', en: '“Please knock and wait”', es: '“Por favor, toca y espera”' },
        ],
        clueWhy: { en: 'Good thinking! It’s okay to ask for privacy.', es: '¡Bien pensado! Está bien pedir privacidad.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'say', look: 'say',
        q: { en: 'Alex said, “I need privacy.” What does privacy mean?', es: 'Alex dijo: “Necesito privacidad.” ¿Qué quiere decir privacidad?' },
        choices: [
          { ok: true, icon: '🚪', en: 'Time to be by yourself', es: 'Un rato para estar a solas' },
          { icon: '🍌', en: 'A kind of snack', es: 'Un tipo de merienda' },
        ],
        hint: { en: 'Good try! Look at page {page:say}.', es: '¡Buen intento! Mira la página {page:say}.' },
        why: { en: 'Yes! Privacy means time and space to be by yourself.', es: '¡Sí! Privacidad es tener tiempo y espacio a solas.' } },
      { kind: 'recall', after: 'knock', look: 'knock',
        q: { en: 'What did Mia do the next time?', es: '¿Qué hizo Mia la siguiente vez?' },
        choices: [
          { icon: '🏃', en: 'Ran right in', es: 'Entró corriendo' },
          { ok: true, icon: '✊', en: 'Knocked and waited', es: 'Tocó y esperó' },
        ],
        hint: { en: 'Good try! Look at page {page:knock}.', es: '¡Buen intento! Mira la página {page:knock}.' },
        why: { en: 'Yes! Mia listened to Alex.', es: '¡Sí! Mia escuchó a Alex.' } },
      { kind: 'feeling', after: 'come', look: 'come',
        q: { en: 'How did Mia feel when she came in?', es: '¿Qué sintió Mia cuando entró?' },
        choices: [
          { ok: true, icon: '😄', en: 'Happy', es: 'Alegría' },
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
        ],
        hint: { en: 'Good try! Look at page {page:come}.', es: '¡Buen intento! Mira la página {page:come}.' },
        why: { en: 'Yes! Asking kindly kept everyone friends.', es: '¡Sí! Pedirlo con amabilidad hizo que siguieran felices.' } },
    ],
    recap: [
      { kind: 'cause', look: 'dadDoor',
        q: { en: 'Why did Alex knock on Dad’s door?', es: '¿Por qué Alex tocó a la puerta de papá?' },
        choices: [
          { icon: '🥁', en: 'To make a loud noise', es: 'Para hacer mucho ruido' },
          { ok: true, icon: '🚪', en: 'Dad gets privacy too', es: 'Papá también merece privacidad' },
        ],
        hint: { en: 'Good try! Look at page {page:dadDoor}.', es: '¡Buen intento! Mira la página {page:dadDoor}.' },
        why: { en: 'Yes! Everyone gets privacy, even grown-ups.', es: '¡Sí! Todo el mundo merece privacidad, también los adultos.' } },
      { kind: 'theme', look: 'say',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '✊', en: 'Knock and wait. Everyone gets privacy.', es: 'Toca y espera. Todo el mundo merece privacidad.' },
          { icon: '🏃', en: 'Always walk right in', es: 'Siempre entra sin tocar' },
        ],
        hint: { en: 'Good try! Think about what Alex said to Mia.', es: '¡Buen intento! Piensa en lo que Alex le dijo a Mia.' },
        why: { en: 'Yes! That’s how we give each other privacy.', es: '¡Sí! Así nos damos privacidad unos a otros.' } },
    ],
    learned: {
      en: ['Getting dressed and using the bathroom are private times.', 'It’s okay to say, “Please knock and wait.”', 'Knock on a closed door and wait for “Come in.”', 'Everyone gets privacy, even family.'],
      es: ['Cambiarse de ropa e ir al baño son momentos privados.', 'Está bien decir: “Por favor, toca y espera.”', 'Toca a una puerta cerrada y espera a que te digan “Pasa”.', 'Todo el mundo merece privacidad, también la familia.'],
    },
  };

  BOOK_STORIES['privacy-safety--knock-knock'] = {
    topic: 'privacy-safety',
    title: { en: 'Knock, Knock!', es: '¡Toc, toc!' },
    blurb: { en: 'A new story: little cousin Mia walks in while Alex is getting into pajamas, and Alex kindly asks, “Please knock and wait.”', es: 'Un cuento nuevo: la prima Mia entra mientras Alex se pone la pijama, y Alex le pide con amabilidad: “Por favor, toca y espera.”' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
