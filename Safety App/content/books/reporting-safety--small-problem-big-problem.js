/* ==========================================================================
   Hero Stories: "Small Problem, Big Problem" — an ORIGINAL picture book for
   the Tattling vs. Telling (reporting) lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex and little cousin Mia build a block tower in the living room. Mia
   grabs Alex's red block: a SMALL problem, so Alex uses words ("My turn,
   please"), and Mia gives it back. Later, Mia bumps a glass of water off
   the low table and it breaks on the floor: a BIG problem. Alex says
   "Stop, Mia! Don't touch!", keeps Mia back, and calls Mom. Mom sweeps up
   the glass and thanks Alex. Mom explains: small problems, try your words
   first; big problems (someone could get hurt), get a grown-up right away.
   They play a sorting game with pictures, and the story ends back at the
   tower.

   Guidance (common early-childhood social-skills teaching: "small problem /
   big problem" scales; tell a grown-up right away about anything that
   could hurt someone; never touch broken glass).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/reporting-safety--small-problem-big-problem/, painted from the
   Hero Movie world by videos/books/rep-small-big.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) and little cousin Mia (a small bunny) smile beside a tall block tower. Mom stands behind them.',
      alt: { en: 'Alex and Mia with a block tower.', es: 'Alex y Mia con una torre de bloques.' } },
    build: { file: '01-build.webp',
      shows: 'Alex and Mia build a block tower on the rug. Mia is much smaller than Alex.',
      alt: { en: 'Alex and Mia build a tower.', es: 'Alex y Mia construyen una torre.' } },
    grab: { file: '02-grab.webp',
      shows: 'Mia holds a red block and grins. Alex looks surprised and reaches out an open hand.',
      alt: { en: 'Mia takes Alex’s red block.', es: 'Mia agarra el bloque rojo de Alex.' } },
    words: { file: '03-words.webp',
      shows: 'Alex talks kindly to Mia with an open hand. Mia holds the red block out to Alex.',
      alt: { en: 'Alex uses words, and Mia gives it back.', es: 'Alex usa palabras, y Mia se lo devuelve.' } },
    crash: { file: '04-crash.webp',
      shows: 'A glass has fallen off the low table and broken into pieces on the floor, with a puddle of water. Mia looks surprised. Alex looks up, startled.',
      alt: { en: 'A glass breaks on the floor.', es: 'Un vaso se rompe en el piso.' } },
    stop: { file: '05-stop.webp',
      shows: 'Alex holds up an open hand toward Mia, who stops. The broken glass is on the floor between them.',
      alt: { en: 'Alex says, “Stop! Don’t touch!”', es: 'Alex dice: “¡Alto! ¡No lo toques!”' } },
    call: { file: '06-call.webp',
      shows: 'Alex calls out loudly toward the doorway. Mom hurries in.',
      alt: { en: 'Alex calls Mom.', es: 'Alex llama a mamá.' } },
    sweep: { file: '07-sweep.webp',
      shows: 'Mom sweeps the broken glass into a dustpan with a broom. Alex holds Mia’s hand a few steps away.',
      alt: { en: 'Mom sweeps up the glass.', es: 'Mamá barre los vidrios.' } },
    thanks: { file: '08-thanks.webp',
      shows: 'Mom crouches and smiles at Alex. Mia hugs a toy.',
      alt: { en: 'Mom thanks Alex.', es: 'Mamá le da las gracias a Alex.' } },
    rule: { file: '09-rule.webp',
      shows: 'Mom holds up two cards: a small one with a block and a big one with a broken glass and a red mark.',
      alt: { en: 'Small problem, big problem.', es: 'Problema chico, problema grande.' } },
    game: { file: '10-game.webp',
      shows: 'Alex points at a picture card Mom holds up: a spilled glass of milk. Mia laughs.',
      alt: { en: 'Alex plays the sorting game.', es: 'Alex juega a clasificar problemas.' } },
    tower: { file: '11-tower.webp',
      shows: 'Alex and Mia finish an even taller block tower and laugh. Mom smiles nearby.',
      alt: { en: 'The tower is finished.', es: 'La torre está terminada.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'build', pic: 'build',
        en: ['Alex and little cousin Mia built a tower.', 'Block, block, block. Up, up, up!'],
        es: ['Alex y su prima Mia construían una torre.', 'Bloque, bloque, bloque. ¡Más alto, más alto!'] },
      { id: 'grab', pic: 'grab',
        en: ['Mia grabbed Alex’s red block.', '“Hey!” said Alex. “That’s mine!”'],
        es: ['Mia agarró el bloque rojo de Alex.', '“¡Oye!”, dijo Alex. “¡Ese es mío!”'] },
      { id: 'words', pic: 'words',
        en: ['This was a small problem. Alex took a breath and used words.', '“Mia, I’m using that block. You can have the blue one.” Mia gave the red block back.'],
        es: ['Este era un problema chico. Alex respiró hondo y usó palabras.', '“Mia, estoy usando ese bloque. Tú puedes usar el azul.” Mia le devolvió el bloque rojo.'] },
      { id: 'crash', pic: 'crash',
        en: ['Then Mia bumped the little table. CRASH!', 'A glass fell down and broke into sharp pieces.'],
        es: ['Luego Mia chocó con la mesita. ¡PUM!', 'Un vaso se cayó y se rompió en pedazos filosos.'] },
      { id: 'stop', pic: 'stop',
        en: ['Mia reached for the shiny pieces.', '“Stop, Mia! Don’t touch!” said Alex. “Glass can cut you.”'],
        es: ['Mia quiso agarrar los pedazos brillantes.', '“¡Alto, Mia! ¡No lo toques!”, dijo Alex. “El vidrio te puede cortar.”'] },
      { id: 'call', pic: 'call',
        en: ['This was a big problem. Someone could get hurt.', '“MOM!” called Alex. “Broken glass! Come quick!”'],
        es: ['Este era un problema grande. Alguien se podía lastimar.', '“¡MAMÁ!”, llamó Alex. “¡Vidrio roto! ¡Ven rápido!”'] },
      { id: 'sweep', pic: 'sweep',
        en: ['Mom came right away with a broom.', 'Alex held Mia’s hand and stayed back while Mom swept it all up.'],
        es: ['Mamá vino enseguida con una escoba.', 'Alex tomó a Mia de la mano y se quedó atrás mientras mamá barría todo.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['“Thank you for calling me,” said Mom. “And thank you for keeping Mia safe.”', 'Alex felt proud.'],
        es: ['“Gracias por llamarme”, dijo mamá. “Y gracias por cuidar a Mia.”', 'Alex sintió orgullo.'] },
      { id: 'rule', pic: 'rule',
        en: ['“For a small problem, try your words first,” said Mom.', '“For a big problem, when someone could get hurt, get a grown-up right away.”'],
        es: ['“Para un problema chico, primero intenta usar tus palabras”, dijo mamá.', '“Para un problema grande, cuando alguien se puede lastimar, busca a un adulto enseguida.”'] },
      { id: 'game', pic: 'game',
        en: ['Mom made it a game. She held up a picture of spilled milk.', '“Small problem!” said Alex. “We can wipe it up.”'],
        es: ['Mamá lo hizo un juego. Levantó un dibujo de leche derramada.', '“¡Problema chico!”, dijo Alex. “Lo podemos limpiar.”'] },
      { id: 'tower', pic: 'tower',
        en: ['Then Alex and Mia built the tallest tower ever.', 'And this time, the blocks were the only thing that fell down!'],
        es: ['Después, Alex y Mia construyeron la torre más alta de todas.', '¡Y esta vez, lo único que se cayó fueron los bloques!'] },
    ],
    questions: [
      { kind: 'recall', after: 'words', look: 'words',
        q: { en: 'Mia took Alex’s block. What did Alex do?', es: 'Mia agarró el bloque de Alex. ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'Used kind words', es: 'Usó palabras amables' },
          { icon: '😠', en: 'Grabbed it back hard', es: 'Se lo quitó con fuerza' },
        ],
        hint: { en: 'Good try! Look at page {page:words}.', es: '¡Buen intento! Mira la página {page:words}.' },
        why: { en: 'Yes! A small problem can often be fixed with words.', es: '¡Sí! Un problema chico muchas veces se arregla con palabras.' } },
      { kind: 'predict', after: 'crash', reveal: 'stop',
        q: { en: 'The glass broke. What do you think Alex will do?', es: 'El vaso se rompió. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '✋', en: 'Pick up the pieces', es: 'Recoger los pedazos' },
          { clue: true, icon: '🛑', en: 'Tell Mia not to touch it', es: 'Decirle a Mia que no lo toque' },
        ],
        clueWhy: { en: 'Good thinking! Broken glass can cut.', es: '¡Bien pensado! El vidrio roto puede cortar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'call', look: 'call',
        q: { en: 'Why was the broken glass a big problem?', es: '¿Por qué el vaso roto era un problema grande?' },
        choices: [
          { icon: '🧱', en: 'It knocked down the tower', es: 'Tumbó la torre' },
          { ok: true, icon: '🩹', en: 'Someone could get hurt', es: 'Alguien se podía lastimar' },
        ],
        hint: { en: 'Good try! Look at page {page:call}.', es: '¡Buen intento! Mira la página {page:call}.' },
        why: { en: 'Yes! When someone could get hurt, get a grown-up right away.', es: '¡Sí! Cuando alguien se puede lastimar, busca a un adulto enseguida.' } },
      { kind: 'recall', after: 'sweep', look: 'sweep',
        q: { en: 'What did Alex do while Mom swept up the glass?', es: '¿Qué hizo Alex mientras mamá barría los vidrios?' },
        choices: [
          { ok: true, icon: '🤝', en: 'Held Mia’s hand and stayed back', es: 'Tomó a Mia de la mano y se quedó atrás' },
          { icon: '🏃', en: 'Ran through the glass', es: 'Corrió por encima de los vidrios' },
        ],
        hint: { en: 'Good try! Look at page {page:sweep}.', es: '¡Buen intento! Mira la página {page:sweep}.' },
        why: { en: 'Yes! Alex kept Mia safe until Mom was done.', es: '¡Sí! Alex cuidó a Mia hasta que mamá terminó.' } },
      { kind: 'feeling', after: 'thanks', look: 'thanks',
        q: { en: 'How did Alex feel when Mom said thank you?', es: '¿Qué sintió Alex cuando mamá le dio las gracias?' },
        choices: [
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
          { ok: true, icon: '😊', en: 'Proud', es: 'Orgullo' },
        ],
        hint: { en: 'Good try! Look at page {page:thanks}.', es: '¡Buen intento! Mira la página {page:thanks}.' },
        why: { en: 'Yes! Getting help fast is something to be proud of.', es: '¡Sí! Buscar ayuda rápido es algo de lo que puedes sentir orgullo.' } },
    ],
    recap: [
      { kind: 'vocab', look: 'game',
        q: { en: 'Spilled milk: small problem or big problem?', es: 'Leche derramada: ¿problema chico o grande?' },
        choices: [
          { ok: true, icon: '🥛', en: 'Small problem. We can wipe it up.', es: 'Problema chico. Lo podemos limpiar.' },
          { icon: '🚨', en: 'Big problem. Call for help!', es: 'Problema grande. ¡Pide ayuda!' },
        ],
        hint: { en: 'Good try! Look at page {page:game}.', es: '¡Buen intento! Mira la página {page:game}.' },
        why: { en: 'Yes! Nobody can get hurt by spilled milk.', es: '¡Sí! La leche derramada no lastima a nadie.' } },
      { kind: 'theme', look: 'rule',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙈', en: 'Never tell a grown-up anything', es: 'Nunca le cuentes nada a un adulto' },
          { ok: true, icon: '⚖️', en: 'Small problem: use words. Big problem: get a grown-up.', es: 'Problema chico: usa palabras. Problema grande: busca a un adulto.' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:rule}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:rule}.' },
        why: { en: 'Yes! Knowing the difference helps everyone stay safe.', es: '¡Sí! Saber la diferencia ayuda a que todos estén a salvo.' } },
    ],
    learned: {
      en: ['A small problem is something you can often fix with words, like a toy being taken.', 'A big problem is when someone could get hurt.', 'For a big problem, get a grown-up right away.', 'Never touch broken glass. Keep others back too.', 'Getting help is a smart, brave thing to do.'],
      es: ['Un problema chico es algo que muchas veces puedes arreglar con palabras, como cuando alguien te quita un juguete.', 'Un problema grande es cuando alguien se puede lastimar.', 'Para un problema grande, busca a un adulto enseguida.', 'Nunca toques vidrio roto. Mantén a los demás lejos también.', 'Pedir ayuda es algo inteligente y valiente.'],
    },
  };

  BOOK_STORIES['reporting-safety--small-problem-big-problem'] = {
    topic: 'reporting-safety',
    title: { en: 'Small Problem, Big Problem', es: 'Problema chico, problema grande' },
    blurb: { en: 'A new story: Alex uses words for a small problem and gets Mom right away for a big one.', es: 'Un cuento nuevo: Alex usa palabras para un problema chico y busca a mamá enseguida para uno grande.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
