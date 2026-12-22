/* ==========================================================================
   Hero Stories: "My Checkup" — an ORIGINAL picture book for the Going to
   the Doctor or Dentist lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex and Dad go to a checkup. Alex holds Mr. Floppy and feels nervous,
   so Alex asks what will happen. Dr. Lin measures how tall Alex is, then
   shows each tool before using it: a little hammer taps Alex's knee, and a
   stethoscope listens to Alex's heart. It feels cold, so Alex asks for a
   break, hugs Mr. Floppy and takes a big breath, then says "I am ready."
   Alex opens wide and says "ahh." Alex gets a star sticker, and at home
   Alex gives Mr. Floppy a pretend checkup.

   Guidance (American Academy of Pediatrics, preparing children for doctor
   visits; Child Life practice "tell-show-do"): tell children what will
   happen; bring a comfort item; a trusted grown-up stays in the room; it is
   okay to ask questions and to ask for a short break; practice with
   pretend play at home.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/medical-safety--my-checkup/, painted from the Hero Movie world by
   videos/books/med-checkup.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In a doctor’s office, Alex (lavender-white bunny, yellow hoodie) sits on the exam table holding a small toy bunny and grins. Dr. Lin (a panda in a white coat with a stethoscope) smiles. Dad (bunny in a green sweater and straw hat) smiles.',
      alt: { en: 'Alex at a checkup with Dr. Lin and Dad.', es: 'Alex en un chequeo con la doctora Lin y papá.' } },
    waiting: { file: '01-waiting.webp',
      shows: 'In the waiting room, Alex and Dad sit on chairs. Alex holds a small toy bunny and looks worried. Dad smiles.',
      alt: { en: 'Alex waits with Dad and Mr. Floppy.', es: 'Alex espera con papá y el Señor Orejitas.' } },
    ask: { file: '02-ask.webp',
      shows: 'In the waiting room, Alex talks to Dad. Dad smiles and talks with an open hand.',
      alt: { en: 'Alex asks Dad what will happen.', es: 'Alex le pregunta a papá qué va a pasar.' } },
    name: { file: '03-name.webp',
      shows: 'Dr. Lin stands by the door and waves. Alex and Dad walk toward the door. Alex holds the toy bunny.',
      alt: { en: 'Dr. Lin calls Alex in.', es: 'La doctora Lin llama a Alex.' } },
    tall: { file: '04-tall.webp',
      shows: 'Alex stands tall in front of a giraffe height chart, with ears folded down. A red bar rests on top of Alex’s head. Dr. Lin laughs and points.',
      alt: { en: 'Alex stands tall by the giraffe.', es: 'Alex se para derecho junto a la jirafa.' } },
    hello: { file: '05-hello.webp',
      shows: 'Alex sits on the exam table holding the toy bunny. Dr. Lin talks with an open hand. Dad stands nearby.',
      alt: { en: 'Dr. Lin says hello.', es: 'La doctora Lin saluda.' } },
    knee: { file: '06-knee.webp',
      shows: 'Alex sits on the exam table and laughs. Dr. Lin taps Alex’s knee with a little hammer with a red tip. Lines by Alex’s foot show the leg jumping.',
      alt: { en: 'A little hammer taps Alex’s knee.', es: 'Un martillito toca la rodilla de Alex.' } },
    heart: { file: '07-heart.webp',
      shows: 'Dr. Lin holds the round end of a stethoscope to Alex’s chest. Alex looks surprised.',
      alt: { en: 'Dr. Lin listens to Alex’s heart.', es: 'La doctora Lin escucha el corazón de Alex.' } },
    break: { file: '08-break.webp',
      shows: 'Alex hugs the toy bunny with eyes calm and ears down. Dr. Lin steps back and holds out an open hand. Dad stands nearby.',
      alt: { en: 'Alex takes a break.', es: 'Alex toma un descanso.' } },
    ready: { file: '09-ready.webp',
      shows: 'Alex grins. Dr. Lin laughs and holds the stethoscope to Alex’s chest again.',
      alt: { en: 'Alex is ready again.', es: 'Alex puede seguir.' } },
    mouth: { file: '10-mouth.webp',
      shows: 'Alex opens wide. Dr. Lin holds a flat wooden stick near Alex’s mouth.',
      alt: { en: 'Alex opens wide and says ahh.', es: 'Alex abre bien la boca y dice aaa.' } },
    sticker: { file: '11-sticker.webp',
      shows: 'Alex has a yellow star sticker on the hoodie and grins. Dad laughs. Dr. Lin waves goodbye.',
      alt: { en: 'Alex gets a star sticker.', es: 'Alex recibe una estrella.' } },
    pretend: { file: '12-pretend.webp',
      shows: 'At home, the toy bunny sits on the couch. Alex holds a red toy stethoscope to the toy bunny and talks. Dad laughs.',
      alt: { en: 'Alex gives Mr. Floppy a pretend checkup.', es: 'Alex le hace un chequeo de juego al Señor Orejitas.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'waiting', pic: 'waiting',
        en: ['Alex and Dad went to the doctor for a checkup.', 'Alex held Mr. Floppy. Alex felt a little nervous.'],
        es: ['Alex y papá fueron al médico para un chequeo.', 'Alex abrazaba al Señor Orejitas. Alex tenía un poco de nervios.'] },
      { id: 'ask', pic: 'ask',
        en: ['“What will happen?” Alex asked.', '“The doctor will measure you, look at you, and listen,” said Dad. “You can ask questions too.”'],
        es: ['“¿Qué va a pasar?”, preguntó Alex.', '“La doctora te va a medir, te va a revisar y te va a escuchar”, dijo papá. “Tú también puedes hacer preguntas.”'] },
      { id: 'name', pic: 'name',
        en: ['“Alex!” called Dr. Lin. “Come on in.”', 'Dad came too.'],
        es: ['“¡Alex!”, llamó la doctora Lin. “Pasa, por favor.”', 'Papá también fue.'] },
      { id: 'tall', pic: 'tall',
        en: ['First, Alex stood tall by the giraffe.', '“You grew!” said Dr. Lin.'],
        es: ['Primero, Alex se paró derecho junto a la jirafa.', '“¡Creciste!”, dijo la doctora Lin.'] },
      { id: 'hello', pic: 'hello',
        en: ['Alex sat on the table with Mr. Floppy.', '“I will show you each thing before I use it,” said Dr. Lin.'],
        es: ['Alex se sentó en la camilla con el Señor Orejitas.', '“Te voy a enseñar cada cosa antes de usarla”, dijo la doctora Lin.'] },
      { id: 'knee', pic: 'knee',
        en: ['“This little hammer taps your knee,” said Dr. Lin. Tap!', 'Alex’s leg jumped. Alex laughed!'],
        es: ['“Este martillito toca tu rodilla”, dijo la doctora Lin. ¡Tac!', 'La pierna de Alex saltó. ¡Alex se rio!'] },
      { id: 'heart', pic: 'heart',
        en: ['“This listens to your heart,” said Dr. Lin.', 'It felt cold! Alex wanted to stop for a minute.'],
        es: ['“Esto escucha tu corazón”, dijo la doctora Lin.', '¡Se sentía frío! Alex quería parar un momento.'] },
      { id: 'break', pic: 'break',
        en: ['“Wait, please,” said Alex. “I need a break.”', '“Of course,” said Dr. Lin. Alex hugged Mr. Floppy and took a big breath.'],
        es: ['“Espera, por favor”, dijo Alex. “Necesito un descanso.”', '“Claro que sí”, dijo la doctora Lin. Alex abrazó al Señor Orejitas y respiró hondo.'] },
      { id: 'ready', pic: 'ready',
        en: ['“Okay. I am ready,” said Alex.', 'Thump, thump! Alex’s heart sounded strong.'],
        es: ['“Ya. Podemos seguir”, dijo Alex.', '¡Pum, pum! El corazón de Alex sonaba fuerte.'] },
      { id: 'mouth', pic: 'mouth',
        en: ['“Now open wide and say ahh,” said Dr. Lin.', '“Ahhh!” said Alex.'],
        es: ['“Ahora abre bien la boca y di aaa”, dijo la doctora Lin.', '“¡Aaaa!”, dijo Alex.'] },
      { id: 'sticker', pic: 'sticker',
        en: ['All done! Alex got a star sticker.', '“You asked for a break when you needed one,” said Dad. “Good job.”'],
        es: ['¡Listo! Alex recibió una estrella.', '“Pediste un descanso cuando lo necesitabas”, dijo papá. “Muy bien.”'] },
      { id: 'pretend', pic: 'pretend',
        en: ['At home, Alex gave Mr. Floppy a checkup.', '“I will show you first,” Alex said. “You can ask for a break.”'],
        es: ['En casa, Alex le hizo un chequeo al Señor Orejitas.', '“Primero te enseño”, dijo Alex. “Puedes pedir un descanso.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'Alex felt nervous. What did Alex do?', es: 'Alex tenía nervios. ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '❓', en: 'Asked what will happen', es: 'Preguntó qué iba a pasar' },
          { icon: '🏃', en: 'Ran out the door', es: 'Salió corriendo por la puerta' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Asking what will happen can help you feel calmer.', es: '¡Sí! Preguntar qué va a pasar te puede ayudar a sentir más calma.' } },
      { kind: 'recall', after: 'hello', look: 'hello',
        q: { en: 'What did Dr. Lin say she would do before using each thing?', es: '¿Qué dijo la doctora Lin que haría antes de usar cada cosa?' },
        choices: [
          { icon: '🙈', en: 'Hide it', es: 'Esconderla' },
          { ok: true, icon: '👀', en: 'Show it to Alex', es: 'Enseñársela a Alex' },
        ],
        hint: { en: 'Good try! Look at page {page:hello}.', es: '¡Buen intento! Mira la página {page:hello}.' },
        why: { en: 'Yes! Dr. Lin showed Alex each thing first.', es: '¡Sí! La doctora Lin le enseñó cada cosa a Alex primero.' } },
      { kind: 'predict', after: 'heart', reveal: 'break',
        q: { en: 'The stethoscope feels cold. Alex wants to stop for a minute. What can Alex say?', es: 'El estetoscopio se siente frío. Alex quiere parar un momento. ¿Qué puede decir Alex?' },
        choices: [
          { clue: true, icon: '✋', en: '“Wait, please. I need a break.”', es: '“Espera, por favor. Necesito un descanso.”' },
          { icon: '🤐', en: 'Say nothing at all', es: 'No decir nada' },
        ],
        clueWhy: { en: 'Good thinking! It is okay to ask for a break.', es: '¡Bien pensado! Está bien pedir un descanso.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'knee', look: 'knee',
        q: { en: 'How did Alex feel when the little hammer tapped Alex’s knee?', es: '¿Qué sintió Alex cuando el martillito le tocó la rodilla?' },
        choices: [
          { ok: true, icon: '😄', en: 'Happy. Alex laughed!', es: 'Alegría. ¡Alex se rio!' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at Alex on page {page:knee}.', es: '¡Buen intento! Mira a Alex en la página {page:knee}.' },
        why: { en: 'Yes! The leg jumped, and Alex laughed.', es: '¡Sí! La pierna saltó y Alex se rio.' } },
      { kind: 'sequence', after: 'ready', look: 'break',
        q: { en: 'What did Alex do during the break?', es: '¿Qué hizo Alex durante el descanso?' },
        choices: [
          { icon: '🍪', en: 'Ate a cookie', es: 'Se comió una galleta' },
          { ok: true, icon: '🧸', en: 'Hugged Mr. Floppy and took a big breath', es: 'Abrazó al Señor Orejitas y respiró hondo' },
        ],
        hint: { en: 'Good try! Look at page {page:break}.', es: '¡Buen intento! Mira la página {page:break}.' },
        why: { en: 'Yes! A hug and a big breath helped Alex feel ready.', es: '¡Sí! Un abrazo y una respiración honda le ayudaron a Alex a seguir.' } },
    ],
    recap: [
      { kind: 'vocab', look: 'heart',
        q: { en: 'What does a stethoscope do?', es: '¿Para qué sirve un estetoscopio?' },
        choices: [
          { ok: true, icon: '❤️', en: 'Listens to your heart', es: 'Para escuchar tu corazón' },
          { icon: '📏', en: 'Measures how tall you are', es: 'Para medir tu estatura' },
        ],
        hint: { en: 'Good try! Look at page {page:heart}.', es: '¡Buen intento! Mira la página {page:heart}.' },
        why: { en: 'Yes! The doctor listens to your heart with a stethoscope.', es: '¡Sí! La doctora escucha tu corazón con el estetoscopio.' } },
      { kind: 'theme', look: 'pretend',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '😶', en: 'Never talk at the doctor', es: 'Nunca hables en el médico' },
          { ok: true, icon: '🩺', en: 'At the doctor, you can ask questions and ask for a break', es: 'En el médico, puedes hacer preguntas y pedir un descanso' },
        ],
        hint: { en: 'Good try! Look at what Alex told Mr. Floppy.', es: '¡Buen intento! Mira lo que Alex le dijo al Señor Orejitas.' },
        why: { en: 'Yes! Asking helps a checkup feel less scary.', es: '¡Sí! Preguntar ayuda a que el chequeo dé menos miedo.' } },
    ],
    learned: {
      en: ['A checkup helps your doctor see that you are growing and healthy.', 'You can ask, “What will happen?” before and during a visit.', 'You can bring something comforting, like a favorite toy.', 'If you need a minute, say, “Wait, please. I need a break.”', 'Your grown-up stays with you.'],
      es: ['Un chequeo ayuda a tu médico a ver que estás creciendo y tienes buena salud.', 'Puedes preguntar: “¿Qué va a pasar?”, antes y durante la visita.', 'Puedes llevar algo que te dé calma, como tu juguete favorito.', 'Si necesitas un momento, di: “Espera, por favor. Necesito un descanso.”', 'Tu adulto se queda contigo.'],
    },
  };

  BOOK_STORIES['medical-safety--my-checkup'] = {
    topic: 'medical-safety',
    title: { en: 'My Checkup', es: 'Mi chequeo' },
    blurb: { en: 'A new story: Alex asks what will happen at a checkup and asks for a break when it is needed.', es: 'Un cuento nuevo: Alex pregunta qué va a pasar en el chequeo y pide un descanso cuando lo necesita.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
