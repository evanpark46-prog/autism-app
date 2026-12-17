/* ==========================================================================
   Hero Stories: "Ask First" — an ORIGINAL picture book for the Staying With
   My Safe Adult lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex sees a neighbor's new puppy through the window and wants to run
   outside right now. A red STOP sign on the front door reminds Alex: stop,
   ask first. Alex asks Dad, waits while Dad puts on his shoes (counting to
   three), and they go out together holding hands. Alex asks Ms. Kim before
   petting the puppy. Later, Alex keeps a hand on the car while Dad gets his
   keys, and at the store asks to look at the fruit and stays where Dad can
   see, checking and waving. At bedtime Dad celebrates: Alex asked first
   every time.

   Safety guidance (National Autism Association "Big Red Safety Box";
   AWAARE; NCMEC; AAP): wandering/elopement prevention for young children,
   including visual cues on exit doors (STOP signs), teaching "ask first"
   before leaving, practicing waiting, holding hands or keeping a hand on
   the car in parking areas, staying where the grown-up can see you, and
   praising each time the child asks.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/elopement-safety--ask-first/, painted from the Hero Movie world
   by videos/books/elope-ask-first.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds hands with Dad (tall bunny in a straw hat) on the sidewalk. A little tan puppy trots nearby.',
      alt: { en: 'Alex and Dad hold hands. A puppy is nearby.', es: 'Alex y papá van de la mano. Hay un perrito cerca.' } },
    window: { file: '01-window.webp',
      shows: 'In the living room, Alex points at the window. Outside, Ms. Kim (an otter) walks a little puppy on a red leash.',
      alt: { en: 'Alex sees a puppy through the window.', es: 'Alex ve un perrito por la ventana.' } },
    urge: { file: '02-urge.webp',
      shows: 'Alex runs fast toward the front door (speed lines). A red STOP sign is stuck on the door.',
      alt: { en: 'Alex runs toward the door.', es: 'Alex corre hacia la puerta.' } },
    sign: { file: '03-sign.webp',
      shows: 'Alex stands still in front of the door and looks up at the red STOP sign.',
      alt: { en: 'Alex stops and looks at the STOP sign.', es: 'Alex se detiene y mira el letrero de ALTO.' } },
    ask: { file: '04-ask.webp',
      shows: 'Alex talks to Dad in the living room, asking a question.',
      alt: { en: 'Alex asks Dad.', es: 'Alex le pregunta a papá.' } },
    wait: { file: '05-wait.webp',
      shows: 'Dad kneels to put on his shoes. Alex waits with hands together. The numbers 1, 2, 3 float in the air.',
      alt: { en: 'Alex waits while Dad puts on his shoes.', es: 'Alex espera mientras papá se pone los zapatos.' } },
    together: { file: '06-together.webp',
      shows: 'Dad and Alex walk out the front door together onto the porch, holding hands.',
      alt: { en: 'Alex and Dad go out together.', es: 'Alex y papá salen de la mano.' } },
    pet: { file: '07-pet.webp',
      shows: 'On the sidewalk, Alex kneels and gently pets the puppy. Ms. Kim holds the leash and smiles. Dad watches nearby.',
      alt: { en: 'Alex gently pets the puppy.', es: 'Alex acaricia al perrito con cuidado.' } },
    car: { file: '08-car.webp',
      shows: 'In the driveway, Alex keeps one hand flat on the back of the car. Dad stands close by.',
      alt: { en: 'Alex keeps a hand on the car.', es: 'Alex deja una mano sobre el carro.' } },
    store: { file: '09-store.webp',
      shows: 'In the grocery store, Alex points toward the fruit stand and asks Dad. Dad nods with an open hand.',
      alt: { en: 'Alex asks to look at the fruit.', es: 'Alex pregunta si puede ver la fruta.' } },
    check: { file: '10-check.webp',
      shows: 'Alex stands by the fruit stand and waves. Dad, a little way off, waves back.',
      alt: { en: 'Alex and Dad wave. Dad can see Alex.', es: 'Alex y papá se saludan con la mano. Papá puede ver a Alex.' } },
    bedtime: { file: '11-bedtime.webp',
      shows: 'In Alex’s bedroom, Dad kneels and smiles. Alex laughs and raises a hand high.',
      alt: { en: 'Dad is proud of Alex at bedtime.', es: 'A la hora de dormir, papá está orgulloso de Alex.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'window', pic: 'window',
        en: ['Alex looked out the window.', 'A puppy! Ms. Kim had a new puppy.'],
        es: ['Alex miró por la ventana.', '¡Un perrito! La señora Kim tenía un perrito nuevo.'] },
      { id: 'urge', pic: 'urge',
        en: ['Alex wanted to run outside right now!', 'Go, go, go!'],
        es: ['¡Alex quería salir corriendo ya!', '¡Corre, corre, corre!'] },
      { id: 'sign', pic: 'sign',
        en: ['But there was a red STOP sign on the door.', 'Alex stopped.', 'Stop. Ask first.'],
        es: ['Pero en la puerta había un letrero rojo de ALTO.', 'Alex se detuvo.', 'Alto. Primero pregunto.'] },
      { id: 'ask', pic: 'ask',
        en: ['“Dad, can I see the puppy?”', '“Thank you for asking!” said Dad.', '“Let’s go together.”'],
        es: ['“Papá, ¿puedo ir a ver al perrito?”', '“¡Gracias por preguntar!”, dijo papá.', '“Yo te acompaño.”'] },
      { id: 'wait', pic: 'wait',
        en: ['“Wait, please. I need my shoes.”', 'Alex waited.', 'One, two, three!'],
        es: ['“Espera, por favor. Necesito mis zapatos.”', 'Alex esperó.', '¡Uno, dos, tres!'] },
      { id: 'together', pic: 'together',
        en: ['Dad held Alex’s hand.', 'They went out the door together.'],
        es: ['Papá tomó la mano de Alex.', 'Salieron por la puerta de la mano.'] },
      { id: 'pet', pic: 'pet',
        en: ['“Can I pet your puppy?” asked Alex.', '“Yes! Gently,” said Ms. Kim.', 'Soft, soft puppy!'],
        es: ['“¿Puedo acariciar a su perrito?”, preguntó Alex.', '“¡Sí! Con cuidado”, dijo la señora Kim.', '¡Qué perrito tan suavecito!'] },
      { id: 'car', pic: 'car',
        en: ['Later, it was time to go to the store.', 'Alex kept one hand on the car.', 'Dad got the keys.'],
        es: ['Más tarde, fue hora de ir a la tienda.', 'Alex dejó una mano sobre el carro.', 'Papá sacó las llaves.'] },
      { id: 'store', pic: 'store',
        en: ['At the store, Alex saw the fruit.', '“Can I go look?” asked Alex.', '“Yes. Stay where I can see you.”'],
        es: ['En la tienda, Alex vio la fruta.', '“¿Puedo ir a ver?”, preguntó Alex.', '“Sí. Quédate donde yo te vea.”'] },
      { id: 'check', pic: 'check',
        en: ['Alex looked at the apples.', 'Then Alex turned around. Can Dad see me?', 'Yes! Dad waved. Alex waved back.'],
        es: ['Alex miró las manzanas.', 'Luego Alex se volteó. ¿Papá me ve?', '¡Sí! Papá saludó. Alex también saludó.'] },
      { id: 'bedtime', pic: 'bedtime',
        en: ['At bedtime, Dad smiled.', '“You asked first every time today!”', '“Stop and ask first!” said Alex.'],
        es: ['A la hora de dormir, papá sonrió.', '“¡Hoy preguntaste primero todas las veces!”', '“¡Alto, y primero pregunto!”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'feeling', after: 'urge', look: 'urge',
        q: { en: 'How did Alex feel about the puppy?', es: '¿Qué sintió Alex al ver al perrito?' },
        choices: [
          { ok: true, icon: '🤩', en: 'Excited', es: 'Emoción' },
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt excited. Even when we are excited, we stop and ask.', es: '¡Sí! Alex sintió emoción. Aunque sintamos emoción, nos detenemos y preguntamos.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🏃', en: 'Alex wanted to run outside', es: 'Alex quería salir corriendo' },
            { icon: '😴', en: 'Alex went to sleep', es: 'Alex se fue a dormir' },
          ],
          hint: { en: 'Look at page {page:urge}.', es: 'Mira la página {page:urge}.' },
          why: { en: 'Yes! Alex wanted to run right out.', es: '¡Sí! Alex quería salir corriendo.' } } },
      { kind: 'predict', after: 'urge', reveal: 'sign',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🛑', en: 'Stop at the door', es: 'Detenerse en la puerta' },
          { icon: '🚪', en: 'Run out the door alone', es: 'Salir sin nadie por la puerta' },
        ],
        clueWhy: { en: 'Good thinking! The STOP sign helps Alex remember.', es: '¡Bien pensado! El letrero de ALTO le ayuda a Alex a recordar.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'What did Alex do before going outside?', es: '¿Qué hizo Alex antes de salir?' },
        choices: [
          { ok: true, icon: '🙋', en: 'Asked Dad', es: 'Le preguntó a papá' },
          { icon: '🙈', en: 'Hid', es: 'Se escondió' },
        ],
        hint: { en: 'Good try! Look at what Alex said.', es: '¡Buen intento! Mira lo que dijo Alex.' },
        why: { en: 'Yes! Alex asked first.', es: '¡Sí! Alex preguntó primero.' } },
      { kind: 'vocab', after: 'car', look: 'car',
        q: { en: 'Where did Alex put a hand by the car?', es: '¿Dónde puso Alex la mano junto al carro?' },
        choices: [
          { ok: true, icon: '🚗', en: 'On the car', es: 'Sobre el carro' },
          { icon: '🌳', en: 'On a tree far away', es: 'En un árbol lejos' },
        ],
        hint: { en: 'Good try! Look at page {page:car}.', es: '¡Buen intento! Mira la página {page:car}.' },
        why: { en: 'Yes! A hand on the car keeps you close and safe.', es: '¡Sí! Una mano sobre el carro te mantiene cerca y a salvo.' } },
      { kind: 'cause', after: 'check', look: 'check',
        q: { en: 'Why did Alex turn around and look for Dad?', es: '¿Por qué Alex se volteó a buscar a papá?' },
        choices: [
          { ok: true, icon: '👀', en: 'To stay where Dad could see', es: 'Para quedarse a la vista de papá' },
          { icon: '🍎', en: 'To eat an apple', es: 'Para comerse una manzana' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:store}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:store}.' },
        why: { en: 'Yes! Stay where your grown-up can see you.', es: '¡Sí! Quédate donde tu adulto te pueda ver.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'wait',
        q: { en: 'What did Alex do while Dad got his shoes?', es: '¿Qué hizo Alex mientras papá se ponía los zapatos?' },
        choices: [
          { ok: true, icon: '⏳', en: 'Waited', es: 'Esperó' },
          { icon: '🏃', en: 'Ran outside', es: 'Salió corriendo' },
        ],
        hint: { en: 'Good try! Look at page {page:wait}.', es: '¡Buen intento! Mira la página {page:wait}.' },
        why: { en: 'Yes! Alex waited and counted to three.', es: '¡Sí! Alex esperó y contó hasta tres.' } },
      { kind: 'theme', look: 'bedtime',
        q: { en: 'What is Alex’s rule?', es: '¿Cuál es la regla de Alex?' },
        choices: [
          { ok: true, icon: '🛑', en: 'Stop and ask first', es: 'Alto, y primero pregunto' },
          { icon: '💨', en: 'Go fast', es: 'Ir rápido' },
        ],
        hint: { en: 'Good try! Look at what Alex said at the end.', es: '¡Buen intento! Mira lo que dijo Alex al final.' },
        why: { en: 'Yes! Stop and ask first, every time.', es: '¡Sí! Alto, y primero pregunto, siempre.' } },
    ],
    learned: {
      en: ['Before you go out a door, stop and ask a grown-up first.', 'A STOP sign on the door can help you remember.', 'If you need to wait, count or squeeze your hands.', 'Go outside with your grown-up, holding hands.', 'Keep a hand on the car in the driveway or parking lot.', 'Stay where your grown-up can see you.', 'Ask before you pet a dog.'],
      es: ['Antes de salir por una puerta, detente y primero pregúntale a un adulto.', 'Un letrero de ALTO en la puerta te ayuda a recordar.', 'Si tienes que esperar, cuenta o apriétate las manos.', 'Sal con tu adulto, de la mano.', 'Deja una mano sobre el carro en la entrada o en el estacionamiento.', 'Quédate donde tu adulto te pueda ver.', 'Pregunta antes de acariciar a un perro.'],
    },
  };

  BOOK_STORIES['elopement-safety--ask-first'] = {
    topic: 'elopement-safety',
    title: { en: 'Ask First', es: 'Primero pregunto' },
    blurb: { en: 'A new story: a puppy outside, a STOP sign on the door, and a big “Thank you for asking!”', es: 'Un cuento nuevo: un perrito afuera, un letrero de ALTO en la puerta y un gran “¡Gracias por preguntar!”' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
