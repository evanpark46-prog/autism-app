/* ==========================================================================
   Hero Stories: "Write It Down" — an ORIGINAL picture book for the
   Bullying lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   At the bus stop, an older kid named Dax kicks Alex's backpack into a
   puddle ("Oops") and laughs. Then Dax takes the whole bench ("Move it,
   weirdo") and throws Alex's hat: on purpose, day after day. Jamie says
   "Just shove Dax back!" Alex thinks it through: pushing could get someone
   hurt or get Alex in trouble, and it won't make it stop. Alex tells Mom,
   who says it's bullying and not Alex's fault, and hands Alex a notebook:
   write down the day, the place, what happened, and who saw. On Friday,
   Mom and Alex show the notebook to Mr. Diaz, the principal, who talks to
   Dax and Dax's family and puts a teacher at the bus stop. Alex keeps the
   notebook, just in case.

   Guidance (bullying for upper elementary: recognize a pattern; don't
   retaliate; tell trusted adults at home and school; document facts
   (date, place, what happened, witnesses); keep telling if it continues;
   it is never the target's fault).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/bullying-safety--write-it-down/, painted from the Hero Movie
   world by videos/books/bully-log.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At the bus stop, Alex (lavender-white bunny, yellow hoodie) holds a small green notebook and looks calm and sure. A blue backpack sits on the ground.',
      alt: { en: 'Alex with a notebook.', es: 'Alex con un cuaderno.' } },
    puddle: { file: '01-puddle.webp',
      shows: 'At the bus stop, Alex’s backpack lies in a puddle. Dax (an older meerkat kid in a dark hoodie) laughs. Alex looks surprised. Jamie (a young deer) stands nearby.',
      alt: { en: 'The backpack lands in a puddle.', es: 'La mochila cae en un charco.' } },
    again: { file: '02-again.webp',
      shows: 'Dax sprawls across the bus-stop bench and points. Alex stands with droopy ears. A red cap lies on the ground.',
      alt: { en: 'Dax does mean things again.', es: 'Dax vuelve a hacer cosas crueles.' } },
    shove: { file: '03-shove.webp',
      shows: 'Jamie leans in with an angry face, talking. Alex holds up an open hand and thinks, calm.',
      alt: { en: 'Alex thinks it through.', es: 'Alex lo piensa bien.' } },
    mom: { file: '04-mom.webp',
      shows: 'At home, Alex sits on the couch and talks. Mom (a grown-up bunny) stands close by and listens.',
      alt: { en: 'Alex tells Mom.', es: 'Alex le cuenta a mamá.' } },
    log: { file: '05-log.webp',
      shows: 'On the couch, Alex writes in a green notebook with a pencil. Mom stands beside the couch and points to the page.',
      alt: { en: 'Alex writes it down.', es: 'Alex lo escribe.' } },
    week: { file: '06-week.webp',
      shows: 'Close-up of the notebook: rows for MON, TUE and WED, each with a little picture: a backpack in a puddle with an eye (Jamie saw), a speech bubble with a frowny face, and a cap flying through the air.',
      alt: { en: 'The notebook page.', es: 'La página del cuaderno.' } },
    principal: { file: '07-principal.webp',
      shows: 'In the school office, Mr. Diaz (the principal, a dog in a blue cardigan) reads the notebook. Mom and Alex stand together.',
      alt: { en: 'Mr. Diaz reads the notebook.', es: 'El señor Díaz lee el cuaderno.' } },
    bench: { file: '08-bench.webp',
      shows: 'At the bus stop, a teacher (an elephant with glasses) stands by the bus sign. Alex and Jamie sit on the bench, smiling and talking.',
      alt: { en: 'A calm morning at the bus stop.', es: 'Una mañana tranquila en la parada.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'puddle', pic: 'puddle',
        en: ['Every morning, Alex and Jamie wait at the bus stop. One Monday, an older kid named Dax kicked Alex’s backpack into a puddle.', '“Oops,” said Dax, and laughed. It was not an oops.'],
        es: ['Cada mañana, Alex y Jamie esperan el autobús en la parada. Un lunes, un chico mayor que se llama Dax pateó la mochila de Alex hacia un charco.', '“Uy”, dijo Dax, y se rio. No fue sin querer.'] },
      { id: 'again', pic: 'again',
        en: ['On Tuesday, Dax took the whole bench. “Move it, weirdo.”', 'On Wednesday, Dax grabbed Alex’s cap and threw it. It kept happening, on purpose.'],
        es: ['El martes, Dax ocupó toda la banca. “Fuera de aquí, bicho raro.”', 'El miércoles, Dax le quitó la gorra a Alex y la tiró. Seguía pasando, a propósito.'] },
      { id: 'shove', pic: 'shove',
        en: ['“Just shove Dax back!” Jamie whispered.', 'Alex thought about it. “Pushing could get someone hurt, or get me in trouble. And it won’t make it stop.”'],
        es: ['“¡Empújalo tú también!”, susurró Jamie.', 'Alex lo pensó. “Empujar podría lastimar a alguien, o meterme en problemas. Y no haría que pare.”'] },
      { id: 'mom', pic: 'mom',
        en: ['That night, Alex told Mom everything.', '“Thank you for telling me,” said Mom. “This is bullying, and it is not your fault. We will fix it together.”'],
        es: ['Esa noche, Alex le contó todo a mamá.', '“Gracias por contármelo”, dijo mamá. “Esto es acoso escolar, y no es tu culpa. Lo vamos a resolver en equipo.”'] },
      { id: 'log', pic: 'log',
        en: ['Mom handed Alex a notebook. “Let’s write it down: the day, the place, what happened, and who saw.”', '“Facts help grown-ups take action.”'],
        es: ['Mamá le dio a Alex un cuaderno. “Vamos a escribirlo: el día, el lugar, qué pasó y quién lo vio.”', '“Los datos ayudan a los adultos a actuar.”'] },
      { id: 'week', pic: 'week',
        en: ['So Alex wrote it down. Monday: backpack kicked into a puddle. Jamie saw.', 'Tuesday: called me “weirdo.” Wednesday: threw my cap.'],
        es: ['Así que Alex lo escribió. Lunes: pateó mi mochila a un charco. Jamie lo vio.', 'Martes: me dijo “bicho raro”. Miércoles: tiró mi gorra.'] },
      { id: 'principal', pic: 'principal',
        en: ['On Friday, Mom and Alex showed the notebook to Mr. Diaz, the principal.', '“This helps a lot,” he said. “I’ll talk with Dax and Dax’s family. And starting Monday, a teacher will be at the bus stop.”'],
        es: ['El viernes, mamá y Alex le mostraron el cuaderno al señor Díaz, el director.', '“Esto ayuda mucho”, dijo. “Voy a hablar con Dax y con su familia. Y desde el lunes, habrá una maestra en la parada.”'] },
      { id: 'bench', pic: 'bench',
        en: ['The next Monday, a teacher waited at the bus stop. Dax stayed far away.', 'Alex and Jamie sat on the bench and talked about trains. Alex kept the notebook, just in case.'],
        es: ['El lunes siguiente, una maestra esperaba en la parada. Dax se mantuvo lejos.', 'Alex y Jamie se sentaron en la banca y hablaron de trenes. Alex guardó el cuaderno, por si acaso.'] },
    ],
    questions: [
      { kind: 'recall', after: 'puddle', look: 'puddle',
        q: { en: 'What did Dax do on Monday?', es: '¿Qué hizo Dax el lunes?' },
        choices: [
          { icon: '🤝', en: 'Helped Alex carry the backpack', es: 'Ayudó a Alex a cargar la mochila' },
          { icon: '🪑', en: 'Saved Alex a seat', es: 'Le guardó un lugar a Alex' },
          { ok: true, icon: '🎒', en: 'Kicked Alex’s backpack into a puddle', es: 'Pateó la mochila de Alex hacia un charco' },
        ],
        hint: { en: 'Good try! Look at page {page:puddle}.', es: '¡Buen intento! Mira la página {page:puddle}.' },
        why: { en: 'Yes! Dax kicked the backpack into a puddle and laughed.', es: '¡Sí! Dax pateó la mochila hacia un charco y se rio.' } },
      { kind: 'infer', after: 'again', look: 'again',
        q: { en: 'Dax said “Oops.” How do you know it was not really an accident?', es: 'Dax dijo “Uy”. ¿Cómo sabes que en realidad no fue sin querer?' },
        choices: [
          { ok: true, icon: '🔁', en: 'Dax kept doing mean things on purpose, day after day', es: 'Dax seguía haciendo cosas crueles a propósito, día tras día' },
          { icon: '🧊', en: 'Dax slipped on some ice', es: 'Dax se resbaló en el hielo' },
          { icon: '🙏', en: 'Dax said sorry and helped clean it', es: 'Dax pidió perdón y ayudó a limpiar' },
        ],
        hint: { en: 'Good try! Look at what happened on Tuesday and Wednesday, page {page:again}.', es: '¡Buen intento! Mira lo que pasó el martes y el miércoles, en la página {page:again}.' },
        why: { en: 'Yes! A pattern of mean actions on purpose is bullying.', es: '¡Sí! Una serie de acciones crueles a propósito es acoso escolar.' } },
      { kind: 'predict', after: 'shove', reveal: 'mom',
        q: { en: 'Alex decided not to shove Dax. What do you think Alex will do instead?', es: 'Alex decidió no empujar a Dax. ¿Qué crees que hará Alex en lugar de eso?' },
        choices: [
          { icon: '📱', en: 'Post something mean about Dax online', es: 'Publicar algo cruel sobre Dax en internet' },
          { clue: true, icon: '🗣️', en: 'Tell a trusted grown-up', es: 'Decirle a un adulto de confianza' },
          { icon: '🙈', en: 'Never go to the bus stop again', es: 'No volver nunca a la parada' },
        ],
        clueWhy: { en: 'Good thinking! Telling a trusted grown-up gets real help.', es: '¡Bien pensado! Decirle a un adulto de confianza trae ayuda de verdad.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'log', look: 'log',
        q: { en: 'Mom said, “Facts help grown-ups take action.” What is a fact?', es: 'Mamá dijo: “Los datos ayudan a los adultos a actuar”. ¿Qué es un dato?' },
        choices: [
          { icon: '💭', en: 'A guess about what someone is thinking', es: 'Una suposición sobre lo que alguien piensa' },
          { ok: true, icon: '📅', en: 'Something that really happened, like the day and what was done', es: 'Algo que de verdad pasó, como el día y lo que se hizo' },
          { icon: '🐉', en: 'A made-up story', es: 'Un cuento inventado' },
        ],
        hint: { en: 'Good try! Look at what Mom asked Alex to write on page {page:log}.', es: '¡Buen intento! Mira lo que mamá le pidió a Alex que escribiera en la página {page:log}.' },
        why: { en: 'Yes! Facts are what really happened: when, where, what, and who saw.', es: '¡Sí! Los datos son lo que de verdad pasó: cuándo, dónde, qué y quién lo vio.' } },
      { kind: 'feeling', after: 'bench', look: 'bench',
        q: { en: 'How do you think Alex felt at the bus stop the next Monday?', es: '¿Cómo crees que se sintió Alex en la parada el lunes siguiente?' },
        choices: [
          { icon: '😨', en: 'Scared', es: 'Con miedo' },
          { icon: '😡', en: 'Angry at Jamie', es: 'Con enojo hacia Jamie' },
          { ok: true, icon: '😌', en: 'Safe and calm', es: 'Con seguridad y calma' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:bench}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:bench}.' },
        why: { en: 'Yes! With grown-ups helping, the bus stop felt safe again.', es: '¡Sí! Con la ayuda de los adultos, la parada se sentía segura otra vez.' } },
    ],
    recap: [
      { kind: 'cause', look: 'principal',
        q: { en: 'Why did the notebook help Mr. Diaz?', es: '¿Por qué el cuaderno ayudó al señor Díaz?' },
        choices: [
          { ok: true, icon: '📓', en: 'It showed what happened, when, and who saw', es: 'Mostraba qué pasó, cuándo y quién lo vio' },
          { icon: '🎨', en: 'It had funny drawings', es: 'Tenía dibujos chistosos' },
          { icon: '❌', en: 'It proved Alex did something wrong', es: 'Probaba que Alex había hecho algo mal' },
        ],
        hint: { en: 'Good try! Look at page {page:week}.', es: '¡Buen intento! Mira la página {page:week}.' },
        why: { en: 'Yes! Clear facts helped Mr. Diaz act fast.', es: '¡Sí! Los datos claros ayudaron al señor Díaz a actuar rápido.' } },
      { kind: 'theme', look: 'log',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '👊', en: 'Fight back so it stops', es: 'Defenderte a golpes para que pare' },
          { ok: true, icon: '📝', en: 'When bullying keeps happening, tell a trusted adult and write down the facts', es: 'Cuando el acoso sigue pasando, dile a un adulto de confianza y escribe los datos' },
          { icon: '🙉', en: 'Ignore it until it goes away', es: 'Ignorarlo hasta que se vaya' },
        ],
        hint: { en: 'Good try! Think about what Alex did with the notebook.', es: '¡Buen intento! Piensa en lo que hizo Alex con el cuaderno.' },
        why: { en: 'Yes! Tell, write it down, and keep telling until it stops.', es: '¡Sí! Dile a alguien, escríbelo, y sigue diciéndolo hasta que pare.' } },
    ],
    learned: {
      en: ['Bullying is mean on purpose, again and again. It is never your fault.', 'Fighting back can get someone hurt, and it usually doesn’t make bullying stop.', 'Tell a trusted grown-up at home and at school.', 'Write it down: the day, the place, what happened, and who saw.', 'If it keeps happening, keep telling.'],
      es: ['El acoso escolar es ser cruel a propósito, una y otra vez. Nunca es tu culpa.', 'Defenderte a golpes puede lastimar a alguien, y casi nunca hace que el acoso pare.', 'Dile a un adulto de confianza en casa y en la escuela.', 'Escríbelo: el día, el lugar, qué pasó y quién lo vio.', 'Si sigue pasando, sigue diciéndolo.'],
    },
  };

  BOOK_STORIES['bullying-safety--write-it-down'] = {
    topic: 'bullying-safety',
    title: { en: 'Write It Down', es: 'Escríbelo' },
    blurb: { en: 'A new story: an older kid at the bus stop keeps being mean on purpose. Alex doesn’t fight back, tells Mom, writes down the facts, and gets real help from the principal.', es: 'Un cuento nuevo: un chico mayor en la parada sigue siendo cruel a propósito. Alex no se defiende a golpes, le cuenta a mamá, escribe los datos y recibe ayuda de verdad del director.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
