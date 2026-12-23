/* ==========================================================================
   Hero Stories: "Storytime" — an ORIGINAL picture book for the Seizure
   Awareness & Safety lesson (not the Hero Movie or lesson story).
   The 1st–3rd story (band 0) of the lesson's three original stories.

   At library storytime, Leo stops answering, falls onto the rug and starts
   to shake. Alex feels scared but does not grab or hold Leo, and calls Ms.
   Rosa right away. Ms. Rosa explains what a seizure is, watches the clock,
   moves the beanbag away, puts a pillow under Leo's head, rolls Leo onto one
   side and says nothing goes in the mouth. Alex helps the other kids give
   Leo space. The seizure stops after about one minute; Leo is tired and
   mixed up, and Ms. Rosa calls Leo's mom. Alex explains kindly what
   happened. The next week Leo comes back and they share a book.

   Guidance (Epilepsy Foundation seizure first aid "Stay, Safe, Side"; CDC
   seizure first aid): stay calm and get a grown-up; time the seizure; move
   hard objects away; cushion the head; turn the person onto one side; never
   hold the person down or put anything in the mouth; call 911 if it lasts
   more than 5 minutes; afterward the person may be tired or confused.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). This lesson
   uses youth+teen grade labels, so band 0 shows as 1st–3rd. Pictures:
   img/book/seizure-safety--storytime/, painted from the Hero Movie world by
   videos/books/seiz-storytime.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At library storytime, Alex (lavender-white bunny, yellow hoodie) and Leo (a puppy in a red shirt) sit in beanbags on a round rug and smile. Ms. Rosa (a hawk librarian in a purple cardigan) holds up an open picture book.',
      alt: { en: 'Alex and Leo at library storytime.', es: 'Alex y Leo en la hora del cuento de la biblioteca.' } },
    storytime: { file: '01-storytime.webp',
      shows: 'Mia (a mouse), Alex and Leo sit in beanbags. Ms. Rosa reads from an open picture book. A clock is on the wall.',
      alt: { en: 'Ms. Rosa reads to the kids.', es: 'La señora Rosa les lee a los niños.' } },
    stare: { file: '02-stare.webp',
      shows: 'Close-up: Alex looks at Leo with a worried face and says something. Leo stares straight ahead with a blank face.',
      alt: { en: 'Leo stares and does not answer.', es: 'Leo se queda mirando y no contesta.' } },
    fall: { file: '03-fall.webp',
      shows: 'Leo lies on the rug. Small zigzag lines around Leo show shaking. Alex stands nearby, not touching Leo, and looks worried. Mia looks surprised.',
      alt: { en: 'Leo falls and starts to shake.', es: 'Leo se cae y empieza a temblar.' } },
    tell: { file: '04-tell.webp',
      shows: 'Alex calls out with an open hand toward Ms. Rosa, who hurries over. Leo lies shaking on the rug.',
      alt: { en: 'Alex calls Ms. Rosa.', es: 'Alex llama a la señora Rosa.' } },
    time: { file: '05-time.webp',
      shows: 'Ms. Rosa kneels near Leo and looks up at the wall clock. Alex stands back.',
      alt: { en: 'Ms. Rosa watches the clock.', es: 'La señora Rosa mira el reloj.' } },
    safe: { file: '06-safe.webp',
      shows: 'Ms. Rosa kneels by Leo. A soft yellow pillow is under Leo’s head. The beanbag has been moved away.',
      alt: { en: 'A pillow goes under Leo’s head.', es: 'Una almohada va debajo de la cabeza de Leo.' } },
    side: { file: '07-side.webp',
      shows: 'Leo lies on one side on the rug with knees bent and the head on the pillow. Ms. Rosa kneels nearby and talks.',
      alt: { en: 'Ms. Rosa rolls Leo onto one side.', es: 'La señora Rosa pone a Leo de lado.' } },
    space: { file: '08-space.webp',
      shows: 'Alex holds out an open hand and leads Mia and Finn (a fox) away from the rug toward the bookshelves. Ms. Rosa stays with Leo.',
      alt: { en: 'Alex helps the other kids give Leo space.', es: 'Alex ayuda a los otros niños a darle espacio a Leo.' } },
    stop: { file: '09-stop.webp',
      shows: 'Leo lies still on one side with eyes closed. No more zigzag lines. Ms. Rosa smiles and looks at the clock. Alex looks calm.',
      alt: { en: 'The shaking stops.', es: 'El temblor se detiene.' } },
    sleepy: { file: '10-sleepy.webp',
      shows: 'Leo sits in a beanbag with sleepy eyes. Ms. Rosa talks to Leo with an open hand. Alex stands nearby.',
      alt: { en: 'Leo feels sleepy.', es: 'Leo tiene mucho sueño.' } },
    kind: { file: '11-kind.webp',
      shows: 'Close-up: Alex and Leo sit side by side in beanbags. Alex smiles and talks. Leo listens with tired eyes.',
      alt: { en: 'Alex tells Leo what happened.', es: 'Alex le cuenta a Leo lo que pasó.' } },
    next: { file: '12-next.webp',
      shows: 'Alex and Leo sit in beanbags holding an open book between them and laugh. Ms. Rosa smiles.',
      alt: { en: 'Alex and Leo share a book.', es: 'Alex y Leo comparten un libro.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'storytime', pic: 'storytime',
        en: ['Every Friday, Alex went to storytime at the library with Leo and Mia.', 'Ms. Rosa read a book about a little boat. Everyone laughed at the funny parts.'],
        es: ['Todos los viernes, Alex iba a la hora del cuento de la biblioteca con Leo y Mia.', 'La señora Rosa leyó un libro sobre un barquito. Todos se reían en las partes chistosas.'] },
      { id: 'stare', pic: 'stare',
        en: ['Then Leo stopped laughing. Leo stared straight ahead.', '“Leo?” said Alex. Leo did not answer.'],
        es: ['De repente, Leo dejó de reírse. Leo se quedó mirando hacia adelante.', '“¿Leo?”, dijo Alex. Leo no contestó.'] },
      { id: 'fall', pic: 'fall',
        en: ['Leo slid down onto the rug. Leo’s arms and legs began to jerk and shake.', 'Alex felt scared. But Alex did not grab Leo or try to hold Leo still.'],
        es: ['Leo se resbaló hasta la alfombra. Los brazos y las piernas de Leo empezaron a sacudirse.', 'Alex sintió miedo. Pero Alex no agarró a Leo ni trató de detenerle el cuerpo.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex called out, loud and clear: “Ms. Rosa! Leo needs help!”', 'Ms. Rosa came right away.'],
        es: ['Alex llamó en voz alta y clara: “¡Señora Rosa! ¡Leo necesita ayuda!”', 'La señora Rosa vino enseguida.'] },
      { id: 'time', pic: 'time',
        en: ['“Thank you for telling me fast,” said Ms. Rosa. “Leo is having a seizure. Leo’s brain is sending mixed-up signals for a little while.”', 'Ms. Rosa looked at the clock. “I am watching how long it lasts.”'],
        es: ['“Gracias por avisarme rápido”, dijo la señora Rosa. “Leo está teniendo una convulsión. El cerebro de Leo está mandando señales revueltas por un ratito.”', 'La señora Rosa miró el reloj. “Estoy viendo cuánto tiempo dura.”'] },
      { id: 'safe', pic: 'safe',
        en: ['Ms. Rosa pushed the beanbag away, so Leo would not bump into anything.', 'She put a soft pillow under Leo’s head.'],
        es: ['La señora Rosa quitó el puf, para que Leo no se golpeara con nada.', 'Puso una almohada suave debajo de la cabeza de Leo.'] },
      { id: 'side', pic: 'side',
        en: ['Then she gently rolled Leo onto one side.', '“We never put anything in someone’s mouth during a seizure,” said Ms. Rosa.'],
        es: ['Luego, con cuidado, puso a Leo de lado.', '“Nunca ponemos nada en la boca de alguien durante una convulsión”, dijo la señora Rosa.'] },
      { id: 'space', pic: 'space',
        en: ['“Alex, can you help Mia and Finn move back? Leo needs space,” said Ms. Rosa.', 'Alex helped them walk over to the bookshelves.'],
        es: ['“Alex, ¿puedes ayudar a Mia y a Finn a moverse para atrás? Leo necesita espacio”, dijo la señora Rosa.', 'Alex les ayudó a caminar hasta los libreros.'] },
      { id: 'stop', pic: 'stop',
        en: ['Soon, the shaking stopped. “It lasted about one minute,” said Ms. Rosa.', 'Leo’s eyes were closed. Leo’s body was very tired.'],
        es: ['Pronto, el temblor se detuvo. “Duró como un minuto”, dijo la señora Rosa.', 'Leo tenía los ojos cerrados. El cuerpo de Leo estaba muy cansado.'] },
      { id: 'sleepy', pic: 'sleepy',
        en: ['After a while, Leo sat up slowly. Leo felt sleepy and mixed up.', '“I called your mom,” Ms. Rosa told Leo. “She is coming to take you home to rest.”'],
        es: ['Después de un rato, Leo se sentó despacio. Leo tenía sueño y no entendía bien qué había pasado.', '“Llamé a tu mamá”, le dijo la señora Rosa a Leo. “Viene a llevarte a casa a descansar.”'] },
      { id: 'kind', pic: 'kind',
        en: ['“What happened?” Leo asked.', '“You had a seizure,” said Alex. “Ms. Rosa helped you, and I stayed close.” Alex did not laugh or tease.'],
        es: ['“¿Qué pasó?”, preguntó Leo.', '“Tuviste una convulsión”, dijo Alex. “La señora Rosa te ayudó, y yo me quedé cerca.” Alex no se rio ni se burló.'] },
      { id: 'next', pic: 'next',
        en: ['The next Friday, Leo came back to storytime.', 'Alex and Leo shared a book and laughed at the funny parts.'],
        es: ['El viernes siguiente, Leo regresó a la hora del cuento.', 'Alex y Leo compartieron un libro y se rieron en las partes chistosas.'] },
    ],
    questions: [
      { kind: 'feeling', after: 'fall', look: 'fall',
        q: { en: 'How did Alex feel when Leo started to shake?', es: '¿Qué sintió Alex cuando Leo empezó a temblar?' },
        choices: [
          { ok: true, icon: '😨', en: 'Scared', es: 'Miedo' },
          { icon: '😂', en: 'Silly', es: 'Ganas de hacer bromas' },
        ],
        hint: { en: 'Good try! Look at page {page:fall}.', es: '¡Buen intento! Mira la página {page:fall}.' },
        why: { en: 'Yes! Alex felt scared, and that is okay. Alex still knew what to do.', es: '¡Sí! Alex sintió miedo, y eso está bien. Alex igual sabía qué hacer.' } },
      { kind: 'predict', after: 'fall', reveal: 'tell',
        q: { en: 'Leo is shaking on the rug. What do you think Alex will do?', es: 'Leo está temblando en la alfombra. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '✊', en: 'Hold Leo still', es: 'Detenerle el cuerpo a Leo' },
          { clue: true, icon: '📣', en: 'Call a grown-up fast', es: 'Llamar rápido a un adulto' },
        ],
        clueWhy: { en: 'Good thinking! Getting a grown-up fast is the most important job.', es: '¡Bien pensado! Llamar rápido a un adulto es lo más importante.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'safe', look: 'safe',
        q: { en: 'What did Ms. Rosa put under Leo’s head?', es: '¿Qué puso la señora Rosa debajo de la cabeza de Leo?' },
        choices: [
          { icon: '📕', en: 'A hard book', es: 'Un libro duro' },
          { ok: true, icon: '🛏️', en: 'A soft pillow', es: 'Una almohada suave' },
        ],
        hint: { en: 'Good try! Look at page {page:safe}.', es: '¡Buen intento! Mira la página {page:safe}.' },
        why: { en: 'Yes! Something soft keeps the head safe.', es: '¡Sí! Algo suave protege la cabeza.' } },
      { kind: 'cause', after: 'space', look: 'space',
        q: { en: 'Why did Alex help Mia and Finn move back?', es: '¿Por qué Alex ayudó a Mia y a Finn a moverse para atrás?' },
        choices: [
          { ok: true, icon: '↔️', en: 'To give Leo space', es: 'Para darle espacio a Leo' },
          { icon: '🎲', en: 'To play a game', es: 'Para jugar un juego' },
        ],
        hint: { en: 'Good try! Look at what Ms. Rosa said on page {page:space}.', es: '¡Buen intento! Mira lo que dijo la señora Rosa en la página {page:space}.' },
        why: { en: 'Yes! Leo needed space, and a crowd can make it hard to help.', es: '¡Sí! Leo necesitaba espacio, y si hay mucha gente es difícil ayudar.' } },
      { kind: 'sequence', after: 'stop', look: 'side',
        q: { en: 'What did Ms. Rosa do after the pillow?', es: '¿Qué hizo la señora Rosa después de poner la almohada?' },
        choices: [
          { ok: true, icon: '🔄', en: 'Rolled Leo onto one side', es: 'Puso a Leo de lado' },
          { icon: '🍪', en: 'Put a snack in Leo’s mouth', es: 'Le puso una galleta en la boca a Leo' },
        ],
        hint: { en: 'Good try! Look at page {page:side}.', es: '¡Buen intento! Mira la página {page:side}.' },
        why: { en: 'Yes! Never put anything in someone’s mouth during a seizure.', es: '¡Sí! Nunca pongas nada en la boca de alguien durante una convulsión.' } },
    ],
    recap: [
      { kind: 'vocab', look: 'time',
        q: { en: 'What is a seizure?', es: '¿Qué es una convulsión?' },
        choices: [
          { icon: '🎭', en: 'When someone is pretending', es: 'Cuando alguien está jugando a fingir' },
          { ok: true, icon: '🧠', en: 'When the brain sends mixed-up signals for a little while', es: 'Cuando el cerebro manda señales revueltas por un ratito' },
        ],
        hint: { en: 'Good try! Look at what Ms. Rosa said on page {page:time}.', es: '¡Buen intento! Mira lo que dijo la señora Rosa en la página {page:time}.' },
        why: { en: 'Yes! The body may shake, and the person cannot stop it.', es: '¡Sí! El cuerpo puede temblar, y la persona no lo puede detener.' } },
      { kind: 'theme', look: 'tell',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🦸', en: 'If someone has a seizure, stay calm and get a grown-up fast', es: 'Si alguien tiene una convulsión, mantén la calma y llama rápido a un adulto' },
          { icon: '✊', en: 'If someone has a seizure, hold them still', es: 'Si alguien tiene una convulsión, detenle el cuerpo' },
        ],
        hint: { en: 'Good try! Look at what Alex did on page {page:tell}.', es: '¡Buen intento! Mira lo que hizo Alex en la página {page:tell}.' },
        why: { en: 'Yes! Telling a grown-up fast is how you help.', es: '¡Sí! Avisarle rápido a un adulto es la manera de ayudar.' } },
    ],
    learned: {
      en: ['A seizure is when the brain sends mixed-up signals for a little while. The body may shake.', 'If someone has a seizure, stay calm and get a grown-up right away.', 'Do not hold the person still, and never put anything in their mouth.', 'A grown-up moves hard things away, puts something soft under the head, rolls the person onto one side, and watches the clock. If it lasts more than 5 minutes, a grown-up calls 911.', 'After a seizure, a person can feel tired or mixed up. Be kind, and do not laugh or tease.'],
      es: ['Una convulsión es cuando el cerebro manda señales revueltas por un ratito. El cuerpo puede temblar.', 'Si alguien tiene una convulsión, mantén la calma y llama enseguida a un adulto.', 'No le detengas el cuerpo a la persona, y nunca le pongas nada en la boca.', 'Un adulto quita las cosas duras, pone algo suave debajo de la cabeza, pone a la persona de lado y mira el reloj. Si dura más de 5 minutos, un adulto llama al 911.', 'Después de una convulsión, la persona puede sentirse cansada o confundida. Sé amable, y no te rías ni te burles.'],
    },
  };

  BOOK_STORIES['seizure-safety--storytime'] = {
    topic: 'seizure-safety',
    title: { en: 'Storytime', es: 'La hora del cuento' },
    blurb: { en: 'A new story: Leo has a seizure at library storytime, and Alex stays calm and gets a grown-up fast.', es: 'Un cuento nuevo: Leo tiene una convulsión en la hora del cuento, y Alex mantiene la calma y llama rápido a un adulto.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
