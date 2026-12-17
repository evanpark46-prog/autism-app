/* ==========================================================================
   Hero Stories: "Alex's Break Card" — an ORIGINAL picture book for the
   Staying With My Safe Adult lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Field Day gets too loud. Alex covers both ears, sees an open gate to the
   parking lot and feels the urge to run away from the noise. Alex remembers
   the plan: stop, don't run off, tell a grown-up. Alex shows Ms. Bell the
   BREAK card, they walk together to a quiet bench, and Alex calms down with
   headphones, a squeeze ball and slow breaths. Ms. Bell checks that Alex
   knows the wristband with Dad's phone number. Alex goes back to the races
   with headphones on, and at home Dad celebrates the plan.

   Safety guidance (National Autism Association "Big Red Safety Box";
   AWAARE; NCMEC; CDC/AAP on wandering): many children who wander are
   running away from sensory overload. Prevention includes a written plan,
   a break card or other way to ask for a break, a known quiet spot, sensory
   tools (headphones, squeeze toys, breathing), staying with a trusted adult,
   and ID such as a wristband with a caregiver's phone number.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/elopement-safety--break-card/, painted from the Hero Movie world
   by videos/books/elope-break-card. The phone number in the pictures is a
   fictional 555 number.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the playground, Ms. Bell (a gray elephant teacher in an orange cardigan) bends down and smiles. Alex (lavender-white bunny, yellow hoodie) holds up a white card with a green top that says BREAK and shows headphones.',
      alt: { en: 'Alex shows a BREAK card to Ms. Bell.', es: 'Alex le muestra una tarjeta de DESCANSO a la maestra Bell.' } },
    field: { file: '01-field.webp',
      shows: 'Field Day on the playground. Classmates (a fox, a puppy and Jamie) cheer and jump. Coach (a dog in a blue cap) blows a whistle; jagged yellow noise marks fill the air. A big black speaker stands nearby. Alex looks surprised.',
      alt: { en: 'Field Day is busy and loud.', es: 'El Día de Juegos está lleno de gente y de ruido.' } },
    loud: { file: '02-loud.webp',
      shows: 'Close-up: Alex covers both ears, eyes squeezed shut, bunny ears flat. Yellow noise marks crowd around Alex’s head.',
      alt: { en: 'Alex covers both ears.', es: 'Alex se tapa los oídos.' } },
    gate: { file: '03-gate.webp',
      shows: 'Alex walks with a worried face toward an open gate in the playground fence. A blue PARKING sign hangs over the gate, and a car is parked beyond it.',
      alt: { en: 'Alex walks toward an open gate to the parking lot.', es: 'Alex camina hacia una puerta abierta que da al estacionamiento.' } },
    remember: { file: '04-remember.webp',
      shows: 'Alex stands still, hands together at the chest, thinking hard. The open PARKING gate is behind.',
      alt: { en: 'Alex stops and thinks.', es: 'Alex se detiene a pensar.' } },
    card: { file: '05-card.webp',
      shows: 'Alex holds out the BREAK card to Ms. Bell, who bends down and smiles.',
      alt: { en: 'Alex gives Ms. Bell the BREAK card.', es: 'Alex le da la tarjeta de DESCANSO a la maestra Bell.' } },
    walk: { file: '06-walk.webp',
      shows: 'Ms. Bell and Alex walk side by side toward a wooden bench by the slide.',
      alt: { en: 'Alex and Ms. Bell walk to the bench together.', es: 'Alex y la maestra Bell caminan lado a lado hacia la banca.' } },
    calm: { file: '07-calm.webp',
      shows: 'By the bench, Alex wears blue headphones, squeezes a pink squishy ball and breathes out slowly with eyes closed. Little breath lines float away.',
      alt: { en: 'Alex wears headphones and takes slow breaths.', es: 'Alex se pone audífonos y respira despacio.' } },
    wristband: { file: '08-wristband.webp',
      shows: 'Ms. Bell points to an orange band on Alex’s wrist. A close-up bubble shows the band: DAD 555-0142. Alex, still in headphones, answers with a smile.',
      alt: { en: 'Alex’s wristband has Dad’s phone number.', es: 'La pulsera de Alex tiene el teléfono de papá.' } },
    ready: { file: '09-ready.webp',
      shows: 'Ms. Bell gives a thumbs-up. Alex raises a fist, smiling, headphones on.',
      alt: { en: 'Alex is ready to go back.', es: 'Alex ya puede volver a jugar.' } },
    race: { file: '10-race.webp',
      shows: 'Alex runs a race with Jamie and a puppy classmate, headphones on, laughing.',
      alt: { en: 'Alex runs the race with headphones on.', es: 'Alex corre la carrera con los audífonos puestos.' } },
    home: { file: '11-home.webp',
      shows: 'At home in the living room, Dad (tall bunny in a straw hat) bends down for a high five with Alex. On the wall, a MY PLAN chart is full of gold stars.',
      alt: { en: 'Dad gives Alex a high five.', es: 'Papá choca la mano con Alex.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'field', pic: 'field',
        en: ['It was Field Day at school!', 'Whistles blew. Music boomed from a big speaker.', 'Everyone cheered, “Go, go, go!”'],
        es: ['¡Era el Día de Juegos en la escuela!', 'Sonaban los silbatos. La música retumbaba en una bocina enorme.', 'Todos gritaban: “¡Vamos, vamos, vamos!”'] },
      { id: 'loud', pic: 'loud',
        en: ['But the noise got louder and louder.', 'Alex covered both ears. Everything felt too big.', 'In Alex’s pocket was a BREAK card, just in case.'],
        es: ['Pero el ruido era cada vez más fuerte.', 'Alex se tapó los oídos. Todo se sentía demasiado grande.', 'Alex tenía en el bolsillo una tarjeta de DESCANSO, por si acaso.'] },
      { id: 'gate', pic: 'gate',
        en: ['Alex saw an open gate in the fence.', 'It went out to the parking lot.', 'Alex’s feet wanted to run, far away from the noise.'],
        es: ['Alex vio una puerta abierta en la cerca.', 'Daba al estacionamiento.', 'Los pies de Alex querían correr, lejos del ruido.'] },
      { id: 'remember', pic: 'remember',
        en: ['Then Alex stopped and remembered the plan.', 'Cars drive in parking lots. No one would know where I went.', 'Don’t run off. Tell a grown-up.'],
        es: ['Entonces Alex se detuvo y recordó el plan.', 'En el estacionamiento pasan carros. Nadie sabría a dónde fui.', 'No me voy corriendo. Se lo digo a un adulto.'] },
      { id: 'card', pic: 'card',
        en: ['Alex walked to Ms. Bell and held up the BREAK card.', '“Thank you for telling me,” said Ms. Bell.', '“Let’s find a quiet spot.”'],
        es: ['Alex fue con la maestra Bell y le mostró la tarjeta de DESCANSO.', '“Gracias por decírmelo”, dijo la maestra Bell.', '“Vamos a buscar un lugar tranquilo.”'] },
      { id: 'walk', pic: 'walk',
        en: ['They walked together to the bench by the slide.', 'Ms. Bell stayed close.', 'Now Ms. Bell knew just where Alex was.'],
        es: ['Caminaron lado a lado hasta la banca junto a la resbaladilla.', 'La maestra Bell se quedó cerca.', 'Ahora la maestra Bell sabía dónde estaba Alex.'] },
      { id: 'calm', pic: 'calm',
        en: ['Alex put on headphones and squeezed the squishy ball.', 'Smell the flower. Blow out the candle.', 'Slowly, the big feelings got smaller.'],
        es: ['Alex se puso los audífonos y apretó la pelota blandita.', 'Huele la flor. Sopla la vela.', 'Poco a poco, los sentimientos grandes se hicieron pequeños.'] },
      { id: 'wristband', pic: 'wristband',
        en: ['Ms. Bell pointed to the orange band on Alex’s wrist.', '“What does this say?”', '“Dad’s phone number!” said Alex. “In case I ever get lost.”'],
        es: ['La maestra Bell señaló la pulsera anaranjada de Alex.', '“¿Qué dice aquí?”', '“¡El teléfono de papá!”, dijo Alex. “Por si algún día me pierdo.”'] },
      { id: 'ready', pic: 'ready',
        en: ['“I can go back now,” said Alex.', '“Can I keep my headphones on?”', '“Of course!” said Ms. Bell, with a thumbs-up.'],
        es: ['“Ya puedo volver”, dijo Alex.', '“¿Puedo dejarme los audífonos?”', '“¡Claro que sí!”, dijo la maestra Bell, con el pulgar arriba.'] },
      { id: 'race', pic: 'race',
        en: ['With headphones on, the noise felt softer.', 'Alex ran the last race with Jamie and friends.', 'Alex laughed all the way to the finish line!'],
        es: ['Con los audífonos puestos, el ruido se sentía más suave.', 'Alex corrió la última carrera con Jamie y sus amigos.', '¡Alex se rió hasta llegar a la meta!'] },
      { id: 'home', pic: 'home',
        en: ['At home, Alex told Dad all about Field Day.', '“You used your plan!” said Dad. “You stopped, you told a grown-up, and you took a break.”', 'Dad and Alex did a big high five.'],
        es: ['En casa, Alex le contó a papá todo sobre el Día de Juegos.', '“¡Usaste tu plan!”, dijo papá. “Te detuviste, se lo dijiste a un adulto y tomaste un descanso.”', 'Papá y Alex chocaron la mano bien fuerte.'] },
    ],
    questions: [
      { kind: 'feeling', after: 'loud', look: 'loud',
        q: { en: 'How did Alex feel when the noise got louder?', es: '¿Qué sintió Alex cuando el ruido se hizo más fuerte?' },
        choices: [
          { ok: true, icon: '😣', en: 'Overwhelmed', es: 'Agobio' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { icon: '😄', en: 'Silly', es: 'Ganas de jugar' },
        ],
        hint: { en: 'Good try! Look at Alex’s face and hands.', es: '¡Buen intento! Mira la cara y las manos de Alex.' },
        why: { en: 'Yes! Overwhelmed means everything feels like too much.', es: '¡Sí! Agobio es cuando todo se siente demasiado.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🙉', en: 'Alex covered both ears', es: 'Alex se tapó los oídos' },
            { icon: '🍎', en: 'Alex ate a snack', es: 'Alex comió algo' },
            { icon: '🎵', en: 'Alex sang a song', es: 'Alex cantó una canción' },
          ],
          hint: { en: 'Look at page {page:loud}.', es: 'Mira la página {page:loud}.' },
          why: { en: 'Yes! Covering your ears is a clue that sounds are too loud.', es: '¡Sí! Taparse los oídos es una pista de que los sonidos están demasiado fuertes.' } } },
      { kind: 'predict', after: 'gate', reveal: 'remember',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🛑', en: 'Stop and get help', es: 'Detenerse y pedir ayuda' },
          { icon: '🚗', en: 'Run out the gate', es: 'Salir corriendo por la puerta' },
          { icon: '🙈', en: 'Hide behind the slide', es: 'Esconderse detrás de la resbaladilla' },
        ],
        clueWhy: { en: 'Good thinking! Alex had a BREAK card, just in case.', es: '¡Bien pensado! Alex tenía una tarjeta de DESCANSO, por si acaso.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'remember', look: 'remember',
        q: { en: 'Why is running off to the parking lot not safe?', es: '¿Por qué no es seguro irse corriendo al estacionamiento?' },
        choices: [
          { ok: true, icon: '🚗', en: 'Cars drive there, and no one would know where Alex went', es: 'Ahí pasan carros, y nadie sabría a dónde fue Alex' },
          { icon: '🥱', en: 'The parking lot is boring', es: 'El estacionamiento es aburrido' },
          { icon: '🧹', en: 'The parking lot is dirty', es: 'El estacionamiento está sucio' },
        ],
        hint: { en: 'Good try! Look at what Alex thought on page {page:remember}.', es: '¡Buen intento! Mira lo que pensó Alex en la página {page:remember}.' },
        why: { en: 'Yes! Drivers may not see a kid, and grown-ups need to know where you are.', es: '¡Sí! Los conductores podrían no ver a un niño, y los adultos necesitan saber dónde estás.' } },
      { kind: 'recall', after: 'card', look: 'card',
        q: { en: 'What did Alex show Ms. Bell?', es: '¿Qué le mostró Alex a la maestra Bell?' },
        choices: [
          { ok: true, icon: '🟩', en: 'The BREAK card', es: 'La tarjeta de DESCANSO' },
          { icon: '🖍️', en: 'A drawing', es: 'Un dibujo' },
          { icon: '🎟️', en: 'A ticket', es: 'Un boleto' },
        ],
        hint: { en: 'Good try! Look at page {page:card}.', es: '¡Buen intento! Mira la página {page:card}.' },
        why: { en: 'Yes! The BREAK card tells a grown-up, “I need a break,” without any words.', es: '¡Sí! La tarjeta de DESCANSO le dice a un adulto “Necesito un descanso”, sin palabras.' } },
      { kind: 'vocab', after: 'calm', look: 'walk',
        q: { en: 'Ms. Bell said, “Let’s find a quiet spot.” What is a quiet spot?', es: 'La maestra Bell dijo: “Vamos a buscar un lugar tranquilo”. ¿Qué es un lugar tranquilo?' },
        choices: [
          { ok: true, icon: '🪑', en: 'A calm place with less noise, near your grown-up', es: 'Un lugar con menos ruido, cerca de tu adulto' },
          { icon: '📢', en: 'The loudest place at school', es: 'El lugar más ruidoso de la escuela' },
          { icon: '🌲', en: 'A hiding place far away', es: 'Un escondite muy lejos' },
        ],
        hint: { en: 'Good try! Where did Alex and Ms. Bell go?', es: '¡Buen intento! ¿A dónde fueron Alex y la maestra Bell?' },
        why: { en: 'Yes! A quiet spot is calm, and your grown-up knows where it is.', es: '¡Sí! Un lugar tranquilo tiene poco ruido, y tu adulto sabe dónde está.' } },
      { kind: 'cause', after: 'wristband', look: 'wristband',
        q: { en: 'Why does Alex wear a band with Dad’s phone number?', es: '¿Por qué Alex lleva una pulsera con el teléfono de papá?' },
        choices: [
          { ok: true, icon: '📞', en: 'So a helper can call Dad if Alex gets lost', es: 'Para que alguien pueda llamar a papá si Alex se pierde' },
          { icon: '💍', en: 'To look fancy', es: 'Para verse elegante' },
          { icon: '⏰', en: 'To tell the time', es: 'Para saber la hora' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:wristband}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:wristband}.' },
        why: { en: 'Yes! A wristband with a phone number helps you get back to your grown-up.', es: '¡Sí! Una pulsera con un número de teléfono te ayuda a volver con tu adulto.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'walk',
        q: { en: 'What did Alex do right after showing the BREAK card?', es: '¿Qué hizo Alex justo después de mostrar la tarjeta de DESCANSO?' },
        choices: [
          { ok: true, icon: '🚶', en: 'Walked with Ms. Bell to a quiet bench', es: 'Caminó con la maestra Bell hasta una banca tranquila' },
          { icon: '🚗', en: 'Ran to the parking lot', es: 'Corrió al estacionamiento' },
          { icon: '🏠', en: 'Walked home alone', es: 'Se fue a casa sin nadie' },
        ],
        hint: { en: 'Good try! Look at page {page:walk}.', es: '¡Buen intento! Mira la página {page:walk}.' },
        why: { en: 'Yes! Alex and Ms. Bell went to the quiet spot together.', es: '¡Sí! Alex y la maestra Bell fueron al lugar tranquilo sin separarse.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🙋', en: 'When feelings get big, stop and tell a grown-up instead of running off', es: 'Cuando los sentimientos son grandes, me detengo y se lo digo a un adulto en vez de irme corriendo' },
          { icon: '📢', en: 'Field Day is too loud', es: 'El Día de Juegos es demasiado ruidoso' },
          { icon: '🏃', en: 'The fastest runner wins', es: 'Gana quien corre más rápido' },
        ],
        hint: { en: 'Good try! Look at what Dad said at the end.', es: '¡Buen intento! Mira lo que dijo papá al final.' },
        why: { en: 'Yes! Stop, tell a grown-up, and take a break together.', es: '¡Sí! Detente, díselo a un adulto y toma un descanso con su ayuda.' } },
    ],
    learned: {
      en: ['When noise or feelings get too big, it is OK to need a break.', 'Don’t run off. Stop and tell a grown-up, with words or a BREAK card.', 'Parking lots and streets are not safe places to run.', 'Go to a quiet spot with your grown-up, so they always know where you are.', 'Headphones, a squeeze ball and slow breaths can help you calm down.', 'Know the phone number on your wristband or ID card.'],
      es: ['Cuando el ruido o los sentimientos son demasiado grandes, está bien necesitar un descanso.', 'No te vayas corriendo. Detente y díselo a un adulto, con palabras o con una tarjeta de DESCANSO.', 'El estacionamiento y la calle no son lugares seguros para correr.', 'Ve a un lugar tranquilo con tu adulto, para que siempre sepa dónde estás.', 'Los audífonos, una pelota blandita y respirar despacio te ayudan a calmarte.', 'Conoce el número de teléfono de tu pulsera o tarjeta de identificación.'],
    },
  };

  BOOK_STORIES['elopement-safety--break-card'] = {
    topic: 'elopement-safety',
    title: { en: 'Alex’s Break Card', es: 'La tarjeta de descanso de Alex' },
    blurb: { en: 'A new story: Field Day gets too loud, an open gate, and a card that says “I need a break.”', es: 'Un cuento nuevo: el Día de Juegos se pone muy ruidoso, hay una puerta abierta y una tarjeta que dice “Necesito un descanso”.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
