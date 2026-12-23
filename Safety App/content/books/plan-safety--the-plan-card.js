/* ==========================================================================
   Hero Stories: "The Plan Card" — an ORIGINAL picture book for the Making a
   Safety P.L.A.N. lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Aunt Rita invites Alex to the library with cousin Sam. Before going, Alex
   and Mom fill out a P.L.A.N. card for the fridge: Permission (Mom says
   yes), Location (the library on Oak Street), Activity (storytime and
   picking books), Names and Numbers (Aunt Rita and Sam, Aunt Rita's phone
   number), plus home by noon. At the library, Sam wants to go to the park
   after. Alex remembers: a new place means a new check. Aunt Rita calls
   Mom, who says yes, still home by noon. At noon Alex is home with books.

   Guidance (P.L.A.N.: Permission, Location, Activity, Names/Numbers; when
   the plan changes, check in again before going somewhere new).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/plan-safety--the-plan-card/, painted from the Hero Movie world by
   videos/books/plan-card.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the kitchen, Alex (lavender-white bunny, yellow hoodie) proudly holds up a card with the big letters P, L, A, N.',
      alt: { en: 'Alex holds the PLAN card.', es: 'Alex muestra la tarjeta del PLAN.' } },
    call: { file: '01-call.webp',
      shows: 'In the kitchen, Mom talks on the phone and smiles. Alex bounces with excitement.',
      alt: { en: 'Aunt Rita calls.', es: 'La tía Rita llama.' } },
    card: { file: '02-card.webp',
      shows: 'Mom and Alex stand by the fridge with a blank card showing four big letters: P, L, A, N.',
      alt: { en: 'Mom and Alex start the PLAN card.', es: 'Mamá y Alex empiezan la tarjeta del PLAN.' } },
    fill: { file: '03-fill.webp',
      shows: 'Close-up of the PLAN card filled in with pictures: a check mark, a map pin by a little library, an open book, and a phone. A small clock shows 12.',
      alt: { en: 'The finished PLAN card.', es: 'La tarjeta del PLAN terminada.' } },
    fridge: { file: '04-fridge.webp',
      shows: 'Alex sticks the PLAN card on the fridge with a magnet. Aunt Rita and cousin Sam wave from the doorway.',
      alt: { en: 'The card goes on the fridge.', es: 'La tarjeta va en el refrigerador.' } },
    library: { file: '05-library.webp',
      shows: 'At the library, Alex and Sam sit on the rug holding books. Aunt Rita sits nearby, smiling.',
      alt: { en: 'Storytime at the library.', es: 'Hora del cuento en la biblioteca.' } },
    park: { file: '06-park.webp',
      shows: 'Cousin Sam (a bunny in a pink hoodie) points toward the window and grins. Alex holds up a hand to say wait.',
      alt: { en: 'Sam wants to go to the park.', es: 'Sam quiere ir al parque.' } },
    phone: { file: '07-phone.webp',
      shows: 'Aunt Rita talks on her phone. Alex and Sam listen hopefully.',
      alt: { en: 'Aunt Rita calls Mom.', es: 'La tía Rita llama a mamá.' } },
    home: { file: '08-home.webp',
      shows: 'Back in the kitchen, Alex hugs a stack of library books. The kitchen clock shows 12. Mom smiles.',
      alt: { en: 'Home at noon.', es: 'En casa al mediodía.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'call', pic: 'call',
        en: ['On Saturday morning, Aunt Rita called.', '“Can Alex come to the library with Sam and me?” Alex bounced up and down. “Please, please, please!”'],
        es: ['El sábado por la mañana, llamó la tía Rita.', '“¿Puede Alex venir a la biblioteca con Sam y conmigo?” Alex daba saltitos. “¡Por favor, por favor, por favor!”'] },
      { id: 'card', pic: 'card',
        en: ['“First, let’s make a P.L.A.N.,” said Mom. She took out a card with four big letters.', '“P is for Permission. You have it! Yes, you may go.”'],
        es: ['“Primero, hagamos un P.L.A.N.”, dijo mamá. Sacó una tarjeta con cuatro letras grandes.', '“La P es de Permiso. ¡Ya lo tienes! Sí, puedes ir.”'] },
      { id: 'fill', pic: 'fill',
        en: ['“L is for Location: the library on Oak Street. A is for Activity: storytime and picking books.”', '“N is for Names and Numbers: Aunt Rita, Sam, and Aunt Rita’s phone number. And home by twelve.”'],
        es: ['“La L es de Lugar: la biblioteca de la calle Oak. La A es de Actividad: la hora del cuento y escoger libros.”', '“La N es de Nombres y números: la tía Rita, Sam y el número de teléfono de la tía Rita. Y en casa a las doce.”'] },
      { id: 'fridge', pic: 'fridge',
        en: ['Alex stuck the card on the fridge with a magnet.', 'Ding-dong! Aunt Rita and Sam were at the door.'],
        es: ['Alex pegó la tarjeta en el refrigerador con un imán.', '¡Din-don! La tía Rita y Sam estaban en la puerta.'] },
      { id: 'library', pic: 'library',
        en: ['At the library, they listened to a story about a brave little turtle.', 'Then Alex picked three dinosaur books.'],
        es: ['En la biblioteca, escucharon un cuento sobre una tortuguita valiente.', 'Luego Alex escogió tres libros de dinosaurios.'] },
      { id: 'park', pic: 'park',
        en: ['“Let’s go to the park after this!” said Sam.', 'Alex thought about the card on the fridge. “Wait. The park wasn’t on our plan. A new place needs a new check.”'],
        es: ['“¡Vamos al parque después!”, dijo Sam.', 'Alex pensó en la tarjeta del refrigerador. “Espera. El parque no estaba en nuestro plan. Un lugar nuevo necesita una nueva revisión.”'] },
      { id: 'phone', pic: 'phone',
        en: ['“Good thinking,” said Aunt Rita. She called Mom right away.', '“The park is fine,” said Mom. “Just stay with Aunt Rita, and still be home by twelve.”'],
        es: ['“Bien pensado”, dijo la tía Rita. Llamó a mamá enseguida.', '“El parque está bien”, dijo mamá. “Quédate con la tía Rita, y regresa a casa a las doce.”'] },
      { id: 'home', pic: 'home',
        en: ['At twelve o’clock, Alex came through the door with an armful of dinosaur books.', '“Right on time,” said Mom. “And you checked in when the plan changed. That’s a super plan!”'],
        es: ['A las doce en punto, Alex entró por la puerta con los brazos llenos de libros de dinosaurios.', '“Justo a tiempo”, dijo mamá. “Y avisaste cuando el plan cambió. ¡Ese es un súper plan!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'card', look: 'card',
        q: { en: 'What does the P in P.L.A.N. stand for?', es: '¿Qué quiere decir la P de P.L.A.N.?' },
        choices: [
          { icon: '🍕', en: 'Pizza', es: 'Pizza' },
          { ok: true, icon: '✅', en: 'Permission', es: 'Permiso' },
          { icon: '🎉', en: 'Party', es: 'Pachanga' },
        ],
        hint: { en: 'Good try! Look at page {page:card}.', es: '¡Buen intento! Mira la página {page:card}.' },
        why: { en: 'Yes! Always get permission first.', es: '¡Sí! Siempre pide permiso primero.' } },
      { kind: 'recall', after: 'fill', look: 'fill',
        q: { en: 'What went on the card for N, Names and Numbers?', es: '¿Qué se escribió en la N, Nombres y números?' },
        choices: [
          { icon: '🦕', en: 'Dinosaur names', es: 'Nombres de dinosaurios' },
          { icon: '🔢', en: 'Alex’s favorite numbers', es: 'Los números favoritos de Alex' },
          { ok: true, icon: '📞', en: 'Who Alex would be with, and Aunt Rita’s phone number', es: 'Con quién iba a estar Alex, y el teléfono de la tía Rita' },
        ],
        hint: { en: 'Good try! Look at page {page:fill}.', es: '¡Buen intento! Mira la página {page:fill}.' },
        why: { en: 'Yes! Your grown-up needs to know who you’re with and how to reach them.', es: '¡Sí! Tu adulto necesita saber con quién estás y cómo comunicarse.' } },
      { kind: 'predict', after: 'park', reveal: 'phone',
        q: { en: 'The plan changed. What do you think will happen next?', es: 'El plan cambió. ¿Qué crees que pasará ahora?' },
        choices: [
          { icon: '🏃', en: 'They go to the park without telling anyone', es: 'Van al parque sin decirle a nadie' },
          { clue: true, icon: '📱', en: 'Someone calls Mom to check', es: 'Alguien llama a mamá para preguntar' },
          { icon: '😢', en: 'Alex cries', es: 'Alex llora' },
        ],
        clueWhy: { en: 'Good thinking! A new place needs a new check.', es: '¡Bien pensado! Un lugar nuevo necesita una nueva revisión.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'park', look: 'park',
        q: { en: 'Why did Alex say “wait” when Sam wanted to go to the park?', es: '¿Por qué Alex dijo “espera” cuando Sam quiso ir al parque?' },
        choices: [
          { ok: true, icon: '🗺️', en: 'The park was a new place, not on the plan', es: 'El parque era un lugar nuevo, que no estaba en el plan' },
          { icon: '🌧️', en: 'It was raining', es: 'Estaba lloviendo' },
          { icon: '😒', en: 'Alex doesn’t like parks', es: 'A Alex no le gustan los parques' },
        ],
        hint: { en: 'Good try! Look at page {page:park}.', es: '¡Buen intento! Mira la página {page:park}.' },
        why: { en: 'Yes! When the plan changes, check in again.', es: '¡Sí! Cuando el plan cambia, vuelve a avisar.' } },
      { kind: 'recall', after: 'home', look: 'home',
        q: { en: 'What time did Alex need to be home?', es: '¿A qué hora tenía que estar Alex en casa?' },
        choices: [
          { icon: '🌙', en: 'At bedtime', es: 'A la hora de dormir' },
          { ok: true, icon: '🕛', en: 'At twelve o’clock', es: 'A las doce' },
          { icon: '🌅', en: 'At sunrise', es: 'Al amanecer' },
        ],
        hint: { en: 'Good try! Look at page {page:home}.', es: '¡Buen intento! Mira la página {page:home}.' },
        why: { en: 'Yes! A good plan includes when to come home.', es: '¡Sí! Un buen plan incluye a qué hora regresar.' } },
    ],
    recap: [
      { kind: 'vocab', look: 'fill',
        q: { en: 'Location means…', es: 'Lugar quiere decir…' },
        choices: [
          { icon: '🎈', en: 'What you will play', es: 'A qué vas a jugar' },
          { icon: '👫', en: 'Who you will be with', es: 'Con quién vas a estar' },
          { ok: true, icon: '📍', en: 'Where you will be', es: 'Dónde vas a estar' },
        ],
        hint: { en: 'Good try! Look at page {page:fill}.', es: '¡Buen intento! Mira la página {page:fill}.' },
        why: { en: 'Yes! Location is the “where” of your plan.', es: '¡Sí! El lugar es el “dónde” de tu plan.' } },
      { kind: 'theme', look: 'park',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '📝', en: 'Make a P.L.A.N., and check in again if it changes', es: 'Haz un P.L.A.N., y vuelve a avisar si cambia' },
          { icon: '📚', en: 'Only go to the library', es: 'Solo ve a la biblioteca' },
          { icon: '🙊', en: 'Plans are a secret', es: 'Los planes son secretos' },
        ],
        hint: { en: 'Good try! Think about the card and the phone call.', es: '¡Buen intento! Piensa en la tarjeta y en la llamada.' },
        why: { en: 'Yes! Good plans keep your grown-ups in the loop.', es: '¡Sí! Los buenos planes mantienen a tus adultos al tanto.' } },
    ],
    learned: {
      en: ['P.L.A.N. stands for Permission, Location, Activity, and Names and Numbers.', 'Get permission before you go anywhere.', 'Tell where you’ll be, what you’ll do, and who you’ll be with.', 'Agree on a time to come home.', 'If the plan changes, check in again before going somewhere new.'],
      es: ['P.L.A.N. quiere decir Permiso, Lugar, Actividad, y Nombres y números.', 'Pide permiso antes de ir a cualquier lugar.', 'Di dónde vas a estar, qué vas a hacer y con quién vas a estar.', 'Pónganse de acuerdo en a qué hora regresar.', 'Si el plan cambia, vuelve a avisar antes de ir a otro lugar.'],
    },
  };

  BOOK_STORIES['plan-safety--the-plan-card'] = {
    topic: 'plan-safety',
    title: { en: 'The Plan Card', es: 'La tarjeta del plan' },
    blurb: { en: 'A new story: Alex and Mom fill out a P.L.A.N. card for a library trip, and Alex checks in when the plan changes.', es: 'Un cuento nuevo: Alex y mamá llenan una tarjeta del P.L.A.N. para ir a la biblioteca, y Alex avisa cuando el plan cambia.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
