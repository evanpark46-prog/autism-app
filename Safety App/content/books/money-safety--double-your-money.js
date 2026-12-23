/* ==========================================================================
   Hero Stories: "Double Your Money?" — an ORIGINAL picture book for the
   Money & Scam Safety lesson (not the lesson story).
   The 1st–3rd story (band 0) of the lesson's three original stories.

   Alex runs a lemonade stand, and the coin jar fills up. A big kid, Max,
   offers to "double your money": give him all the coins today and he'll
   bring back twice as many tomorrow. Something feels funny. Alex says,
   "I need to check with my dad first." Max rushes: "This deal ends now!"
   Dad: "If it sounds too good to be true, it is probably a trick." When
   they come back, Max is gone. Alex keeps every coin.

   Guidance (money safety, early grades: nobody can magically double your
   money; too good to be true = a trick; tricks rush you; check with a
   grown-up before giving money; real deals can wait).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/money-safety--double-your-money/, painted from the Hero Movie
   world by videos/books/money-lemon.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the sidewalk, Alex (lavender-white bunny, yellow hoodie) stands behind a lemonade stand with a jar full of coins. Dad (a tall bunny in a straw hat) smiles beside Alex.',
      alt: { en: 'Alex and Dad at the lemonade stand.', es: 'Alex y papá en el puesto de limonada.' } },
    stand: { file: '01-stand.webp',
      shows: 'Alex smiles behind the lemonade stand. A glass jar on the table is full of shiny coins.',
      alt: { en: 'The coin jar is full.', es: 'El frasco de monedas está lleno.' } },
    max: { file: '02-max.webp',
      shows: 'A big kid, Max (a cat in a green hoodie), walks up to the stand with a big smile.',
      alt: { en: 'Max walks up.', es: 'Max se acerca.' } },
    offer: { file: '03-offer.webp',
      shows: 'Max points at the coin jar. A thought bubble shows two jars of coins.',
      alt: { en: '“Double your money?”', es: '“¿Duplicar tu dinero?”' } },
    think: { file: '04-think.webp',
      shows: 'Close-up of Alex looking at the coin jar with an unsure face, one hand on the tummy.',
      alt: { en: 'Alex feels unsure.', es: 'Alex tiene dudas.' } },
    check: { file: '05-check.webp',
      shows: 'Alex holds up a hand and speaks. Max frowns and points at the jar as if to say hurry.',
      alt: { en: '“I need to check with my dad.”', es: '“Tengo que preguntarle a mi papá.”' } },
    dad: { file: '06-dad.webp',
      shows: 'In front of the house, Alex talks to Dad. Dad listens and answers kindly.',
      alt: { en: 'Alex tells Dad.', es: 'Alex le cuenta a papá.' } },
    gone: { file: '07-gone.webp',
      shows: 'Alex and Dad stand at the lemonade stand. The sidewalk is empty; Max is gone.',
      alt: { en: 'Max is gone.', es: 'Max ya no está.' } },
    proud: { file: '08-proud.webp',
      shows: 'Alex hugs the coin jar and smiles. Dad gives Alex a thumbs-up.',
      alt: { en: 'Alex kept every coin.', es: 'Alex se quedó con todas las monedas.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'stand', pic: 'stand',
        en: ['Alex had a lemonade stand. Each cup cost 25 cents.', 'By lunch, the jar was full of coins!'],
        es: ['Alex tenía un puesto de limonada. Cada vaso costaba 25 centavos.', '¡Para el mediodía, el frasco estaba lleno de monedas!'] },
      { id: 'max', pic: 'max',
        en: ['A big kid named Max walked up.', '“Nice jar,” said Max. “Want to double your money?”'],
        es: ['Un chico grande llamado Max se acercó.', '“Qué buen frasco”, dijo Max. “¿Quieres duplicar tu dinero?”'] },
      { id: 'offer', pic: 'offer',
        en: ['“Give me all your coins today.', 'Tomorrow I’ll bring back twice as many!”'],
        es: ['“Dame todas tus monedas hoy.', '¡Mañana te traigo el doble!”'] },
      { id: 'think', pic: 'think',
        en: ['Alex looked at the jar. Alex had worked hard for those coins.', 'Something felt funny in Alex’s tummy.'],
        es: ['Alex miró el frasco. Alex había trabajado mucho por esas monedas.', 'Alex sintió algo raro en la barriga.'] },
      { id: 'check', pic: 'check',
        en: ['“I need to check with my dad first,” said Alex.', 'Max frowned. “Hurry! This deal ends now!”'],
        es: ['“Primero tengo que preguntarle a mi papá”, dijo Alex.', 'Max frunció el ceño. “¡Rápido! ¡Esta oferta se acaba ahora!”'] },
      { id: 'dad', pic: 'dad',
        en: ['Alex ran to tell Dad everything.', 'Dad said, “If it sounds too good to be true, it is probably a trick.”'],
        es: ['Alex corrió a contarle todo a papá.', 'Papá dijo: “Si suena demasiado bueno para ser verdad, seguro es un truco”.'] },
      { id: 'gone', pic: 'gone',
        en: ['When they came back, Max was gone.', '“Real deals don’t rush you,” said Dad.'],
        es: ['Cuando regresaron, Max ya no estaba.', '“Las ofertas de verdad no te apuran”, dijo papá.'] },
      { id: 'proud', pic: 'proud',
        en: ['Alex kept every coin.', '“I checked first!” said Alex. Dad gave Alex a big thumbs-up.'],
        es: ['Alex se quedó con todas las monedas.', '“¡Pregunté primero!”, dijo Alex. Papá le hizo a Alex un gran pulgar arriba.'] },
    ],
    questions: [
      { kind: 'recall', after: 'stand', look: 'stand',
        q: { en: 'What was Alex selling?', es: '¿Qué vendía Alex?' },
        choices: [
          { ok: true, icon: '🍋', en: 'Lemonade', es: 'Limonada' },
          { icon: '🍪', en: 'Cookies', es: 'Galletas' },
        ],
        hint: { en: 'Good try! Look at page {page:stand}.', es: '¡Buen intento! Mira la página {page:stand}.' },
        why: { en: 'Yes! Alex had a lemonade stand.', es: '¡Sí! Alex tenía un puesto de limonada.' } },
      { kind: 'infer', after: 'offer', look: 'offer',
        q: { en: 'What did Max really want?', es: '¿Qué quería Max en realidad?' },
        choices: [
          { icon: '🥤', en: 'A cup of lemonade', es: 'Un vaso de limonada' },
          { ok: true, icon: '🪙', en: 'All of Alex’s coins', es: 'Todas las monedas de Alex' },
        ],
        hint: { en: 'Good try! Look at what Max asked for on page {page:offer}.', es: '¡Buen intento! Mira lo que pidió Max en la página {page:offer}.' },
        why: { en: 'Yes! Max wanted all the coins.', es: '¡Sí! Max quería todas las monedas.' } },
      { kind: 'feeling', after: 'think', look: 'think',
        q: { en: 'How did Alex feel about Max’s idea?', es: '¿Cómo se sintió Alex con la idea de Max?' },
        choices: [
          { ok: true, icon: '😕', en: 'Unsure', es: 'Con dudas' },
          { icon: '🤩', en: 'Excited', es: 'Con emoción' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:think}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:think}.' },
        why: { en: 'Yes! Something felt funny, so Alex felt unsure.', es: '¡Sí! Algo se sentía raro, así que Alex tenía dudas.' } },
      { kind: 'predict', after: 'check', reveal: 'dad',
        q: { en: 'Max says, “Hurry!” What do you think Alex will do?', es: 'Max dice: “¡Rápido!”. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '👨', en: 'Go and tell Dad', es: 'Ir a contarle a papá' },
          { icon: '🪙', en: 'Give Max the coins', es: 'Darle las monedas a Max' },
        ],
        clueWhy: { en: 'Good thinking! Alex said, “I need to check with my dad first.”', es: '¡Bien pensado! Alex dijo: “Primero tengo que preguntarle a mi papá”.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'dad', look: 'dad',
        q: { en: 'Dad said it was probably a trick. What is a trick?', es: 'Papá dijo que seguro era un truco. ¿Qué es un truco?' },
        choices: [
          { icon: '🍿', en: 'A kind of snack', es: 'Un tipo de merienda' },
          { ok: true, icon: '🎭', en: 'Something that fools you', es: 'Algo que te engaña' },
        ],
        hint: { en: 'Good try! Think about what Max wanted.', es: '¡Buen intento! Piensa en lo que quería Max.' },
        why: { en: 'Yes! Max was trying to fool Alex.', es: '¡Sí! Max quería engañar a Alex.' } },
    ],
    recap: [
      { kind: 'cause', look: 'check',
        q: { en: 'Why did Max say, “Hurry!”?', es: '¿Por qué Max dijo: “¡Rápido!”?' },
        choices: [
          { ok: true, icon: '⏰', en: 'So Alex would not stop and ask a grown-up', es: 'Para que Alex no se detuviera a preguntarle a un adulto' },
          { icon: '🧊', en: 'Because the lemonade was getting warm', es: 'Porque la limonada se estaba calentando' },
        ],
        hint: { en: 'Good try! Think about what Dad said on page {page:gone}.', es: '¡Buen intento! Piensa en lo que dijo papá en la página {page:gone}.' },
        why: { en: 'Yes! Tricks rush you so you don’t check first.', es: '¡Sí! Los trucos te apuran para que no preguntes primero.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🏃', en: 'Say yes fast to a great deal', es: 'Di que sí rápido a una gran oferta' },
          { ok: true, icon: '✅', en: 'Check with a grown-up before you give anyone money', es: 'Pregúntale a un adulto antes de darle dinero a alguien' },
        ],
        hint: { en: 'Good try! Think about what Alex did before giving anything.', es: '¡Buen intento! Piensa en lo que hizo Alex antes de dar algo.' },
        why: { en: 'Yes! Alex checked first and kept every coin.', es: '¡Sí! Alex preguntó primero y se quedó con todas las monedas.' } },
    ],
    learned: {
      en: ['If a deal sounds too good to be true, it is probably a trick.', 'Nobody can magically double your money.', 'Tricks often try to rush you.', 'You can say, “I need to check with a grown-up first.”', 'Real deals can wait while you ask.'],
      es: ['Si una oferta suena demasiado buena para ser verdad, seguro es un truco.', 'Nadie puede duplicar tu dinero por arte de magia.', 'Los trucos muchas veces te quieren apurar.', 'Puedes decir: “Primero tengo que preguntarle a un adulto”.', 'Las ofertas de verdad pueden esperar mientras preguntas.'],
    },
  };

  BOOK_STORIES['money-safety--double-your-money'] = {
    topic: 'money-safety',
    title: { en: 'Double Your Money?', es: '¿Duplicar tu dinero?' },
    blurb: { en: 'A new story: a big kid offers to double the coins from Alex’s lemonade stand. Alex checks with Dad first.', es: 'Un cuento nuevo: un chico grande le ofrece a Alex duplicar las monedas de su puesto de limonada. Alex le pregunta primero a papá.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
