/* ==========================================================================
   Hero Stories: "One Step at a Time" — an ORIGINAL picture book for the
   Self-Advocacy lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Ms. Bell is away, and a substitute, Mr. Hale, gives five directions very
   fast. Alex's brain feels like a tangled ball of string, and Alex can't
   move. Alex remembers: when I'm stuck, I can ask for what I need. Alex
   raises a hand: "I learn best one step at a time. Could you write the
   steps on the board?" Mr. Hale writes 1 to 5; Leo whispers that it helps
   him too. Alex finishes before line-up. Next day, Mr. Hale's note thanks
   Alex, and Ms. Bell names it: speaking up for yourself.

   Guidance (self-advocacy for early elementary: notice when you're stuck;
   know what helps you learn; raise a hand and ask politely and clearly
   ("I learn best when..., could you...?"); asking can help others too).
   Written with neurodivergent learners in mind (processing directions).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/selfadvocacy-safety--one-step-at-a-time/, painted from the Hero
   Movie world by videos/books/adv-steps.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Alex (lavender-white bunny, yellow hoodie) smiles in front of a whiteboard with five numbered steps.',
      alt: { en: 'Alex and the five steps.', es: 'Alex y los cinco pasos.' } },
    sub: { file: '01-sub.webp',
      shows: 'In the classroom, Mr. Hale (a hippo in a purple cardigan) stands by the whiteboard and waves hello. Alex and Leo (a puppy) look at him.',
      alt: { en: 'A substitute teacher.', es: 'Un maestro suplente.' } },
    fast: { file: '02-fast.webp',
      shows: 'Mr. Hale talks fast. A big speech bubble is crowded with jumbled pictures: a folder, scissors, glue, a pencil and an arrow.',
      alt: { en: 'Too many steps, too fast.', es: 'Demasiados pasos, muy rápido.' } },
    lost: { file: '03-lost.webp',
      shows: 'Alex stands still with a worried face. A thought bubble shows a tangled ball of string.',
      alt: { en: 'Alex feels tangled up.', es: 'Alex siente un enredo por dentro.' } },
    plan: { file: '04-plan.webp',
      shows: 'Alex takes a deep breath with eyes closed and a hand on the chest.',
      alt: { en: 'Alex remembers what helps.', es: 'Alex recuerda lo que le ayuda.' } },
    ask: { file: '05-ask.webp',
      shows: 'Alex raises a hand and talks to Mr. Hale, who listens.',
      alt: { en: 'Alex asks for what helps.', es: 'Alex pide lo que le ayuda.' } },
    board: { file: '06-board.webp',
      shows: 'Mr. Hale writes five numbered steps with little pictures on the whiteboard. Leo gives a thumbs-up.',
      alt: { en: 'The steps on the board.', es: 'Los pasos en el pizarrón.' } },
    done: { file: '07-done.webp',
      shows: 'Alex holds up a paper with a green circle glued on it and a name written at the top, smiling proudly.',
      alt: { en: 'Alex finishes.', es: 'Alex termina.' } },
    note: { file: '08-note.webp',
      shows: 'Ms. Bell (a gray elephant teacher in an orange cardigan) holds a note and smiles at Alex.',
      alt: { en: 'Ms. Bell reads the note.', es: 'La maestra Bell lee la nota.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'sub', pic: 'sub',
        en: ['One morning, Ms. Bell was away.', 'A substitute teacher named Mr. Hale was in charge. “Good morning, class!”'],
        es: ['Una mañana, la maestra Bell no vino.', 'Un maestro suplente, el señor Hale, estaba a cargo. “¡Buenos días, clase!”'] },
      { id: 'fast', pic: 'fast',
        en: ['“Get your green folder, cut out the circle, glue it on page four, write your name, and line up for art!”', 'Mr. Hale said it all very, very fast.'],
        es: ['“¡Saquen su carpeta verde, recorten el círculo, péguenlo en la página cuatro, escriban su nombre y hagan fila para arte!”', 'El señor Hale lo dijo todo muy, muy rápido.'] },
      { id: 'lost', pic: 'lost',
        en: ['Alex’s brain felt like a tangled ball of string. Which step was first?', 'Everyone else started moving. Alex could not move at all.'],
        es: ['Alex sentía la cabeza como una bola de hilo enredada. ¿Cuál era el primer paso?', 'Todos empezaron a moverse. Alex no se podía mover.'] },
      { id: 'plan', pic: 'plan',
        en: ['Alex took a deep breath and remembered something.', 'When I’m stuck, I can ask for what I need.'],
        es: ['Alex respiró hondo y recordó algo.', 'Cuando me trabo, puedo pedir lo que necesito.'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex raised a hand.', '“Mr. Hale, I learn best one step at a time. Could you write the steps on the board, please?”'],
        es: ['Alex levantó la mano.', '“Señor Hale, aprendo mejor paso a paso. ¿Podría escribir los pasos en el pizarrón, por favor?”'] },
      { id: 'board', pic: 'board',
        en: ['“Great idea,” said Mr. Hale. He wrote the steps, 1 to 5, with little pictures.', 'Leo whispered, “That helps me too!”'],
        es: ['“¡Buena idea!”, dijo el señor Hale. Escribió los pasos, del 1 al 5, con dibujitos.', 'Leo susurró: “¡A mí también me ayuda!”'] },
      { id: 'done', pic: 'done',
        en: ['Alex did step 1. Then step 2. Then 3, 4 and 5.', 'Alex finished just in time to line up for art!'],
        es: ['Alex hizo el paso 1. Luego el paso 2. Luego el 3, el 4 y el 5.', '¡Alex terminó justo a tiempo para hacer fila para arte!'] },
      { id: 'note', pic: 'note',
        en: ['The next day, Ms. Bell read a note from Mr. Hale: “Alex asked for what helps. Thank you!”', '“That is called speaking up for yourself,” said Ms. Bell. Alex felt proud.'],
        es: ['Al día siguiente, la maestra Bell leyó una nota del señor Hale: “Alex pidió lo que le ayuda. ¡Gracias!”', '“Eso se llama defender lo que necesitas”, dijo la maestra Bell. Alex sintió orgullo.'] },
    ],
    questions: [
      { kind: 'recall', after: 'sub', look: 'sub',
        q: { en: 'Who was in charge of the class that morning?', es: '¿Quién estaba a cargo de la clase esa mañana?' },
        choices: [
          { icon: '🐘', en: 'Ms. Bell', es: 'La maestra Bell' },
          { ok: true, icon: '🦛', en: 'Mr. Hale, a substitute', es: 'El señor Hale, un suplente' },
          { icon: '🐶', en: 'Leo', es: 'Leo' },
        ],
        hint: { en: 'Good try! Look at page {page:sub}.', es: '¡Buen intento! Mira la página {page:sub}.' },
        why: { en: 'Yes! Mr. Hale was the substitute.', es: '¡Sí! El señor Hale era el suplente.' } },
      { kind: 'infer', after: 'lost', look: 'lost',
        q: { en: 'Why did Alex get stuck?', es: '¿Por qué Alex se trabó?' },
        choices: [
          { ok: true, icon: '🌀', en: 'Too many steps were said too fast', es: 'Le dijeron demasiados pasos muy rápido' },
          { icon: '😴', en: 'Alex was sleepy', es: 'Alex tenía sueño' },
          { icon: '🎨', en: 'Alex did not like art', es: 'A Alex no le gustaba el arte' },
        ],
        hint: { en: 'Good try! Look at how Mr. Hale talked on page {page:fast}.', es: '¡Buen intento! Mira cómo habló el señor Hale en la página {page:fast}.' },
        why: { en: 'Yes! Five steps, all at once, can feel like a tangle.', es: '¡Sí! Cinco pasos de una vez pueden sentirse como un enredo.' } },
      { kind: 'predict', after: 'plan', reveal: 'ask',
        q: { en: 'Alex remembered, “I can ask for what I need.” What do you think Alex will do?', es: 'Alex recordó: “Puedo pedir lo que necesito”. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🪑', en: 'Sit and do nothing', es: 'Quedarse en su silla sin hacer nada' },
          { icon: '👀', en: 'Copy Leo without asking', es: 'Copiar a Leo sin preguntar' },
          { clue: true, icon: '🙋', en: 'Raise a hand and ask Mr. Hale', es: 'Levantar la mano y preguntarle al señor Hale' },
        ],
        clueWhy: { en: 'Good thinking! Asking gets you what you need.', es: '¡Bien pensado! Preguntar te ayuda a conseguir lo que necesitas.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'done', look: 'done',
        q: { en: 'How do you think Alex felt after finishing?', es: '¿Cómo crees que se sintió Alex al terminar?' },
        choices: [
          { ok: true, icon: '😊', en: 'Proud', es: 'Con orgullo' },
          { icon: '😳', en: 'Embarrassed', es: 'Con vergüenza' },
          { icon: '🥱', en: 'Bored', es: 'Con aburrimiento' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:done}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:done}.' },
        why: { en: 'Yes! Alex asked for help and did it.', es: '¡Sí! Alex pidió ayuda y lo logró.' } },
      { kind: 'vocab', after: 'note', look: 'note',
        q: { en: 'Ms. Bell said Alex was “speaking up for yourself.” What does that mean?', es: 'La maestra Bell dijo que Alex estaba “defendiendo lo que necesita”. ¿Qué significa?' },
        choices: [
          { icon: '📢', en: 'Talking very loudly', es: 'Hablar muy fuerte' },
          { ok: true, icon: '🗣️', en: 'Kindly telling people what you need', es: 'Decirle a la gente, con amabilidad, lo que necesitas' },
          { icon: '🙅', en: 'Doing everything alone', es: 'Hacer todo sin ayuda' },
        ],
        hint: { en: 'Good try! Think about what Alex asked Mr. Hale.', es: '¡Buen intento! Piensa en lo que Alex le pidió al señor Hale.' },
        why: { en: 'Yes! Speaking up for yourself means kindly saying what you need.', es: '¡Sí! Defender lo que necesitas es decir con amabilidad lo que te hace falta.' } },
    ],
    recap: [
      { kind: 'cause', look: 'board',
        q: { en: 'Why did writing the steps on the board help?', es: '¿Por qué ayudó escribir los pasos en el pizarrón?' },
        choices: [
          { icon: '🔊', en: 'It made the class louder', es: 'Hizo que la clase fuera más ruidosa' },
          { icon: '⏩', en: 'It made the steps go faster', es: 'Hizo que los pasos fueran más rápidos' },
          { ok: true, icon: '🔢', en: 'Alex could look at one step at a time', es: 'Alex podía ver un paso a la vez' },
        ],
        hint: { en: 'Good try! Look at page {page:board}.', es: '¡Buen intento! Mira la página {page:board}.' },
        why: { en: 'Yes! Seeing the steps let Alex go one at a time. It helped Leo too.', es: '¡Sí! Ver los pasos le permitió a Alex ir de uno en uno. A Leo también le ayudó.' } },
      { kind: 'theme', look: 'ask',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🙋', en: 'When you’re stuck, kindly ask for what helps you', es: 'Cuando te trabas, pide con amabilidad lo que te ayuda' },
          { icon: '🤫', en: 'Never tell a teacher you are stuck', es: 'Nunca decirle a un maestro que te trabaste' },
          { icon: '🏃', en: 'Always do things as fast as you can', es: 'Hacer todo siempre lo más rápido posible' },
        ],
        hint: { en: 'Good try! Think about what Alex said on page {page:ask}.', es: '¡Buen intento! Piensa en lo que dijo Alex en la página {page:ask}.' },
        why: { en: 'Yes! Know what helps you, and ask for it.', es: '¡Sí! Conoce lo que te ayuda, y pídelo.' } },
    ],
    learned: {
      en: ['Notice when you feel stuck.', 'Take a deep breath.', 'Know what helps you learn, like steps written down.', 'Raise a hand and ask kindly: “I learn best when… Could you…?”', 'Speaking up for yourself can help others too.'],
      es: ['Date cuenta de cuándo te trabas.', 'Respira hondo.', 'Conoce lo que te ayuda a aprender, como tener los pasos por escrito.', 'Levanta la mano y pide con amabilidad: “Aprendo mejor cuando… ¿Podría…?”', 'Defender lo que necesitas también puede ayudar a otras personas.'],
    },
  };

  BOOK_STORIES['selfadvocacy-safety--one-step-at-a-time'] = {
    topic: 'selfadvocacy-safety',
    title: { en: 'One Step at a Time', es: 'Paso a paso' },
    blurb: { en: 'A new story: a substitute gives five directions very fast. Alex gets stuck, then asks for the steps on the board, and it helps the whole class.', es: 'Un cuento nuevo: un maestro suplente da cinco instrucciones muy rápido. Alex se traba, pide los pasos en el pizarrón, y eso ayuda a toda la clase.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
