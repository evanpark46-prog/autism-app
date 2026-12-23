/* ==========================================================================
   Hero Stories: "The X Plan" — an ORIGINAL picture book for the
   Peer Pressure lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   At Owen's house, Owen and Kai lean a ladder on the garage and drag an old
   mattress onto the driveway: they want to jump off the roof for a video
   ("A million views!"). "You go first, Alex. Don't be a chicken!" Alex's
   stomach drops; someone could really get hurt. Alex says no in a calm
   voice and offers a trick-shot video instead. When Owen starts up the
   ladder anyway, Alex texts Dad one letter, X: their secret code for
   "Please come get me." Dad calls ("I need you home now"), then in the car:
   "No questions, no lecture. I'm proud of you." On Monday, Kai says Owen's
   mom saw the ladder and stopped it, and the trick-shot idea was better.

   Guidance (peer pressure, upper elementary: name-calling like "chicken" is
   pressure, not a reason; trust the "someone could get hurt" feeling; say
   no calmly and offer another idea; have an exit plan, like a code word or
   "X" text, set up with a trusted adult ahead of time; leaving is brave).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/peer-pressure-safety--the-x-plan/, painted from the Hero Movie
   world by videos/books/peer-xplan.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds up a phone with a big “X” message on the screen. Behind Alex, a ladder leans on a garage.',
      alt: { en: 'Alex and the X text.', es: 'Alex y el mensaje con la X.' } },
    ladder: { file: '01-ladder.webp',
      shows: 'In front of a garage, Owen (an otter) and Kai (a hedgehog) stand by a ladder leaning on the roof. An old striped mattress lies on the driveway. Alex walks up.',
      alt: { en: 'A ladder and a mattress at Owen’s garage.', es: 'Una escalera y un colchón en la cochera de Owen.' } },
    dare: { file: '02-dare.webp',
      shows: 'Owen raises a hand toward the garage roof, laughing. Kai holds up a phone to film.',
      alt: { en: 'Owen wants to jump off the roof.', es: 'Owen quiere saltar del techo.' } },
    chicken: { file: '03-chicken.webp',
      shows: 'Kai and Owen tuck their hands in like chicken wings, cluck “bawk!” and laugh. Alex stands with ears drooping.',
      alt: { en: '“Don’t be a chicken!”', es: '“¡No seas gallina!”' } },
    gut: { file: '04-gut.webp',
      shows: 'Close-up of Alex looking up at the high roof with a worried face and a hand on the stomach.',
      alt: { en: 'Alex knows someone could get hurt.', es: 'Alex sabe que alguien podría lastimarse.' } },
    no: { file: '05-no.webp',
      shows: 'Alex holds up a hand and speaks calmly. A basketball sits by Alex’s feet. Owen and Kai look surprised.',
      alt: { en: 'Alex says no and offers another idea.', es: 'Alex dice que no y propone otra idea.' } },
    x: { file: '06-x.webp',
      shows: 'Alex looks at a phone. A big phone screen shows a text to Dad with one letter: X. In the back, Owen starts up the ladder.',
      alt: { en: 'Alex texts Dad an X.', es: 'Alex le manda una X a papá.' } },
    car: { file: '07-car.webp',
      shows: 'On the sidewalk by the car, Dad (a tall bunny in a straw hat) smiles and reaches out to Alex.',
      alt: { en: 'Dad picks Alex up.', es: 'Papá recoge a Alex.' } },
    monday: { file: '08-monday.webp',
      shows: 'In the school hallway, Kai smiles and talks to Alex. Alex smiles back.',
      alt: { en: 'Kai talks to Alex on Monday.', es: 'Kai habla con Alex el lunes.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'ladder', pic: 'ladder',
        en: ['On Saturday, Alex went to Owen’s house.', 'Owen and Kai had leaned a ladder on the garage and dragged an old mattress onto the driveway.'],
        es: ['El sábado, Alex fue a la casa de Owen.', 'Owen y Kai habían apoyado una escalera en la cochera y habían arrastrado un colchón viejo hasta la entrada.'] },
      { id: 'dare', pic: 'dare',
        en: ['“We’re jumping off the roof onto the mattress!” said Owen.', '“Kai will film it. A million views, easy!”'],
        es: ['“¡Vamos a saltar del techo al colchón!”, dijo Owen.', '“Kai lo va a grabar. ¡Un millón de vistas, seguro!”'] },
      { id: 'chicken', pic: 'chicken',
        en: ['“You go first, Alex,” said Kai. “Don’t be a chicken!”', 'Both of them started clucking and laughing.'],
        es: ['“Tú primero, Alex”, dijo Kai. “¡No seas gallina!”', 'Los dos empezaron a cacarear y a reírse.'] },
      { id: 'gut', pic: 'gut',
        en: ['Alex looked up. The roof was high, and the mattress was thin.', 'Alex’s stomach dropped. Someone could really get hurt.'],
        es: ['Alex miró hacia arriba. El techo estaba alto y el colchón era delgado.', 'A Alex se le hizo un nudo en el estómago. Alguien podría lastimarse en serio.'] },
      { id: 'no', pic: 'no',
        en: ['Alex kept a calm voice. “No way. I’m not jumping.', 'Let’s film a basketball trick shot instead.”'],
        es: ['Alex mantuvo la voz tranquila. “Para nada. No voy a saltar.', 'Mejor grabemos un tiro de básquetbol increíble.”'] },
      { id: 'x', pic: 'x',
        en: ['Owen just laughed and started up the ladder.', 'Alex texted Dad one letter: X. It was their secret code for “Please come get me.”'],
        es: ['Owen solo se rio y empezó a subir la escalera.', 'Alex le mandó a papá una sola letra: X. Era su código secreto para decir “Por favor, ven por mí”.'] },
      { id: 'car', pic: 'car',
        en: ['Dad called right away: “I need you home now.” Soon Dad was there.', '“No questions, no lecture,” said Dad. “I’m proud of you for using the X.”'],
        es: ['Papá llamó enseguida: “Necesito que vuelvas a casa ya”. Pronto llegó por Alex.', '“Sin preguntas y sin sermones”, dijo papá. “Me alegra mucho que usaras la X.”'] },
      { id: 'monday', pic: 'monday',
        en: ['On Monday, Kai found Alex at school. “Owen’s mom saw the ladder and stopped the whole thing.”', 'Kai smiled. “Your trick-shot idea was better.”'],
        es: ['El lunes, Kai buscó a Alex en la escuela. “La mamá de Owen vio la escalera y lo detuvo todo.”', 'Kai sonrió. “Tu idea del tiro de básquetbol era mejor.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'dare', look: 'dare',
        q: { en: 'What did Owen and Kai want to do?', es: '¿Qué querían hacer Owen y Kai?' },
        choices: [
          { icon: '🚗', en: 'Wash the car', es: 'Lavar el carro' },
          { ok: true, icon: '🏠', en: 'Jump off the garage roof for a video', es: 'Saltar del techo de la cochera para un video' },
          { icon: '🌳', en: 'Build a treehouse', es: 'Construir una casa en el árbol' },
        ],
        hint: { en: 'Good try! Look at page {page:dare}.', es: '¡Buen intento! Mira la página {page:dare}.' },
        why: { en: 'Yes! They wanted to jump off the roof onto a mattress.', es: '¡Sí! Querían saltar del techo a un colchón.' } },
      { kind: 'vocab', after: 'chicken', look: 'chicken',
        q: { en: 'Owen and Kai teased Alex to get Alex to jump. What is that called?', es: 'Owen y Kai se burlaron de Alex para que saltara. ¿Cómo se llama eso?' },
        choices: [
          { ok: true, icon: '👥', en: 'Peer pressure', es: 'Presión de grupo' },
          { icon: '🤝', en: 'Teamwork', es: 'Trabajo en equipo' },
          { icon: '🌟', en: 'A compliment', es: 'Un cumplido' },
        ],
        hint: { en: 'Good try! Were they being kind, or pushing Alex?', es: '¡Buen intento! ¿Estaban siendo amables o presionando a Alex?' },
        why: { en: 'Yes! Peer pressure is when kids your age push you to do something.', es: '¡Sí! La presión de grupo es cuando otras personas de tu edad te presionan para hacer algo.' } },
      { kind: 'feeling', after: 'gut', look: 'gut',
        q: { en: 'How did Alex feel looking up at the roof?', es: '¿Cómo se sintió Alex al mirar el techo?' },
        choices: [
          { icon: '🤩', en: 'Excited to jump', es: 'Con ganas de saltar' },
          { icon: '😴', en: 'Sleepy', es: 'Con sueño' },
          { ok: true, icon: '😟', en: 'Worried that someone could get hurt', es: 'Con preocupación porque alguien podía lastimarse' },
        ],
        hint: { en: 'Good try! Look at page {page:gut}.', es: '¡Buen intento! Mira la página {page:gut}.' },
        why: { en: 'Yes! That stomach-drop feeling was a warning.', es: '¡Sí! Ese nudo en el estómago era una alerta.' } },
      { kind: 'predict', after: 'x', reveal: 'car',
        q: { en: 'Alex texted Dad an X. What do you think Dad will do?', es: 'Alex le mandó una X a papá. ¿Qué crees que hará papá?' },
        choices: [
          { clue: true, icon: '📞', en: 'Call and say Alex has to come home', es: 'Llamar y decir que Alex tiene que volver a casa' },
          { icon: '🙈', en: 'Ignore the text', es: 'Ignorar el mensaje' },
          { icon: '😠', en: 'Yell at Alex in front of everyone', es: 'Regañar a Alex frente a todos' },
        ],
        clueWhy: { en: 'Good thinking! That is what an X plan is for.', es: '¡Bien pensado! Para eso sirve el plan X.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'monday', look: 'monday',
        q: { en: 'Why do you think Owen’s mom stopped the jump?', es: '¿Por qué crees que la mamá de Owen detuvo el salto?' },
        choices: [
          { icon: '🌧️', en: 'It was about to rain', es: 'Estaba por llover' },
          { ok: true, icon: '🚑', en: 'It was dangerous, and someone could get hurt', es: 'Era peligroso y alguien podía lastimarse' },
          { icon: '🎥', en: 'She wanted to make the video herself', es: 'Ella quería hacer el video' },
        ],
        hint: { en: 'Good try! Think about what Alex noticed on page {page:gut}.', es: '¡Buen intento! Piensa en lo que notó Alex en la página {page:gut}.' },
        why: { en: 'Yes! A grown-up saw the danger too. Alex was right.', es: '¡Sí! Una adulta también vio el peligro. Alex tenía razón.' } },
    ],
    recap: [
      { kind: 'cause', look: 'x',
        q: { en: 'Why did Alex text Dad an X?', es: '¿Por qué Alex le mandó una X a papá?' },
        choices: [
          { icon: '👋', en: 'To say hi', es: 'Para saludar' },
          { icon: '🥱', en: 'Because Alex was bored', es: 'Porque Alex estaba con aburrimiento' },
          { ok: true, icon: '🚪', en: 'To get out of a risky place without a fight', es: 'Para salir de un lugar peligroso sin pelear' },
        ],
        hint: { en: 'Good try! Look at what happened on page {page:x}.', es: '¡Buen intento! Mira lo que pasó en la página {page:x}.' },
        why: { en: 'Yes! The X let Alex leave fast, with no arguing.', es: '¡Sí! La X le permitió a Alex irse rápido, sin discutir.' } },
      { kind: 'theme', look: 'no',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🎥', en: 'A video with lots of views is worth any risk', es: 'Un video con muchas vistas vale cualquier riesgo' },
          { ok: true, icon: '🛡️', en: 'When friends push you to do something dangerous, say no, offer another idea, and use your plan to leave', es: 'Cuando tus amigos te presionan para hacer algo peligroso, di que no, propón otra idea y usa tu plan para irte' },
          { icon: '🐑', en: 'Always do what your friends say', es: 'Siempre haz lo que dicen tus amigos' },
        ],
        hint: { en: 'Good try! Think about all the things Alex did.', es: '¡Buen intento! Piensa en todo lo que hizo Alex.' },
        why: { en: 'Yes! Alex said no, offered a safe idea, and used the X plan.', es: '¡Sí! Alex dijo que no, propuso una idea segura y usó el plan X.' } },
    ],
    learned: {
      en: ['“Don’t be a chicken” is pressure, not a reason.', 'Trust the feeling that someone could get hurt.', 'Say no in a calm voice, and offer another idea.', 'Make an X plan with your grown-up before you need it.', 'Leaving a risky place is brave.'],
      es: ['“No seas gallina” es presión, no una razón.', 'Confía en esa sensación de que alguien podría lastimarse.', 'Di que no con voz tranquila y propón otra idea.', 'Haz un plan X con tu adulto antes de necesitarlo.', 'Irte de un lugar peligroso es de valientes.'],
    },
  };

  BOOK_STORIES['peer-pressure-safety--the-x-plan'] = {
    topic: 'peer-pressure-safety',
    title: { en: 'The X Plan', es: 'El plan X' },
    blurb: { en: 'A new story: friends dare Alex to jump off a garage roof for a video. Alex says no, offers a better idea, and uses a secret code to get home.', es: 'Un cuento nuevo: unos amigos retan a Alex a saltar del techo de una cochera para un video. Alex dice que no, propone una idea mejor y usa un código secreto para volver a casa.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
