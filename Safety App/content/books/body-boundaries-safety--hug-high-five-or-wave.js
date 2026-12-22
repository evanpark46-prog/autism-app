/* ==========================================================================
   Hero Stories: "Hug, High-Five, or Wave?" — an ORIGINAL picture book for the
   Body Boundaries lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   At the playground Alex runs to hug Jamie, but Jamie says "No hug today,
   please." Alex feels a little sad, remembers that Jamie's body belongs to
   Jamie, and asks first: "Hug, high-five, or wave?" Jamie picks a high-five.
   At home, Mr. Lee from next door reaches to pat Alex's head; Alex says
   "No, thank you. I can wave!" and Mom backs Alex up. At bedtime Mom asks
   first too, and Alex picks a big hug: hugs are good when both people want.

   Guidance (consent education for young children, e.g. AAP "body autonomy",
   Committee for Children "Second Step" / body-safety programs): every
   person decides about touch to their own body, including with family;
   offer choices (hug, high-five, wave); ask before touching others and
   accept "no"; trusted grown-ups respect a child's "no".

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/body-boundaries-safety--hug-high-five-or-wave/, painted from the
   Hero Movie world by videos/books/body-hug.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the playground, Alex (lavender-white bunny, yellow hoodie) and Jamie (a deer in a teal hoodie) give each other a big high-five, both laughing.',
      alt: { en: 'Alex and Jamie give a high-five.', es: 'Alex y Jamie chocan la mano.' } },
    meet: { file: '01-meet.webp',
      shows: 'At the playground, Alex points and smiles. Jamie stands by the slide. Mom (a bunny in a teal dress) smiles behind Alex.',
      alt: { en: 'Alex sees Jamie at the playground.', es: 'Alex ve a Jamie en el patio de juegos.' } },
    run: { file: '02-run.webp',
      shows: 'Alex runs toward Jamie with both arms open wide for a hug, laughing.',
      alt: { en: 'Alex runs to Jamie with open arms.', es: 'Alex corre hacia Jamie con los brazos abiertos.' } },
    back: { file: '03-back.webp',
      shows: 'Jamie steps back and holds up one hand, palm out, with a calm face. Alex stops, surprised.',
      alt: { en: 'Jamie holds up a hand: no hug today.', es: 'Jamie levanta la mano: hoy no quiere abrazo.' } },
    sad: { file: '04-sad.webp',
      shows: 'Alex stands still, ears a little down, looking a bit sad and thinking.',
      alt: { en: 'Alex feels a little sad and thinks.', es: 'Alex siente un poco de tristeza y piensa.' } },
    ask: { file: '05-ask.webp',
      shows: 'Alex talks to Jamie with an open hand, asking. Jamie smiles.',
      alt: { en: 'Alex asks Jamie: hug, high-five, or wave?', es: 'Alex le pregunta a Jamie: ¿abrazo, chócala o saludo?' } },
    high5: { file: '06-high5.webp',
      shows: 'Alex and Jamie give each other a high-five, both laughing.',
      alt: { en: 'Alex and Jamie give a high-five.', es: 'Alex y Jamie chocan la mano.' } },
    play: { file: '07-play.webp',
      shows: 'Alex and Jamie play together on the playground, laughing. Mom watches from the bench.',
      alt: { en: 'Alex and Jamie play together.', es: 'Alex y Jamie juegan juntos.' } },
    pat: { file: '08-pat.webp',
      shows: 'At home on the front porch, Mr. Lee from next door (a sloth in a striped shirt) smiles and reaches one hand toward Alex’s head. Alex looks unsure.',
      alt: { en: 'Mr. Lee reaches out to pat Alex’s head.', es: 'El señor Lee estira la mano para darle palmaditas a Alex en la cabeza.' } },
    no: { file: '09-no.webp',
      shows: 'Alex holds up one hand, palm out, and talks calmly to Mr. Lee. Mr. Lee pulls his hand back.',
      alt: { en: 'Alex says, “No, thank you.”', es: 'Alex dice: “No, gracias”.' } },
    wave: { file: '10-wave.webp',
      shows: 'Alex and Mr. Lee wave to each other, smiling. Mom stands beside Alex, smiling.',
      alt: { en: 'Alex and Mr. Lee wave.', es: 'Alex y el señor Lee se saludan con la mano.' } },
    bedtime: { file: '11-bedtime.webp',
      shows: 'At home in the living room in the evening, Mom asks Alex something with an open hand. Alex laughs.',
      alt: { en: 'Mom asks Alex: hug, high-five, or wave?', es: 'Mamá le pregunta a Alex: ¿abrazo, chócala o saludo?' } },
    hug: { file: '12-hug.webp',
      shows: 'Mom and Alex share a big, cozy hug, both laughing.',
      alt: { en: 'Alex and Mom hug.', es: 'Alex y mamá se abrazan.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'meet', pic: 'meet',
        en: ['Alex went to the playground with Mom.', 'Look! There was Jamie!', 'Alex was so happy.'],
        es: ['Alex fue al patio de juegos con mamá.', '¡Mira! ¡Ahí estaba Jamie!', 'Alex sintió mucha alegría.'] },
      { id: 'run', pic: 'run',
        en: ['Alex ran to Jamie with arms open wide.', '“A big hug!” said Alex.'],
        es: ['Alex corrió hacia Jamie con los brazos bien abiertos.', '“¡Un abrazo grande!”, dijo Alex.'] },
      { id: 'back', pic: 'back',
        en: ['Jamie stepped back and held up a hand.', '“No hug today, please,” said Jamie.'],
        es: ['Jamie dio un paso atrás y levantó la mano.', '“Hoy no quiero abrazo, por favor”, dijo Jamie.'] },
      { id: 'sad', pic: 'sad',
        en: ['Alex stopped.', 'Alex felt a little sad.', 'Then Alex remembered: Jamie’s body belongs to Jamie. Jamie gets to choose.'],
        es: ['Alex se detuvo.', 'Alex sintió un poco de tristeza.', 'Luego Alex se acordó: el cuerpo de Jamie es de Jamie. Jamie decide.'] },
      { id: 'ask', pic: 'ask',
        en: ['So Alex asked, “Hug, high-five, or wave?”', 'Jamie smiled. “High-five!”'],
        es: ['Entonces Alex preguntó: “¿Abrazo, chócala o saludo?”', 'Jamie sonrió. “¡Chócala!”'] },
      { id: 'high5', pic: 'high5',
        en: ['Slap! A big high-five!', 'Asking first made Alex and Jamie both happy.'],
        es: ['¡Paf! ¡Chocaron la mano!', 'Preguntar primero hizo felices a Alex y a Jamie.'] },
      { id: 'play', pic: 'play',
        en: ['Alex and Jamie played all morning.', 'They went down the slide again and again.'],
        es: ['Alex y Jamie jugaron toda la mañana.', 'Se tiraron por el tobogán una y otra vez.'] },
      { id: 'pat', pic: 'pat',
        en: ['At home, Mr. Lee from next door said hello.', 'He reached out to pat Alex on the head.', 'Alex did not want a pat.'],
        es: ['En casa, el señor Lee, el vecino, saludó.', 'Estiró la mano para darle palmaditas a Alex en la cabeza.', 'Alex no quería palmaditas.'] },
      { id: 'no', pic: 'no',
        en: ['Alex held up a hand.', '“No, thank you. I can wave!” said Alex.'],
        es: ['Alex levantó la mano.', '“No, gracias. ¡Te saludo con la mano!”, dijo Alex.'] },
      { id: 'wave', pic: 'wave',
        en: ['Mr. Lee smiled and waved. “A wave is great!”', 'Mom said, “You said what you wanted. Your body belongs to you.”'],
        es: ['El señor Lee sonrió y saludó con la mano. “¡Un saludo está muy bien!”', 'Mamá dijo: “Dijiste lo que querías. Tu cuerpo es tuyo”.'] },
      { id: 'bedtime', pic: 'bedtime',
        en: ['At bedtime, Mom asked first too.', '“Hug, high-five, or wave?”', 'Alex laughed. “A big hug!”'],
        es: ['A la hora de dormir, mamá también preguntó primero.', '“¿Abrazo, chócala o saludo?”', 'Alex se rió. “¡Un abrazo grande!”'] },
      { id: 'hug', pic: 'hug',
        en: ['Hugs feel good when both people want them.', 'Alex and Mom had a big, cozy hug.'],
        es: ['Los abrazos se sienten bien cuando los dos los quieren.', 'Alex y mamá se dieron un abrazo grande y calentito.'] },
    ],
    questions: [
      { kind: 'feeling', after: 'meet', look: 'meet',
        q: { en: 'How did Alex feel when Alex saw Jamie?', es: '¿Qué sintió Alex al ver a Jamie?' },
        choices: [
          { ok: true, icon: '😊', en: 'Happy', es: 'Alegría' },
          { icon: '😨', en: 'Scared', es: 'Miedo' },
        ],
        hint: { en: 'Good try! Look at page {page:meet}.', es: '¡Buen intento! Mira la página {page:meet}.' },
        why: { en: 'Yes! Alex was so happy to see Jamie.', es: '¡Sí! Alex sintió mucha alegría al ver a Jamie.' } },
      { kind: 'predict', after: 'run', reveal: 'back',
        q: { en: 'Alex wants a big hug. What do you think Jamie will do?', es: 'Alex quiere un abrazo grande. ¿Qué crees que hará Jamie?' },
        choices: [
          { clue: true, icon: '✋', en: 'Say “No hug today”', es: 'Decir “Hoy no quiero abrazo”' },
          { icon: '🤗', en: 'Give a big hug', es: 'Dar un abrazo grande' },
        ],
        clueWhy: { en: 'Good thinking! Jamie gets to choose.', es: '¡Bien pensado! Jamie decide.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'cause', after: 'sad', look: 'sad',
        q: { en: 'Why did Alex stop and not hug Jamie?', es: '¿Por qué Alex se detuvo y no abrazó a Jamie?' },
        choices: [
          { ok: true, icon: '✋', en: 'Jamie said no. Jamie’s body belongs to Jamie.', es: 'Jamie dijo que no. El cuerpo de Jamie es de Jamie.' },
          { icon: '😴', en: 'Alex was sleepy', es: 'Alex tenía sueño' },
        ],
        hint: { en: 'Good try! Look at what Alex remembered on page {page:sad}.', es: '¡Buen intento! Mira lo que Alex recordó en la página {page:sad}.' },
        why: { en: 'Yes! When someone says no to a hug, we stop.', es: '¡Sí! Cuando alguien dice que no a un abrazo, nos detenemos.' } },
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'What did Alex ask Jamie?', es: '¿Qué le preguntó Alex a Jamie?' },
        choices: [
          { ok: true, icon: '🙋', en: '“Hug, high-five, or wave?”', es: '“¿Abrazo, chócala o saludo?”' },
          { icon: '🧸', en: '“Can I have your toy?”', es: '“¿Me das tu juguete?”' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Alex asked first, and Jamie picked a high-five.', es: '¡Sí! Alex preguntó primero, y Jamie escogió chocar la mano.' } },
      { kind: 'recall', after: 'no', look: 'no',
        q: { en: 'What did Alex say to Mr. Lee?', es: '¿Qué le dijo Alex al señor Lee?' },
        choices: [
          { ok: true, icon: '👋', en: '“No, thank you. I can wave!”', es: '“No, gracias. ¡Te saludo con la mano!”' },
          { icon: '🙇', en: '“Pat my head!”', es: '“¡Dame palmaditas!”' },
        ],
        hint: { en: 'Good try! Look at page {page:no}.', es: '¡Buen intento! Mira la página {page:no}.' },
        why: { en: 'Yes! Alex said no in a kind way and offered a wave.', es: '¡Sí! Alex dijo que no con amabilidad y ofreció un saludo con la mano.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'high5',
        q: { en: 'What happened after Alex asked Jamie?', es: '¿Qué pasó después de que Alex le preguntó a Jamie?' },
        choices: [
          { ok: true, icon: '🙌', en: 'They gave a high-five', es: 'Chocaron la mano' },
          { icon: '🏠', en: 'Jamie went home', es: 'Jamie se fue a casa' },
        ],
        hint: { en: 'Good try! Look at page {page:high5}.', es: '¡Buen intento! Mira la página {page:high5}.' },
        why: { en: 'Yes! Jamie picked a high-five, and they both felt happy.', es: '¡Sí! Jamie escogió chocar la mano, y los dos se sintieron felices.' } },
      { kind: 'theme', look: 'hug',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🙋', en: 'Your body belongs to you, and we ask before we hug', es: 'Tu cuerpo es tuyo, y preguntamos antes de abrazar' },
          { icon: '🤗', en: 'Everyone must hug everyone', es: 'Todos tienen que abrazar a todos' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! Everyone gets to choose about their own body.', es: '¡Sí! Cada quien decide sobre su propio cuerpo.' } },
    ],
    learned: {
      en: ['Your body belongs to you.', 'You get to choose: hug, high-five, or wave.', 'You can say, “No, thank you,” even to grown-ups you know.', 'Other people’s bodies belong to them. Ask first!', 'If someone says no, stop.', 'Hugs feel good when both people want them.'],
      es: ['Tu cuerpo es tuyo.', 'Tú decides: abrazo, chócala o saludo.', 'Puedes decir “No, gracias”, aun a adultos que conoces.', 'El cuerpo de otras personas es de ellas. ¡Pregunta primero!', 'Si alguien dice que no, detente.', 'Los abrazos se sienten bien cuando los dos los quieren.'],
    },
  };

  BOOK_STORIES['body-boundaries-safety--hug-high-five-or-wave'] = {
    topic: 'body-boundaries-safety',
    title: { en: 'Hug, High-Five, or Wave?', es: '¿Abrazo, chócala o saludo?' },
    blurb: { en: 'A new story: Alex learns to ask first, and that everyone, even Alex, gets to choose.', es: 'Un cuento nuevo: Alex aprende a preguntar primero, y que cada quien, también Alex, puede decidir.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
