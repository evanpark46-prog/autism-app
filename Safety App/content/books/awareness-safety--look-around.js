/* ==========================================================================
   Hero Stories: "Look Around" — an ORIGINAL picture book for the Paying
   Attention to My Surroundings lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   At the busy plaza, Mom reads at a table by the lemonade stand while Alex
   and Jamie walk between the big clock and the Help booth, checking in
   every fifteen minutes. Alex does a quick safety scan on arrival: meeting
   spot (the clock), Help booth, security guard. Jamie texts while walking
   and nearly bumps a stroller; "phones when we're parked." Then Alex
   notices the same grown-up in a red jacket near them in three different
   spots and gets an uh-oh feeling. Alex doesn't stare or confront; they
   walk where people are, straight to the security guard, and Alex gives a
   clear description. The guard calls Mom and goes to check; the person
   leaves. Mom: you don't have to be sure to get help.

   Guidance (awareness habits for older kids: scan new places for exits,
   helpers and a meeting spot; keep phones down while moving; notice
   patterns, like someone showing up again and again; trust the uh-oh
   feeling; go toward people and helpers; describe, don't confront).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/awareness-safety--look-around/, painted from the Hero Movie
   world by videos/books/aware-plaza.
   Never use he/she for Alex or Jamie (the learner's own name can replace
   "Alex"); Spanish stays gender-neutral for both.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At a busy outdoor plaza, Alex (lavender-white bunny, yellow hoodie) stands by a big green clock and looks around, alert. Jamie (a deer) stands nearby.',
      alt: { en: 'Alex and Jamie at the busy plaza.', es: 'Alex y Jamie en la plaza llena de gente.' } },
    plan: { file: '01-plan.webp',
      shows: 'Mom sits at a little table by the lemonade stand with a book and talks to Alex and Jamie, pointing toward the big clock.',
      alt: { en: 'Mom explains the plan.', es: 'Mamá explica el plan.' } },
    scan: { file: '02-scan.webp',
      shows: 'Alex looks around the plaza. The big clock, the HELP booth and a security guard (a hippo in a uniform) are all in view.',
      alt: { en: 'Alex scans the plaza.', es: 'Alex observa la plaza.' } },
    stroller: { file: '03-stroller.webp',
      shows: 'Jamie walks while looking at a phone and nearly bumps a parent pushing a stroller. Alex reaches out a hand.',
      alt: { en: 'Jamie almost bumps a stroller.', es: 'Jamie casi choca con una carriola.' } },
    jacket: { file: '04-jacket.webp',
      shows: 'Near the popcorn cart, a grown-up in a red jacket and black cap stands looking toward Alex and Jamie. Alex glances over.',
      alt: { en: 'A grown-up in a red jacket.', es: 'Un adulto con chaqueta roja.' } },
    again: { file: '05-again.webp',
      shows: 'At the juggler’s show, the same grown-up in the red jacket stands behind the crowd. Alex looks worried.',
      alt: { en: 'The red jacket again.', es: 'Otra vez la chaqueta roja.' } },
    go: { file: '06-go.webp',
      shows: 'Alex and Jamie walk side by side through the crowd toward the HELP booth.',
      alt: { en: 'Alex and Jamie walk to the Help booth.', es: 'Alex y Jamie caminan al puesto de ayuda.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex talks to the security guard, who listens and holds a radio. Jamie stands next to Alex.',
      alt: { en: 'Alex tells the security guard.', es: 'Alex le avisa al guardia de seguridad.' } },
    mom: { file: '08-mom.webp',
      shows: 'Mom stands with Alex and Jamie and puts an arm around Alex. The security guard walks off to check.',
      alt: { en: 'Mom comes right away.', es: 'Mamá llega enseguida.' } },
    sure: { file: '09-sure.webp',
      shows: 'Mom kneels and talks to Alex with a warm face. Jamie listens.',
      alt: { en: 'Mom and Alex talk.', es: 'Mamá y Alex conversan.' } },
    popcorn: { file: '10-popcorn.webp',
      shows: 'By the big clock, Alex, Jamie and Mom share popcorn. Alex smiles and looks around the plaza.',
      alt: { en: 'Popcorn by the big clock.', es: 'Palomitas junto al reloj grande.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['Mom found a table by the lemonade stand and opened her book.', '“You two can walk between the big clock and the Help booth,” she said. “Check in with me every fifteen minutes.”'],
        es: ['Mamá encontró una mesa junto al puesto de limonada y abrió su libro.', '“Ustedes dos pueden caminar entre el reloj grande y el puesto de ayuda”, dijo. “Vengan a verme cada quince minutos.”'] },
      { id: 'scan', pic: 'scan',
        en: ['Before they started, Alex did a quick scan, like always.', 'Meeting spot: the big clock. Help: the booth with the blue sign. Helper: the security guard in the uniform.'],
        es: ['Antes de empezar, Alex observó todo rápido, como siempre.', 'Punto de encuentro: el reloj grande. Ayuda: el puesto con el letrero azul. Alguien que ayuda: el guardia de seguridad con uniforme.'] },
      { id: 'stroller', pic: 'stroller',
        en: ['Jamie was texting while walking and almost bumped right into a stroller.', '“Heads up!” said Alex. “Phones are for when we’re parked.” Jamie laughed and put the phone away.'],
        es: ['Jamie iba escribiendo mensajes mientras caminaba y casi choca con una carriola.', '“¡Cuidado!”, dijo Alex. “El teléfono es para cuando nos detengamos.” Jamie se rio y guardó el teléfono.'] },
      { id: 'jacket', pic: 'jacket',
        en: ['By the popcorn cart, Alex noticed a grown-up in a red jacket and a black cap.', 'The person wasn’t buying popcorn. The person was looking at Alex and Jamie.'],
        es: ['Junto al carrito de palomitas, Alex notó a un adulto con chaqueta roja y gorra negra.', 'La persona no estaba comprando palomitas. Estaba mirando a Alex y a Jamie.'] },
      { id: 'again', pic: 'again',
        en: ['Later, at the juggler’s show, Alex looked around. The red jacket was there again, right behind the crowd.', 'Then again by the big clock. Three places. Alex’s tummy felt tight. That was an uh-oh feeling.'],
        es: ['Más tarde, en el show del malabarista, Alex miró a su alrededor. La chaqueta roja estaba ahí otra vez, justo detrás de la gente.', 'Y otra vez junto al reloj grande. Tres lugares. Alex sintió un nudo en la panza. Era una sensación de alerta.'] },
      { id: 'go', pic: 'go',
        en: ['Alex didn’t stare and didn’t say anything to the person.', '“Jamie, let’s go to the Help booth. Now.” They walked together, staying where lots of people were.'],
        es: ['Alex no se quedó mirando ni le dijo nada a la persona.', '“Jamie, vamos al puesto de ayuda. Ya.” Caminaron sin separarse, por donde había mucha gente.'] },
      { id: 'tell', pic: 'tell',
        en: ['“Excuse me,” Alex told the security guard. “A grown-up in a red jacket and black cap keeps showing up near us. We saw the person in three places.”', 'The guard listened carefully. “Thank you for telling me. Stay right here. Let’s call your mom.”'],
        es: ['“Disculpe”, le dijo Alex al guardia de seguridad. “Un adulto con chaqueta roja y gorra negra sigue apareciendo cerca de nosotros. Lo vimos en tres lugares.”', 'El guardia escuchó con atención. “Gracias por avisarme. Quédense aquí. Vamos a llamar a tu mamá.”'] },
      { id: 'mom', pic: 'mom',
        en: ['Mom was there in a minute, right beside them, with an arm around Alex.', 'The guard went to check. By the time he got there, the person in the red jacket had left.'],
        es: ['Mamá llegó en un minuto y se quedó junto a Alex y a Jamie, con un brazo alrededor de Alex.', 'El guardia fue a revisar. Cuando llegó, la persona de la chaqueta roja ya se había ido.'] },
      { id: 'sure', pic: 'sure',
        en: ['“What if that person was just shopping?” asked Alex.', '“Then nothing is lost,” said Mom. “You don’t have to be sure to get help. You noticed, you trusted that uh-oh feeling, and you went to a helper. That’s exactly right.”'],
        es: ['“¿Y si esa persona solo estaba de compras?”, preguntó Alex.', '“Entonces no se pierde nada”, dijo mamá. “No necesitas tener la certeza para pedir ayuda.” Mamá sonrió. “Te fijaste, confiaste en esa sensación de alerta y fuiste con alguien que ayuda. Eso es justo lo correcto.”'] },
      { id: 'popcorn', pic: 'popcorn',
        en: ['They shared a bag of popcorn by the big clock.', 'Alex looked around one more time and smiled. Clock. Help booth. Guard. Mom. Everything Alex needed was right where Alex could see it.'],
        es: ['Compartieron una bolsa de palomitas junto al reloj grande.', 'Alex miró a su alrededor una vez más y sonrió. Reloj. Puesto de ayuda. Guardia. Mamá. Todo lo que Alex necesitaba estaba a la vista.'] },
    ],
    questions: [
      { kind: 'recall', after: 'scan', look: 'scan',
        q: { en: 'What did Alex look for during the quick scan?', es: '¿Qué buscó Alex al observar todo rápido?' },
        choices: [
          { icon: '🍿', en: 'The best snacks', es: 'Las mejores botanas' },
          { ok: true, icon: '🕰️', en: 'A meeting spot, the Help booth and a helper', es: 'Un punto de encuentro, el puesto de ayuda y alguien que ayuda' },
          { icon: '🎈', en: 'A place to buy balloons', es: 'Un lugar para comprar globos' },
        ],
        hint: { en: 'Good try! Look at page {page:scan}.', es: '¡Buen intento! Mira la página {page:scan}.' },
        why: { en: 'Yes! Knowing where help is before you need it is smart.', es: '¡Sí! Saber dónde hay ayuda antes de necesitarla es muy inteligente.' } },
      { kind: 'cause', after: 'stroller', look: 'stroller',
        q: { en: 'Why did Jamie almost bump into the stroller?', es: '¿Por qué Jamie casi choca con la carriola?' },
        choices: [
          { icon: '🏃', en: 'Jamie was racing Alex', es: 'Jamie iba corriendo con Alex' },
          { icon: '🌧️', en: 'It started to rain', es: 'Empezó a llover' },
          { ok: true, icon: '📱', en: 'Jamie was texting while walking', es: 'Jamie escribía mensajes mientras caminaba' },
        ],
        hint: { en: 'Good try! Look at page {page:stroller}.', es: '¡Buen intento! Mira la página {page:stroller}.' },
        why: { en: 'Yes! Phones are for when you’re parked.', es: '¡Sí! El teléfono es para cuando te detienes.' } },
      { kind: 'infer', after: 'again', look: 'again',
        q: { en: 'Why did Alex get an uh-oh feeling?', es: '¿Por qué Alex sintió una sensación de alerta?' },
        choices: [
          { ok: true, icon: '🔁', en: 'The same grown-up kept showing up and watching them', es: 'El mismo adulto seguía apareciendo y mirando a Alex y a Jamie' },
          { icon: '🤹', en: 'The juggler dropped a ball', es: 'Al malabarista se le cayó una pelota' },
          { icon: '🧥', en: 'Red jackets are always bad', es: 'Las chaquetas rojas siempre son malas' },
        ],
        hint: { en: 'Good try! Look at pages {page:jacket} and {page:again}.', es: '¡Buen intento! Mira las páginas {page:jacket} y {page:again}.' },
        why: { en: 'Yes! It was the pattern, not the jacket.', es: '¡Sí! Fue lo que se repetía, no la chaqueta.' } },
      { kind: 'predict', after: 'again', reveal: 'go',
        q: { en: 'What do you think Alex will do next?', es: '¿Qué crees que hará Alex ahora?' },
        choices: [
          { icon: '🗣️', en: 'Ask the person why they are following', es: 'Preguntarle a la persona por qué los sigue' },
          { clue: true, icon: '🛡️', en: 'Go to the Help booth with Jamie', es: 'Ir al puesto de ayuda con Jamie' },
          { icon: '🙈', en: 'Hide alone behind a stand', es: 'Esconderse sin compañía detrás de un puesto' },
        ],
        clueWhy: { en: 'Good thinking! Go toward helpers and people.', es: '¡Bien pensado! Ve hacia la gente y hacia quien puede ayudar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'tell', look: 'tell',
        q: { en: 'What did Alex tell the security guard?', es: '¿Qué le dijo Alex al guardia de seguridad?' },
        choices: [
          { icon: '🍋', en: 'That the lemonade was sour', es: 'Que la limonada estaba ácida' },
          { ok: true, icon: '🧢', en: 'What the person wore and how many times they saw them', es: 'Qué ropa tenía la persona y cuántas veces la vieron' },
          { icon: '🤷', en: 'Only “something’s weird”', es: 'Solo “algo raro pasa”' },
        ],
        hint: { en: 'Good try! Look at page {page:tell}.', es: '¡Buen intento! Mira la página {page:tell}.' },
        why: { en: 'Yes! Clear details help helpers act.', es: '¡Sí! Los detalles claros ayudan a quien te ayuda a actuar.' } },
    ],
    recap: [
      { kind: 'cause', look: 'sure',
        q: { en: 'Mom said “You don’t have to be sure to get help.” What does that mean?', es: 'Mamá dijo: “No necesitas tener la certeza para pedir ayuda.” ¿Qué quiere decir?' },
        choices: [
          { icon: '🤐', en: 'Wait until you have proof', es: 'Espera hasta tener pruebas' },
          { icon: '😟', en: 'Never trust your feelings', es: 'Nunca confíes en lo que sientes' },
          { ok: true, icon: '✅', en: 'If something feels off, tell a helper anyway', es: 'Si algo se siente raro, avísale igual a alguien que ayuda' },
        ],
        hint: { en: 'Good try! Look at page {page:sure}.', es: '¡Buen intento! Mira la página {page:sure}.' },
        why: { en: 'Yes! Helpers would rather check.', es: '¡Sí! Quienes ayudan prefieren revisar.' } },
      { kind: 'theme', look: 'scan',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '👀', en: 'Look around, notice patterns, and go to a helper when something feels off', es: 'Mira a tu alrededor, nota lo que se repite y ve con alguien que ayuda cuando algo se siente raro' },
          { icon: '🏠', en: 'Never go to busy places', es: 'Nunca vayas a lugares con mucha gente' },
          { icon: '🕵️', en: 'Follow people who seem strange', es: 'Sigue a las personas que parecen raras' },
        ],
        hint: { en: 'Good try! Think about everything Alex noticed.', es: '¡Buen intento! Piensa en todo lo que Alex notó.' },
        why: { en: 'Yes! Noticing is a superpower.', es: '¡Sí! Fijarte en las cosas es un superpoder.' } },
    ],
    learned: {
      en: ['When you get to a new place, scan for a meeting spot, a help desk and helpers.', 'Keep phones down while you move. Phones are for when you’re parked.', 'Notice patterns, like the same person showing up again and again.', 'Trust your uh-oh feeling. Don’t stare or confront. Go toward people and helpers.', 'Give clear details. You don’t have to be sure to get help.'],
      es: ['Cuando llegues a un lugar nuevo, busca un punto de encuentro, un puesto de ayuda y a quien pueda ayudar.', 'Guarda el teléfono mientras te mueves. El teléfono es para cuando te detienes.', 'Fíjate en lo que se repite, como la misma persona que aparece una y otra vez.', 'Confía en tu sensación de alerta. No te quedes mirando ni enfrentes a nadie. Ve hacia la gente y hacia quien puede ayudar.', 'Da detalles claros. No necesitas tener la certeza para pedir ayuda.'],
    },
  };

  BOOK_STORIES['awareness-safety--look-around'] = {
    topic: 'awareness-safety',
    title: { en: 'Look Around', es: 'Mira a tu alrededor' },
    blurb: { en: 'A new story: at a busy plaza, Alex scans for helpers, notices the same grown-up again and again, and goes to the security guard.', es: 'Un cuento nuevo: en una plaza llena de gente, Alex busca a quién puede ayudar, nota al mismo adulto una y otra vez, y va con el guardia de seguridad.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
