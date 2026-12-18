/* ==========================================================================
   Hero Stories: "Help for Grandma" — an ORIGINAL picture book for the
   Finding a Safe Helper lesson (not the Hero Movie or lesson story).
   The 2nd–3rd grade story (band 1) of the lesson's three original stories.

   Grocery shopping, Grandma suddenly feels dizzy and asks Alex to stay where
   she can see. Alex remembers to look for a safe helper and spots a worker
   with a green apron and a name tag a few steps away. Alex asks for help
   without leaving Grandma's sight. Ms. Rae brings a stool and a juice box
   (Grandma forgot lunch) and calls Mom, using the number Alex knows by
   heart. Grandma feels better; Mom arrives; everyone thanks Ms. Rae.

   Guidance (NCMEC "KidSmartz" safe helpers; AAP and American Red Cross
   first aid for kids): sometimes a child's grown-up is the one who needs
   help; stay close; choose a worker with a name tag / uniform; say clearly
   what's wrong; know a family phone number by heart; call 911 if someone
   can't wake up or can't breathe.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/safehelper-safety--help-for-grandma/, painted from the Hero
   Movie world by videos/books/helper-grandma.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In a grocery store, Grandma (an older bunny with glasses and a lilac cardigan) smiles holding a juice box. Alex (lavender-white bunny, yellow hoodie) smiles. Ms. Rae, a store worker (a pig in a green apron with a name tag), waves.',
      alt: { en: 'Grandma, Alex and Ms. Rae in the grocery store.', es: 'La abuela, Alex y la señora Rae en la tienda.' } },
    shop: { file: '01-shop.webp',
      shows: 'Grandma pushes a shopping cart full of fruit. Alex walks beside it, smiling.',
      alt: { en: 'Alex and Grandma go shopping.', es: 'Alex y la abuela van de compras.' } },
    dizzy: { file: '02-dizzy.webp',
      shows: 'Grandma holds her head, looking unwell, with a purple swirl and little stars above her. Alex looks surprised.',
      alt: { en: 'Grandma feels dizzy.', es: 'La abuela se siente mareada.' } },
    hold: { file: '03-hold.webp',
      shows: 'Grandma holds on to the cart with both hands, talking. Alex looks worried.',
      alt: { en: 'Grandma holds on to the cart.', es: 'La abuela se agarra del carrito.' } },
    look: { file: '04-look.webp',
      shows: 'Grandma holds the cart on the left. Alex, in the middle, thinks. On the right, Ms. Rae stands by the checkout. A close-up bubble shows her name tag.',
      alt: { en: 'Alex spots a worker with a name tag.', es: 'Alex ve a una trabajadora con gafete.' } },
    ask: { file: '05-ask.webp',
      shows: 'Alex talks to Ms. Rae with an open hand. Grandma, at the cart, is still in sight behind Alex.',
      alt: { en: 'Alex asks Ms. Rae for help.', es: 'Alex le pide ayuda a la señora Rae.' } },
    come: { file: '06-come.webp',
      shows: 'Ms. Rae hurries toward Grandma carrying a small red stool. Alex walks beside her.',
      alt: { en: 'Ms. Rae brings a stool.', es: 'La señora Rae trae un banquito.' } },
    juice: { file: '07-juice.webp',
      shows: 'Grandma, next to the red stool, holds a juice box. Ms. Rae talks kindly. Alex watches.',
      alt: { en: 'Ms. Rae gives Grandma a juice box.', es: 'La señora Rae le da un jugo a la abuela.' } },
    call: { file: '08-call.webp',
      shows: 'Ms. Rae holds a phone to her ear. Alex talks to her with an open hand.',
      alt: { en: 'Ms. Rae calls Mom.', es: 'La señora Rae llama a mamá.' } },
    better: { file: '09-better.webp',
      shows: 'Grandma smiles, holding the juice box. Alex grins.',
      alt: { en: 'Grandma feels better.', es: 'La abuela se siente mejor.' } },
    mom: { file: '10-mom.webp',
      shows: 'Mom (bunny in a teal dotted dress) hurries in. Alex waves to her. Grandma smiles.',
      alt: { en: 'Mom arrives.', es: 'Llega mamá.' } },
    thanks: { file: '11-thanks.webp',
      shows: 'Grandma, Mom and Alex wave to Ms. Rae, who waves back.',
      alt: { en: 'Everyone thanks Ms. Rae.', es: 'Todos le dan las gracias a la señora Rae.' } },
  };

  /* ---------------- 2nd–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'shop', pic: 'shop',
        en: ['Alex and Grandma went grocery shopping.', 'Alex picked out apples and oranges, and Grandma pushed the cart.', '“We’re almost done,” said Grandma. “Then we’ll have lunch.”'],
        es: ['Alex y la abuela fueron a hacer las compras.', 'Alex escogió manzanas y naranjas, y la abuela empujaba el carrito.', '“Ya casi terminamos”, dijo la abuela. “Luego comemos.”'] },
      { id: 'dizzy', pic: 'dizzy',
        en: ['Suddenly, Grandma stopped and put a hand on her head.', '“Oh my. I feel dizzy,” Grandma said.', 'Alex’s heart beat fast. Grandma didn’t look well.'],
        es: ['De repente, la abuela se detuvo y se puso una mano en la cabeza.', '“Ay, me siento mareada”, dijo la abuela.', 'El corazón de Alex latía rápido. La abuela no se veía bien.'] },
      { id: 'hold', pic: 'hold',
        en: ['Grandma held on to the cart. “I need to sit down for a minute.”', '“Please stay right here where I can see you.”', 'Alex wanted to help. But how?'],
        es: ['La abuela se agarró del carrito. “Necesito sentarme un momento.”', '“Por favor, quédate aquí donde te pueda ver.”', 'Alex quería ayudar. Pero ¿cómo?'] },
      { id: 'look', pic: 'look',
        en: ['Alex remembered: when you need help, look for a safe helper.', 'Close by, at the checkout, Alex saw a worker in a green apron with a name tag.', 'The apron and the name tag meant: I work at this store.'],
        es: ['Alex se acordó: cuando necesitas ayuda, busca a un ayudante seguro.', 'Cerca, junto a las cajas, Alex vio a una trabajadora con un delantal verde y un gafete.', 'El delantal y el gafete querían decir: trabajo en esta tienda.'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex walked a few steps to the worker, staying where Grandma could see.', '“Excuse me. My grandma feels dizzy. Can you help us?”', '“Of course,” said the worker. “I’m Ms. Rae. Let’s go.”'],
        es: ['Alex caminó unos pasos hacia la trabajadora, sin salir de la vista de la abuela.', '“Disculpe. Mi abuela se siente mareada. ¿Nos puede ayudar?”', '“Claro que sí”, dijo la trabajadora. “Soy la señora Rae. Vamos.”'] },
      { id: 'come', pic: 'come',
        en: ['Ms. Rae grabbed a stool and hurried over with Alex.', 'She set it next to Grandma. “Here, you can sit down.”', 'Grandma took a slow, deep breath.'],
        es: ['La señora Rae tomó un banquito y fue rápido con Alex.', 'Lo puso junto a la abuela. “Aquí se puede sentar.”', 'La abuela respiró hondo y despacio.'] },
      { id: 'juice', pic: 'juice',
        en: ['“Did you eat today?” Ms. Rae asked.', '“Oh! I forgot to eat lunch,” said Grandma.', 'Ms. Rae brought a juice box. “This can help.”'],
        es: ['“¿Comió algo hoy?”, preguntó la señora Rae.', '“¡Ay! Se me olvidó comer”, dijo la abuela.', 'La señora Rae trajo un jugo. “Esto le puede ayudar.”'] },
      { id: 'call', pic: 'call',
        en: ['“Is there someone we can call?” asked Ms. Rae.', 'Alex knew Mom’s phone number by heart. “555-0199,” said Alex.', 'Ms. Rae called Mom. “Your mom is on her way.”'],
        es: ['“¿Hay alguien a quien podamos llamar?”, preguntó la señora Rae.', 'Alex se sabía de memoria el número de mamá. “555-0199”, dijo Alex.', 'La señora Rae llamó a mamá. “Tu mamá ya viene.”'] },
      { id: 'better', pic: 'better',
        en: ['Grandma sipped the juice. Soon her cheeks were pink again.', '“I feel much better,” she said.', '“You did the right thing, Alex. You stayed close and found a safe helper.”'],
        es: ['La abuela tomó el jugo. Pronto se le pusieron rosadas las mejillas otra vez.', '“Me siento mucho mejor”, dijo.', '“Hiciste lo correcto, Alex. Te quedaste cerca y buscaste a un ayudante seguro.”'] },
      { id: 'mom', pic: 'mom',
        en: ['Mom came hurrying in. Alex waved: “Over here!”', '“Grandma forgot to eat lunch,” Alex explained. “Ms. Rae gave her juice.”', 'Mom smiled. “Thank you for helping Grandma.”'],
        es: ['Mamá llegó rápido. Alex la saludó: “¡Aquí estamos!”', '“A la abuela se le olvidó comer”, explicó Alex. “La señora Rae le dio un jugo.”', 'Mamá sonrió. “Gracias por ayudar a la abuela.”'] },
      { id: 'thanks', pic: 'thanks',
        en: ['Everyone thanked Ms. Rae.', '“That’s what we’re here for,” said Ms. Rae.', 'Then they all went home for a big lunch.'],
        es: ['Todos le dieron las gracias a la señora Rae.', '“Para eso estamos”, dijo la señora Rae.', 'Luego se fueron a casa a comer.'] },
    ],
    questions: [
      { kind: 'feeling', after: 'dizzy', look: 'dizzy',
        q: { en: 'How did Alex feel when Grandma got dizzy?', es: '¿Qué sintió Alex cuando la abuela se mareó?' },
        choices: [
          { ok: true, icon: '😨', en: 'Scared', es: 'Miedo' },
          { icon: '🥱', en: 'Bored', es: 'Aburrimiento' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt scared. Grandma didn’t look well.', es: '¡Sí! Alex sintió miedo. La abuela no se veía bien.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '😮', en: 'Alex’s eyes and mouth are wide open, and Alex’s heart beat fast', es: 'Alex tiene los ojos y la boca muy abiertos, y el corazón le latía rápido' },
            { icon: '😂', en: 'Alex is laughing', es: 'Alex se está riendo' },
            { icon: '🥱', en: 'Alex is yawning', es: 'Alex está bostezando' },
          ],
          hint: { en: 'Look at page {page:dizzy}.', es: 'Mira la página {page:dizzy}.' },
          why: { en: 'Yes! Wide eyes and a fast heartbeat can mean scared.', es: '¡Sí! Los ojos muy abiertos y el corazón rápido pueden querer decir miedo.' } } },
      { kind: 'recall', after: 'hold', look: 'hold',
        q: { en: 'What did Grandma ask Alex to do?', es: '¿Qué le pidió la abuela a Alex?' },
        choices: [
          { ok: true, icon: '👀', en: 'Stay right there, where Grandma could see', es: 'Quedarse ahí, donde la abuela le pudiera ver' },
          { icon: '🏃', en: 'Go find Mom in another store', es: 'Ir a buscar a mamá a otra tienda' },
          { icon: '🏠', en: 'Walk home', es: 'Irse caminando a casa' },
        ],
        hint: { en: 'Good try! Look at page {page:hold}.', es: '¡Buen intento! Mira la página {page:hold}.' },
        why: { en: 'Yes! Staying where your grown-up can see you keeps you safe.', es: '¡Sí! Quedarte donde tu adulto te pueda ver te mantiene a salvo.' } },
      { kind: 'predict', after: 'look', reveal: 'ask',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🏷️', en: 'Ask the worker with the name tag for help', es: 'Pedirle ayuda a la trabajadora del gafete' },
          { icon: '🚪', en: 'Run out of the store', es: 'Salir corriendo de la tienda' },
          { icon: '🚗', en: 'Ask a shopper for a ride home', es: 'Pedirle a un cliente que les lleve a casa' },
        ],
        clueWhy: { en: 'Good thinking! A worker with a name tag is a safe helper.', es: '¡Bien pensado! Una trabajadora con gafete es una ayudante segura.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'vocab', after: 'ask', look: 'look',
        q: { en: 'What is a “name tag”?', es: '¿Qué es un “gafete”?' },
        choices: [
          { ok: true, icon: '🏷️', en: 'A small card that shows a worker’s name and where they work', es: 'Una tarjeta pequeña que muestra el nombre de alguien que trabaja ahí' },
          { icon: '💲', en: 'A price sticker on food', es: 'Una etiqueta de precio en la comida' },
          { icon: '📝', en: 'A shopping list', es: 'Una lista de compras' },
        ],
        hint: { en: 'Good try! Look at the close-up on page {page:look}.', es: '¡Buen intento! Mira el dibujo de cerca en la página {page:look}.' },
        why: { en: 'Yes! A name tag is a clue that someone works there.', es: '¡Sí! El gafete es una pista de que alguien trabaja ahí.' } },
      { kind: 'cause', after: 'better', look: 'juice',
        q: { en: 'Why did Grandma feel dizzy?', es: '¿Por qué se mareó la abuela?' },
        choices: [
          { ok: true, icon: '🥪', en: 'Grandma forgot to eat lunch', es: 'A la abuela se le olvidó comer' },
          { icon: '🌀', en: 'Grandma spun around in circles', es: 'La abuela dio vueltas' },
          { icon: '🛒', en: 'The cart was too heavy', es: 'El carrito pesaba mucho' },
        ],
        hint: { en: 'Good try! Look at page {page:juice}.', es: '¡Buen intento! Mira la página {page:juice}.' },
        why: { en: 'Yes! Skipping a meal can make some people feel dizzy.', es: '¡Sí! No comer puede hacer que algunas personas se mareen.' } },
      { kind: 'infer', after: 'call', look: 'call',
        q: { en: 'Why was it helpful that Alex knew Mom’s phone number?', es: '¿Por qué fue útil que Alex se supiera el número de mamá?' },
        choices: [
          { ok: true, icon: '📞', en: 'So Ms. Rae could call Mom to come help', es: 'Para que la señora Rae pudiera llamar a mamá para que viniera' },
          { icon: '🍕', en: 'So Alex could order a pizza', es: 'Para que Alex pudiera pedir una pizza' },
          { icon: '🔢', en: 'Because numbers are fun to say', es: 'Porque los números son divertidos' },
        ],
        hint: { en: 'Good try! Look at page {page:call}.', es: '¡Buen intento! Mira la página {page:call}.' },
        why: { en: 'Yes! Knowing a family number by heart helps helpers reach your family.', es: '¡Sí! Saberte de memoria un número de tu familia ayuda a que te puedan contactar.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'come',
        q: { en: 'What happened right after Alex asked Ms. Rae for help?', es: '¿Qué pasó justo después de que Alex le pidió ayuda a la señora Rae?' },
        choices: [
          { ok: true, icon: '🪑', en: 'Ms. Rae came over with a stool', es: 'La señora Rae vino con un banquito' },
          { icon: '👩', en: 'Mom walked in', es: 'Llegó mamá' },
          { icon: '🏠', en: 'Grandma went home', es: 'La abuela se fue a casa' },
        ],
        hint: { en: 'Good try! Look at page {page:come}.', es: '¡Buen intento! Mira la página {page:come}.' },
        why: { en: 'Yes! Ms. Rae came right away.', es: '¡Sí! La señora Rae vino enseguida.' } },
      { kind: 'theme', look: 'better',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🤝', en: 'If the grown-up you’re with needs help, stay close and find a safe helper', es: 'Si el adulto que está contigo necesita ayuda, quédate cerca y busca a un ayudante seguro' },
          { icon: '🚫', en: 'Never go to the store', es: 'Nunca vayas a la tienda' },
          { icon: '🧃', en: 'Juice fixes everything', es: 'El jugo lo arregla todo' },
        ],
        hint: { en: 'Good try! Look at what Grandma said on page {page:better}.', es: '¡Buen intento! Mira lo que dijo la abuela en la página {page:better}.' },
        why: { en: 'Yes! Stay close, find a safe helper, and say what’s wrong.', es: '¡Sí! Quédate cerca, busca a un ayudante seguro y di lo que pasa.' } },
    ],
    learned: {
      en: ['Sometimes the grown-up you’re with needs help too.', 'Stay close, where your grown-up can see you.', 'Look for a safe helper: a worker with a name tag, an apron or a uniform.', 'Say what’s wrong: “My grandma feels dizzy. Can you help us?”', 'Know a family phone number by heart.', 'If someone can’t wake up or can’t breathe, call 911.'],
      es: ['A veces, el adulto que está contigo también necesita ayuda.', 'Quédate cerca, donde tu adulto te pueda ver.', 'Busca a un ayudante seguro: alguien que trabaje ahí, con gafete, delantal o uniforme.', 'Di lo que pasa: “Mi abuela se siente mareada. ¿Nos puede ayudar?”', 'Apréndete de memoria un número de teléfono de tu familia.', 'Si alguien no despierta o no puede respirar, llama al 911.'],
    },
  };

  BOOK_STORIES['safehelper-safety--help-for-grandma'] = {
    topic: 'safehelper-safety',
    title: { en: 'Help for Grandma', es: 'Ayuda para la abuela' },
    blurb: { en: 'A new story: a trip to the grocery store, a dizzy grandma, and a worker with a name tag who knows how to help.', es: 'Un cuento nuevo: una visita a la tienda, una abuela mareada y una trabajadora con gafete que sabe cómo ayudar.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
