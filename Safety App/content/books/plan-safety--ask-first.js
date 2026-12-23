/* ==========================================================================
   Hero Stories: "Where, What, Who?" — an ORIGINAL picture book for the Making a
   Safety P.L.A.N. lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex is drawing with chalk out front when Leo calls from next door:
   "Come see my new sandbox!" Alex starts to run over, then stops: ask
   first. Back on the porch, Mom asks three questions: Where will you be?
   (Leo's yard, the blue house.) What will you do? (Play in the sandbox.)
   Who will be there? (Leo and Leo's dad.) Mom says yes: come home when the
   bell rings. Alex plays, hears the bell, waves goodbye and walks home.

   Guidance (P.L.A.N. made simple for young children: ask permission before
   going anywhere, and tell where, what and who; agree on when to come home).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/plan-safety--ask-first/, painted from the Hero Movie world by
   videos/books/plan-ask.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the sidewalk in front of the houses, Alex (lavender-white bunny, yellow hoodie) holds up one finger as if to say “wait,” and smiles.',
      alt: { en: 'Alex remembers to ask first.', es: 'Alex se acuerda de preguntar primero.' } },
    chalk: { file: '01-chalk.webp',
      shows: 'Alex kneels on the sidewalk drawing a big yellow sun with chalk.',
      alt: { en: 'Alex draws with chalk.', es: 'Alex dibuja con gis.' } },
    invite: { file: '02-invite.webp',
      shows: 'Next door, by the blue house, Leo (a puppy) waves and calls to Alex. A sandbox sits in Leo’s yard.',
      alt: { en: 'Leo calls Alex.', es: 'Leo llama a Alex.' } },
    stop: { file: '03-stop.webp',
      shows: 'Alex starts to run toward Leo’s house, then stops with one foot up and a thinking face.',
      alt: { en: 'Alex stops.', es: 'Alex se detiene.' } },
    ask: { file: '04-ask.webp',
      shows: 'On the front porch, Alex talks to Mom, who is watering a plant.',
      alt: { en: 'Alex asks Mom.', es: 'Alex le pregunta a mamá.' } },
    where: { file: '05-where.webp',
      shows: 'Alex points toward the blue house next door. Mom looks and listens.',
      alt: { en: 'Alex tells Mom where.', es: 'Alex le dice a mamá dónde.' } },
    who: { file: '06-who.webp',
      shows: 'Mom smiles and holds up a small brass bell. Alex grins.',
      alt: { en: 'Mom holds up the bell.', es: 'Mamá muestra la campana.' } },
    play: { file: '07-play.webp',
      shows: 'Alex and Leo sit in the sandbox with a bucket and shovel. Leo’s dad (a grown-up puppy) stands nearby, smiling.',
      alt: { en: 'Alex and Leo play in the sandbox.', es: 'Alex y Leo juegan en el arenero.' } },
    bell: { file: '08-bell.webp',
      shows: 'Alex waves goodbye to Leo and walks home along the sidewalk. Little sound marks show a bell ringing.',
      alt: { en: 'The bell rings. Alex walks home.', es: 'Suena la campana. Alex camina a casa.' } },
    high5: { file: '09-high5.webp',
      shows: 'On the porch, Alex and Mom give each other a high five.',
      alt: { en: 'Alex and Mom high-five.', es: 'Alex y mamá chocan las manos.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'chalk', pic: 'chalk',
        en: ['Alex was drawing with chalk in front of the house.', 'A big yellow sun!'],
        es: ['Alex estaba dibujando con gis frente a la casa.', '¡Un sol grande y amarillo!'] },
      { id: 'invite', pic: 'invite',
        en: ['“Alex!” called Leo from next door.', '“Come see my new sandbox!”'],
        es: ['“¡Alex!”, llamó Leo desde la casa de al lado.', '“¡Ven a ver mi arenero nuevo!”'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex started to run. Then Alex stopped.', '“Wait! I need to ask first.”'],
        es: ['Alex empezó a correr. Luego Alex se detuvo.', '“¡Espera! Primero tengo que preguntar.”'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex ran back to the porch.', '“Mom, can I go play at Leo’s house?”'],
        es: ['Alex regresó corriendo al porche.', '“Mamá, ¿puedo ir a jugar a la casa de Leo?”'] },
      { id: 'where', pic: 'where',
        en: ['“Where will you be?” asked Mom.', '“In Leo’s yard. The blue house,” said Alex. “We will play in the sandbox.”'],
        es: ['“¿Dónde vas a estar?”, preguntó mamá.', '“En el jardín de Leo. La casa azul”, dijo Alex. “Vamos a jugar en el arenero.”'] },
      { id: 'who', pic: 'who',
        en: ['“Who will be there?” asked Mom.', '“Leo and Leo’s dad.” Mom smiled. “Yes, you may go. Come home when you hear my bell.”'],
        es: ['“¿Quién va a estar ahí?”, preguntó mamá.', '“Leo y el papá de Leo.” Mamá sonrió. “Sí, puedes ir. Regresa cuando oigas mi campana.”'] },
      { id: 'play', pic: 'play',
        en: ['Alex and Leo dug and poured and built.', 'Leo’s dad watched them play.'],
        es: ['Alex y Leo cavaron, vaciaron y construyeron.', 'El papá de Leo estaba ahí, cuidando el juego.'] },
      { id: 'bell', pic: 'bell',
        en: ['Ding-a-ling! Ding-a-ling! There was Mom’s bell.', '“Bye, Leo!” Alex waved and walked right home.'],
        es: ['¡Tilín, tilín! ¡Tilín, tilín! Era la campana de mamá.', '“¡Adiós, Leo!” Alex se despidió y caminó directo a casa.'] },
      { id: 'high5', pic: 'high5',
        en: ['“You asked first, and you came home on time,” said Mom.', '“That’s a great plan!” High five!'],
        es: ['“Preguntaste primero y regresaste a tiempo”, dijo mamá.', '“¡Ese es un gran plan!” ¡Choca esos cinco!'] },
    ],
    questions: [
      { kind: 'predict', after: 'invite', reveal: 'stop',
        q: { en: 'Leo calls Alex. What do you think Alex will do?', es: 'Leo llama a Alex. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🏃', en: 'Run right over', es: 'Ir corriendo de inmediato' },
          { clue: true, icon: '✋', en: 'Stop and ask first', es: 'Detenerse y preguntar primero' },
        ],
        clueWhy: { en: 'Good thinking! Always ask before you go.', es: '¡Bien pensado! Siempre pregunta antes de ir.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'Who did Alex ask?', es: '¿A quién le preguntó Alex?' },
        choices: [
          { ok: true, icon: '👩', en: 'Mom', es: 'A mamá' },
          { icon: '🐶', en: 'Leo', es: 'A Leo' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Ask your grown-up before you go anywhere.', es: '¡Sí! Pregúntale a tu adulto antes de ir a cualquier lugar.' } },
      { kind: 'recall', after: 'where', look: 'where',
        q: { en: 'Where would Alex be?', es: '¿Dónde iba a estar Alex?' },
        choices: [
          { icon: '🏪', en: 'At the store', es: 'En la tienda' },
          { ok: true, icon: '🏠', en: 'In Leo’s yard', es: 'En el jardín de Leo' },
        ],
        hint: { en: 'Good try! Look at page {page:where}.', es: '¡Buen intento! Mira la página {page:where}.' },
        why: { en: 'Yes! Your grown-up needs to know where you are.', es: '¡Sí! Tu adulto necesita saber dónde estás.' } },
      { kind: 'recall', after: 'who', look: 'who',
        q: { en: 'Who would be there with Alex?', es: '¿Quién iba a estar con Alex?' },
        choices: [
          { ok: true, icon: '👨‍👦', en: 'Leo and Leo’s dad', es: 'Leo y el papá de Leo' },
          { icon: '🦒', en: 'A giraffe', es: 'Una jirafa' },
        ],
        hint: { en: 'Good try! Look at page {page:who}.', es: '¡Buen intento! Mira la página {page:who}.' },
        why: { en: 'Yes! Tell your grown-up who will be there.', es: '¡Sí! Dile a tu adulto quién va a estar ahí.' } },
      { kind: 'feeling', after: 'high5', look: 'high5',
        q: { en: 'How did Alex feel at the end?', es: '¿Qué sintió Alex al final?' },
        choices: [
          { icon: '😠', en: 'Mad', es: 'Enojo' },
          { ok: true, icon: '😄', en: 'Happy and proud', es: 'Alegría y orgullo' },
        ],
        hint: { en: 'Good try! Look at page {page:high5}.', es: '¡Buen intento! Mira la página {page:high5}.' },
        why: { en: 'Yes! Making a plan feels good.', es: '¡Sí! Hacer un plan se siente bien.' } },
    ],
    recap: [
      { kind: 'cause', look: 'bell',
        q: { en: 'Why did Alex walk home when the bell rang?', es: '¿Por qué Alex caminó a casa cuando sonó la campana?' },
        choices: [
          { icon: '🍪', en: 'To get a cookie', es: 'Para comer una galleta' },
          { ok: true, icon: '🔔', en: 'The bell meant “time to come home”', es: 'La campana quería decir “hora de regresar”' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:who}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:who}.' },
        why: { en: 'Yes! Alex followed the plan.', es: '¡Sí! Alex siguió el plan.' } },
      { kind: 'theme', look: 'stop',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🙋', en: 'Ask first, and tell where, what and who', es: 'Pregunta primero, y di dónde, qué y quién' },
          { icon: '🏃', en: 'Go wherever you want', es: 'Ve a donde quieras' },
        ],
        hint: { en: 'Good try! Think about the questions Mom asked.', es: '¡Buen intento! Piensa en las preguntas de mamá.' },
        why: { en: 'Yes! That’s how you make a safety plan.', es: '¡Sí! Así se hace un plan de seguridad.' } },
    ],
    learned: {
      en: ['Always ask your grown-up before you go anywhere.', 'Tell where you will be.', 'Tell what you will do.', 'Tell who will be there.', 'Come home when your grown-up says it’s time.'],
      es: ['Siempre pregúntale a tu adulto antes de ir a cualquier lugar.', 'Di dónde vas a estar.', 'Di qué vas a hacer.', 'Di quién va a estar ahí.', 'Regresa cuando tu adulto diga que es hora.'],
    },
  };

  BOOK_STORIES['plan-safety--ask-first'] = {
    topic: 'plan-safety',
    title: { en: 'Where, What, Who?', es: '¿Dónde, qué y quién?' },
    blurb: { en: 'A new story: Leo invites Alex over, and Alex runs back to ask Mom first, with where, what and who.', es: 'Un cuento nuevo: Leo invita a Alex, y Alex regresa a preguntarle primero a mamá, diciendo dónde, qué y quién.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
