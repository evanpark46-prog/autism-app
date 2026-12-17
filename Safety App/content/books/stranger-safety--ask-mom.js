/* ==========================================================================
   Hero Stories: "Alex Asks Mom" — an ORIGINAL picture book for the
   Someone I Don't Know lesson (not the Hero Movie story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex and Mom go to the grocery store. Mom says, "Stay where you can see
   me." A grown-up Alex doesn't know holds out a lollipop and says, "Come with
   me." Alex stops, says "No, thank you!" in a big voice and walks straight
   back to Mom. Mom tells the store's security guard. At the checkout, the
   cashier offers a star sticker and Alex asks Mom first (Mom says yes):
   asking first is for every offer, not a way of deciding who is "bad".

   Safety guidance: "Check First" (National Center for Missing & Exploited
   Children, KidSmartz): check with your grown-up before you go anywhere or
   take anything. Stay where your grown-up can see you. Store workers (a
   cashier, a security guard) are helpers to find with your grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/stranger-safety--ask-mom/, painted from the Hero Movie world by
   videos/books/stranger-ask-mom (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) rides happily beside a shopping cart in the grocery store; Mom (bunny) pushes the cart and smiles. A shiny gold star sticker on Alex’s hoodie.',
      alt: { en: 'Alex and Mom smile in the grocery store with a shopping cart.', es: 'Alex y mamá sonríen en el supermercado con un carrito de compras.' } },
    store: { file: '01-store.webp',
      shows: 'Alex and Mom walk into the grocery store. Alex helps push the cart; Mom holds the handle behind Alex.',
      alt: { en: 'Alex helps Mom push the cart into the store.', es: 'Alex ayuda a mamá a empujar el carrito en la tienda.' } },
    apples: { file: '02-apples.webp',
      shows: 'At the fruit stand, Alex holds up a red apple. Mom stands close by the cart, pointing to her own eyes and then to Alex: "Stay where you can see me."',
      alt: { en: 'Alex holds up a red apple. Mom is close by.', es: 'Alex levanta una manzana roja. Mamá está cerca.' } },
    treat: { file: '03-treat.webp',
      shows: 'A grown-up Alex does not know (an otter in a purple hoodie) stands a few steps from Alex and holds out a big swirly lollipop, waving Alex to come along. Mom is further back by the cart, looking at a shelf.',
      alt: { en: 'A grown-up in a purple hoodie holds out a lollipop to Alex.', es: 'Un adulto con sudadera morada le ofrece una paleta a Alex.' } },
    think: { file: '04-think.webp',
      shows: 'Close on Alex, finger on chin, thinking. A thought bubble shows Mom.',
      alt: { en: 'Alex stops and thinks about Mom.', es: 'Alex se detiene y piensa en mamá.' } },
    no: { file: '05-no.webp',
      shows: 'Alex holds up one hand like a stop sign and says "No, thank you!" in a big voice, standing tall, a few steps away from the grown-up.',
      alt: { en: 'Alex holds up a hand and says, “No, thank you!”', es: 'Alex levanta una mano y dice: “¡No, gracias!”' } },
    back: { file: '06-back.webp',
      shows: 'Alex walks fast back to Mom at the cart. Mom turns and opens her arms.',
      alt: { en: 'Alex walks fast back to Mom.', es: 'Alex camina rápido de regreso con mamá.' } },
    tell: { file: '07-tell.webp',
      shows: 'Mom kneels and hugs Alex by the cart. Mom has a warm, proud face.',
      alt: { en: 'Mom hugs Alex.', es: 'Mamá abraza a Alex.' } },
    guard: { file: '08-guard.webp',
      shows: 'Mom and Alex talk to the store’s security guard (a hippo in a navy uniform with a badge). The guard nods and raises a friendly open hand.',
      alt: { en: 'Mom and Alex tell the store guard.', es: 'Mamá y Alex le avisan al guardia de la tienda.' } },
    sticker: { file: '09-sticker.webp',
      shows: 'At the checkout, the cashier (a pig in a green apron) holds up a gold star sticker. Alex looks up at Mom before taking it.',
      alt: { en: 'The cashier holds up a star sticker. Alex looks at Mom first.', es: 'La cajera muestra una calcomanía de estrella. Alex primero mira a mamá.' } },
    yes: { file: '10-yes.webp',
      shows: 'Mom nods yes with an open hand. Alex beams with the gold star sticker on the yellow hoodie.',
      alt: { en: 'Mom says yes. Alex has a star sticker on the hoodie.', es: 'Mamá dice que sí. Alex tiene una calcomanía de estrella en la sudadera.' } },
    home: { file: '11-home.webp',
      shows: 'At home in the kitchen, Alex shows Dad (tall grey-lilac bunny, straw sun hat, green striped polo) the star sticker, one hand up high. Mom unpacks the apples. Dad cheers.',
      alt: { en: 'At home, Alex shows Dad the star sticker.', es: 'En casa, Alex le enseña a papá la calcomanía de estrella.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'store', pic: 'store',
        en: ['Alex and Mom went to the store.', 'Alex helped push the cart.'],
        es: ['Alex y mamá fueron a la tienda.', 'Alex ayudó a empujar el carrito.'] },
      { id: 'apples', pic: 'apples',
        en: ['“Stay where you can see me,” said Mom.', 'Alex picked a big red apple.', 'Alex could see Mom.'],
        es: ['“Quédate donde me puedas ver”, dijo mamá.', 'Alex escogió una manzana roja y grande.', 'Alex podía ver a mamá.'] },
      { id: 'treat', pic: 'treat',
        en: ['A grown-up came over.', 'Alex did not know this grown-up.', '“Do you want a lollipop?” said the grown-up. “Come with me.”'],
        es: ['Un adulto se acercó.', 'Alex no conocía a este adulto.', '“¿Quieres una paleta?”, dijo el adulto. “Ven conmigo.”'] },
      { id: 'think', pic: 'think',
        en: ['Alex stopped.', '“I don’t know this grown-up.', 'I ask Mom first!”'],
        es: ['Alex se detuvo.', '“No conozco a este adulto.', '¡Primero le pregunto a mamá!”'] },
      { id: 'no', pic: 'no',
        en: ['“No, thank you!” said Alex.', 'Alex used a big voice.'],
        es: ['“¡No, gracias!”, dijo Alex.', 'Alex habló con voz fuerte.'] },
      { id: 'back', pic: 'back',
        en: ['Alex walked fast, back to Mom.', 'Mom saw Alex coming.'],
        es: ['Alex caminó rápido de regreso con mamá.', 'Mamá vio que Alex venía.'] },
      { id: 'tell', pic: 'tell',
        en: ['“Mom, a grown-up I don’t know said, ‘Come with me.’”', 'Mom gave Alex a big hug.', '“You came right to me. Good job!”'],
        es: ['“Mamá, un adulto que no conozco me dijo: ‘Ven conmigo’.”', 'Mamá le dio un abrazo grande a Alex.', '“Viniste directo conmigo. ¡Muy bien!”'] },
      { id: 'guard', pic: 'guard',
        en: ['Mom told the store guard.', '“Thank you for telling me,” said the guard. “I will go check.”'],
        es: ['Mamá le avisó al guardia de la tienda.', '“Gracias por avisarme”, dijo el guardia. “Voy a revisar.”'] },
      { id: 'sticker', pic: 'sticker',
        en: ['At the checkout, the cashier had a star sticker.', '“Would you like a sticker?” she asked.', 'Alex looked at Mom. “May I?”'],
        es: ['En la caja, la cajera tenía una calcomanía de estrella.', '“¿Quieres una calcomanía?”, preguntó.', 'Alex miró a mamá. “¿Puedo?”'] },
      { id: 'yes', pic: 'yes',
        en: ['“Yes, you may,” said Mom. “Thank you for asking!”', '“Thank you!” Alex told the cashier.'],
        es: ['“Sí, puedes”, dijo mamá. “¡Gracias por preguntar!”', '“¡Gracias!”, le dijo Alex a la cajera.'] },
      { id: 'home', pic: 'home',
        en: ['At home, Alex told Dad all about it.', '“If I don’t know you, I ask my grown-up first!”', 'Dad cheered. “Hooray for Alex!”'],
        es: ['En casa, Alex le contó todo a papá.', '“¡Si no te conozco, primero le pregunto a mi adulto!”', 'Papá aplaudió. “¡Bravo por Alex!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'apples', look: 'apples',
        q: { en: 'What did Mom say?', es: '¿Qué dijo mamá?' },
        choices: [
          { ok: true, icon: '👀', en: 'Stay where you can see me', es: 'Quédate donde me puedas ver' },
          { icon: '🏃', en: 'Go play far away', es: 'Ve a jugar lejos' },
        ],
        hint: { en: 'Good try! Look at what Mom said.', es: '¡Buen intento! Mira lo que dijo mamá.' },
        why: { en: 'Yes! Mom wanted Alex to stay where they could see each other.', es: '¡Sí! Mamá quería que Alex se quedara donde se pudieran ver.' } },
      { kind: 'predict', after: 'treat', reveal: 'think',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '✋', en: 'Stop and ask Mom first', es: 'Detenerse y preguntarle primero a mamá' },
          { icon: '🍭', en: 'Go with the grown-up', es: 'Irse con el adulto' },
        ],
        clueWhy: { en: 'Good thinking! Alex did not know this grown-up.', es: '¡Bien pensado! Alex no conocía a este adulto.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'vocab', after: 'no', look: 'no',
        q: { en: 'What did Alex say to the grown-up?', es: '¿Qué le dijo Alex al adulto?' },
        choices: [
          { ok: true, icon: '✋', en: '“No, thank you!”', es: '“¡No, gracias!”' },
          { icon: '🙂', en: '“Okay, I will come.”', es: '“Bueno, voy contigo.”' },
        ],
        hint: { en: 'Good try! Look at what Alex said in a big voice.', es: '¡Buen intento! Mira lo que dijo Alex con voz fuerte.' },
        why: { en: 'Yes! Alex said “No, thank you!” in a big voice.', es: '¡Sí! Alex dijo “¡No, gracias!” con voz fuerte.' } },
      { kind: 'feeling', after: 'tell', look: 'tell',
        q: { en: 'How did Mom feel when Alex came back?', es: '¿Qué sintió mamá cuando Alex regresó?' },
        choices: [
          { ok: true, icon: '🥰', en: 'Proud', es: 'Orgullo' },
          { icon: '😠', en: 'Mad', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at what Mom did.', es: '¡Buen intento! Mira lo que hizo mamá.' },
        why: { en: 'Yes! Mom was proud of Alex.', es: '¡Sí! Mamá estaba orgullosa de Alex.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🤗', en: 'Mom gave Alex a big hug and said, “Good job!”', es: 'Mamá abrazó a Alex y le dijo: “¡Muy bien!”' },
            { icon: '🙅', en: 'Mom said, “Go away.”', es: 'Mamá dijo: “Vete.”' },
          ],
          hint: { en: 'Look at what Mom did and said.', es: 'Mira lo que hizo y dijo mamá.' },
          why: { en: 'Yes! A hug and “Good job!” show she was proud.', es: '¡Sí! Un abrazo y un “¡Muy bien!” muestran que estaba orgullosa.' } } },
      { kind: 'cause', after: 'yes', look: 'sticker',
        q: { en: 'Why did Alex look at Mom before taking the sticker?', es: '¿Por qué Alex miró a mamá antes de tomar la calcomanía?' },
        choices: [
          { ok: true, icon: '🙋', en: 'To ask first', es: 'Para preguntar primero' },
          { icon: '⭐', en: 'Alex does not like stars', es: 'A Alex no le gustan las estrellas' },
        ],
        hint: { en: 'Good try! Look at what Alex asked.', es: '¡Buen intento! Mira lo que preguntó Alex.' },
        why: { en: 'Yes! Alex asks first, even for nice things.', es: '¡Sí! Alex pregunta primero, hasta para cosas buenas.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'treat',
        q: { en: 'What happened first?', es: '¿Qué pasó primero?' },
        choices: [
          { ok: true, icon: '🍭', en: 'A grown-up said, “Come with me”', es: 'Un adulto dijo: “Ven conmigo”' },
          { icon: '⭐', en: 'Alex got a star sticker', es: 'Alex recibió una calcomanía de estrella' },
        ],
        hint: { en: 'Good try! The sticker came later.', es: '¡Buen intento! La calcomanía fue después.' },
        why: { en: 'Yes! First the lollipop. The sticker came later.', es: '¡Sí! Primero la paleta. La calcomanía fue después.' } },
      { kind: 'recall', look: 'guard',
        q: { en: 'Who did Mom tell at the store?', es: '¿A quién le avisó mamá en la tienda?' },
        choices: [
          { ok: true, icon: '🦛', en: 'The store guard', es: 'Al guardia de la tienda' },
          { icon: '🍭', en: 'The grown-up with the lollipop', es: 'Al adulto de la paleta' },
        ],
        hint: { en: 'Good try! Look at page {page:guard}.', es: '¡Buen intento! Mira la página {page:guard}.' },
        why: { en: 'Yes! The store guard is a helper.', es: '¡Sí! El guardia de la tienda es un ayudante.' } },
    ],
    learned: {
      en: ['Stay where your grown-up can see you.', 'If a grown-up you don’t know says “Come with me,” say “No, thank you!”', 'Walk fast back to your grown-up and tell them.', 'Store workers, like a guard, can help your grown-up.', 'Ask first for nice things, too!'],
      es: ['Quédate donde tu adulto te pueda ver.', 'Si un adulto que no conoces te dice “Ven conmigo”, di: “¡No, gracias!”', 'Camina rápido de regreso con tu adulto y cuéntale.', 'Los trabajadores de la tienda, como un guardia, pueden ayudar a tu adulto.', '¡Pregunta primero también para las cosas buenas!'],
    },
  };

  BOOK_STORIES['stranger-safety--ask-mom'] = {
    topic: 'stranger-safety',
    title: { en: 'Alex Asks Mom', es: 'Alex le pregunta a mamá' },
    blurb: { en: 'A new story: the grocery store, a lollipop, and asking Mom first.', es: 'Un cuento nuevo: el supermercado, una paleta y preguntarle primero a mamá.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
