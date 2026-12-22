/* ==========================================================================
   Hero Stories: "Who's at the Door?" — an ORIGINAL picture book for the
   Home Safety lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex is doing a puzzle; Mom is in the back yard. Ding-dong! Alex peeks
   out the window: a grown-up Alex doesn't know, holding a big box. Alex
   remembers the rule (kids don't open the door; get a grown-up), doesn't
   open it or talk through it, and gets Mom. Mom answers: it's a delivery
   worker with a package. Mom praises Alex. Later the bell rings again and
   it looks like Grandma; Alex still gets Mom first. It is Grandma, who
   says "Good job getting Mom first."

   Guidance (AAP / Safe Kids Worldwide home safety; NCMEC KidSmartz):
   young children should never open the door; they get a grown-up, even
   when they think they know who it is.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/home-safety--whos-at-the-door/, painted from the Hero Movie
   world by videos/books/home-door.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the front porch, Mom (a bunny in a teal dress) stands at the open door. Alex (lavender-white bunny, yellow hoodie) stands close behind Mom and waves.',
      alt: { en: 'Alex stands behind Mom at the front door.', es: 'Alex está detrás de mamá en la puerta de la casa.' } },
    puzzle: { file: '01-puzzle.webp',
      shows: 'In the living room, Alex kneels on the rug next to colorful puzzle pieces, smiling.',
      alt: { en: 'Alex does a puzzle.', es: 'Alex arma un rompecabezas.' } },
    ding: { file: '02-ding.webp',
      shows: 'Alex looks up, surprised, ears up. Little music notes float in the air from the doorbell.',
      alt: { en: 'Ding-dong! The doorbell rings.', es: '¡Din-don! Suena el timbre.' } },
    peek: { file: '03-peek.webp',
      shows: 'Outside on the front porch, a delivery worker Alex does not know stands at the closed door holding a big box.',
      alt: { en: 'A grown-up Alex doesn’t know is at the door.', es: 'Una persona adulta que Alex no conoce está en la puerta.' } },
    think: { file: '04-think.webp',
      shows: 'Alex stands in the living room, thinking. A thought bubble shows Mom.',
      alt: { en: 'Alex remembers the rule.', es: 'Alex recuerda la regla.' } },
    go: { file: '05-go.webp',
      shows: 'Alex walks quickly across the living room, away from the front door.',
      alt: { en: 'Alex goes to get Mom.', es: 'Alex va a buscar a mamá.' } },
    tell: { file: '06-tell.webp',
      shows: 'In the kitchen, Alex points back toward the front of the house and talks. Mom listens.',
      alt: { en: 'Alex tells Mom someone is at the door.', es: 'Alex le dice a mamá que alguien está en la puerta.' } },
    answer: { file: '07-answer.webp',
      shows: 'On the front porch, Mom stands at the open door and talks to the delivery worker. Alex stays close behind Mom.',
      alt: { en: 'Mom answers the door. Alex stays behind Mom.', es: 'Mamá abre la puerta. Alex se queda detrás de mamá.' } },
    box: { file: '08-box.webp',
      shows: 'Mom holds the big box and smiles. The delivery worker waves goodbye.',
      alt: { en: 'Mom gets the package.', es: 'Mamá recibe el paquete.' } },
    proud: { file: '09-proud.webp',
      shows: 'In the living room, Mom talks to Alex with an open hand, smiling. Alex grins. The box sits on the floor.',
      alt: { en: 'Mom tells Alex, “You did it just right.”', es: 'Mamá le dice a Alex: “Lo hiciste muy bien”.' } },
    again: { file: '10-again.webp',
      shows: 'Alex looks up again, thinking. A thought bubble shows Grandma (a bunny with glasses).',
      alt: { en: 'The bell rings again. It looks like Grandma!', es: 'El timbre suena otra vez. ¡Parece la abuela!' } },
    still: { file: '11-still.webp',
      shows: 'Alex talks to Mom in the living room, pointing toward the door. Mom smiles.',
      alt: { en: 'Alex still gets Mom first.', es: 'Alex igual busca primero a mamá.' } },
    grandma: { file: '12-grandma.webp',
      shows: 'On the front porch, Grandma stands at the open door, smiling. Mom smiles. Alex waves happily from beside Mom.',
      alt: { en: 'It is Grandma!', es: '¡Es la abuela!' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'puzzle', pic: 'puzzle',
        en: ['Alex was doing a puzzle in the living room.', 'Mom was outside in the back yard, watering the plants.'],
        es: ['Alex armaba un rompecabezas en la sala.', 'Mamá estaba afuera en el patio de atrás, regando las plantas.'] },
      { id: 'ding', pic: 'ding',
        en: ['Ding-dong!', 'The doorbell rang.'],
        es: ['¡Din-don!', 'Sonó el timbre.'] },
      { id: 'peek', pic: 'peek',
        en: ['Alex peeked out the window.', 'A grown-up Alex did not know was at the door.', 'The grown-up had a big box.'],
        es: ['Alex se asomó por la ventana.', 'Una persona adulta que Alex no conocía estaba en la puerta.', 'Tenía una caja grande.'] },
      { id: 'think', pic: 'think',
        en: ['Alex wanted to see the box!', 'But Alex remembered the rule:', 'Kids don’t open the door. Get a grown-up.'],
        es: ['¡Alex quería ver la caja!', 'Pero Alex recordó la regla:', 'Los niños no abren la puerta. Busca a un adulto.'] },
      { id: 'go', pic: 'go',
        en: ['Alex did not open the door.', 'Alex did not talk through the door.', 'Alex went to get Mom.'],
        es: ['Alex no abrió la puerta.', 'Alex no habló a través de la puerta.', 'Alex fue a buscar a mamá.'] },
      { id: 'tell', pic: 'tell',
        en: ['“Mom! Someone is at the door!”', '“Thank you for getting me,” said Mom.'],
        es: ['“¡Mamá! ¡Alguien está en la puerta!”', '“Gracias por venir a buscarme”, dijo mamá.'] },
      { id: 'answer', pic: 'answer',
        en: ['Mom went to the door.', 'Alex stayed close behind Mom.'],
        es: ['Mamá fue a la puerta.', 'Alex se quedó cerquita, detrás de mamá.'] },
      { id: 'box', pic: 'box',
        en: ['It was a delivery worker with a package for the family.', '“Thank you!” said Mom.'],
        es: ['Era una persona que reparte paquetes, con un paquete para la familia.', '“¡Gracias!”, dijo mamá.'] },
      { id: 'proud', pic: 'proud',
        en: ['Mom smiled at Alex.', '“You did it just right.', 'You did not open the door, and you came to get me.”'],
        es: ['Mamá le sonrió a Alex.', '“Lo hiciste muy bien.', 'No abriste la puerta, y viniste a buscarme”.'] },
      { id: 'again', pic: 'again',
        en: ['Later, ding-dong! The doorbell rang again.', 'Alex peeked out the window.', 'It looked like Grandma!'],
        es: ['Más tarde, ¡din-don! El timbre sonó otra vez.', 'Alex se asomó por la ventana.', '¡Parecía la abuela!'] },
      { id: 'still', pic: 'still',
        en: ['Alex still did not open the door.', 'Alex went to get Mom.', '“I think it is Grandma!”'],
        es: ['Alex igual no abrió la puerta.', 'Alex fue a buscar a mamá.', '“¡Creo que es la abuela!”'] },
      { id: 'grandma', pic: 'grandma',
        en: ['Mom opened the door. It was Grandma!', '“Good job getting Mom first,” said Grandma.', 'Alex gave Grandma a big wave.'],
        es: ['Mamá abrió la puerta. ¡Era la abuela!', '“Muy bien, primero buscaste a mamá”, dijo la abuela.', 'Alex saludó a la abuela con la mano.'] },
    ],
    questions: [
      { kind: 'recall', after: 'peek', look: 'peek',
        q: { en: 'Who was at the door?', es: '¿Quién estaba en la puerta?' },
        choices: [
          { ok: true, icon: '📦', en: 'A grown-up Alex did not know', es: 'Una persona adulta que Alex no conocía' },
          { icon: '👵', en: 'Grandma', es: 'La abuela' },
        ],
        hint: { en: 'Good try! Look at page {page:peek}.', es: '¡Buen intento! Mira la página {page:peek}.' },
        why: { en: 'Yes! Alex did not know the grown-up with the box.', es: '¡Sí! Alex no conocía a la persona de la caja.' } },
      { kind: 'predict', after: 'peek', reveal: 'go',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '👩', en: 'Go get Mom', es: 'Ir a buscar a mamá' },
          { icon: '🚪', en: 'Open the door', es: 'Abrir la puerta' },
        ],
        clueWhy: { en: 'Good thinking! Kids get a grown-up.', es: '¡Bien pensado! Los niños buscan a un adulto.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'cause', after: 'think', look: 'think',
        q: { en: 'Why didn’t Alex open the door?', es: '¿Por qué Alex no abrió la puerta?' },
        choices: [
          { ok: true, icon: '📏', en: 'The rule: kids don’t open the door', es: 'La regla: los niños no abren la puerta' },
          { icon: '🔒', en: 'The door was stuck', es: 'La puerta estaba atorada' },
        ],
        hint: { en: 'Good try! Look at the rule on page {page:think}.', es: '¡Buen intento! Mira la regla en la página {page:think}.' },
        why: { en: 'Yes! Kids get a grown-up instead.', es: '¡Sí! Los niños buscan a un adulto.' } },
      { kind: 'recall', after: 'box', look: 'box',
        q: { en: 'What did the delivery worker bring?', es: '¿Qué trajo la persona que reparte paquetes?' },
        choices: [
          { ok: true, icon: '📦', en: 'A package', es: 'Un paquete' },
          { icon: '🍕', en: 'A pizza', es: 'Una pizza' },
        ],
        hint: { en: 'Good try! Look at page {page:box}.', es: '¡Buen intento! Mira la página {page:box}.' },
        why: { en: 'Yes! It was a package for the family.', es: '¡Sí! Era un paquete para la familia.' } },
      { kind: 'feeling', after: 'proud', look: 'proud',
        q: { en: 'How did Mom feel about what Alex did?', es: '¿Qué sintió mamá por lo que hizo Alex?' },
        choices: [
          { ok: true, icon: '😊', en: 'Proud', es: 'Orgullo' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at what Mom said.', es: '¡Buen intento! Mira lo que dijo mamá.' },
        why: { en: 'Yes! Mom said, “You did it just right.”', es: '¡Sí! Mamá dijo: “Lo hiciste muy bien”.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'still',
        q: { en: 'It looked like Grandma. What did Alex do?', es: 'Parecía la abuela. ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '👩', en: 'Alex still went to get Mom', es: 'Alex igual fue a buscar a mamá' },
          { icon: '🚪', en: 'Alex opened the door', es: 'Alex abrió la puerta' },
        ],
        hint: { en: 'Good try! Look at page {page:still}.', es: '¡Buen intento! Mira la página {page:still}.' },
        why: { en: 'Yes! Even when you think you know who it is, get a grown-up.', es: '¡Sí! Aunque creas que sabes quién es, busca a un adulto.' } },
      { kind: 'theme', look: 'grandma',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🚪', en: 'When the doorbell rings, don’t open it. Get a grown-up.', es: 'Cuando suena el timbre, no abras. Busca a un adulto.' },
          { icon: '🏃', en: 'Open the door fast', es: 'Abre la puerta rápido' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! A grown-up answers the door.', es: '¡Sí! Un adulto abre la puerta.' } },
    ],
    learned: {
      en: ['When the doorbell rings, kids don’t open the door.', 'Don’t talk through the door, either.', 'Go get a grown-up right away.', 'Stay close behind your grown-up.', 'Even if you think you know who it is, get a grown-up first.'],
      es: ['Cuando suena el timbre, los niños no abren la puerta.', 'Tampoco hables a través de la puerta.', 'Ve a buscar a un adulto enseguida.', 'Quédate cerquita, detrás de tu adulto.', 'Aunque creas que sabes quién es, primero busca a un adulto.'],
    },
  };

  BOOK_STORIES['home-safety--whos-at-the-door'] = {
    topic: 'home-safety',
    title: { en: 'Who’s at the Door?', es: '¿Quién está en la puerta?' },
    blurb: { en: 'A new story: ding-dong! Alex knows just what to do when the doorbell rings.', es: 'Un cuento nuevo: ¡din-don! Alex sabe qué hacer cuando suena el timbre.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
