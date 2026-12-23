/* ==========================================================================
   Hero Stories: "Can You Help Me?" — an ORIGINAL picture book for the
   Self-Advocacy lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   At snack time, Alex can't open a yogurt cup. Alex pulls and pulls, and
   feels hot and mad. Alex takes a big breath, walks to Ms. Bell and asks,
   "Can you help me, please?" Ms. Bell opens it: "Thank you for asking.
   Asking for help is smart." At home, Alex's dinosaur puzzle is on the top
   shelf, too high. Instead of climbing, Alex asks Dad, who reaches it, and
   they do the puzzle. The next day, Finn can't open a snack, and Alex says,
   "You can ask for help!"

   Guidance (self-advocacy for young children: notice when something is too
   hard; calm your body; use words to ask a grown-up for help; asking is
   smart, not giving up; don't climb to reach high things).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/selfadvocacy-safety--can-you-help-me/, painted from the Hero
   Movie world by videos/books/adv-help.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Alex (lavender-white bunny, yellow hoodie) holds up a yogurt cup and smiles at Ms. Bell (a gray elephant teacher in an orange cardigan).',
      alt: { en: 'Alex and Ms. Bell.', es: 'Alex y la maestra Bell.' } },
    snack: { file: '01-snack.webp',
      shows: 'In the classroom, Alex pulls hard on the lid of a yogurt cup. Effort marks show around the cup.',
      alt: { en: 'The lid is stuck.', es: 'La tapa no se abre.' } },
    mad: { file: '02-mad.webp',
      shows: 'Alex frowns with a frustrated face. A little scribble cloud floats over Alex’s head.',
      alt: { en: 'Alex feels mad.', es: 'Alex siente enojo.' } },
    ask: { file: '03-ask.webp',
      shows: 'Alex walks to Ms. Bell holding out the yogurt cup and talking.',
      alt: { en: 'Alex asks for help.', es: 'Alex pide ayuda.' } },
    help: { file: '04-help.webp',
      shows: 'Ms. Bell peels the lid off the yogurt cup and smiles. Alex smiles too.',
      alt: { en: 'Ms. Bell helps.', es: 'La maestra Bell ayuda.' } },
    shelf: { file: '05-shelf.webp',
      shows: 'In Alex’s bedroom, a puzzle box with a green dinosaur sits on a high wall shelf. Alex stands on the floor and reaches up, but it is too high.',
      alt: { en: 'The puzzle is too high.', es: 'El rompecabezas está muy alto.' } },
    dad: { file: '06-dad.webp',
      shows: 'Dad (a grown-up bunny with a straw hat) lifts the dinosaur puzzle box down from the high shelf. Alex watches, happy.',
      alt: { en: 'Dad reaches the puzzle.', es: 'Papá alcanza el rompecabezas.' } },
    puzzle: { file: '07-puzzle.webp',
      shows: 'On the bedroom rug, a dinosaur puzzle is finished. Alex holds up the puzzle box with a big grin, and Dad smiles.',
      alt: { en: 'Alex and Dad do the puzzle.', es: 'Alex y papá arman el rompecabezas.' } },
    friend: { file: '08-friend.webp',
      shows: 'In the classroom, Finn (a little fox) holds a snack box and looks worried. Alex talks to Finn with a kind smile and an open hand.',
      alt: { en: 'Alex helps Finn ask.', es: 'Alex ayuda a Finn a pedir ayuda.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'snack', pic: 'snack',
        en: ['At snack time, Alex got a yogurt cup.', 'Alex pulled and pulled. The lid would not open.'],
        es: ['A la hora de la merienda, a Alex le tocó un yogur.', 'Alex jaló y jaló. La tapa no se abría.'] },
      { id: 'mad', pic: 'mad',
        en: ['Alex’s face felt hot.', 'Alex felt mad. Alex wanted to throw the cup!'],
        es: ['A Alex se le calentó la cara.', 'Alex sentía enojo. ¡Alex quería tirar el yogur!'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex took a big breath. Then Alex walked to Ms. Bell.', '“Can you help me, please?”'],
        es: ['Alex respiró hondo. Luego Alex fue con la maestra Bell.', '“¿Me ayudas, por favor?”'] },
      { id: 'help', pic: 'help',
        en: ['Ms. Bell opened the lid. Pop!', '“Thank you for asking,” said Ms. Bell. “Asking for help is smart.”'],
        es: ['La maestra Bell abrió la tapa. ¡Pop!', '“Gracias por pedírmelo”, dijo la maestra Bell. “Pedir ayuda es muy inteligente.”'] },
      { id: 'shelf', pic: 'shelf',
        en: ['At home, Alex wanted the dinosaur puzzle.', 'But it was on the high shelf. Too high!'],
        es: ['En casa, Alex quería el rompecabezas de dinosaurio.', 'Pero estaba en el estante alto. ¡Muy alto!'] },
      { id: 'dad', pic: 'dad',
        en: ['Alex did not climb. Alex used words.', '“Dad, can you help me reach it, please?” Dad got the puzzle down.'],
        es: ['Alex no se trepó. Alex usó sus palabras.', '“Papá, ¿me ayudas a alcanzarlo, por favor?” Papá bajó el rompecabezas.'] },
      { id: 'puzzle', pic: 'puzzle',
        en: ['Alex and Dad did the puzzle together.', '“You asked for help,” said Dad. “Good job.”'],
        es: ['Alex y papá armaron el rompecabezas en equipo.', '“Pediste ayuda”, dijo papá. “¡Muy bien!”'] },
      { id: 'friend', pic: 'friend',
        en: ['The next day, Finn could not open a snack box.', '“You can ask for help!” said Alex. So Finn did.'],
        es: ['Al día siguiente, Finn no podía abrir su caja de merienda.', '“¡Puedes pedir ayuda!”, dijo Alex. Y Finn la pidió.'] },
    ],
    questions: [
      { kind: 'recall', after: 'snack', look: 'snack',
        q: { en: 'What could Alex not open?', es: '¿Qué no podía abrir Alex?' },
        choices: [
          { ok: true, icon: '🥛', en: 'A yogurt cup', es: 'Un yogur' },
          { icon: '🚪', en: 'A door', es: 'Una puerta' },
        ],
        hint: { en: 'Good try! Look at page {page:snack}.', es: '¡Buen intento! Mira la página {page:snack}.' },
        why: { en: 'Yes! The yogurt lid was stuck.', es: '¡Sí! La tapa del yogur no se abría.' } },
      { kind: 'feeling', after: 'mad', look: 'mad',
        q: { en: 'How did Alex feel when the lid would not open?', es: '¿Cómo se sintió Alex cuando la tapa no se abría?' },
        choices: [
          { icon: '😄', en: 'Happy', es: 'Feliz' },
          { ok: true, icon: '😠', en: 'Mad', es: 'Con enojo' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:mad}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:mad}.' },
        why: { en: 'Yes! When something is too hard, we can feel mad.', es: '¡Sí! Cuando algo es muy difícil, podemos sentir enojo.' } },
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'What did Alex say to Ms. Bell?', es: '¿Qué le dijo Alex a la maestra Bell?' },
        choices: [
          { ok: true, icon: '🙋', en: '“Can you help me, please?”', es: '“¿Me ayudas, por favor?”' },
          { icon: '😤', en: '“This is dumb!”', es: '“¡Esto es tonto!”' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Alex used kind words to ask.', es: '¡Sí! Alex usó palabras amables para pedir.' } },
      { kind: 'predict', after: 'shelf', reveal: 'dad',
        q: { en: 'The puzzle is too high. What do you think Alex will do?', es: 'El rompecabezas está muy alto. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🧗', en: 'Climb the shelf', es: 'Treparse al estante' },
          { clue: true, icon: '🙋', en: 'Ask Dad for help', es: 'Pedirle ayuda a papá' },
        ],
        clueWhy: { en: 'Good thinking! Climbing can be dangerous. Ask a grown-up.', es: '¡Bien pensado! Treparse puede ser peligroso. Pídele ayuda a un adulto.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'friend', look: 'friend',
        q: { en: 'What did Alex tell Finn?', es: '¿Qué le dijo Alex a Finn?' },
        choices: [
          { icon: '🙈', en: '“Just give up.”', es: '“Mejor ríndete.”' },
          { ok: true, icon: '💬', en: '“You can ask for help!”', es: '“¡Puedes pedir ayuda!”' },
        ],
        hint: { en: 'Good try! Look at page {page:friend}.', es: '¡Buen intento! Mira la página {page:friend}.' },
        why: { en: 'Yes! Alex helped Finn ask.', es: '¡Sí! Alex ayudó a Finn a pedir ayuda.' } },
    ],
    recap: [
      { kind: 'cause', look: 'help',
        q: { en: 'Why is asking for help a good idea?', es: '¿Por qué es buena idea pedir ayuda?' },
        choices: [
          { ok: true, icon: '🤝', en: 'Grown-ups can help when something is too hard', es: 'Los adultos pueden ayudar cuando algo es muy difícil' },
          { icon: '😴', en: 'So you never have to try', es: 'Para no tener que intentarlo nunca' },
        ],
        hint: { en: 'Good try! Look at what Ms. Bell said on page {page:help}.', es: '¡Buen intento! Mira lo que dijo la maestra Bell en la página {page:help}.' },
        why: { en: 'Yes! Asking for help is smart.', es: '¡Sí! Pedir ayuda es muy inteligente.' } },
      { kind: 'theme', look: 'ask',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🤐', en: 'Keep quiet when things are hard', es: 'Quedarse en silencio cuando algo es difícil' },
          { ok: true, icon: '🙋', en: 'When something is too hard, use words to ask for help', es: 'Cuando algo es muy difícil, usa tus palabras para pedir ayuda' },
        ],
        hint: { en: 'Good try! Think about what Alex said.', es: '¡Buen intento! Piensa en lo que dijo Alex.' },
        why: { en: 'Yes! Take a breath, then ask for help.', es: '¡Sí! Respira hondo, y luego pide ayuda.' } },
    ],
    learned: {
      en: ['When something is too hard, it is okay to feel mad.', 'Take a big breath.', 'Use words: “Can you help me, please?”', 'Don’t climb to reach high things. Ask a grown-up.', 'Asking for help is smart.'],
      es: ['Cuando algo es muy difícil, está bien sentir enojo.', 'Respira hondo.', 'Usa tus palabras: “¿Me ayudas, por favor?”', 'No te trepes para alcanzar cosas altas. Pídele ayuda a un adulto.', 'Pedir ayuda es muy inteligente.'],
    },
  };

  BOOK_STORIES['selfadvocacy-safety--can-you-help-me'] = {
    topic: 'selfadvocacy-safety',
    title: { en: 'Can You Help Me?', es: '¿Me ayudas?' },
    blurb: { en: 'A new story: a stuck yogurt lid and a puzzle up too high. Alex takes a breath and uses words to ask for help, then helps Finn ask too.', es: 'Un cuento nuevo: una tapa de yogur que no se abre y un rompecabezas muy alto. Alex respira hondo y usa sus palabras para pedir ayuda, y luego ayuda a Finn a pedirla también.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
