/* ==========================================================================
   Hero Stories: "The Hard Homework" — an ORIGINAL picture book for the
   Finding My Calm lesson (not the Hero Movie or lesson story).
   The 2nd–3rd grade story (band 1) of the lesson's three original stories.

   Dad gives Alex a "stuck plan": breathe, move your body, get water, then
   ask for help. Math problem 4 (52 − 17) is hard; Alex erases so hard the
   paper rips. Alex notices body clues (tight shoulders, hot face, wanting
   to crumple the paper), stops, breathes, does ten big jumps, drinks water,
   then asks Dad, who shows trading a ten for ten ones. Alex solves it and
   hangs the plan on the wall.

   Guidance (CASEL social-emotional learning; Zones of Regulation-style
   body clues and toolboxes; AAP on frustration tolerance): name the
   feeling (frustration); notice early body signals; take a break before
   the feeling gets too big; movement and water help the body reset; then
   problem-solve and ask for help; keep a visual plan where you can see it.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/selfregulation-safety--hard-homework/, painted from the Hero
   Movie world by videos/books/selfreg-break.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the kitchen, Alex (lavender-white bunny, yellow hoodie) jumps high with both arms up, laughing. Dad (tall bunny in a straw hat) cheers with a raised fist. On the wall, a card shows four icons numbered 1 to 4: breath lines, an up-and-down arrow, a water drop, and a question mark.',
      alt: { en: 'Alex jumps in the kitchen while Dad cheers.', es: 'Alex salta en la cocina mientras papá le echa porras.' } },
    start: { file: '01-start.webp',
      shows: 'Alex stands at a low kitchen table with a worksheet and a pencil. Dad talks to Alex, palm up.',
      alt: { en: 'Dad gives Alex a tip.', es: 'Papá le da un consejo a Alex.' } },
    stuck: { file: '02-stuck.webp',
      shows: 'Alex frowns at the worksheet, cheeks red. A close-up shows the paper: problems 1 to 3 have green checks; problem 4, 52 − 17, is in red with an eraser smudge and a rip in the paper.',
      alt: { en: 'Problem 4 is hard. The paper rips.', es: 'El problema 4 está difícil. El papel se rompe.' } },
    signs: { file: '03-signs.webp',
      shows: 'Alex has angry eyebrows, red cheeks and red hot lines rising from the head, and holds the paper, about to crumple it.',
      alt: { en: 'Alex wants to crumple the paper.', es: 'Alex quiere hacer bolita el papel.' } },
    stop: { file: '04-stop.webp',
      shows: 'Alex has put the pencil down on the table, eyes closed, one hand on the chest, breathing slowly.',
      alt: { en: 'Alex puts the pencil down and breathes.', es: 'Alex deja el lápiz y respira.' } },
    move: { file: '05-move.webp',
      shows: 'Away from the table, Alex jumps high with both arms up, grinning. Little lines under the feet show the jump.',
      alt: { en: 'Alex does big jumps.', es: 'Alex da saltos grandes.' } },
    water: { file: '06-water.webp',
      shows: 'By the kitchen sink, Alex drinks from a glass of water, eyes closed.',
      alt: { en: 'Alex drinks some water.', es: 'Alex toma agua.' } },
    ask: { file: '07-ask.webp',
      shows: 'Back at the table, Alex turns to Dad and asks with an open hand. Dad listens.',
      alt: { en: 'Alex asks Dad for help.', es: 'Alex le pide ayuda a papá.' } },
    help: { file: '08-help.webp',
      shows: 'Dad points at the worksheet on the table. Alex thinks, hand at the chin. A close-up shows 52 − 17 = ? and 5 blue tens sticks and 2 yellow ones.',
      alt: { en: 'Dad shows Alex tens and ones.', es: 'Papá le muestra a Alex decenas y unidades.' } },
    try: { file: '09-try.webp',
      shows: 'Alex writes with the pencil and grins. The close-up shows all four problems with green checks; problem 4 now says 52 − 17 = 35.',
      alt: { en: 'Alex solves problem 4.', es: 'Alex resuelve el problema 4.' } },
    done: { file: '10-done.webp',
      shows: 'Alex proudly holds the finished worksheet up high. Dad cheers with a raised fist.',
      alt: { en: 'Alex holds up the finished homework.', es: 'Alex muestra la tarea terminada.' } },
    plan: { file: '11-plan.webp',
      shows: 'Alex points at the plan card on the wall: 1 breath lines, 2 an up-and-down arrow, 3 a water drop, 4 a question mark. Dad grins.',
      alt: { en: 'Alex points at the stuck plan on the wall.', es: 'Alex señala el plan en la pared.' } },
  };

  /* ---------------- 2nd–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'start', pic: 'start',
        en: ['After school, Alex got out the math homework at the kitchen table.', 'Dad had a tip. “If you get stuck, use your stuck plan: breathe, move your body, get a drink of water, and then ask for help.”', '“I won’t get stuck,” said Alex. “Math is easy.”'],
        es: ['Después de la escuela, Alex sacó la tarea de matemáticas en la mesa de la cocina.', 'Papá le dio un consejo. “Si te atoras, usa tu plan: respira, mueve el cuerpo, toma agua y luego pide ayuda.”', '“No me voy a atorar”, dijo Alex. “Las matemáticas son fáciles.”'] },
      { id: 'stuck', pic: 'stuck',
        en: ['Problems 1, 2 and 3 were easy. Then came number 4: 52 minus 17.', 'Alex tried and erased. Tried and erased.', 'Alex erased so hard that the paper ripped!'],
        es: ['Los problemas 1, 2 y 3 fueron fáciles. Luego llegó el número 4: 52 menos 17.', 'Alex intentaba y borraba. Intentaba y borraba.', '¡Alex borró tan fuerte que el papel se rompió!'] },
      { id: 'signs', pic: 'signs',
        en: ['Alex’s shoulders went up tight. Alex’s face got hot.', 'Alex wanted to crumple the paper into a ball and throw it.', 'Those were body clues. They meant: frustration is getting big.'],
        es: ['Los hombros de Alex se pusieron tensos. Su cara se calentó.', 'Alex quería hacer bolita el papel y aventarlo.', 'Esas eran pistas del cuerpo. Querían decir: la frustración está creciendo.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex noticed the clues and remembered Dad’s tip.', 'Alex put the pencil down and took three slow breaths.', '“I’m stuck,” Alex said. “I need a break.”'],
        es: ['Alex notó las pistas y se acordó del consejo de papá.', 'Alex dejó el lápiz y respiró despacio tres veces.', '“Me atoré”, dijo Alex. “Necesito un descanso.”'] },
      { id: 'move', pic: 'move',
        en: ['Alex stepped away from the table.', 'Alex did ten big jumps, then stretched up tall.', 'With every jump, Alex’s shoulders felt looser.'],
        es: ['Alex se alejó de la mesa.', 'Alex dio diez saltos grandes y luego se estiró bien alto.', 'Con cada salto, los hombros de Alex se sentían más sueltos.'] },
      { id: 'water', pic: 'water',
        en: ['Next, Alex got a glass of cool water.', 'Sip. Sip. Sip.', 'Alex’s face didn’t feel hot anymore.'],
        es: ['Luego, Alex se sirvió un vaso de agua fresca.', 'Un trago. Otro trago. Otro más.', 'La cara de Alex ya no se sentía caliente.'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex went back to the table. Number 4 was still hard.', 'But now Alex felt calm enough for the last step.', '“Dad, can you help me with number 4?”'],
        es: ['Alex volvió a la mesa. El número 4 seguía difícil.', 'Pero ahora Alex sentía suficiente calma para el último paso.', '“Papá, ¿me ayudas con el número 4?”'] },
      { id: 'help', pic: 'help',
        en: ['“Sure,” said Dad. “Let’s show 52 as 5 tens and 2 ones.”', '“You can’t take 7 ones from 2 ones. So trade one ten for ten ones.”', 'Alex thought hard. “Oh! Now I have 4 tens and 12 ones!”'],
        es: ['“Claro”, dijo papá. “Vamos a mostrar 52 como 5 decenas y 2 unidades.”', '“No puedes quitar 7 unidades de 2 unidades. Así que cambia una decena por diez unidades.”', 'Alex lo pensó bien. “¡Ah! ¡Ahora tengo 4 decenas y 12 unidades!”'] },
      { id: 'try', pic: 'try',
        en: ['Alex did the rest. 12 take away 7 is 5. 4 tens take away 1 ten is 3 tens.', '52 minus 17 is 35!', 'Alex wrote it down and grinned.'],
        es: ['Alex hizo lo demás. 12 menos 7 es 5. 4 decenas menos 1 decena son 3 decenas.', '¡52 menos 17 es 35!', 'Alex lo escribió y sonrió.'] },
      { id: 'done', pic: 'done',
        en: ['All four problems were done!', '“You got stuck, and you didn’t give up,” said Dad. “You used your plan.”', 'Alex held up the paper, proud.'],
        es: ['¡Alex terminó los cuatro problemas!', '“Te atoraste y no te rendiste”, dijo papá. “Usaste tu plan.”', 'Alex levantó el papel con orgullo.'] },
      { id: 'plan', pic: 'plan',
        en: ['Alex drew the stuck plan on a card and hung it on the wall.', '1. Breathe. 2. Move. 3. Water. 4. Ask for help.', '“Now I’ll remember it next time,” said Alex.'],
        es: ['Alex dibujó el plan en una tarjeta y la colgó en la pared.', '1. Respirar. 2. Moverse. 3. Agua. 4. Pedir ayuda.', '“Así me voy a acordar la próxima vez”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'recall', after: 'start', look: 'start',
        q: { en: 'What was Dad’s tip for when you get stuck?', es: '¿Cuál fue el consejo de papá para cuando te atoras?' },
        choices: [
          { ok: true, icon: '📝', en: 'Breathe, move your body, get water, then ask for help', es: 'Respirar, mover el cuerpo, tomar agua y luego pedir ayuda' },
          { icon: '⏭️', en: 'Skip the hard problems', es: 'Saltarse los problemas difíciles' },
          { icon: '⚡', en: 'Work faster', es: 'Trabajar más rápido' },
        ],
        hint: { en: 'Good try! Look at page {page:start}.', es: '¡Buen intento! Mira la página {page:start}.' },
        why: { en: 'Yes! That’s the stuck plan: breathe, move, water, ask.', es: '¡Sí! Ese es el plan: respirar, moverse, agua y pedir ayuda.' } },
      { kind: 'feeling', after: 'stuck', look: 'stuck',
        q: { en: 'How did Alex feel when the paper ripped?', es: '¿Qué sintió Alex cuando se rompió el papel?' },
        choices: [
          { ok: true, icon: '😤', en: 'Frustrated', es: 'Frustración' },
          { icon: '🥱', en: 'Bored', es: 'Aburrimiento' },
          { icon: '🏅', en: 'Proud', es: 'Orgullo' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt frustrated. Frustration can happen when something is hard.', es: '¡Sí! Alex sintió frustración. La frustración puede aparecer cuando algo es difícil.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '😠', en: 'Alex’s eyebrows are pulled down and the cheeks are red', es: 'Alex tiene las cejas hacia abajo y las mejillas rojas' },
            { icon: '😂', en: 'Alex is laughing', es: 'Alex se está riendo' },
            { icon: '😴', en: 'Alex is asleep', es: 'Alex está durmiendo' },
          ],
          hint: { en: 'Look at page {page:stuck}.', es: 'Mira la página {page:stuck}.' },
          why: { en: 'Yes! Pulled-down eyebrows and red cheeks are clues for frustration.', es: '¡Sí! Las cejas hacia abajo y las mejillas rojas son pistas de frustración.' } } },
      { kind: 'vocab', after: 'signs', look: 'signs',
        q: { en: 'What are “body clues”?', es: '¿Qué son las “pistas del cuerpo”?' },
        choices: [
          { ok: true, icon: '🫀', en: 'Signals from your body that show a feeling is growing', es: 'Señales de tu cuerpo que muestran que un sentimiento está creciendo' },
          { icon: '🔍', en: 'Hints in a mystery book', es: 'Pistas en un libro de misterio' },
          { icon: '🙈', en: 'Places to hide', es: 'Lugares para esconderse' },
        ],
        hint: { en: 'Good try! Look at page {page:signs}.', es: '¡Buen intento! Mira la página {page:signs}.' },
        why: { en: 'Yes! Tight shoulders and a hot face were Alex’s body clues.', es: '¡Sí! Los hombros tensos y la cara caliente eran las pistas del cuerpo de Alex.' } },
      { kind: 'predict', after: 'stop', reveal: 'move',
        q: { en: 'Alex needs a break. What kind of break do you think Alex will take?', es: 'Alex necesita un descanso. ¿Qué tipo de descanso crees que tomará?' },
        choices: [
          { clue: true, icon: '🤸', en: 'Move the body, like Dad said', es: 'Mover el cuerpo, como dijo papá' },
          { icon: '📺', en: 'Watch TV for the rest of the day', es: 'Ver la tele el resto del día' },
          { icon: '🛏️', en: 'Go to bed', es: 'Irse a dormir' },
        ],
        clueWhy: { en: 'Good thinking! Dad’s tip said: move your body.', es: '¡Bien pensado! El consejo de papá decía: mueve el cuerpo.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'cause', after: 'help', look: 'ask',
        q: { en: 'Why did Dad help Alex with number 4?', es: '¿Por qué papá ayudó a Alex con el número 4?' },
        choices: [
          { ok: true, icon: '🙋', en: 'Alex asked for help', es: 'Alex le pidió ayuda' },
          { icon: '📄', en: 'Dad saw the paper rip', es: 'Papá vio que se rompió el papel' },
          { icon: '⏰', en: 'It was time for dinner', es: 'Ya era hora de cenar' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Asking for help is a strong thing to do.', es: '¡Sí! Pedir ayuda es algo muy valiente.' } },
      { kind: 'infer', after: 'try', look: 'try',
        q: { en: 'Why could Alex solve number 4 this time?', es: '¿Por qué Alex pudo resolver el número 4 esta vez?' },
        choices: [
          { ok: true, icon: '🧠', en: 'Alex was calm, and Dad showed a new way to think about it', es: 'Alex tenía calma, y papá le mostró una nueva forma de pensarlo' },
          { icon: '🔄', en: 'The problem changed to an easy one', es: 'El problema cambió a uno fácil' },
          { icon: '🎲', en: 'Alex just guessed', es: 'Alex solo adivinó' },
        ],
        hint: { en: 'Good try! Think about what happened on pages {page:water} and {page:help}.', es: '¡Buen intento! Piensa en lo que pasó en las páginas {page:water} y {page:help}.' },
        why: { en: 'Yes! A calm brain plus help made the hard problem possible.', es: '¡Sí! Un cerebro con calma, más un poco de ayuda, hicieron posible el problema difícil.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'water',
        q: { en: 'What did Alex do right after the ten big jumps?', es: '¿Qué hizo Alex justo después de los diez saltos grandes?' },
        choices: [
          { ok: true, icon: '🥛', en: 'Drank a glass of water', es: 'Tomó un vaso de agua' },
          { icon: '🙋', en: 'Asked Dad for help', es: 'Le pidió ayuda a papá' },
          { icon: '📄', en: 'Ripped the paper', es: 'Rompió el papel' },
        ],
        hint: { en: 'Good try! Look at page {page:water}.', es: '¡Buen intento! Mira la página {page:water}.' },
        why: { en: 'Yes! Move, then water, then ask for help.', es: '¡Sí! Moverse, luego agua y luego pedir ayuda.' } },
      { kind: 'theme', look: 'plan',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🧘', en: 'When you feel frustrated, take a break to calm down, then ask for help', es: 'Cuando sientas frustración, toma un descanso para calmarte y luego pide ayuda' },
          { icon: '➗', en: 'Math is too hard', es: 'Las matemáticas son demasiado difíciles' },
          { icon: '🚫', en: 'Never take breaks', es: 'Nunca tomes descansos' },
        ],
        hint: { en: 'Good try! Look at the plan on page {page:plan}.', es: '¡Buen intento! Mira el plan en la página {page:plan}.' },
        why: { en: 'Yes! Calm down first, then solve the problem.', es: '¡Sí! Primero cálmate y luego resuelve el problema.' } },
    ],
    learned: {
      en: ['Frustration is a feeling that can grow when something is hard.', 'Notice your body clues, like tight shoulders or a hot face.', 'Stop before the feeling gets too big.', 'Take a break: breathe, move your body, get a drink of water.', 'When you feel calm, ask for help.', 'Make a stuck plan and keep it where you can see it.'],
      es: ['La frustración es un sentimiento que puede crecer cuando algo es difícil.', 'Fíjate en las pistas de tu cuerpo, como los hombros tensos o la cara caliente.', 'Detente antes de que el sentimiento crezca demasiado.', 'Toma un descanso: respira, mueve el cuerpo, toma agua.', 'Cuando sientas calma, pide ayuda.', 'Haz un plan para cuando te atores y ponlo donde lo puedas ver.'],
    },
  };

  BOOK_STORIES['selfregulation-safety--hard-homework'] = {
    topic: 'selfregulation-safety',
    title: { en: 'The Hard Homework', es: 'La tarea difícil' },
    blurb: { en: 'A new story: one tricky math problem, a ripped paper, and a stuck plan that helps Alex calm down and keep going.', es: 'Un cuento nuevo: un problema de matemáticas difícil, un papel roto y un plan que ayuda a Alex a calmarse y seguir adelante.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
