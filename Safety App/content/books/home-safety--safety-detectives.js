/* ==========================================================================
   Hero Stories: "Safety Detectives" — an ORIGINAL picture book for the
   Home Safety lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Little cousin Mia (3) is visiting tomorrow. Dad and Alex play "Safety
   Detectives": hunt the house for things that could hurt a little kid.
   Dad's rule: if you find something, don't touch it — tell me. Clue 1:
   medicine left on the kitchen table (looks like candy; only grown-ups give
   medicine) — Dad puts it up high. Clue 2: toy cars on the floor where
   people walk — Alex can fix that one and puts them away. Clue 3: the
   cabinet under the sink is open, with cleaning sprays — Dad puts on a
   child lock. Dad puts the Poison Control number on the fridge. Next day,
   Alex spots a pill on the floor near Mia and calls Dad right away
   instead of grabbing it; Dad picks it up.

   Guidance (AAP / Safe Kids Worldwide; Poison Control, poison.org): keep
   medicine and cleaners up high and locked; medicine is not candy; kids
   don't touch medicine or chemicals — tell a grown-up; pick up tripping
   hazards; if someone swallows something that is not food, tell a grown-up
   right away and call Poison Control (US: 1-800-222-1222).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/home-safety--safety-detectives/, painted from the Hero Movie
   world by videos/books/home-detective.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the kitchen, Alex (lavender-white bunny, yellow hoodie) holds up a big magnifying glass and grins. Dad (tall bunny in a straw hat and green vest) smiles beside Alex.',
      alt: { en: 'Alex and Dad are Safety Detectives.', es: 'Alex y papá son detectives de seguridad.' } },
    plan: { file: '01-plan.webp',
      shows: 'In the living room, Dad talks with an open hand. Alex listens, holding a magnifying glass.',
      alt: { en: 'Dad has an idea for a rainy day.', es: 'Papá tiene una idea para un día de lluvia.' } },
    rule: { file: '02-rule.webp',
      shows: 'Dad holds up one hand like a stop sign, smiling. Alex nods.',
      alt: { en: 'Dad says the detective rule.', es: 'Papá dice la regla de los detectives.' } },
    meds: { file: '03-meds.webp',
      shows: 'In the kitchen, an orange medicine bottle sits on the table. Alex looks at it through the magnifying glass, keeping both hands away from it.',
      alt: { en: 'Clue number one: medicine on the table.', es: 'Pista número uno: medicina en la mesa.' } },
    high: { file: '04-high.webp',
      shows: 'Dad lifts the medicine bottle up high, toward the top shelf. Alex watches.',
      alt: { en: 'Dad puts the medicine up high.', es: 'Papá pone la medicina en un lugar alto.' } },
    cars: { file: '05-cars.webp',
      shows: 'In the living room, Alex bends down and picks up little toy cars from the floor.',
      alt: { en: 'Alex picks up the toy cars.', es: 'Alex recoge los carritos de juguete.' } },
    sink: { file: '06-sink.webp',
      shows: 'In the kitchen, the cabinet under the sink is open. Spray bottles are inside. Alex stands back and points at it.',
      alt: { en: 'Clue number three: cleaners under the sink.', es: 'Pista número tres: productos de limpieza debajo del fregadero.' } },
    lock: { file: '07-lock.webp',
      shows: 'Dad crouches by the closed cabinet and snaps a child lock onto the doors. Alex watches, smiling.',
      alt: { en: 'Click! Dad puts a lock on the cabinet.', es: '¡Clic! Papá le pone un seguro al gabinete.' } },
    fridge: { file: '08-fridge.webp',
      shows: 'Dad puts a paper with a big phone number on the fridge. Alex looks up at it.',
      alt: { en: 'The Poison Control number goes on the fridge.', es: 'El número de Control de Envenenamientos va en el refrigerador.' } },
    badge: { file: '09-badge.webp',
      shows: 'Alex grins with a gold star badge on the yellow hoodie. Dad smiles with an open hand.',
      alt: { en: 'Alex gets a detective badge.', es: 'Alex recibe una insignia de detective.' } },
    visit: { file: '10-visit.webp',
      shows: 'The next day in the living room, Aunt Rita (a bunny in a red striped top) waves. Little cousin Mia (a small bunny in a green shirt) plays on the rug. Alex waves.',
      alt: { en: 'Aunt Rita and little Mia come to visit.', es: 'La tía Rita y la pequeña Mia vienen de visita.' } },
    pill: { file: '11-pill.webp',
      shows: 'Alex points at a small white pill on the floor near Mia and calls out, surprised. Dad hurries over.',
      alt: { en: 'Alex sees a pill on the floor near Mia.', es: 'Alex ve una pastilla en el piso cerca de Mia.' } },
    proud: { file: '12-proud.webp',
      shows: 'Dad holds the pill up high and smiles at Alex. Aunt Rita smiles. Mia giggles. Alex grins with the star badge.',
      alt: { en: 'Dad says Alex is a real Safety Detective.', es: 'Papá dice que Alex es detective de seguridad de verdad.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['It was a rainy Saturday.', 'Alex’s little cousin Mia was coming to visit tomorrow. Mia is three.', '“Let’s be Safety Detectives!” said Dad. “We will look for things that could hurt a little kid.”'],
        es: ['Era un sábado de lluvia.', 'Mia, la prima pequeña de Alex, venía de visita al día siguiente. Mia tiene tres años.', '“¡Seamos detectives de seguridad!”, dijo papá. “Vamos a buscar cosas que podrían lastimar a un niño pequeño”.'] },
      { id: 'rule', pic: 'rule',
        en: ['“Here is the detective rule,” said Dad.', '“If you find something that could hurt someone, don’t touch it. Tell me.”', 'Alex picked up a magnifying glass. The hunt was on!'],
        es: ['“Esta es la regla de los detectives”, dijo papá.', '“Si encuentras algo que podría lastimar a alguien, no lo toques. Avísame”.', 'Alex tomó una lupa. ¡Empezó la búsqueda!'] },
      { id: 'meds', pic: 'meds',
        en: ['In the kitchen, Alex found a bottle of medicine on the table.', 'Some medicine looks like candy, but it is not candy.', 'Alex did not touch it. “Dad! Clue number one!”'],
        es: ['En la cocina, Alex encontró un frasco de medicina en la mesa.', 'Algunas medicinas parecen dulces, pero no son dulces.', 'Alex no lo tocó. “¡Papá! ¡Pista número uno!”'] },
      { id: 'high', pic: 'high',
        en: ['Dad put the medicine on a high shelf, where little hands can’t reach.', '“Only a grown-up gives medicine,” said Dad.', '“Great detective work.”'],
        es: ['Papá puso la medicina en un estante alto, donde las manos pequeñas no alcanzan.', '“Solo un adulto da medicina”, dijo papá.', '“Muy buen trabajo de detective”.'] },
      { id: 'cars', pic: 'cars',
        en: ['Clue number two: toy cars on the floor, right where people walk.', 'Someone could trip and fall!', 'Toys are safe to touch, so Alex could fix this one. Alex put the cars in the toy box.'],
        es: ['Pista número dos: carritos de juguete en el piso, justo donde camina la gente.', '¡Alguien podría tropezar y caerse!', 'Los juguetes se pueden tocar, así que Alex podía arreglar esta. Alex guardó los carritos en la caja de juguetes.'] },
      { id: 'sink', pic: 'sink',
        en: ['Clue number three: the cabinet under the sink was open.', 'Inside were cleaning sprays.', 'Cleaners can make you very sick if you drink them or get them in your eyes. Alex stepped back and called Dad.'],
        es: ['Pista número tres: el gabinete debajo del fregadero estaba abierto.', 'Adentro había productos de limpieza en spray.', 'Los productos de limpieza te pueden enfermar mucho si los tomas o te caen en los ojos. Alex se alejó y llamó a papá.'] },
      { id: 'lock', pic: 'lock',
        en: ['Dad put a child lock on the cabinet doors.', 'Click! Now little hands can’t open it.', '“Another great clue,” said Dad.'],
        es: ['Papá le puso un seguro para niños a las puertas del gabinete.', '¡Clic! Ahora las manos pequeñas no lo pueden abrir.', '“Otra pista excelente”, dijo papá.'] },
      { id: 'fridge', pic: 'fridge',
        en: ['Then Dad put a phone number on the fridge. It was the number for Poison Control.', '“If someone swallows something that is not food, tell a grown-up right away,” said Dad.', '“The grown-up can call Poison Control for help.”'],
        es: ['Luego papá puso un número de teléfono en el refrigerador. Era el número de Control de Envenenamientos.', '“Si alguien se traga algo que no es comida, avísale a un adulto enseguida”, dijo papá.', '“El adulto puede llamar a Control de Envenenamientos para pedir ayuda”.'] },
      { id: 'badge', pic: 'badge',
        en: ['Dad gave Alex a gold star badge.', '“You found three clues today,” said Dad.', 'Alex felt proud.'],
        es: ['Papá le dio a Alex una insignia de estrella dorada.', '“Hoy encontraste tres pistas”, dijo papá.', 'Alex sintió orgullo.'] },
      { id: 'visit', pic: 'visit',
        en: ['The next day, Aunt Rita came with little Mia.', 'Mia played with blocks on the rug.', 'Alex wore the star badge.'],
        es: ['Al día siguiente, la tía Rita vino con la pequeña Mia.', 'Mia jugaba con bloques en la alfombra.', 'Alex llevaba puesta la insignia de estrella.'] },
      { id: 'pill', pic: 'pill',
        en: ['Then Alex saw something small and white on the floor near Mia. It was a pill!', 'Alex did not grab it. Alex called out right away:', '“Dad! There’s a pill on the floor near Mia!”'],
        es: ['Entonces Alex vio algo pequeño y blanco en el piso, cerca de Mia. ¡Era una pastilla!', 'Alex no la agarró. Alex avisó enseguida:', '“¡Papá! ¡Hay una pastilla en el piso cerca de Mia!”'] },
      { id: 'proud', pic: 'proud',
        en: ['Dad picked up the pill fast and put it away, up high.', '“Thank you, Alex,” said Aunt Rita. “Mia could have put that in her mouth.”', '“You are a real Safety Detective,” said Dad.'],
        es: ['Papá recogió la pastilla rápido y la guardó en un lugar alto.', '“Gracias, Alex”, dijo la tía Rita. “Mia se la podría haber metido en la boca”.', '“Hiciste un trabajo de detective de verdad”, dijo papá.'] },
    ],
    questions: [
      { kind: 'cause', after: 'plan', look: 'plan',
        q: { en: 'Why did Dad and Alex look for things that could hurt a little kid?', es: '¿Por qué papá y Alex buscaron cosas que podrían lastimar a un niño pequeño?' },
        choices: [
          { ok: true, icon: '👧', en: 'Little cousin Mia was coming to visit', es: 'La prima pequeña Mia venía de visita' },
          { icon: '🎂', en: 'It was Alex’s birthday', es: 'Era el cumpleaños de Alex' },
          { icon: '🧹', en: 'They were moving to a new house', es: 'Se iban a mudar a otra casa' },
        ],
        hint: { en: 'Good try! Look at page {page:plan}.', es: '¡Buen intento! Mira la página {page:plan}.' },
        why: { en: 'Yes! Mia is three, so they made the house safe for her.', es: '¡Sí! Mia tiene tres años, así que hicieron la casa segura para ella.' } },
      { kind: 'recall', after: 'rule', look: 'rule',
        q: { en: 'What was the detective rule?', es: '¿Cuál era la regla de los detectives?' },
        choices: [
          { icon: '🏃', en: 'Pick it up and throw it away', es: 'Recogerlo y tirarlo a la basura' },
          { ok: true, icon: '✋', en: 'Don’t touch it. Tell Dad.', es: 'No tocarlo. Avisarle a papá.' },
          { icon: '🙈', en: 'Hide it so nobody finds it', es: 'Esconderlo para que nadie lo encuentre' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:rule}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:rule}.' },
        why: { en: 'Yes! Don’t touch it. Tell a grown-up.', es: '¡Sí! No lo toques. Avísale a un adulto.' } },
      { kind: 'cause', after: 'high', look: 'meds',
        q: { en: 'Why is it not safe for kids to take medicine by themselves?', es: '¿Por qué no es seguro que los niños tomen medicina solos?' },
        choices: [
          { icon: '🍬', en: 'Medicine tastes bad', es: 'La medicina sabe feo' },
          { icon: '💸', en: 'Medicine costs money', es: 'La medicina cuesta dinero' },
          { ok: true, icon: '💊', en: 'Medicine is not candy. Only a grown-up gives medicine.', es: 'La medicina no es un dulce. Solo un adulto da medicina.' },
        ],
        hint: { en: 'Good try! Look at pages {page:meds} and {page:high}.', es: '¡Buen intento! Mira las páginas {page:meds} y {page:high}.' },
        why: { en: 'Yes! Some medicine looks like candy, but only a grown-up gives medicine.', es: '¡Sí! Algunas medicinas parecen dulces, pero solo un adulto da medicina.' },
        then: {
          q: { en: 'Where did Dad put the medicine?', es: '¿Dónde puso papá la medicina?' },
          choices: [
            { ok: true, icon: '⬆️', en: 'On a high shelf', es: 'En un estante alto' },
            { icon: '🛋️', en: 'On the couch', es: 'En el sofá' },
            { icon: '🎒', en: 'In Alex’s backpack', es: 'En la mochila de Alex' },
          ],
          hint: { en: 'Look at page {page:high}.', es: 'Mira la página {page:high}.' },
          why: { en: 'Right! Up high, where little hands can’t reach.', es: '¡Correcto! En un lugar alto, donde las manos pequeñas no alcanzan.' } } },
      { kind: 'predict', after: 'cars', reveal: 'sink',
        q: { en: 'The cabinet under the sink is open, with cleaning sprays inside. What do you think Alex will do?', es: 'El gabinete debajo del fregadero está abierto y tiene productos de limpieza. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🧴', en: 'Spray the cleaner to see how it smells', es: 'Echar el spray para ver cómo huele' },
          { clue: true, icon: '🗣️', en: 'Step back and call Dad', es: 'Alejarse y llamar a papá' },
          { icon: '📦', en: 'Put the sprays in the toy box', es: 'Poner los sprays en la caja de juguetes' },
        ],
        clueWhy: { en: 'Good thinking! That’s the detective rule.', es: '¡Bien pensado! Esa es la regla de los detectives.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'fridge', look: 'fridge',
        q: { en: 'What is Poison Control?', es: '¿Qué es Control de Envenenamientos?' },
        choices: [
          { ok: true, icon: '☎️', en: 'A phone number a grown-up can call if someone swallows something that is not food', es: 'Un número al que un adulto puede llamar si alguien se traga algo que no es comida' },
          { icon: '🎮', en: 'A video game', es: 'Un videojuego' },
          { icon: '🧽', en: 'A kind of cleaning spray', es: 'Un tipo de producto de limpieza' },
        ],
        hint: { en: 'Good try! Look at page {page:fridge}.', es: '¡Buen intento! Mira la página {page:fridge}.' },
        why: { en: 'Yes! Poison Control helps when someone swallows something that is not food.', es: '¡Sí! Control de Envenenamientos ayuda cuando alguien se traga algo que no es comida.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'pill',
        q: { en: 'Alex saw a pill on the floor near Mia. What did Alex do?', es: 'Alex vio una pastilla en el piso cerca de Mia. ¿Qué hizo Alex?' },
        choices: [
          { icon: '✋', en: 'Grabbed the pill', es: 'Agarró la pastilla' },
          { icon: '🤐', en: 'Did nothing', es: 'No hizo nada' },
          { ok: true, icon: '🗣️', en: 'Called Dad right away', es: 'Llamó a papá enseguida' },
        ],
        hint: { en: 'Good try! Look at page {page:pill}.', es: '¡Buen intento! Mira la página {page:pill}.' },
        why: { en: 'Yes! Alex followed the detective rule: don’t touch it, tell a grown-up.', es: '¡Sí! Alex siguió la regla de los detectives: no lo toques, avísale a un adulto.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🔍', en: 'If you find something that could hurt someone, don’t touch it. Tell a grown-up.', es: 'Si encuentras algo que podría lastimar a alguien, no lo toques. Avísale a un adulto.' },
          { icon: '🍬', en: 'Medicine is a kind of candy', es: 'La medicina es un tipo de dulce' },
          { icon: '🙈', en: 'Little kids should clean up by themselves', es: 'Los niños pequeños deben limpiar solos' },
        ],
        hint: { en: 'Good try! Think about the whole story.', es: '¡Buen intento! Piensa en todo el cuento.' },
        why: { en: 'Yes! Safety Detectives tell a grown-up.', es: '¡Sí! Los detectives de seguridad le avisan a un adulto.' } },
    ],
    learned: {
      en: ['If you find something that could hurt someone, don’t touch it. Tell a grown-up.', 'Medicine is not candy. Only a grown-up gives medicine.', 'Cleaners and medicine go up high or behind a lock.', 'Pick up toys so nobody trips.', 'If someone swallows something that is not food, tell a grown-up right away. (In the U.S., Poison Control is 1-800-222-1222.)'],
      es: ['Si encuentras algo que podría lastimar a alguien, no lo toques. Avísale a un adulto.', 'La medicina no es un dulce. Solo un adulto da medicina.', 'Los productos de limpieza y las medicinas van en un lugar alto o con seguro.', 'Recoge los juguetes para que nadie se tropiece.', 'Si alguien se traga algo que no es comida, avísale a un adulto enseguida. (En EE. UU., Control de Envenenamientos es el 1-800-222-1222).'],
    },
  };

  BOOK_STORIES['home-safety--safety-detectives'] = {
    topic: 'home-safety',
    title: { en: 'Safety Detectives', es: 'Detectives de seguridad' },
    blurb: { en: 'A new story: Alex and Dad hunt for clues to make the house safe for little cousin Mia.', es: 'Un cuento nuevo: Alex y papá buscan pistas para que la casa sea segura para la pequeña Mia.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
