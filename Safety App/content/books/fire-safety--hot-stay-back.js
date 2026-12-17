/* ==========================================================================
   Hero Stories: "Hot Means Stay Back" — an ORIGINAL picture book for the
   Fire Safety lesson (not the Hero Movie story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex bakes cookies with Grandma. The oven is hot, so Alex waits on the
   blue rug, three big steps back (the "kid spot"). Alex finds a lighter on
   the table, does not touch it, and tells Grandma, who puts it up high.
   Grandma shows Alex the smoke alarm: when it beeps, we go outside to our
   meeting spot. They practice, then eat the cookies.

   Safety guidance (NFPA / Sparky the Fire Dog, U.S. Fire Administration):
   keep a kid-free zone of 3 feet (1 meter) around the stove and oven;
   matches and lighters are tools for grown-ups: if you find one, don't
   touch it, tell a grown-up; when the smoke alarm sounds, get out and go to
   your outside meeting place. Covering your ears is fine; keep walking.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/fire-safety--hot-stay-back/, painted from the Hero Movie world by
   videos/books/fire-hot-stay-back (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) and Grandma (bunny, cardigan) smile in the kitchen. Grandma holds a tray of cookies.',
      alt: { en: 'Alex and Grandma smile in the kitchen with a tray of cookies.', es: 'Alex y la abuela sonríen en la cocina con una bandeja de galletas.' } },
    bake: { file: '01-bake.webp',
      shows: 'Alex stirs cookie dough in a big bowl at the kitchen table. Grandma watches and smiles.',
      alt: { en: 'Alex stirs cookie dough in a big bowl.', es: 'Alex mezcla la masa de galletas en un tazón grande.' } },
    oven: { file: '02-oven.webp',
      shows: 'Grandma, wearing big oven mitts, puts the cookie tray into the glowing oven. Alex stands on a blue rug a few steps away from the oven.',
      alt: { en: 'Grandma puts the cookies in the hot oven. Alex stands back on a blue rug.', es: 'La abuela mete las galletas al horno caliente. Alex se queda atrás, en una alfombra azul.' } },
    steps: { file: '03-steps.webp',
      shows: 'Alex takes big steps back toward the blue rug, counting on one hand. Grandma points to the rug.',
      alt: { en: 'Alex takes three big steps back to the blue rug.', es: 'Alex da tres pasos grandes hacia atrás hasta la alfombra azul.' } },
    lighter: { file: '04-lighter.webp',
      shows: 'Close on the kitchen table: a red lighter lies next to the fruit bowl. Alex looks at it.',
      alt: { en: 'A red lighter is on the table. Alex sees it.', es: 'Hay un encendedor rojo en la mesa. Alex lo ve.' } },
    think: { file: '05-think.webp',
      shows: 'Alex stops and thinks, one hand on the chin, and does not touch the lighter. A thought bubble shows Grandma.',
      alt: { en: 'Alex stops and thinks. Alex does not touch the lighter.', es: 'Alex se detiene y piensa. No toca el encendedor.' } },
    tell: { file: '06-tell.webp',
      shows: 'Alex points at the table and talks to Grandma. Grandma bends down to listen.',
      alt: { en: 'Alex points to the lighter and tells Grandma.', es: 'Alex señala el encendedor y le avisa a la abuela.' } },
    high: { file: '07-high.webp',
      shows: 'Grandma puts the lighter in a high cupboard. Alex smiles.',
      alt: { en: 'Grandma puts the lighter up high.', es: 'La abuela guarda el encendedor en un lugar alto.' } },
    alarm: { file: '08-alarm.webp',
      shows: 'Grandma points up to the smoke alarm on the ceiling. Sound lines come from it: BEEP BEEP. Alex covers both ears and looks up.',
      alt: { en: 'Grandma points to the smoke alarm. It beeps. Alex covers both ears.', es: 'La abuela señala la alarma de humo. Suena “bip, bip”. Alex se tapa los oídos.' } },
    out: { file: '09-out.webp',
      shows: 'Alex and Grandma walk out the front door onto the porch, holding hands.',
      alt: { en: 'Alex and Grandma walk outside together.', es: 'Alex y la abuela salen de la casa de la mano.' } },
    meet: { file: '10-meet.webp',
      shows: 'Alex and Grandma stand by the big tree in front of the house: their meeting spot. Alex raises one hand high, proud.',
      alt: { en: 'Alex and Grandma stand by the big tree. It is their meeting spot.', es: 'Alex y la abuela están junto al árbol grande. Es su lugar de encuentro.' } },
    cookies: { file: '11-cookies.webp',
      shows: 'Back in the kitchen, Alex holds up a cookie. Grandma holds the tray. The oven is off.',
      alt: { en: 'Alex holds up a cookie. Grandma holds the tray.', es: 'Alex levanta una galleta. La abuela sostiene la bandeja.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'bake', pic: 'bake',
        en: ['Alex and Grandma made cookies.', 'Alex stirred and stirred.'],
        es: ['Alex y la abuela hicieron galletas.', 'Alex mezcló y mezcló.'] },
      { id: 'oven', pic: 'oven',
        en: ['Grandma put the cookies in the oven.', '“The oven is hot,” said Grandma.', '“Hot means stay back.”'],
        es: ['La abuela metió las galletas al horno.', '“El horno está caliente”, dijo la abuela.', '“Caliente quiere decir: atrás.”'] },
      { id: 'steps', pic: 'steps',
        en: ['Alex took three big steps back.', 'One, two, three!', 'Alex waited on the blue rug.'],
        es: ['Alex dio tres pasos grandes hacia atrás.', '¡Uno, dos, tres!', 'Alex esperó en la alfombra azul.'] },
      { id: 'lighter', pic: 'lighter',
        en: ['Alex saw something on the table.', 'It was a lighter.'],
        es: ['Alex vio algo en la mesa.', 'Era un encendedor.'] },
      { id: 'think', pic: 'think',
        en: ['Alex stopped.', '“A lighter is for grown-ups.', 'I don’t touch. I tell!”'],
        es: ['Alex se detuvo.', '“Un encendedor es para los adultos.', 'No lo toco. ¡Aviso!”'] },
      { id: 'tell', pic: 'tell',
        en: ['“Grandma, there is a lighter on the table!”', 'Grandma came right away.'],
        es: ['“¡Abuela, hay un encendedor en la mesa!”', 'La abuela vino enseguida.'] },
      { id: 'high', pic: 'high',
        en: ['Grandma put the lighter up high.', '“Thank you for telling me,” said Grandma.', '“You did not touch it. Good job!”'],
        es: ['La abuela guardó el encendedor en un lugar alto.', '“Gracias por avisarme”, dijo la abuela.', '“No lo tocaste. ¡Muy bien!”'] },
      { id: 'alarm', pic: 'alarm',
        en: ['Grandma pointed up. “That is the smoke alarm.”', 'Beep! Beep! It was loud.', 'Alex covered both ears. That is okay!'],
        es: ['La abuela señaló hacia arriba. “Esa es la alarma de humo.”', '¡Bip! ¡Bip! Sonaba fuerte.', 'Alex se tapó los oídos. ¡Está bien hacerlo!'] },
      { id: 'out', pic: 'out',
        en: ['“When it beeps, we go outside,” said Grandma.', 'Alex and Grandma walked outside.'],
        es: ['“Cuando suena, salimos”, dijo la abuela.', 'Alex y la abuela salieron de la casa.'] },
      { id: 'meet', pic: 'meet',
        en: ['They went to the big tree.', '“This is our meeting spot,” said Grandma.', '“We wait here!” said Alex.'],
        es: ['Fueron al árbol grande.', '“Este es nuestro lugar de encuentro”, dijo la abuela.', '“¡Aquí esperamos!”, dijo Alex.'] },
      { id: 'cookies', pic: 'cookies',
        en: ['The cookies were ready.', 'Yum! Alex ate one.', '“Hot means stay back. And I tell a grown-up!”'],
        es: ['Las galletas estaban listas.', '¡Qué rico! Alex se comió una.', '“Caliente quiere decir: atrás. ¡Y le aviso a un adulto!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'oven', look: 'oven',
        q: { en: 'What did Grandma say about the oven?', es: '¿Qué dijo la abuela del horno?' },
        choices: [
          { ok: true, icon: '🔥', en: 'It is hot. Stay back.', es: 'Está caliente. Atrás.' },
          { icon: '🖐️', en: 'Touch it!', es: '¡Tócalo!' },
        ],
        hint: { en: 'Good try! Look at what Grandma said.', es: '¡Buen intento! Mira lo que dijo la abuela.' },
        why: { en: 'Yes! The oven is hot, so Alex stays back.', es: '¡Sí! El horno está caliente, así que Alex se queda atrás.' } },
      { kind: 'predict', after: 'lighter', reveal: 'think',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🙌', en: 'Not touch it and tell Grandma', es: 'No tocarlo y avisarle a la abuela' },
          { icon: '🖐️', en: 'Pick it up and play', es: 'Agarrarlo y jugar' },
        ],
        clueWhy: { en: 'Good thinking! A lighter is for grown-ups.', es: '¡Bien pensado! Un encendedor es para los adultos.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'feeling', after: 'high', look: 'high',
        q: { en: 'How did Grandma feel when Alex told her?', es: '¿Qué sintió la abuela cuando Alex le avisó?' },
        choices: [
          { ok: true, icon: '🥰', en: 'Proud', es: 'Orgullo' },
          { icon: '😠', en: 'Mad', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at what Grandma said.', es: '¡Buen intento! Mira lo que dijo la abuela.' },
        why: { en: 'Yes! Grandma was proud of Alex.', es: '¡Sí! La abuela estaba orgullosa de Alex.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '💬', en: 'Grandma said, “Thank you for telling me. Good job!”', es: 'La abuela dijo: “Gracias por avisarme. ¡Muy bien!”' },
            { icon: '🙅', en: 'Grandma said, “Go away.”', es: 'La abuela dijo: “Vete.”' },
          ],
          hint: { en: 'Look at what Grandma said.', es: 'Mira lo que dijo la abuela.' },
          why: { en: 'Yes! “Thank you” and “Good job!” show she was proud.', es: '¡Sí! “Gracias” y “¡Muy bien!” muestran que estaba orgullosa.' } } },
      { kind: 'vocab', after: 'alarm', look: 'alarm',
        q: { en: 'What goes “Beep! Beep!”?', es: '¿Qué hace “¡bip, bip!”?' },
        choices: [
          { ok: true, icon: '🚨', en: 'The smoke alarm', es: 'La alarma de humo' },
          { icon: '🍪', en: 'The cookies', es: 'Las galletas' },
        ],
        hint: { en: 'Good try! Look at where Grandma pointed.', es: '¡Buen intento! Mira adónde señaló la abuela.' },
        why: { en: 'Yes! The smoke alarm beeps.', es: '¡Sí! La alarma de humo hace “bip, bip”.' } },
      { kind: 'cause', after: 'meet', look: 'out',
        q: { en: 'What do we do when the smoke alarm beeps?', es: '¿Qué hacemos cuando suena la alarma de humo?' },
        choices: [
          { ok: true, icon: '🚪', en: 'Go outside to the meeting spot', es: 'Salir al lugar de encuentro' },
          { icon: '🛏️', en: 'Hide under the bed', es: 'Escondernos debajo de la cama' },
        ],
        hint: { en: 'Good try! Look at what Grandma said.', es: '¡Buen intento! Mira lo que dijo la abuela.' },
        why: { en: 'Yes! We go outside to the meeting spot and wait there.', es: '¡Sí! Salimos al lugar de encuentro y esperamos ahí.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'oven',
        q: { en: 'What happened first?', es: '¿Qué pasó primero?' },
        choices: [
          { ok: true, icon: '🔥', en: 'Grandma put the cookies in the oven', es: 'La abuela metió las galletas al horno' },
          { icon: '🍪', en: 'Alex ate a cookie', es: 'Alex se comió una galleta' },
        ],
        hint: { en: 'Good try! Alex ate a cookie at the end.', es: '¡Buen intento! Alex se comió una galleta al final.' },
        why: { en: 'Yes! First the oven. The cookie came at the end.', es: '¡Sí! Primero el horno. La galleta fue al final.' } },
      { kind: 'recall', look: 'meet',
        q: { en: 'Where is the meeting spot?', es: '¿Dónde está el lugar de encuentro?' },
        choices: [
          { ok: true, icon: '🌳', en: 'By the big tree outside', es: 'Junto al árbol grande, afuera' },
          { icon: '🛁', en: 'In the bathroom', es: 'En el baño' },
        ],
        hint: { en: 'Good try! Look at page {page:meet}.', es: '¡Buen intento! Mira la página {page:meet}.' },
        why: { en: 'Yes! The meeting spot is outside, by the big tree.', es: '¡Sí! El lugar de encuentro está afuera, junto al árbol grande.' } },
    ],
    learned: {
      en: ['Hot means stay back. Take three big steps away from the stove and oven.', 'Lighters and matches are for grown-ups.', 'If you find one, don’t touch it. Tell a grown-up!', 'When the smoke alarm beeps, go outside.', 'Wait at your meeting spot. You can cover your ears.'],
      es: ['Caliente quiere decir: atrás. Da tres pasos grandes lejos de la estufa y del horno.', 'Los encendedores y los cerillos son para los adultos.', 'Si encuentras uno, no lo toques. ¡Avísale a un adulto!', 'Cuando suena la alarma de humo, sal de la casa.', 'Espera en tu lugar de encuentro. Te puedes tapar los oídos.'],
    },
  };

  BOOK_STORIES['fire-safety--hot-stay-back'] = {
    topic: 'fire-safety',
    title: { en: 'Hot Means Stay Back', es: 'Caliente quiere decir: atrás' },
    blurb: { en: 'A new story: baking with Grandma, a lighter on the table, and the smoke alarm.', es: 'Un cuento nuevo: galletas con la abuela, un encendedor en la mesa y la alarma de humo.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
