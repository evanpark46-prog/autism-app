/* ==========================================================================
   Hero Stories: "The Check-In Plan" — an ORIGINAL picture book for the
   Staying With My Safe Adult lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Alex asks to stay at the library while Mom shops next door. They write
   a plan: WHERE (the library), WHO (Ms. Rosa, the librarian), WHEN (Mom at
   the front desk at 4:00), plus one rule: text first before changing the
   plan, and wait for an answer. A classmate invites Alex to leave for the
   park. Alex goes to text Mom, but the phone is dead, so the plan stays the
   same. Alex tells Finn no, asks Ms. Rosa to call Mom, and is waiting at
   the desk at 4:00. At home Mom adds "charge my phone" to the plan.

   Safety guidance (National Autism Association; AWAARE; NCMEC "KidSmartz"
   and "Know where your kids are"; AAP on growing independence): for older
   children, independence is built on a check-in plan: where they will be,
   who is in charge, when and where to meet, checking in before changing
   plans, knowing a caregiver's number by heart, a charged phone, and asking
   a trusted worker for help when they can't reach their grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/elopement-safety--check-in-plan/, painted from the Hero Movie
   world by videos/books/elope-check-in.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the library, Alex (lavender-white bunny, yellow hoodie) holds a small MY PLAN card. Mom (bunny in a teal dotted dress) stands beside Alex. Ms. Rosa the librarian (a brown hawk with glasses and a plum cardigan) waves from her desk. A wall clock shows 3:00.',
      alt: { en: 'Alex holds a plan card in the library, next to Mom.', es: 'Alex sostiene una tarjeta con su plan en la biblioteca, junto a mamá.' } },
    ask: { file: '01-ask.webp',
      shows: 'In the kitchen, Alex talks to Mom with an open hand. Mom thinks, hand at her chin.',
      alt: { en: 'Alex asks Mom a question.', es: 'Alex le pregunta algo a mamá.' } },
    plan: { file: '02-plan.webp',
      shows: 'Mom holds up a card. It says MY PLAN: WHERE Library, WHO Ms. Rosa, WHEN Mom at 4:00, and in red: CHANGE? TEXT FIRST! Alex points at it.',
      alt: { en: 'Mom holds up the plan card.', es: 'Mamá muestra la tarjeta del plan.' } },
    arrive: { file: '03-arrive.webp',
      shows: 'In the library, Mom points toward the front desk while Alex waves. Ms. Rosa waves back from behind the desk. The wall clock shows 3:00.',
      alt: { en: 'Alex and Mom say hi to Ms. Rosa.', es: 'Alex y mamá saludan a la señora Rosa.' } },
    read: { file: '04-read.webp',
      shows: 'Alex stands on the reading rug holding a stack of books, smiling. The clock shows 3:15.',
      alt: { en: 'Alex reads in the library.', es: 'Alex lee en la biblioteca.' } },
    invite: { file: '05-invite.webp',
      shows: 'Finn (a fox in a striped shirt) points toward the door and grins. Alex, holding books, looks surprised.',
      alt: { en: 'Finn asks Alex to come to the park.', es: 'Finn invita a Alex al parque.' } },
    think: { file: '06-think.webp',
      shows: 'Alex stands still, hand at the chin, thinking. A thought cloud shows the MY PLAN card.',
      alt: { en: 'Alex thinks about the plan.', es: 'Alex piensa en el plan.' } },
    dead: { file: '07-dead.webp',
      shows: 'Alex holds a phone and looks down, ears drooping. A close-up bubble shows the phone: a black screen with an empty red battery.',
      alt: { en: 'Alex’s phone battery is dead.', es: 'El teléfono de Alex no tiene batería.' } },
    stay: { file: '08-stay.webp',
      shows: 'Alex holds up a hand and talks calmly. Finn smiles and waves goodbye.',
      alt: { en: 'Alex tells Finn, “Not today.”', es: 'Alex le dice a Finn: “Hoy no”.' } },
    desk: { file: '09-desk.webp',
      shows: 'At the front desk, Alex talks to Ms. Rosa, who holds a phone to her ear.',
      alt: { en: 'Ms. Rosa calls Mom for Alex.', es: 'La señora Rosa llama a mamá por Alex.' } },
    mom: { file: '10-mom.webp',
      shows: 'The clock shows 4:00. Mom and Alex laugh and high-five by the desk. Ms. Rosa cheers with a raised fist.',
      alt: { en: 'Mom comes back at 4:00. Alex and Mom high-five.', es: 'Mamá vuelve a las 4:00. Alex y mamá chocan la mano.' } },
    home: { file: '11-home.webp',
      shows: 'In the kitchen, Alex holds the phone and smiles. Mom cheers with a raised fist. On the wall, the plan card has a new green line: + CHARGE MY PHONE.',
      alt: { en: 'The plan card has a new line: charge my phone.', es: 'La tarjeta del plan tiene una línea nueva: cargar el teléfono.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'ask', pic: 'ask',
        en: ['On Saturday, Mom had errands at the shops next to the library.', '“Can I stay at the library while you shop?” Alex asked. “I’ll read the whole time.”', 'Mom thought about it. “Maybe. Let’s make a plan first.”'],
        es: ['El sábado, mamá tenía que hacer mandados en las tiendas junto a la biblioteca.', '“¿Me puedo quedar en la biblioteca mientras compras?”, preguntó Alex. “Voy a leer todo el tiempo.”', 'Mamá lo pensó. “Tal vez. Primero hagamos un plan.”'] },
      { id: 'plan', pic: 'plan',
        en: ['They wrote it on a card. WHERE: the library. WHO: Ms. Rosa, the librarian. WHEN: Mom picks Alex up at the front desk at 4:00.', 'At the bottom, Mom added one more rule.', '“If you want to change the plan, text me first, and wait for my answer.”'],
        es: ['Lo escribieron en una tarjeta. DÓNDE: la biblioteca. QUIÉN: la señora Rosa, la bibliotecaria. CUÁNDO: mamá recoge a Alex en el mostrador a las 4:00.', 'Abajo, mamá agregó una regla más.', '“Si quieres cambiar el plan, primero mándame un mensaje y espera mi respuesta.”'] },
      { id: 'arrive', pic: 'arrive',
        en: ['At 3:00, Mom walked Alex in and said hi to Ms. Rosa.', '“Alex will be here until 4:00,” Mom said. “I’ll meet Alex right here at the desk.”', '“We’ll be here,” said Ms. Rosa with a wave.'],
        es: ['A las 3:00, mamá entró con Alex y saludó a la señora Rosa.', '“Alex se queda aquí hasta las 4:00”, dijo mamá. “Nos vemos aquí mismo, en el mostrador.”', '“Aquí estaremos”, dijo la señora Rosa, saludando con la mano.'] },
      { id: 'read', pic: 'read',
        en: ['Alex found a stack of mystery books and settled onto the reading rug.', 'The clock ticked to 3:15.', 'It felt grown-up to be there without Mom. Ms. Rosa knew where Alex was, and so did Mom.'],
        es: ['Alex encontró un montón de libros de misterio y se acomodó en la alfombra de lectura.', 'El reloj marcó las 3:15.', 'Estar ahí sin mamá se sentía como algo de grandes. La señora Rosa sabía dónde estaba Alex, y mamá también.'] },
      { id: 'invite', pic: 'invite',
        en: ['Then Finn from school popped around a shelf.', '“Hey! My big brother is walking a bunch of us to the park across the street. Come on, we’re leaving now!”', 'A game at the park sounded way more fun than reading.'],
        es: ['Entonces apareció Finn, de la escuela, detrás de un estante.', '“¡Oye! Mi hermano mayor va a llevar a varios al parque de enfrente. ¡Ven, ya nos vamos!”', 'Un juego en el parque sonaba mucho más divertido que leer.'] },
      { id: 'think', pic: 'think',
        en: ['Alex almost said yes. Then Alex pictured the plan card.', 'Mom thinks I’m at the library. If she comes early and I’m gone, she won’t know where I am.', 'Changing the plan could be OK, but only after checking in.'],
        es: ['Alex casi dijo que sí. Luego se acordó de la tarjeta del plan.', 'Mamá cree que estoy en la biblioteca. Si llega temprano y no estoy, no va a saber dónde estoy.', 'Cambiar el plan podía estar bien, pero solo después de avisarle.'] },
      { id: 'dead', pic: 'dead',
        en: ['Alex pulled out the phone to text Mom.', 'The screen stayed black. The battery was dead.', 'No text meant no answer. And no answer meant no change to the plan.'],
        es: ['Alex sacó el teléfono para mandarle un mensaje a mamá.', 'La pantalla siguió negra. No tenía batería.', 'Sin mensaje, no había respuesta. Y sin respuesta, el plan no cambiaba.'] },
      { id: 'stay', pic: 'stay',
        en: ['“I can’t come,” Alex told Finn. “My phone died, and I haven’t asked my mom.”', '“Maybe we can plan a park day another time.”', '“Okay, see you Monday!” said Finn, and waved.'],
        es: ['“No puedo ir”, le dijo Alex a Finn. “Se me apagó el teléfono y no le he preguntado a mi mamá.”', '“A lo mejor podemos planear un día en el parque otra vez.”', '“¡Bueno, nos vemos el lunes!”, dijo Finn, y se despidió con la mano.'] },
      { id: 'desk', pic: 'desk',
        en: ['Alex went to the front desk. “Ms. Rosa, my phone died. Could you call my mom and tell her I’m still here?”', 'Alex knew Mom’s number by heart.', 'Ms. Rosa dialed. “Alex is right here, safe, and following your plan,” she told Mom.'],
        es: ['Alex fue al mostrador. “Señora Rosa, se me apagó el teléfono. ¿Podría llamar a mi mamá y decirle que sigo aquí?”', 'Alex se sabía de memoria el número de mamá.', 'La señora Rosa marcó. “Alex está aquí, a salvo, siguiendo su plan”, le dijo a mamá.'] },
      { id: 'mom', pic: 'mom',
        en: ['At 4:00 on the dot, Mom walked in.', '“Thank you for sticking with the plan,” Mom said, “and for asking Ms. Rosa for help when your phone died.”', 'Alex grinned. “Can we plan a park day with Finn next week?”'],
        es: ['A las 4:00 en punto, mamá entró.', '“Gracias por seguir el plan”, dijo mamá, “y por pedirle ayuda a la señora Rosa cuando se te apagó el teléfono.”', 'Alex sonrió. “¿Podemos planear un día en el parque con Finn la próxima semana?”'] },
      { id: 'home', pic: 'home',
        en: ['At home, Alex plugged in the phone, and Mom added a new line to the card: CHARGE MY PHONE.', '“You made a plan, you stuck to it, and you checked in,” Mom said.', '“That’s how you earn more freedom.”'],
        es: ['En casa, Alex puso a cargar el teléfono, y mamá agregó una línea nueva a la tarjeta: CARGAR MI TELÉFONO.', '“Hiciste un plan, lo cumpliste y me avisaste”, dijo mamá.', '“Así es como te ganas más libertad.”'] },
    ],
    questions: [
      { kind: 'infer', after: 'plan', look: 'plan',
        q: { en: 'Why did Mom want a plan with WHERE, WHO and WHEN?', es: '¿Por qué mamá quería un plan con DÓNDE, QUIÉN y CUÁNDO?' },
        choices: [
          { ok: true, icon: '📍', en: 'So a grown-up always knows where Alex is and when they’ll meet', es: 'Para que un adulto siempre sepa dónde está Alex y cuándo se van a ver' },
          { icon: '📚', en: 'So Alex would read more books', es: 'Para que Alex leyera más libros' },
          { icon: '🎫', en: 'Because the library needs a plan to let you in', es: 'Porque la biblioteca pide un plan para entrar' },
        ],
        hint: { en: 'Good try! Think about what Mom needs to know while she shops.', es: '¡Buen intento! Piensa en lo que mamá necesita saber mientras compra.' },
        why: { en: 'Yes! A plan means someone always knows where you are, even when you’re on your own.', es: '¡Sí! Con un plan, alguien siempre sabe dónde estás, aunque no estés con tu adulto.' } },
      { kind: 'recall', after: 'arrive', look: 'arrive',
        q: { en: 'Where and when did Mom say she would meet Alex?', es: '¿Dónde y cuándo dijo mamá que se vería con Alex?' },
        choices: [
          { ok: true, icon: '🕓', en: 'At the front desk at 4:00', es: 'En el mostrador a las 4:00' },
          { icon: '🌳', en: 'At the park at 3:15', es: 'En el parque a las 3:15' },
          { icon: '🏠', en: 'At home at dinnertime', es: 'En casa a la hora de la cena' },
        ],
        hint: { en: 'Good try! Look at page {page:arrive}.', es: '¡Buen intento! Mira la página {page:arrive}.' },
        why: { en: 'Yes! The front desk at 4:00. A meeting place and a time are part of every plan.', es: '¡Sí! En el mostrador a las 4:00. Un lugar y una hora para verse son parte de todo plan.' } },
      { kind: 'predict', after: 'invite', reveal: 'think',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '📝', en: 'Remember the plan before deciding', es: 'Recordar el plan antes de decidir' },
          { icon: '🏃', en: 'Leave for the park right away', es: 'Irse al parque enseguida' },
          { icon: '🙈', en: 'Hide in the shelves', es: 'Esconderse entre los estantes' },
        ],
        clueWhy: { en: 'Good thinking! The plan said: text first, and wait for an answer.', es: '¡Bien pensado! El plan decía: primero manda un mensaje y espera la respuesta.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'vocab', after: 'think', look: 'think',
        q: { en: 'What does it mean to “check in” with your grown-up?', es: '¿Qué quiere decir “avisarle” a tu adulto antes de cambiar un plan?' },
        choices: [
          { ok: true, icon: '📲', en: 'Tell them where you are and ask before you change plans', es: 'Decirle dónde estás y preguntarle antes de cambiar el plan' },
          { icon: '🏨', en: 'Get a room at a hotel', es: 'Pedir un cuarto en un hotel' },
          { icon: '✅', en: 'Check a box on a test', es: 'Marcar una casilla en un examen' },
        ],
        hint: { en: 'Good try! Look at what Alex thought on page {page:think}.', es: '¡Buen intento! Mira lo que pensó Alex en la página {page:think}.' },
        why: { en: 'Yes! Checking in keeps your grown-up in the loop.', es: '¡Sí! Avisarle a tu adulto hace que siempre sepa lo que pasa.' } },
      { kind: 'cause', after: 'stay', look: 'dead',
        q: { en: 'Why didn’t Alex go to the park?', es: '¿Por qué Alex no fue al parque?' },
        choices: [
          { ok: true, icon: '🪫', en: 'The phone was dead, so Alex couldn’t check in with Mom', es: 'El teléfono no tenía batería, así que Alex no pudo avisarle a mamá' },
          { icon: '👎', en: 'Alex doesn’t like the park', es: 'A Alex no le gusta el parque' },
          { icon: '🦊', en: 'Finn said Alex couldn’t come', es: 'Finn dijo que Alex no podía ir' },
        ],
        hint: { en: 'Good try! Look at page {page:dead}.', es: '¡Buen intento! Mira la página {page:dead}.' },
        why: { en: 'Yes! No answer from Mom means the plan stays the same.', es: '¡Sí! Si mamá no responde, el plan sigue igual.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'desk',
        q: { en: 'What did Alex do after telling Finn “not today”?', es: '¿Qué hizo Alex después de decirle a Finn “hoy no”?' },
        choices: [
          { ok: true, icon: '☎️', en: 'Asked Ms. Rosa to call Mom', es: 'Le pidió a la señora Rosa que llamara a mamá' },
          { icon: '🚶', en: 'Walked to the shops to find Mom', es: 'Fue a las tiendas a buscar a mamá' },
          { icon: '🏠', en: 'Walked home', es: 'Se fue a casa' },
        ],
        hint: { en: 'Good try! Look at page {page:desk}.', es: '¡Buen intento! Mira la página {page:desk}.' },
        why: { en: 'Yes! When you can’t reach your grown-up, ask a trusted worker to help.', es: '¡Sí! Si no puedes comunicarte con tu adulto, pídele ayuda a alguien que trabaje ahí.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '📝', en: 'Make a plan, stick to it, and check in before you change it', es: 'Haz un plan, cúmplelo y avisa antes de cambiarlo' },
          { icon: '📚', en: 'Libraries are better than parks', es: 'Las bibliotecas son mejores que los parques' },
          { icon: '🔋', en: 'Phones are the most important thing', es: 'El teléfono es lo más importante' },
        ],
        hint: { en: 'Good try! Look at what Mom said at the end.', es: '¡Buen intento! Mira lo que dijo mamá al final.' },
        why: { en: 'Yes! A plan and a check-in let you do more on your own, safely.', es: '¡Sí! Un plan y un aviso te dejan hacer más cosas por tu cuenta, con seguridad.' } },
    ],
    learned: {
      en: ['Before you go somewhere without your grown-up, make a plan together: where, who and when.', 'Stay where the plan says, so a grown-up always knows where you are.', 'Want to change the plan? Check in first, and wait for a yes.', 'If you can’t reach your grown-up, the plan stays the same.', 'If your phone dies, ask a trusted worker, like a librarian, to call your grown-up.', 'Know your grown-up’s phone number by heart.', 'Charge your phone before you go.'],
      es: ['Antes de ir a algún lugar sin tu adulto, hagan un plan juntos: dónde, quién y cuándo.', 'Quédate donde dice el plan, para que un adulto siempre sepa dónde estás.', '¿Quieres cambiar el plan? Primero avisa y espera un sí.', 'Si no puedes comunicarte con tu adulto, el plan sigue igual.', 'Si se te apaga el teléfono, pídele a alguien que trabaje ahí, como la bibliotecaria, que llame a tu adulto.', 'Apréndete de memoria el número de teléfono de tu adulto.', 'Carga tu teléfono antes de salir.'],
    },
  };

  BOOK_STORIES['elopement-safety--check-in-plan'] = {
    topic: 'elopement-safety',
    title: { en: 'The Check-In Plan', es: 'El plan para avisar' },
    blurb: { en: 'A new story: an afternoon at the library, a tempting invite, and a phone that dies at the worst time.', es: 'Un cuento nuevo: una tarde en la biblioteca, una invitación tentadora y un teléfono que se apaga en el peor momento.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
