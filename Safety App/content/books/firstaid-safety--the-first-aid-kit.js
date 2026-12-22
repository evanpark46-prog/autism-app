/* ==========================================================================
   Hero Stories: "Where's the First Aid Kit?" — an ORIGINAL picture book for
   the First Aid lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex plays doctor with Bun-Bun (a toy bunny). Mom shows the real first
   aid kit (white box, red cross) on the low shelf by the front door and
   what's inside; the rule: if someone gets hurt, tell a grown-up right
   away; you can help by bringing the kit; only grown-ups give medicine.
   Alex trips on the porch step and scrapes a knee, takes a big breath and
   tells Mom; Mom washes it with clean water and puts on a bandage. Later
   Dad gets a small cut making a sandwich and asks Alex to bring the kit;
   Alex knows where it is and brings it.

   Guidance (AAP / HealthyChildren.org first aid for kids; American Red
   Cross): young children tell a grown-up when someone is hurt; know where
   the first aid kit is; small scrapes are washed with clean water and
   covered; medicine only from a grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/firstaid-safety--the-first-aid-kit/, painted from the Hero
   Movie world by videos/books/aid-kit.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) holds up a white first aid kit with a red cross and grins. A toy bunny sits on the rug.',
      alt: { en: 'Alex holds the first aid kit.', es: 'Alex sostiene el botiquín.' } },
    play: { file: '01-play.webp',
      shows: 'Alex kneels on the rug next to a toy bunny, pretending to be a doctor, smiling.',
      alt: { en: 'Alex plays doctor with Bun-Bun.', es: 'Alex juega al doctor con Conejito.' } },
    kit: { file: '02-kit.webp',
      shows: 'By the front door, Mom points to a white box with a red cross on a low shelf. Alex looks.',
      alt: { en: 'Mom shows Alex the first aid kit.', es: 'Mamá le muestra el botiquín a Alex.' } },
    inside: { file: '03-inside.webp',
      shows: 'The first aid kit is open on the rug: bandages, a roll of gauze, a pair of gloves and a cold pack.',
      alt: { en: 'What is inside the kit.', es: 'Lo que hay adentro del botiquín.' } },
    rule: { file: '04-rule.webp',
      shows: 'Mom talks to Alex with an open hand. Alex listens with a serious face.',
      alt: { en: 'Mom tells Alex the rule.', es: 'Mamá le dice la regla a Alex.' } },
    practice: { file: '05-practice.webp',
      shows: 'Alex puts a bandage on the toy bunny’s arm, smiling.',
      alt: { en: 'Alex puts a pretend bandage on Bun-Bun.', es: 'Alex le pone una curita de juguete a Conejito.' } },
    trip: { file: '06-trip.webp',
      shows: 'On the front porch, Alex crouches low and holds one knee, with a sad face.',
      alt: { en: 'Alex trips and scrapes a knee.', es: 'Alex se tropieza y se raspa la rodilla.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex talks to Mom with a sad face, pointing to the knee. Mom bends close and listens.',
      alt: { en: 'Alex tells Mom, “I got hurt.”', es: 'Alex le dice a mamá: “Me lastimé”.' } },
    clean: { file: '08-clean.webp',
      shows: 'In the kitchen, Mom stands next to Alex and smiles. A bandage is on Alex’s knee.',
      alt: { en: 'Mom cleans the scrape and puts on a bandage.', es: 'Mamá limpia el raspón y le pone una curita.' } },
    ouch: { file: '09-ouch.webp',
      shows: 'Later, in the kitchen, Dad (tall bunny in a straw hat and green vest) holds up one finger with a surprised face. Bread is on the table.',
      alt: { en: 'Ouch! Dad gets a small cut.', es: '¡Ay! Papá se hace una cortadita.' } },
    bring: { file: '10-bring.webp',
      shows: 'Alex walks quickly, carrying the first aid kit with both hands.',
      alt: { en: 'Alex brings the first aid kit.', es: 'Alex trae el botiquín.' } },
    fixed: { file: '11-fixed.webp',
      shows: 'Dad has a bandage on his finger and smiles at Alex. Alex grins.',
      alt: { en: 'Dad says, “Thank you, helper!”', es: 'Papá dice: “¡Gracias, ayudante!”' } },
    hug: { file: '12-hug.webp',
      shows: 'In the living room, Alex hugs the toy bunny, smiling.',
      alt: { en: 'Alex knows how to help.', es: 'Alex sabe cómo ayudar.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'play', pic: 'play',
        en: ['Alex was playing doctor with Bun-Bun, a toy bunny.', '“Bun-Bun has an owie!” said Alex.'],
        es: ['Alex jugaba al doctor con Conejito, su conejo de peluche.', '“¡Conejito tiene una herida!”, dijo Alex.'] },
      { id: 'kit', pic: 'kit',
        en: ['“Do you want to see a real first aid kit?” asked Mom.', 'It was a white box with a red cross.', 'It lived on the low shelf by the front door.'],
        es: ['“¿Quieres ver un botiquín de verdad?”, preguntó mamá.', 'Era una caja blanca con una cruz roja.', 'Estaba en el estante bajo, junto a la puerta de la casa.'] },
      { id: 'inside', pic: 'inside',
        en: ['Inside were bandages, a roll of gauze, gloves and a cold pack.', '“Grown-ups use these to help when someone gets hurt,” said Mom.'],
        es: ['Adentro había curitas, un rollo de gasa, guantes y una compresa fría.', '“Los adultos usan esto para ayudar cuando alguien se lastima”, dijo mamá.'] },
      { id: 'rule', pic: 'rule',
        en: ['“Here is the rule,” said Mom.', '“If someone gets hurt, tell a grown-up right away.', 'You can help by bringing the kit. Only grown-ups give medicine.”'],
        es: ['“Esta es la regla”, dijo mamá.', '“Si alguien se lastima, avísale a un adulto enseguida.', 'Puedes ayudar trayendo el botiquín. Solo los adultos dan medicina”.'] },
      { id: 'practice', pic: 'practice',
        en: ['Alex put a pretend bandage on Bun-Bun.', '“All better!” said Alex.'],
        es: ['Alex le puso una curita de juguete a Conejito.', '“¡Ya está!”, dijo Alex.'] },
      { id: 'trip', pic: 'trip',
        en: ['Later, Alex ran on the porch and tripped on the step.', 'Alex scraped a knee. It stung!'],
        es: ['Más tarde, Alex corrió en el porche y se tropezó con el escalón.', 'Alex se raspó la rodilla. ¡Ardía!'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex took a big breath.', 'Then Alex went to Mom. “I got hurt. My knee.”'],
        es: ['Alex respiró hondo.', 'Luego Alex fue con mamá. “Me lastimé. Mi rodilla”.'] },
      { id: 'clean', pic: 'clean',
        en: ['Mom washed the scrape with clean water.', 'Then she put on a bandage.', '“Thank you for telling me,” said Mom.'],
        es: ['Mamá lavó el raspón con agua limpia.', 'Luego le puso una curita.', '“Gracias por avisarme”, dijo mamá.'] },
      { id: 'ouch', pic: 'ouch',
        en: ['That evening, Dad was making sandwiches.', '“Ouch!” Dad got a small cut on his finger.', '“Alex, can you bring the first aid kit, please?”'],
        es: ['Esa noche, papá estaba haciendo sándwiches.', '“¡Ay!”. Papá se hizo una cortadita en el dedo.', '“Alex, ¿me traes el botiquín, por favor?”'] },
      { id: 'bring', pic: 'bring',
        en: ['Alex knew just where it was: the low shelf by the front door.', 'Alex brought the kit to Dad, fast.'],
        es: ['Alex sabía dónde estaba: en el estante bajo, junto a la puerta.', 'Alex le llevó el botiquín a papá, rápido.'] },
      { id: 'fixed', pic: 'fixed',
        en: ['Dad washed his finger and put on a bandage.', '“Thank you, helper!” said Dad.'],
        es: ['Papá se lavó el dedo y se puso una curita.', '“¡Gracias, ayudante!”, dijo papá.'] },
      { id: 'hug', pic: 'hug',
        en: ['Alex gave Bun-Bun a big hug.', 'Alex knows how to help:', 'Tell a grown-up, and bring the kit.'],
        es: ['Alex le dio un gran abrazo a Conejito.', 'Alex sabe cómo ayudar:', 'Avísale a un adulto, y trae el botiquín.'] },
    ],
    questions: [
      { kind: 'recall', after: 'kit', look: 'kit',
        q: { en: 'What does the first aid kit look like?', es: '¿Cómo es el botiquín?' },
        choices: [
          { ok: true, icon: '⛑️', en: 'A white box with a red cross', es: 'Una caja blanca con una cruz roja' },
          { icon: '🧸', en: 'A toy bunny', es: 'Un conejo de peluche' },
        ],
        hint: { en: 'Good try! Look at page {page:kit}.', es: '¡Buen intento! Mira la página {page:kit}.' },
        why: { en: 'Yes! A white box with a red cross.', es: '¡Sí! Una caja blanca con una cruz roja.' } },
      { kind: 'recall', after: 'rule', look: 'rule',
        q: { en: 'If someone gets hurt, what should you do?', es: 'Si alguien se lastima, ¿qué debes hacer?' },
        choices: [
          { icon: '🙈', en: 'Hide', es: 'Esconderte' },
          { ok: true, icon: '🗣️', en: 'Tell a grown-up right away', es: 'Avisarle a un adulto enseguida' },
        ],
        hint: { en: 'Good try! Look at the rule on page {page:rule}.', es: '¡Buen intento! Mira la regla en la página {page:rule}.' },
        why: { en: 'Yes! Tell a grown-up right away.', es: '¡Sí! Avísale a un adulto enseguida.' } },
      { kind: 'predict', after: 'trip', reveal: 'tell',
        q: { en: 'Alex scraped a knee. What do you think Alex will do?', es: 'Alex se raspó la rodilla. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '👩', en: 'Tell Mom', es: 'Avisarle a mamá' },
          { icon: '🤫', en: 'Keep it a secret', es: 'No decirle a nadie' },
        ],
        clueWhy: { en: 'Good thinking! That’s the rule.', es: '¡Bien pensado! Esa es la regla.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'sequence', after: 'clean', look: 'clean',
        q: { en: 'What did Mom do first?', es: '¿Qué hizo mamá primero?' },
        choices: [
          { ok: true, icon: '💧', en: 'Washed the scrape with clean water', es: 'Lavó el raspón con agua limpia' },
          { icon: '🍪', en: 'Gave Alex a cookie', es: 'Le dio una galleta a Alex' },
        ],
        hint: { en: 'Good try! Look at page {page:clean}.', es: '¡Buen intento! Mira la página {page:clean}.' },
        why: { en: 'Yes! First clean water, then a bandage.', es: '¡Sí! Primero agua limpia, luego una curita.' } },
      { kind: 'cause', after: 'bring', look: 'bring',
        q: { en: 'How could Alex bring the kit so fast?', es: '¿Cómo pudo Alex traer el botiquín tan rápido?' },
        choices: [
          { icon: '🔍', en: 'Alex looked in every room', es: 'Alex buscó en todos los cuartos' },
          { ok: true, icon: '📍', en: 'Alex knew where it was', es: 'Alex sabía dónde estaba' },
        ],
        hint: { en: 'Good try! Look at page {page:bring}.', es: '¡Buen intento! Mira la página {page:bring}.' },
        why: { en: 'Yes! Mom had shown Alex where the kit lives.', es: '¡Sí! Mamá le había mostrado a Alex dónde estaba el botiquín.' } },
    ],
    recap: [
      { kind: 'feeling', look: 'fixed',
        q: { en: 'How did Dad feel when Alex brought the kit?', es: '¿Qué sintió papá cuando Alex trajo el botiquín?' },
        choices: [
          { ok: true, icon: '😊', en: 'Thankful', es: 'Agradecimiento' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at what Dad said.', es: '¡Buen intento! Mira lo que dijo papá.' },
        why: { en: 'Yes! Dad said, “Thank you, helper!”', es: '¡Sí! Papá dijo: “¡Gracias, ayudante!”' } },
      { kind: 'theme', look: 'hug',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '⛑️', en: 'When someone gets hurt, tell a grown-up and help bring the kit', es: 'Cuando alguien se lastima, avísale a un adulto y ayuda trayendo el botiquín' },
          { icon: '💊', en: 'Kids can take medicine by themselves', es: 'Los niños pueden tomar medicina solos' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! Tell a grown-up, and bring the kit.', es: '¡Sí! Avísale a un adulto, y trae el botiquín.' } },
    ],
    learned: {
      en: ['If someone gets hurt, tell a grown-up right away.', 'Know where your first aid kit is.', 'You can help by bringing the kit to a grown-up.', 'A grown-up washes a scrape with clean water and puts on a bandage.', 'Only grown-ups give medicine.'],
      es: ['Si alguien se lastima, avísale a un adulto enseguida.', 'Aprende dónde está tu botiquín.', 'Puedes ayudar llevándole el botiquín a un adulto.', 'Un adulto lava el raspón con agua limpia y pone una curita.', 'Solo los adultos dan medicina.'],
    },
  };

  BOOK_STORIES['firstaid-safety--the-first-aid-kit'] = {
    topic: 'firstaid-safety',
    title: { en: 'Where’s the First Aid Kit?', es: '¿Dónde está el botiquín?' },
    blurb: { en: 'A new story: Alex learns where the first aid kit lives and how to help.', es: 'Un cuento nuevo: Alex aprende dónde está el botiquín y cómo ayudar.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
