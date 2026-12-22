/* ==========================================================================
   Hero Stories: "The One-Hour Plan" — an ORIGINAL picture book for the
   Home Safety lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Alex stays home without a grown-up for the first time, for one hour,
   while Mom picks up Grandma. They go over the plan on the fridge: lock
   the door and text Mom; don't open the door for anyone; never say no
   grown-up is home; no stove or oven; 911 for emergencies; Ms. Lee next
   door is the backup. Alex wants grilled cheese but makes a cold sandwich.
   A worker knocks and asks to come in to check the gas; Alex doesn't open
   the door, says "My mom can't come to the door right now. Please come back
   later," and texts Mom. Mom: no one is supposed to come today; real
   workers set a time with a grown-up first. Then the smoke alarm chirps
   once a minute: no smoke, no burning smell — Alex knows a chirp means a
   low battery (a loud, nonstop alarm means get out and call 911 from
   outside), doesn't climb up to fix it, and texts Mom. Mom and Grandma come
   home; Alex checks the window before unlocking. Mom changes the battery;
   they add a new line to the plan.

   Guidance (AAP / KidsHealth "Staying home alone"; Safe Kids Worldwide;
   NFPA smoke alarm chirp vs alarm; NCMEC KidSmartz): make a written plan;
   lock up and check in; don't open the door for anyone and don't tell
   callers or visitors you're alone; no cooking on the stove; know 911 and
   your address; have a nearby trusted adult as backup; a single chirp every
   minute is a low battery, a loud continuous alarm means get out, stay out,
   call 911.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/home-safety--the-one-hour-plan/, painted from the Hero Movie
   world by videos/books/home-hour.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Spanish: never "solo/sola" for Alex — "sin un adulto".
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the kitchen, Alex (lavender-white bunny, yellow hoodie) stands by the fridge next to a paper list with check marks, smiling. A phone is in Alex’s hand.',
      alt: { en: 'Alex and the one-hour plan.', es: 'Alex y el plan de una hora.' } },
    plan: { file: '01-plan.webp',
      shows: 'In the kitchen, Mom (a bunny in a teal dress) points to a paper list on the fridge. Alex reads it.',
      alt: { en: 'Mom and Alex read the plan on the fridge.', es: 'Mamá y Alex leen el plan en el refrigerador.' } },
    bye: { file: '02-bye.webp',
      shows: 'On the front porch, Mom waves goodbye. Alex waves by the front door.',
      alt: { en: 'Mom leaves to pick up Grandma.', es: 'Mamá sale a buscar a la abuela.' } },
    lock: { file: '03-lock.webp',
      shows: 'In the living room, Alex stands by the closed front door and types on a phone. A check mark floats nearby.',
      alt: { en: 'Alex locks the door and texts Mom.', es: 'Alex cierra con llave y le escribe a mamá.' } },
    snack: { file: '04-snack.webp',
      shows: 'In the kitchen, Alex holds a sandwich, smiling. The stove behind is off.',
      alt: { en: 'Alex makes a cold sandwich.', es: 'Alex se prepara un sándwich frío.' } },
    knock: { file: '05-knock.webp',
      shows: 'On the front porch, a worker in a cap and vest knocks on the closed front door.',
      alt: { en: 'A worker knocks on the door.', es: 'Una persona trabajadora toca la puerta.' } },
    answer: { file: '06-answer.webp',
      shows: 'Inside, Alex stands back from the closed door with a serious face and calls out. The door stays shut.',
      alt: { en: 'Alex doesn’t open the door.', es: 'Alex no abre la puerta.' } },
    text: { file: '07-text.webp',
      shows: 'Alex types on the phone with a worried face. A thought bubble shows Mom.',
      alt: { en: 'Alex texts Mom.', es: 'Alex le escribe a mamá.' } },
    chirp: { file: '08-chirp.webp',
      shows: 'In the living room, Alex looks up at the smoke alarm on the ceiling. A small sound mark comes from it. There is no smoke.',
      alt: { en: 'Chirp! The smoke alarm makes a short beep.', es: '¡Pip! La alarma de humo hace un pitido corto.' } },
    think: { file: '09-think.webp',
      shows: 'Alex stands in the living room, thinking, and holds the phone. A thought bubble shows a battery.',
      alt: { en: 'Alex thinks about what the chirp means.', es: 'Alex piensa qué quiere decir el pitido.' } },
    home: { file: '10-home.webp',
      shows: 'On the front porch, Mom and Grandma (a bunny with glasses) smile at the door. Alex waves from the doorway.',
      alt: { en: 'Mom and Grandma come home.', es: 'Mamá y la abuela llegan a casa.' } },
    battery: { file: '11-battery.webp',
      shows: 'In the living room, Mom stands under the smoke alarm with a new battery in her raised hand. Alex and Grandma watch and smile.',
      alt: { en: 'Mom changes the battery.', es: 'Mamá cambia la pila.' } },
    proud: { file: '12-proud.webp',
      shows: 'In the kitchen, Alex points up at a new line on the plan on the fridge. Mom smiles with an open hand.',
      alt: { en: 'Alex adds a new line to the plan.', es: 'Alex agrega una línea nueva al plan.' } },
  };

  /* ---------------- 4th–5th ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['Today was a big day. For the first time, Alex would stay home without a grown-up for one hour, while Mom picked up Grandma.', 'First, they read the plan on the fridge together:', 'Lock the door and text Mom. Don’t open the door for anyone. Never say no grown-up is home. No stove or oven. Call 911 in an emergency. Ms. Lee next door is our backup.'],
        es: ['Hoy era un día importante. Por primera vez, Alex se quedaría en casa sin un adulto por una hora, mientras mamá iba a buscar a la abuela.', 'Primero, leyeron juntos el plan que estaba en el refrigerador:', 'Cierra con llave y escríbele a mamá. No le abras la puerta a nadie. Nunca digas que no hay un adulto en casa. Nada de estufa ni horno. Llama al 911 si hay una emergencia. La señora Lee, la vecina de al lado, es nuestra ayuda de reserva.'] },
      { id: 'bye', pic: 'bye',
        en: ['“Any questions?” asked Mom.', '“No. I know the plan,” said Alex.', '“I’ll be back at four o’clock,” said Mom, and she waved goodbye.'],
        es: ['“¿Tienes preguntas?”, preguntó mamá.', '“No. Me sé el plan”, dijo Alex.', '“Vuelvo a las cuatro”, dijo mamá, y se despidió con la mano.'] },
      { id: 'lock', pic: 'lock',
        en: ['Alex locked the front door. Click.', 'Then Alex texted Mom: “Door is locked.”', 'Mom wrote back: “Great job. See you at 4:00.”'],
        es: ['Alex cerró la puerta con llave. Clic.', 'Luego Alex le escribió a mamá: “La puerta está cerrada con llave”.', 'Mamá le contestó: “Muy bien. Nos vemos a las 4:00”.'] },
      { id: 'snack', pic: 'snack',
        en: ['Alex’s stomach growled. A hot grilled cheese sounded perfect.', 'But the plan said no stove or oven.', 'So Alex made a cold cheese sandwich and got some apple slices instead.'],
        es: ['A Alex le sonaba la panza. Un sándwich de queso caliente sonaba perfecto.', 'Pero el plan decía: nada de estufa ni horno.', 'Así que Alex se preparó un sándwich de queso frío y unas rodajas de manzana.'] },
      { id: 'knock', pic: 'knock',
        en: ['Knock, knock, knock!', 'Alex looked out the window. A worker in a cap and vest was at the door.', '“I’m here to check the gas,” he called. “Can you let me in?”'],
        es: ['¡Toc, toc, toc!', 'Alex miró por la ventana. Una persona trabajadora con gorra y chaleco estaba en la puerta.', '“Vengo a revisar el gas”, dijo en voz alta. “¿Me dejas entrar?”'] },
      { id: 'answer', pic: 'answer',
        en: ['Alex’s heart beat fast. But Alex remembered the plan.', 'Alex did not open the door, and did not say no grown-up was home.', 'Alex called out, “My mom can’t come to the door right now. Please come back later.”'],
        es: ['El corazón de Alex latía rápido. Pero Alex recordó el plan.', 'Alex no abrió la puerta, y no dijo que no había un adulto en casa.', 'Alex dijo en voz alta: “Mi mamá no puede venir a la puerta ahora. Por favor, vuelva más tarde”.'] },
      { id: 'text', pic: 'text',
        en: ['Then Alex texted Mom: “A worker wants to come in to check the gas. I did not open the door.”', 'Mom called right away. “You did exactly the right thing. No one is supposed to come today.”', '“Real workers set a time with a grown-up first. I’ll call the gas company and Ms. Lee.” The worker left.'],
        es: ['Luego Alex le escribió a mamá: “Una persona trabajadora quiere entrar a revisar el gas. No abrí la puerta”.', 'Mamá llamó enseguida. “Hiciste exactamente lo correcto. Hoy no tenía que venir nadie”.', '“Los trabajadores de verdad hacen una cita con un adulto primero. Voy a llamar a la compañía de gas y a la señora Lee”. La persona trabajadora se fue.'] },
      { id: 'chirp', pic: 'chirp',
        en: ['A little later: Chirp!', 'One short beep came from the smoke alarm. A minute later: Chirp!', 'Alex sniffed. No smoke. No burning smell.'],
        es: ['Un rato después: ¡Pip!', 'La alarma de humo hizo un pitido corto. Un minuto después: ¡Pip!', 'Alex olfateó. No había humo. No olía a quemado.'] },
      { id: 'think', pic: 'think',
        en: ['Alex remembered what Mom had taught: one chirp every minute means the battery is low.', 'A loud alarm that keeps beeping means fire danger. Then you get out, stay out, and call 911 from outside.', 'This was a chirp. Alex did not climb on a chair to fix it. Alex texted Mom: “The smoke alarm is chirping. No smoke.”'],
        es: ['Alex recordó lo que mamá le había enseñado: un pitido cada minuto quiere decir que la pila está baja.', 'Una alarma fuerte que no deja de sonar quiere decir peligro de incendio. Entonces sales, te quedas afuera y llamas al 911 desde afuera.', 'Esto era un pitido. Alex no se subió a una silla para arreglarlo. Alex le escribió a mamá: “La alarma de humo hace pip. No hay humo”.'] },
      { id: 'home', pic: 'home',
        en: ['At four o’clock, Alex heard a car and a knock.', 'Alex checked the window first: it was Mom and Grandma!', 'Then Alex unlocked the door.'],
        es: ['A las cuatro, Alex oyó un carro y alguien tocó la puerta.', 'Primero Alex miró por la ventana: ¡eran mamá y la abuela!', 'Entonces Alex abrió la puerta.'] },
      { id: 'battery', pic: 'battery',
        en: ['Mom got a step stool and put a new battery in the smoke alarm.', '“You followed the whole plan,” said Mom. “The door, the snack and the alarm.”', '“That’s my grandkid,” said Grandma with a big smile.'],
        es: ['Mamá trajo un banquito y le puso una pila nueva a la alarma de humo.', '“Seguiste todo el plan”, dijo mamá. “La puerta, la merienda y la alarma”.', '“Así se hace”, dijo la abuela con una gran sonrisa.'] },
      { id: 'proud', pic: 'proud',
        en: ['Alex felt proud and a little tired.', 'Together they added a new line to the plan:', '“Real workers make a plan with a grown-up first. If anyone asks to come in, don’t open the door. Text Mom.”'],
        es: ['Alex sintió orgullo y un poco de cansancio.', 'Juntos agregaron una línea nueva al plan:', '“Los trabajadores de verdad hacen una cita con un adulto primero. Si alguien pide entrar, no abras la puerta. Escríbele a mamá”.'] },
    ],
    questions: [
      { kind: 'recall', after: 'plan', look: 'plan',
        q: { en: 'Who was Alex’s backup if Alex needed help nearby?', es: '¿Quién era la ayuda de reserva de Alex si necesitaba ayuda cerca?' },
        choices: [
          { icon: '🧒', en: 'A friend from school', es: 'Un amigo de la escuela' },
          { ok: true, icon: '🏠', en: 'Ms. Lee next door', es: 'La señora Lee, la vecina de al lado' },
          { icon: '📦', en: 'The delivery worker', es: 'La persona que reparte paquetes' },
        ],
        hint: { en: 'Good try! Look at the plan on page {page:plan}.', es: '¡Buen intento! Mira el plan en la página {page:plan}.' },
        why: { en: 'Yes! Ms. Lee next door was the backup.', es: '¡Sí! La señora Lee, la vecina de al lado, era la ayuda de reserva.' } },
      { kind: 'cause', after: 'snack', look: 'snack',
        q: { en: 'Why did Alex make a cold sandwich instead of grilled cheese?', es: '¿Por qué Alex se preparó un sándwich frío en vez de uno de queso caliente?' },
        choices: [
          { ok: true, icon: '🔥', en: 'The plan said no stove or oven', es: 'El plan decía: nada de estufa ni horno' },
          { icon: '🧀', en: 'There was no cheese', es: 'No había queso' },
          { icon: '😋', en: 'Alex does not like warm food', es: 'A Alex no le gusta la comida caliente' },
        ],
        hint: { en: 'Good try! Look at page {page:snack}.', es: '¡Buen intento! Mira la página {page:snack}.' },
        why: { en: 'Yes! No stove or oven when no grown-up is home.', es: '¡Sí! Nada de estufa ni horno cuando no hay un adulto en casa.' } },
      { kind: 'infer', after: 'answer', look: 'answer',
        q: { en: 'Why didn’t Alex say, “No grown-up is home”?', es: '¿Por qué Alex no dijo: “No hay un adulto en casa”?' },
        choices: [
          { icon: '🙊', en: 'Alex forgot how to talk', es: 'A Alex se le olvidó hablar' },
          { icon: '🎭', en: 'Alex was playing a game', es: 'Alex estaba jugando' },
          { ok: true, icon: '🔒', en: 'People you don’t know shouldn’t learn that a kid is home without a grown-up', es: 'Las personas que no conoces no deben saber que hay un niño en casa sin un adulto' },
        ],
        hint: { en: 'Good try! Look at the plan on page {page:plan}.', es: '¡Buen intento! Mira el plan en la página {page:plan}.' },
        why: { en: 'Yes! That’s why the plan says never to tell.', es: '¡Sí! Por eso el plan dice que nunca lo digas.' },
        then: {
          q: { en: 'What did Mom say about real workers?', es: '¿Qué dijo mamá sobre los trabajadores de verdad?' },
          choices: [
            { ok: true, icon: '📅', en: 'They set a time with a grown-up first', es: 'Hacen una cita con un adulto primero' },
            { icon: '🚪', en: 'They can come in any time', es: 'Pueden entrar cuando quieran' },
            { icon: '🔑', en: 'They have a key to every house', es: 'Tienen llave de todas las casas' },
          ],
          hint: { en: 'Look at page {page:text}.', es: 'Mira la página {page:text}.' },
          why: { en: 'Right! So if someone shows up and asks to come in, don’t open the door.', es: '¡Correcto! Así que si alguien llega y pide entrar, no abras la puerta.' } } },
      { kind: 'predict', after: 'chirp', reveal: 'think',
        q: { en: 'The smoke alarm chirps once a minute. There is no smoke. What do you think Alex will do?', es: 'La alarma de humo hace pip una vez por minuto. No hay humo. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🪑', en: 'Climb on a chair and pull the alarm down', es: 'Subirse a una silla y quitar la alarma' },
          { clue: true, icon: '📱', en: 'Stay calm and text Mom', es: 'Mantener la calma y escribirle a mamá' },
          { icon: '🏃', en: 'Run to Ms. Lee’s house screaming', es: 'Correr gritando a la casa de la señora Lee' },
        ],
        clueWhy: { en: 'Good thinking! A chirp is not a fire, but a grown-up should know.', es: '¡Bien pensado! Un pitido no es un incendio, pero un adulto debe saberlo.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'think', look: 'think',
        q: { en: 'What is the difference between a chirp and a smoke alarm going off?', es: '¿Cuál es la diferencia entre un pitido y una alarma de humo sonando?' },
        choices: [
          { ok: true, icon: '🔋', en: 'A chirp means a low battery. A loud, nonstop alarm means get out and call 911.', es: 'Un pitido quiere decir pila baja. Una alarma fuerte que no para quiere decir sal y llama al 911.' },
          { icon: '🎵', en: 'A chirp is a song the alarm plays', es: 'Un pitido es una canción que toca la alarma' },
          { icon: '🤷', en: 'There is no difference', es: 'No hay ninguna diferencia' },
        ],
        hint: { en: 'Good try! Look at page {page:think}.', es: '¡Buen intento! Mira la página {page:think}.' },
        why: { en: 'Yes! Knowing the difference helps you stay calm and stay safe.', es: '¡Sí! Saber la diferencia te ayuda a mantener la calma y estar a salvo.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'home',
        q: { en: 'Someone knocked at four o’clock. What did Alex do before unlocking the door?', es: 'Alguien tocó la puerta a las cuatro. ¿Qué hizo Alex antes de abrir?' },
        choices: [
          { icon: '🚪', en: 'Opened it right away', es: 'La abrió enseguida' },
          { ok: true, icon: '🪟', en: 'Checked the window to see who it was', es: 'Miró por la ventana para ver quién era' },
          { icon: '🛏️', en: 'Hid under the bed', es: 'Se escondió debajo de la cama' },
        ],
        hint: { en: 'Good try! Look at page {page:home}.', es: '¡Buen intento! Mira la página {page:home}.' },
        why: { en: 'Yes! Alex checked first. It was Mom and Grandma.', es: '¡Sí! Alex miró primero. Eran mamá y la abuela.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🍳', en: 'Cooking is the best part of being home alone', es: 'Cocinar es lo mejor de quedarse en casa sin un adulto' },
          { icon: '🙈', en: 'Keep problems to yourself', es: 'Guárdate los problemas' },
          { ok: true, icon: '📋', en: 'A plan helps you stay safe at home without a grown-up, and you can always reach a grown-up', es: 'Un plan te ayuda a estar a salvo en casa sin un adulto, y siempre puedes comunicarte con un adulto' },
        ],
        hint: { en: 'Good try! Think about the whole story.', es: '¡Buen intento! Piensa en todo el cuento.' },
        why: { en: 'Yes! Alex followed the plan and texted Mom each time something happened.', es: '¡Sí! Alex siguió el plan y le escribió a mamá cada vez que pasaba algo.' } },
    ],
    learned: {
      en: ['Before staying home without a grown-up, make a plan together and put it where you can see it.', 'Lock the door and check in with your grown-up.', 'Don’t open the door for anyone, and never say no grown-up is home.', 'No stove or oven. Choose a snack that doesn’t need cooking.', 'One chirp a minute means a low battery. A loud alarm that keeps going means get out, stay out, and call 911.', 'Have a backup grown-up nearby, and text or call your grown-up whenever something happens.'],
      es: ['Antes de quedarte en casa sin un adulto, hagan juntos un plan y pónganlo donde lo puedas ver.', 'Cierra la puerta con llave y avísale a tu adulto.', 'No le abras la puerta a nadie, y nunca digas que no hay un adulto en casa.', 'Nada de estufa ni horno. Elige una merienda que no haya que cocinar.', 'Un pitido por minuto quiere decir pila baja. Una alarma fuerte que no para quiere decir sal, quédate afuera y llama al 911.', 'Ten un adulto de reserva cerca, y escríbele o llama a tu adulto cada vez que pase algo.'],
    },
  };

  BOOK_STORIES['home-safety--the-one-hour-plan'] = {
    topic: 'home-safety',
    title: { en: 'The One-Hour Plan', es: 'El plan de una hora' },
    blurb: { en: 'A new story: Alex stays home without a grown-up for the first time, and the plan helps with every surprise.', es: 'Un cuento nuevo: Alex se queda en casa sin un adulto por primera vez, y el plan le ayuda con cada sorpresa.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
