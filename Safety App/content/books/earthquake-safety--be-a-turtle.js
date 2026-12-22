/* ==========================================================================
   Hero Stories: "Be a Turtle!" — an ORIGINAL picture book for the
   Earthquake Safety lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Mom teaches the Turtle Game in the kitchen: Drop (get down low), Cover
   (crawl under the table, your "shell", arm over head and neck), Hold on
   (hold a table leg; if it moves, move with it). No table? Get down low
   by an inside wall, away from windows, and cover head and neck. The next
   day the floor really shakes while Alex is coloring on the kitchen floor;
   a cup falls. Alex remembers Tremor Titan's Turtle Game and does Drop,
   Cover, Hold On; Mom gets low too. Alex waits until Mom says it's safe,
   and doesn't touch the broken cup.

   Guidance (Ready.gov / Great ShakeOut "Drop, Cover, and Hold On"; FEMA
   earthquake safety for kids): drop where you are, cover head and neck
   (under a sturdy table if one is close), hold on until the shaking stops;
   no table: get low by an interior wall away from windows; don't run
   outside during shaking; stay put until a grown-up says it is safe;
   don't touch broken glass.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/earthquake-safety--be-a-turtle/, painted from the Hero Movie
   world by videos/books/quake-turtle.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the kitchen, Alex (lavender-white bunny, yellow hoodie) crouches under a wooden table, holding a table leg with one hand, one arm over the head, grinning. Tremor Titan, a green turtle superhero in a yellow hard hat and an orange cape, stands under the table too.',
      alt: { en: 'Alex plays the Turtle Game under the table.', es: 'Alex juega al juego de la tortuga debajo de la mesa.' } },
    game: { file: '01-game.webp',
      shows: 'In the kitchen, Mom (bunny in a teal dress) talks with an open hand. Alex stands by the table and listens, smiling.',
      alt: { en: 'Mom tells Alex about the Turtle Game.', es: 'Mamá le cuenta a Alex del juego de la tortuga.' } },
    drop: { file: '02-drop.webp',
      shows: 'Alex crouches down low on the floor next to the table, grinning. Mom laughs and holds out an open hand.',
      alt: { en: 'Drop! Alex gets down low.', es: '¡Agáchate! Alex se pone bien abajo.' } },
    cover: { file: '03-cover.webp',
      shows: 'Alex crouches under the table with one arm over the head and one hand near the floor. Mom stands nearby, smiling.',
      alt: { en: 'Cover! Alex crawls under the table.', es: '¡Cúbrete! Alex se mete debajo de la mesa.' } },
    hold: { file: '04-hold.webp',
      shows: 'Under the table, Alex holds a table leg with one hand and has the other arm over the head, grinning. Mom laughs.',
      alt: { en: 'Hold on! Alex holds a table leg.', es: '¡Sujétate! Alex se agarra de una pata de la mesa.' } },
    wall: { file: '05-wall.webp',
      shows: 'In the living room, Alex crouches low by the wall with one arm over the head. Mom stands by the couch and holds out an open hand.',
      alt: { en: 'No table? Get low by a wall inside.', es: '¿No hay mesa? Agáchate junto a una pared de adentro.' } },
    color: { file: '06-color.webp',
      shows: 'In the kitchen, Alex crouches on the floor next to a drawing and two crayons, smiling. Mom stands by the sink.',
      alt: { en: 'Alex colors on the kitchen floor.', es: 'Alex colorea en el piso de la cocina.' } },
    shake: { file: '07-shake.webp',
      shows: 'Wobble lines show the jars on the shelf and the table shaking. A blue cup falls from the counter. Alex and Mom look surprised.',
      alt: { en: 'The floor shakes!', es: '¡El piso se mueve!' } },
    under: { file: '08-under.webp',
      shows: 'Alex crouches under the table, holding a table leg, with one arm over the head. A thought bubble shows Tremor Titan, the turtle hero. The jars on the shelf still shake.',
      alt: { en: 'Alex remembers the Turtle Game.', es: 'Alex se acuerda del juego de la tortuga.' } },
    mom: { file: '09-mom.webp',
      shows: 'Alex holds on under the table. Mom crouches low next to the table with one arm over her head and talks to Alex.',
      alt: { en: 'Mom gets down low too.', es: 'Mamá también se agacha.' } },
    wait: { file: '10-wait.webp',
      shows: 'Alex is still under the table, holding a table leg and looking up at Mom. Mom stands next to the table and holds out an open hand.',
      alt: { en: 'Alex waits until Mom says it is safe.', es: 'Alex espera hasta que mamá dice que es seguro.' } },
    glass: { file: '11-glass.webp',
      shows: 'Pieces of a broken blue cup lie on the kitchen floor. Mom points down at them. Alex stands back and looks.',
      alt: { en: 'Don’t touch the broken cup.', es: 'No toques la taza rota.' } },
    hug: { file: '12-hug.webp',
      shows: 'Alex and Mom hug next to the kitchen table, laughing.',
      alt: { en: 'Mom hugs Alex.', es: 'Mamá abraza a Alex.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'game', pic: 'game',
        en: ['“Let’s play the Turtle Game!” said Mom.', '“Sometimes the ground shakes. That is called an earthquake.', 'The Turtle Game helps us stay safe.”'],
        es: ['“¡Juguemos al juego de la tortuga!”, dijo mamá.', '“A veces el suelo se mueve. Eso se llama terremoto.', 'El juego de la tortuga nos ayuda a cuidarnos”.'] },
      { id: 'drop', pic: 'drop',
        en: ['“Step one: Drop!” said Mom.', '“Get down low, like a turtle.”', 'Alex got down low on the floor.'],
        es: ['“Paso uno: ¡Agáchate!”, dijo mamá.', '“Ponte bien abajo, como una tortuga”.', 'Alex se agachó en el piso.'] },
      { id: 'cover', pic: 'cover',
        en: ['“Step two: Cover!”', '“Crawl under the table. The table is your shell.', 'Put your arm over your head and neck.”'],
        es: ['“Paso dos: ¡Cúbrete!”.', '“Métete debajo de la mesa. La mesa es tu caparazón.', 'Pon tu brazo sobre tu cabeza y tu cuello”.'] },
      { id: 'hold', pic: 'hold',
        en: ['“Step three: Hold on!”', '“Hold a table leg. If the table moves, move with it.”', 'Alex held on tight. “I’m a turtle!”'],
        es: ['“Paso tres: ¡Sujétate!”.', '“Agárrate de una pata de la mesa. Si la mesa se mueve, muévete con ella”.', 'Alex se agarró fuerte. “¡Soy una tortuga!”'] },
      { id: 'wall', pic: 'wall',
        en: ['“What if there is no table?” asked Alex.', '“Get down low by a wall inside, away from windows,” said Mom.', '“Put your arm over your head and neck.”'],
        es: ['“¿Y si no hay una mesa?”, preguntó Alex.', '“Agáchate junto a una pared de adentro, lejos de las ventanas”, dijo mamá.', '“Pon tu brazo sobre tu cabeza y tu cuello”.'] },
      { id: 'color', pic: 'color',
        en: ['The next day, Alex was coloring on the kitchen floor.', 'Mom was at the sink.'],
        es: ['Al día siguiente, Alex estaba coloreando en el piso de la cocina.', 'Mamá estaba en el fregadero.'] },
      { id: 'shake', pic: 'shake',
        en: ['Then the floor began to shake!', 'The jars rattled. A cup fell off the counter. Crash!'],
        es: ['¡De repente, el piso empezó a moverse!', 'Los frascos hacían ruido. Una taza se cayó del mostrador. ¡Crac!'] },
      { id: 'under', pic: 'under',
        en: ['Alex remembered the Turtle Game.', 'Drop! Cover! Hold on!', 'Alex crawled under the table and held a table leg.'],
        es: ['Alex se acordó del juego de la tortuga.', '¡Agáchate! ¡Cúbrete! ¡Sujétate!', 'Alex se metió debajo de la mesa y se agarró de una pata.'] },
      { id: 'mom', pic: 'mom',
        en: ['Mom got down low next to the table and covered her head.', '“Good job, Alex! Keep holding on!”'],
        es: ['Mamá se agachó junto a la mesa y se cubrió la cabeza.', '“¡Muy bien, Alex! ¡Sigue agarrándote!”'] },
      { id: 'wait', pic: 'wait',
        en: ['Soon the shaking stopped.', 'Alex stayed under the table and waited.', 'Then Mom said, “It’s safe now. You can come out.”'],
        es: ['Pronto el piso dejó de moverse.', 'Alex se quedó debajo de la mesa y esperó.', 'Luego mamá dijo: “Ya no hay peligro. Puedes salir”.'] },
      { id: 'glass', pic: 'glass',
        en: ['“Look, the cup broke,” said Mom.', '“Don’t touch the pieces. They are sharp.', 'I will clean them up.”'],
        es: ['“Mira, la taza se rompió”, dijo mamá.', '“No toques los pedazos. Cortan.', 'Yo los voy a limpiar”.'] },
      { id: 'hug', pic: 'hug',
        en: ['Mom gave Alex a big hug.', '“You did the Turtle Game for real!”', 'Drop! Cover! Hold on!'],
        es: ['Mamá le dio un gran abrazo a Alex.', '“¡Hiciste el juego de la tortuga de verdad!”', '¡Agáchate! ¡Cúbrete! ¡Sujétate!'] },
    ],
    questions: [
      { kind: 'recall', after: 'drop', look: 'drop',
        q: { en: 'What is step one of the Turtle Game?', es: '¿Cuál es el paso uno del juego de la tortuga?' },
        choices: [
          { ok: true, icon: '⬇️', en: 'Drop down low', es: 'Agacharte bien abajo' },
          { icon: '⬆️', en: 'Jump up high', es: 'Saltar bien alto' },
        ],
        hint: { en: 'Good try! Look at page {page:drop}.', es: '¡Buen intento! Mira la página {page:drop}.' },
        why: { en: 'Yes! First, drop down low.', es: '¡Sí! Primero, agáchate bien abajo.' } },
      { kind: 'recall', after: 'hold', look: 'hold',
        q: { en: 'What does Alex hold on to?', es: '¿De qué se agarra Alex?' },
        choices: [
          { icon: '🪟', en: 'A window', es: 'De una ventana' },
          { ok: true, icon: '🪑', en: 'A table leg', es: 'De una pata de la mesa' },
        ],
        hint: { en: 'Good try! Look at page {page:hold}.', es: '¡Buen intento! Mira la página {page:hold}.' },
        why: { en: 'Yes! Hold a table leg. If the table moves, move with it.', es: '¡Sí! Agárrate de una pata de la mesa. Si la mesa se mueve, muévete con ella.' } },
      { kind: 'recall', after: 'wall', look: 'wall',
        q: { en: 'If there is no table, where should you go?', es: 'Si no hay mesa, ¿adónde debes ir?' },
        choices: [
          { ok: true, icon: '🧱', en: 'Down low by a wall inside', es: 'Bien abajo, junto a una pared de adentro' },
          { icon: '🪟', en: 'Next to a window', es: 'Al lado de una ventana' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:wall}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:wall}.' },
        why: { en: 'Yes! Get down low by a wall inside, away from windows.', es: '¡Sí! Agáchate junto a una pared de adentro, lejos de las ventanas.' } },
      { kind: 'predict', after: 'shake', reveal: 'under',
        q: { en: 'The floor is shaking! What do you think Alex will do?', es: '¡El piso se mueve! ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🐢', en: 'Do the Turtle Game', es: 'Hacer el juego de la tortuga' },
          { icon: '🏃', en: 'Run outside', es: 'Salir corriendo' },
        ],
        clueWhy: { en: 'Good thinking! Alex practiced the Turtle Game.', es: '¡Bien pensado! Alex practicó el juego de la tortuga.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'cause', after: 'wait', look: 'wait',
        q: { en: 'Why did Alex stay under the table?', es: '¿Por qué Alex se quedó debajo de la mesa?' },
        choices: [
          { icon: '😴', en: 'To take a nap', es: 'Para tomar una siesta' },
          { ok: true, icon: '👩', en: 'To wait until Mom said it was safe', es: 'Para esperar hasta que mamá dijera que no había peligro' },
        ],
        hint: { en: 'Good try! Look at page {page:wait}.', es: '¡Buen intento! Mira la página {page:wait}.' },
        why: { en: 'Yes! Alex waited until Mom said, “It’s safe now.”', es: '¡Sí! Alex esperó hasta que mamá dijo: “Ya no hay peligro”.' } },
    ],
    recap: [
      { kind: 'feeling', look: 'hug',
        q: { en: 'How did Mom feel at the end?', es: '¿Qué sintió mamá al final?' },
        choices: [
          { ok: true, icon: '😊', en: 'Proud', es: 'Orgullo' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at what Mom said.', es: '¡Buen intento! Mira lo que dijo mamá.' },
        why: { en: 'Yes! Mom gave Alex a big hug.', es: '¡Sí! Mamá le dio un gran abrazo a Alex.' } },
      { kind: 'theme', look: 'hug',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🐢', en: 'When the ground shakes: drop, cover, and hold on', es: 'Cuando el suelo se mueve: agáchate, cúbrete y sujétate' },
          { icon: '🏃', en: 'When the ground shakes, run as fast as you can', es: 'Cuando el suelo se mueve, corre lo más rápido que puedas' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! Drop, cover, and hold on.', es: '¡Sí! Agáchate, cúbrete y sujétate.' } },
    ],
    learned: {
      en: ['When the ground shakes: drop, cover, and hold on.', 'Get under a strong table and hold a table leg.', 'No table? Get down low by a wall inside, away from windows, and cover your head and neck.', 'Stay put until a grown-up says it is safe.', 'Don’t touch broken things. A grown-up will clean them up.'],
      es: ['Cuando el suelo se mueve: agáchate, cúbrete y sujétate.', 'Métete debajo de una mesa fuerte y agárrate de una pata.', '¿No hay mesa? Agáchate junto a una pared de adentro, lejos de las ventanas, y cúbrete la cabeza y el cuello.', 'Quédate en tu lugar hasta que un adulto diga que no hay peligro.', 'No toques las cosas rotas. Un adulto las va a limpiar.'],
    },
  };

  BOOK_STORIES['earthquake-safety--be-a-turtle'] = {
    topic: 'earthquake-safety',
    title: { en: 'Be a Turtle!', es: '¡Sé una tortuga!' },
    blurb: { en: 'A new story: Alex learns the Turtle Game: drop, cover, and hold on.', es: 'Un cuento nuevo: Alex aprende el juego de la tortuga: agáchate, cúbrete y sujétate.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
