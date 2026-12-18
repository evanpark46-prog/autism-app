/* ==========================================================================
   Hero Stories: "The Helper in the Vest" — an ORIGINAL picture book for the
   Finding a Safe Helper lesson (not the Hero Movie or lesson story).
   The K–1st grade story (band 0) of the lesson's three original stories.

   At recess, Alex trips playing tag and scrapes a knee. Alex looks around:
   a big kid on the slide, and a grown-up in a bright vest with a whistle by
   the swings. Alex picks Ms. Dot, the recess helper (vest + whistle mean
   "I work here, I help kids"), walks over and says what happened. Ms. Dot
   thanks Alex for telling, puts on a bandage, and says to come find her any
   time.

   Guidance (NCMEC "KidSmartz"; school recess-supervision practice; AAP):
   young children learn to spot safe helpers by clues (uniform, vest,
   name tag, whistle, working there), choose a grown-up rather than an older
   child, go to the helper and say what happened, and say thank you.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/safehelper-safety--helper-in-the-vest/, painted from the Hero
   Movie world by videos/books/helper-vest.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the playground, Alex (lavender-white bunny, yellow hoodie) smiles, with a bandage on one knee. Ms. Dot, the recess helper (a yellow duck in a bright green vest with a whistle on a red cord), waves.',
      alt: { en: 'Alex and Ms. Dot, the recess helper, on the playground.', es: 'Alex y la señora Dot, que cuida el recreo, en el patio de juegos.' } },
    recess: { file: '01-recess.webp',
      shows: 'Alex and Jamie (a deer in a teal hoodie) run and laugh, playing tag on the playground.',
      alt: { en: 'Alex and Jamie play tag.', es: 'Alex y Jamie juegan a perseguirse.' } },
    fall: { file: '02-fall.webp',
      shows: 'Alex has tripped and is going down, hands out, with little yellow stars around. Jamie looks surprised.',
      alt: { en: 'Alex trips and falls.', es: 'Alex se tropieza y se cae.' } },
    hurt: { file: '03-hurt.webp',
      shows: 'Alex bends over holding one knee, which has a red scrape, looking sad. Jamie looks worried.',
      alt: { en: 'Alex’s knee has a scrape.', es: 'Alex tiene un raspón en la rodilla.' } },
    who: { file: '04-who.webp',
      shows: 'Alex looks around, thinking. On one side, Ms. Dot in her bright vest stands by the swings. On the other side, a big kid (a meerkat in a dark hoodie) stands by the slide.',
      alt: { en: 'Alex looks for someone to help.', es: 'Alex busca a alguien que le ayude.' } },
    vest: { file: '05-vest.webp',
      shows: 'Alex points toward Ms. Dot, the grown-up in the bright vest with a whistle.',
      alt: { en: 'Alex points to the grown-up in the vest.', es: 'Alex señala a la persona adulta del chaleco.' } },
    tell: { file: '06-tell.webp',
      shows: 'Alex stands by Ms. Dot, holding the hurt knee and talking with an open hand. Ms. Dot listens.',
      alt: { en: 'Alex tells Ms. Dot about the fall.', es: 'Alex le cuenta a la señora Dot que se cayó.' } },
    look: { file: '07-look.webp',
      shows: 'Ms. Dot looks down at Alex’s scraped knee and talks kindly, palm open. Alex listens.',
      alt: { en: 'Ms. Dot looks at Alex’s knee.', es: 'La señora Dot mira la rodilla de Alex.' } },
    bandage: { file: '08-bandage.webp',
      shows: 'Alex looks down at a new bandage on the knee and smiles. Ms. Dot grins.',
      alt: { en: 'Alex has a bandage now.', es: 'Ahora Alex tiene una curita.' } },
    thanks: { file: '09-thanks.webp',
      shows: 'Alex waves and talks to Ms. Dot, smiling. Ms. Dot grins back.',
      alt: { en: 'Alex says thank you.', es: 'Alex da las gracias.' } },
    play: { file: '10-play.webp',
      shows: 'Alex, with the bandage on, talks to Jamie with an open hand. Jamie grins.',
      alt: { en: 'Alex tells Jamie what happened.', es: 'Alex le cuenta a Jamie lo que pasó.' } },
    cheer: { file: '11-cheer.webp',
      shows: 'Alex and Jamie laugh and high-five. Ms. Dot waves from near the swings.',
      alt: { en: 'Alex and Jamie high-five.', es: 'Alex y Jamie chocan la mano.' } },
  };

  /* ---------------- K–1st grade ---------------- */
  const L1 = {
    pages: [
      { id: 'recess', pic: 'recess',
        en: ['It was recess! Alex and Jamie played tag.', '“You’re it!” Jamie laughed.', 'Alex ran fast, fast, fast.'],
        es: ['¡Era la hora del recreo! Alex y Jamie jugaban a perseguirse.', '“¡Te toca!”, dijo Jamie riéndose.', 'Alex corrió rápido, rápido, rápido.'] },
      { id: 'fall', pic: 'fall',
        en: ['Oops! Alex tripped on a rock.', 'Down went Alex. Bump!', 'Jamie stopped running. “Are you OK?”'],
        es: ['¡Uy! Alex se tropezó con una piedra.', 'Alex se cayó. ¡Pum!', 'Jamie dejó de correr. “¿Estás bien?”'] },
      { id: 'hurt', pic: 'hurt',
        en: ['Alex’s knee had a scrape. It hurt!', 'Alex felt like crying.', 'Alex needed a grown-up to help.'],
        es: ['Alex tenía un raspón en la rodilla. ¡Le dolía!', 'Alex tenía ganas de llorar.', 'Alex necesitaba que un adulto le ayudara.'] },
      { id: 'who', pic: 'who',
        en: ['Alex looked around. Who could help?', 'A big kid was by the slide. A grown-up in a bright vest was by the swings.', 'Which one is a safe helper?'],
        es: ['Alex miró alrededor. ¿Quién podía ayudar?', 'Un niño grande estaba junto al tobogán. Una persona adulta con un chaleco brillante estaba junto a los columpios.', '¿Quién es un ayudante seguro?'] },
      { id: 'vest', pic: 'vest',
        en: ['The grown-up in the bright vest was Ms. Dot, the recess helper.', 'The vest and the whistle meant: I work here. I help kids.', 'Alex pointed. “Ms. Dot can help me.”'],
        es: ['La persona adulta del chaleco brillante era la señora Dot, que cuida el recreo.', 'El chaleco y el silbato querían decir: trabajo aquí. Ayudo a los niños.', 'Alex señaló. “La señora Dot me puede ayudar.”'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex walked to Ms. Dot.', '“I fell down,” Alex said. “My knee hurts.”', 'Telling a grown-up is a brave thing to do.'],
        es: ['Alex caminó hacia la señora Dot.', '“Me caí”, dijo Alex. “Me duele la rodilla.”', 'Decirle a un adulto es algo valiente.'] },
      { id: 'look', pic: 'look',
        en: ['Ms. Dot looked at the knee. “Thank you for telling me.”', '“It’s a little scrape. I can help.”', 'Alex felt a little better already.'],
        es: ['La señora Dot miró la rodilla. “Gracias por decirme.”', '“Es un raspón pequeño. Te puedo ayudar.”', 'Alex ya se sentía un poco mejor.'] },
      { id: 'bandage', pic: 'bandage',
        en: ['Ms. Dot cleaned the scrape and put on a bandage.', 'It stung for just a second.', '“All done!” said Ms. Dot.'],
        es: ['La señora Dot limpió el raspón y le puso una curita.', 'Ardió solo un segundo.', '“¡Ya está!”, dijo la señora Dot.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['“Thank you, Ms. Dot!” said Alex.', '“You’re welcome,” said Ms. Dot. “Come find me any time you need help.”', 'Alex waved and smiled.'],
        es: ['“¡Gracias, señora Dot!”, dijo Alex.', '“De nada”, dijo la señora Dot. “Búscame cuando necesites ayuda.”', 'Alex se despidió con la mano y sonrió.'] },
      { id: 'play', pic: 'play',
        en: ['Alex went back to Jamie.', '“I told the grown-up in the vest,” said Alex. “Ms. Dot helped me.”', '“Cool bandage!” said Jamie.'],
        es: ['Alex regresó con Jamie.', '“Le dije a la señora del chaleco”, dijo Alex. “La señora Dot me ayudó.”', '“¡Qué buena curita!”, dijo Jamie.'] },
      { id: 'cheer', pic: 'cheer',
        en: ['Alex and Jamie gave a high five.', 'Ms. Dot waved from the swings.', 'When you need help, find a safe helper!'],
        es: ['Alex y Jamie chocaron la mano.', 'La señora Dot saludó desde los columpios.', '¡Cuando necesites ayuda, busca a un ayudante seguro!'] },
    ],
    questions: [
      { kind: 'recall', after: 'fall', look: 'fall',
        q: { en: 'What happened to Alex?', es: '¿Qué le pasó a Alex?' },
        choices: [
          { ok: true, icon: '🤕', en: 'Alex tripped and fell', es: 'Alex se tropezó y se cayó' },
          { icon: '🎁', en: 'Alex got a new toy', es: 'Alex recibió un juguete nuevo' },
        ],
        hint: { en: 'Good try! Look at page {page:fall}.', es: '¡Buen intento! Mira la página {page:fall}.' },
        why: { en: 'Yes! Alex tripped on a rock and fell down.', es: '¡Sí! Alex se tropezó con una piedra y se cayó.' } },
      { kind: 'feeling', after: 'hurt', look: 'hurt',
        q: { en: 'How did Alex feel after falling?', es: '¿Qué sintió Alex después de caerse?' },
        choices: [
          { ok: true, icon: '😢', en: 'Sad', es: 'Tristeza' },
          { icon: '🤩', en: 'Excited', es: 'Emoción' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt sad. The knee hurt.', es: '¡Sí! Alex sintió tristeza. Le dolía la rodilla.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🦵', en: 'Alex looks sad and is holding the knee', es: 'Alex se ve triste y se agarra la rodilla' },
            { icon: '🦘', en: 'Alex is jumping up and down', es: 'Alex está saltando' },
          ],
          hint: { en: 'Look at page {page:hurt}.', es: 'Mira la página {page:hurt}.' },
          why: { en: 'Yes! A sad face and holding a hurt spot are clues.', es: '¡Sí! Una cara triste y agarrarse donde duele son pistas.' } } },
      { kind: 'predict', after: 'who', reveal: 'vest',
        q: { en: 'Who do you think Alex will ask for help?', es: '¿A quién crees que Alex le pedirá ayuda?' },
        choices: [
          { clue: true, icon: '🦺', en: 'The grown-up in the bright vest', es: 'A la persona adulta del chaleco brillante' },
          { icon: '🛝', en: 'The big kid by the slide', es: 'Al niño grande del tobogán' },
        ],
        clueWhy: { en: 'Good thinking! A grown-up who works there is a safe helper.', es: '¡Bien pensado! Un adulto que trabaja ahí es un ayudante seguro.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'vocab', after: 'vest', look: 'vest',
        q: { en: 'What is a “safe helper”?', es: '¿Qué es un “ayudante seguro”?' },
        choices: [
          { ok: true, icon: '🧑‍🏫', en: 'A grown-up whose job is to help, like a teacher or recess helper', es: 'Un adulto que trabaja ayudando, como una maestra o quien cuida el recreo' },
          { icon: '🧒', en: 'Any kid you see', es: 'Cualquier niño que veas' },
        ],
        hint: { en: 'Good try! Look at page {page:vest}.', es: '¡Buen intento! Mira la página {page:vest}.' },
        why: { en: 'Yes! The vest and whistle show that Ms. Dot works there to help kids.', es: '¡Sí! El chaleco y el silbato muestran que la señora Dot trabaja ahí para ayudar a los niños.' } },
      { kind: 'cause', after: 'look', look: 'tell',
        q: { en: 'How did Ms. Dot know Alex was hurt?', es: '¿Cómo supo la señora Dot que Alex se lastimó?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'Alex told Ms. Dot', es: 'Alex se lo dijo' },
          { icon: '🐦', en: 'A bird told Ms. Dot', es: 'Un pájaro se lo dijo' },
        ],
        hint: { en: 'Good try! Look at page {page:tell}.', es: '¡Buen intento! Mira la página {page:tell}.' },
        why: { en: 'Yes! Grown-ups can help when you tell them what happened.', es: '¡Sí! Los adultos pueden ayudar cuando les dices lo que pasó.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'bandage',
        q: { en: 'What did Ms. Dot do after looking at the knee?', es: '¿Qué hizo la señora Dot después de mirar la rodilla?' },
        choices: [
          { ok: true, icon: '🩹', en: 'Put on a bandage', es: 'Le puso una curita' },
          { icon: '📣', en: 'Blew the whistle', es: 'Tocó el silbato' },
        ],
        hint: { en: 'Good try! Look at page {page:bandage}.', es: '¡Buen intento! Mira la página {page:bandage}.' },
        why: { en: 'Yes! Ms. Dot cleaned the scrape and put on a bandage.', es: '¡Sí! La señora Dot limpió el raspón y le puso una curita.' } },
      { kind: 'theme', look: 'cheer',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🦺', en: 'When you need help, find a safe helper and tell them', es: 'Cuando necesites ayuda, busca a un ayudante seguro y dile lo que pasa' },
          { icon: '🚫', en: 'Never play tag', es: 'Nunca juegues a perseguirse' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! Safe helpers are there to help you.', es: '¡Sí! Los ayudantes seguros están ahí para ayudarte.' } },
    ],
    learned: {
      en: ['When you get hurt or need help, find a safe helper.', 'At school, safe helpers are grown-ups who work there, like teachers and recess helpers.', 'Look for clues: a vest, a whistle, a name tag or a uniform.', 'A big kid is not the same as a grown-up helper.', 'Walk to the helper and say what happened.', 'Say thank you!'],
      es: ['Cuando te lastimes o necesites ayuda, busca a un ayudante seguro.', 'En la escuela, los ayudantes seguros son adultos que trabajan ahí, como las maestras y quienes cuidan el recreo.', 'Busca pistas: un chaleco, un silbato, un gafete o un uniforme.', 'Un niño grande no es lo mismo que un adulto que ayuda.', 'Camina hacia el ayudante y dile lo que pasó.', '¡Da las gracias!'],
    },
  };

  BOOK_STORIES['safehelper-safety--helper-in-the-vest'] = {
    topic: 'safehelper-safety',
    title: { en: 'The Helper in the Vest', es: 'La ayudante del chaleco' },
    blurb: { en: 'A new story: a game of tag, a scraped knee, and a grown-up in a bright vest who knows just what to do.', es: 'Un cuento nuevo: un juego de perseguirse, un raspón en la rodilla y una adulta con un chaleco brillante que sabe qué hacer.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
