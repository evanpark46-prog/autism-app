/* ==========================================================================
   Hero Stories: "Wait for a Grown-Up" — an ORIGINAL picture book for the
   Water Safety lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex and Mom go to the pool. Alex wants to run and jump in; Mom says walk
   (the floor is wet) and wait: a grown-up has to watch when you swim. Mom
   helps Alex into a life jacket, puts her phone away and becomes Alex's
   water watcher. Alex goes in the shallow water feet first with Mom an arm
   away. A rubber duck floats to the deep end; Alex does not swim after it
   but tells Mom, and the lifeguard gets it with a long pole. Whistle: rest
   time. Mom asks who watches when you swim: "A grown-up!"

   Safety guidance (American Academy of Pediatrics; American Red Cross;
   CDC): young children swim only with an adult watching closely, within
   arm's reach ("touch supervision"), with no phone or other distractions
   (a "water watcher"); weak swimmers wear a U.S. Coast Guard-approved life
   jacket; walk on the pool deck; enter feet first; stay in the shallow
   water; tell a grown-up instead of going after a toy in deep water.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/water-safety--wait-for-grown-up/, painted from the Hero Movie
   world by videos/books/water-wait (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny) in a bright orange life jacket hops happily next to Mom (bunny in a teal dotted dress) on the deck of a blue swimming pool.',
      alt: { en: 'Alex, in a life jacket, and Mom smile by the pool.', es: 'Alex, con chaleco salvavidas, y mamá sonríen junto a la piscina.' } },
    pool: { file: '01-pool.webp',
      shows: 'Mom and Alex (in a swim shirt) stand on the pool deck. Alex points at the sparkly blue water. Mom’s green bag sits on the deck.',
      alt: { en: 'Alex points at the blue pool.', es: 'Alex señala la piscina azul.' } },
    walk: { file: '02-walk.webp',
      shows: 'Alex walks slowly on the wet pool deck. Mom holds out a hand, saying “Walk, please.”',
      alt: { en: 'Alex walks on the wet floor.', es: 'Alex camina por el piso mojado.' } },
    wait: { file: '03-wait.webp',
      shows: 'Mom holds up a hand and talks to Alex. Alex stands still and listens, waiting.',
      alt: { en: 'Mom tells Alex to wait.', es: 'Mamá le dice a Alex que espere.' } },
    vest: { file: '04-vest.webp',
      shows: 'Mom kneels and helps Alex buckle an orange life jacket.',
      alt: { en: 'Mom helps Alex put on a life jacket.', es: 'Mamá le ayuda a Alex a ponerse el chaleco salvavidas.' } },
    watch: { file: '05-watch.webp',
      shows: 'Mom puts her phone into her bag. Alex, in the life jacket, gives a thumbs-up.',
      alt: { en: 'Mom puts her phone in the bag.', es: 'Mamá guarda su teléfono en la bolsa.' } },
    swim: { file: '06-swim.webp',
      shows: 'Alex splashes in the shallow end of the pool in the life jacket. Mom stands in the water right next to Alex.',
      alt: { en: 'Alex splashes in the shallow water. Mom is close.', es: 'Alex chapotea en el agua bajita. Mamá está cerca.' } },
    duck: { file: '07-duck.webp',
      shows: 'A yellow rubber duck floats far away in the deep end of the pool. Alex, in the shallow water, points at it.',
      alt: { en: 'The duck floats to the deep water.', es: 'El patito se va flotando a la parte honda.' } },
    tell: { file: '08-tell.webp',
      shows: 'In the water, Alex points toward the duck and calls to Mom. Mom waves one arm high to the lifeguard.',
      alt: { en: 'Alex tells Mom. Mom waves to the lifeguard.', es: 'Alex le avisa a mamá. Mamá le hace señas al salvavidas.' } },
    guard: { file: '09-guard.webp',
      shows: 'The lifeguard (a bear in a red GUARD shirt with a white visor) reaches a long pole out over the deep end to get the duck.',
      alt: { en: 'The lifeguard gets the duck with a long pole.', es: 'El salvavidas saca el patito con un palo largo.' } },
    rest: { file: '10-rest.webp',
      shows: 'Mom and Alex stand on a striped towel on the deck, eating a snack.',
      alt: { en: 'Alex and Mom have a snack on the towel.', es: 'Alex y mamá comen algo en la toalla.' } },
    ask: { file: '11-ask.webp',
      shows: 'Mom kneels and asks Alex a question. Alex laughs and raises a hand high.',
      alt: { en: 'Alex says, “A grown-up!”', es: 'Alex dice: “¡Un adulto!”' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'pool', pic: 'pool',
        en: ['Alex and Mom went to the pool.', 'The water was blue and sparkly.'],
        es: ['Alex y mamá fueron a la piscina.', 'El agua estaba azul y brillante.'] },
      { id: 'walk', pic: 'walk',
        en: ['Alex wanted to run and jump in!', '“Walk, please,” said Mom.', '“The floor is wet. It is slippery.”'],
        es: ['¡Alex quería correr y saltar al agua!', '“Camina, por favor”, dijo mamá.', '“El piso está mojado. Resbala.”'] },
      { id: 'wait', pic: 'wait',
        en: ['“Wait for me,” said Mom.', '“A grown-up has to watch when you swim.”', 'Alex waited by Mom.'],
        es: ['“Espérame”, dijo mamá.', '“Un adulto tiene que mirarte cuando nadas.”', 'Alex esperó junto a mamá.'] },
      { id: 'vest', pic: 'vest',
        en: ['Mom helped Alex put on a life jacket.', 'Click, click! went the buckles.', '“It helps you float,” said Mom.'],
        es: ['Mamá le ayudó a Alex a ponerse el chaleco salvavidas.', '¡Clic, clic!, sonaron los broches.', '“Te ayuda a flotar”, dijo mamá.'] },
      { id: 'watch', pic: 'watch',
        en: ['Mom put her phone in the bag.', '“Now I can watch you,” said Mom.', '“I am your water watcher.”'],
        es: ['Mamá guardó su teléfono en la bolsa.', '“Ahora sí te puedo mirar”, dijo mamá.', '“Yo te cuido en el agua.”'] },
      { id: 'swim', pic: 'swim',
        en: ['Alex went in the shallow water, feet first.', 'Mom stayed close, an arm away.', 'Kick, kick, splash!'],
        es: ['Alex entró al agua bajita con los pies primero.', 'Mamá se quedó cerquita, al alcance de la mano.', '¡Patada, patada, chapoteo!'] },
      { id: 'duck', pic: 'duck',
        en: ['Uh-oh! Alex’s rubber duck floated away.', 'It went to the deep water.'],
        es: ['¡Ay, no! El patito de juguete de Alex se fue flotando.', 'Se fue a la parte honda.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex did not swim after it.', '“Mom! My duck!” said Alex.', 'Mom waved to the lifeguard.'],
        es: ['Alex no nadó detrás de él.', '“¡Mamá! ¡Mi patito!”, dijo Alex.', 'Mamá le hizo señas al salvavidas.'] },
      { id: 'guard', pic: 'guard',
        en: ['The lifeguard got the duck with a long pole.', '“Here you go!” he said.', '“Thank you!” said Alex.'],
        es: ['El salvavidas sacó el patito con un palo largo.', '“¡Aquí tienes!”, dijo.', '“¡Gracias!”, dijo Alex.'] },
      { id: 'rest', pic: 'rest',
        en: ['Tweet! The lifeguard blew the whistle.', 'Rest time! Everyone got out.', 'Alex and Mom had a snack on the towel.'],
        es: ['¡Pííí! El salvavidas tocó el silbato.', '¡Hora de descansar! Todos salieron del agua.', 'Alex y mamá comieron algo en la toalla.'] },
      { id: 'ask', pic: 'ask',
        en: ['“Who watches when you swim?” asked Mom.', '“A grown-up!” said Alex.', '“Then I can have fun!”'],
        es: ['“¿Quién te mira cuando nadas?”, preguntó mamá.', '“¡Un adulto!”, dijo Alex.', '“¡Y así me divierto!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'walk', look: 'walk',
        q: { en: 'Why did Mom say “Walk, please”?', es: '¿Por qué mamá dijo “Camina, por favor”?' },
        choices: [
          { ok: true, icon: '💧', en: 'The floor is wet', es: 'El piso está mojado' },
          { icon: '🌙', en: 'It is night', es: 'Es de noche' },
        ],
        hint: { en: 'Good try! Look at what Mom said.', es: '¡Buen intento! Mira lo que dijo mamá.' },
        why: { en: 'Yes! A wet floor is slippery. Walk by the pool.', es: '¡Sí! El piso mojado resbala. Camina junto a la piscina.' } },
      { kind: 'vocab', after: 'vest', look: 'vest',
        q: { en: 'What helps Alex float?', es: '¿Qué le ayuda a Alex a flotar?' },
        choices: [
          { ok: true, icon: '🦺', en: 'A life jacket', es: 'Un chaleco salvavidas' },
          { icon: '👒', en: 'A sun hat', es: 'Un sombrero' },
        ],
        hint: { en: 'Good try! Look at what Mom buckled.', es: '¡Buen intento! Mira lo que mamá abrochó.' },
        why: { en: 'Yes! A life jacket helps you float.', es: '¡Sí! El chaleco salvavidas te ayuda a flotar.' } },
      { kind: 'feeling', after: 'swim', look: 'swim',
        q: { en: 'How did Alex feel in the water?', es: '¿Qué sintió Alex en el agua?' },
        choices: [
          { ok: true, icon: '😄', en: 'Happy', es: 'Alegría' },
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt happy.', es: '¡Sí! Alex sintió alegría.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '💦', en: 'Alex is splashing and smiling', es: 'Alex chapotea y sonríe' },
            { icon: '😭', en: 'Alex is crying', es: 'Alex está llorando' },
          ],
          hint: { en: 'Look at page {page:swim}.', es: 'Mira la página {page:swim}.' },
          why: { en: 'Yes! Alex is splashing and smiling.', es: '¡Sí! Alex chapotea y sonríe.' } } },
      { kind: 'predict', after: 'duck', reveal: 'tell',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🗣️', en: 'Tell Mom', es: 'Avisarle a mamá' },
          { icon: '🏊', en: 'Swim to the deep water', es: 'Nadar a la parte honda' },
        ],
        clueWhy: { en: 'Good thinking! A grown-up can help.', es: '¡Bien pensado! Un adulto puede ayudar.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'cause', after: 'guard', look: 'guard',
        q: { en: 'Why did the lifeguard get the duck?', es: '¿Por qué el salvavidas sacó el patito?' },
        choices: [
          { ok: true, icon: '🌊', en: 'The water there was too deep for Alex', es: 'El agua ahí era muy honda para Alex' },
          { icon: '🦆', en: 'The lifeguard wanted a duck', es: 'El salvavidas quería un patito' },
        ],
        hint: { en: 'Good try! Where did the duck go?', es: '¡Buen intento! ¿Adónde se fue el patito?' },
        why: { en: 'Yes! Deep water is not safe for Alex. A grown-up can help.', es: '¡Sí! El agua honda no es segura para Alex. Un adulto puede ayudar.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'vest',
        q: { en: 'What did Alex put on before swimming?', es: '¿Qué se puso Alex antes de nadar?' },
        choices: [
          { ok: true, icon: '🦺', en: 'A life jacket', es: 'Un chaleco salvavidas' },
          { icon: '🧤', en: 'Mittens', es: 'Guantes' },
        ],
        hint: { en: 'Good try! Look at page {page:vest}.', es: '¡Buen intento! Mira la página {page:vest}.' },
        why: { en: 'Yes! First the life jacket. Then swimming.', es: '¡Sí! Primero el chaleco. Luego a nadar.' } },
      { kind: 'theme', look: 'ask',
        q: { en: 'Who has to watch when you swim?', es: '¿Quién tiene que mirarte cuando nadas?' },
        choices: [
          { ok: true, icon: '👩', en: 'A grown-up', es: 'Un adulto' },
          { icon: '🙈', en: 'Nobody', es: 'Nadie' },
        ],
        hint: { en: 'Good try! Look at what Alex said.', es: '¡Buen intento! Mira lo que dijo Alex.' },
        why: { en: 'Yes! Always swim with a grown-up watching.', es: '¡Sí! Nada siempre con un adulto mirándote.' } },
    ],
    learned: {
      en: ['Always wait for a grown-up before you go in the water.', 'A grown-up watches you the whole time you swim.', 'Walk by the pool. Wet floors are slippery.', 'Wear a life jacket.', 'Go in feet first and stay in the shallow water.', 'If a toy floats away, tell a grown-up. Don’t swim after it.', 'Rest when the lifeguard says it’s time.'],
      es: ['Espera siempre a un adulto antes de entrar al agua.', 'Un adulto te mira todo el tiempo que nadas.', 'Camina junto a la piscina. El piso mojado resbala.', 'Usa un chaleco salvavidas.', 'Entra con los pies primero y quédate en el agua bajita.', 'Si un juguete se va flotando, avísale a un adulto. No nades detrás de él.', 'Descansa cuando el salvavidas diga que es hora.'],
    },
  };

  BOOK_STORIES['water-safety--wait-for-grown-up'] = {
    topic: 'water-safety',
    title: { en: 'Wait for a Grown-Up', es: 'Espera a un adulto' },
    blurb: { en: 'A new story: a sparkly pool, a life jacket, and a rubber duck that floats away.', es: 'Un cuento nuevo: una piscina brillante, un chaleco salvavidas y un patito que se va flotando.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
