/* ==========================================================================
   Hero Stories: "The Broken Swing" — an ORIGINAL picture book for the
   Tattling vs. Telling (reporting) lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   At recess, Finn cuts in line at the slide: a small problem, so Alex
   handles it with words ("The line starts back there"), and Finn goes back.
   Then Alex finds a swing with a broken chain: the seat hangs crooked and a
   sharp link sticks out. Leo wants to swing on it anyway, and Finn says,
   "Not our job. Someone else will tell." Alex knows this is a big problem
   (someone could get hurt), so Alex warns Leo, then reports it to Ms. Dot,
   the recess aide, saying WHAT and WHERE. Ms. Dot ties the swing up and puts
   up a DO NOT USE sign, and thanks Alex: reporting a danger is not
   tattling. Alex explains to Finn. The next week a worker has put on a new
   chain, and the friends swing together.

   Guidance (school safety / social-skills teaching: handle small problems
   with words; report hazards and anything that could hurt someone to a
   trusted adult right away; a good report says what happened and where;
   don't assume "someone else will tell" — bystander responsibility).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/reporting-safety--the-broken-swing/, painted from the Hero Movie
   world by videos/books/rep-swing.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the school playground, Alex (lavender-white bunny, yellow hoodie) swings high on a red swing set and laughs. Jamie (a deer) swings on the next swing.',
      alt: { en: 'Alex and Jamie on the swings.', es: 'Alex y Jamie en los columpios.' } },
    line: { file: '01-line.webp',
      shows: 'Kids wait in a line by the slide tower. Finn (a fox) steps in front of Alex and Jamie.',
      alt: { en: 'Finn cuts in line.', es: 'Finn se mete en la fila.' } },
    words: { file: '02-words.webp',
      shows: 'Alex talks calmly to Finn with an open hand. Finn looks a little embarrassed.',
      alt: { en: 'Alex uses words.', es: 'Alex usa palabras.' } },
    broken: { file: '03-broken.webp',
      shows: 'At the swing set, one swing hangs crooked from a single chain. The other chain is broken, with a sharp end hanging down. Alex looks at it, surprised.',
      alt: { en: 'One swing has a broken chain.', es: 'Un columpio tiene la cadena rota.' } },
    leo: { file: '04-leo.webp',
      shows: 'Leo (a puppy) walks toward the broken swing, smiling. Finn stands nearby with arms down and shrugs.',
      alt: { en: 'Leo wants to use the broken swing.', es: 'Leo quiere usar el columpio roto.' } },
    warn: { file: '05-warn.webp',
      shows: 'Alex holds up an open hand toward Leo, who stops before the broken swing.',
      alt: { en: 'Alex warns Leo.', es: 'Alex le avisa a Leo.' } },
    report: { file: '06-report.webp',
      shows: 'Alex talks to Ms. Dot (a duck recess aide in a bright safety vest) and points toward the swing set.',
      alt: { en: 'Alex reports the broken swing.', es: 'Alex le avisa sobre el columpio roto.' } },
    sign: { file: '07-sign.webp',
      shows: 'The broken swing is tied up out of reach. A sign that says DO NOT USE hangs on it, and an orange cone stands below. Ms. Dot smiles at Alex.',
      alt: { en: 'Ms. Dot puts up a DO NOT USE sign.', es: 'La señora Dot pone un letrero de NO USAR.' } },
    finn: { file: '08-finn.webp',
      shows: 'Alex talks with Finn by the slide. Finn listens and nods.',
      alt: { en: 'Alex talks with Finn.', es: 'Alex habla con Finn.' } },
    fixed: { file: '09-fixed.webp',
      shows: 'A turtle worker in a yellow hard hat holds a wrench beside the swing, which now has two shiny new chains. Ms. Dot and Alex look on.',
      alt: { en: 'The swing is fixed.', es: 'El columpio está arreglado.' } },
    swing: { file: '10-swing.webp',
      shows: 'Alex and Leo swing high on the swing set, laughing. Finn waits beside the swings and cheers.',
      alt: { en: 'Alex and Leo swing, and Finn waits for a turn.', es: 'Alex y Leo se columpian, y Finn espera su turno.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'line', pic: 'line',
        en: ['At recess, Alex and Jamie waited in line for the slide.', 'Then Finn ran up and stepped right in front of them.'],
        es: ['En el recreo, Alex y Jamie esperaban en la fila para el resbaladero.', 'Entonces Finn llegó corriendo y se metió justo delante de ellos.'] },
      { id: 'words', pic: 'words',
        en: ['This was a small problem. Alex didn’t need a grown-up for it.', '“Finn, the line starts back there,” Alex said calmly. “Oops, sorry,” said Finn, and went to the back.'],
        es: ['Este era un problema chico. Alex no necesitaba a un adulto para eso.', '“Finn, la fila empieza allá atrás”, dijo Alex con calma. “Uy, perdón”, dijo Finn, y se fue al final de la fila.'] },
      { id: 'broken', pic: 'broken',
        en: ['After the slide, Alex ran to the swings. But one swing looked wrong.', 'A chain had snapped. The seat hung crooked, and a sharp piece of metal stuck out.'],
        es: ['Después del resbaladero, Alex corrió a los columpios. Pero un columpio se veía raro.', 'Una cadena se había roto. El asiento colgaba chueco, y salía un pedazo filoso de metal.'] },
      { id: 'leo', pic: 'leo',
        en: ['“I can still swing on it!” said Leo.', 'Finn shrugged. “Not our job. Someone else will tell.”'],
        es: ['“¡Igual me puedo columpiar!”, dijo Leo.', 'Finn se encogió de hombros. “No nos toca a nosotros. Alguien más va a avisar.”'] },
      { id: 'warn', pic: 'warn',
        en: ['Alex thought, “If everyone waits for someone else, nobody will tell. Someone could get hurt.” This was a big problem.', '“Leo, wait!” said Alex. “That swing is broken. Let’s use a different one.” Leo stepped back.'],
        es: ['Alex pensó: “Si todos esperan a que otro avise, nadie va a avisar. Alguien se puede lastimar.” Este era un problema grande.', '“¡Leo, espera!”, dijo Alex. “Ese columpio está roto. Usemos otro.” Leo se hizo para atrás.'] },
      { id: 'report', pic: 'report',
        en: ['Alex walked fast to Ms. Dot and told her what and where:', '“A swing on the swing set has a broken chain. It’s hanging down, and there’s a sharp piece.”'],
        es: ['Alex fue rápido con la señora Dot y le dijo qué pasaba y dónde:', '“Un columpio de los columpios tiene la cadena rota. Está colgando, y hay un pedazo filoso.”'] },
      { id: 'sign', pic: 'sign',
        en: ['Ms. Dot tied the broken swing up high and hung a sign: DO NOT USE.', '“Thank you for reporting it, Alex,” she said. “That’s not tattling. That’s keeping everyone safe.”'],
        es: ['La señora Dot amarró el columpio roto bien alto y colgó un letrero: NO USAR.', '“Gracias por avisarme, Alex”, dijo. “Eso no es acusar. Eso es cuidar a todos.”'] },
      { id: 'finn', pic: 'finn',
        en: ['“Why did you tell?” asked Finn. “Nobody was in trouble.”', '“Telling isn’t only about trouble,” said Alex. “It’s for when someone could get hurt.” Finn nodded. “I get it.”'],
        es: ['“¿Por qué avisaste?”, preguntó Finn. “Nadie estaba en problemas.”', '“Avisar no es solo por problemas”, dijo Alex. “Es para cuando alguien se puede lastimar.” Finn asintió. “Ya entiendo.”'] },
      { id: 'fixed', pic: 'fixed',
        en: ['The next week, a worker came to the playground with a big wrench.', 'Now the swing had two shiny new chains.'],
        es: ['La semana siguiente, un trabajador vino al patio con una llave grande.', 'Ahora el columpio tenía dos cadenas nuevas y brillantes.'] },
      { id: 'swing', pic: 'swing',
        en: ['Alex, Leo and Finn raced to the swings.', 'Alex and Leo swung higher and higher. Finn waited for a turn and cheered, “Go, go, go!”'],
        es: ['Alex, Leo y Finn corrieron a los columpios.', 'Alex y Leo se columpiaron cada vez más alto. Finn esperó su turno y gritó: “¡Arriba, arriba!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'words', look: 'words',
        q: { en: 'Finn cut in line. How did Alex fix that small problem?', es: 'Finn se metió en la fila. ¿Cómo arregló Alex ese problema chico?' },
        choices: [
          { icon: '📣', en: 'Ran to tell the principal', es: 'Corrió a decirle al director' },
          { icon: '😤', en: 'Pushed Finn out of the line', es: 'Empujó a Finn fuera de la fila' },
          { ok: true, icon: '🗣️', en: 'Calmly said where the line starts', es: 'Dijo con calma dónde empieza la fila' },
        ],
        hint: { en: 'Good try! Look at page {page:words}.', es: '¡Buen intento! Mira la página {page:words}.' },
        why: { en: 'Yes! Many small problems can be fixed with calm words.', es: '¡Sí! Muchos problemas chicos se arreglan con palabras tranquilas.' } },
      { kind: 'infer', after: 'leo', look: 'broken',
        q: { en: 'Why is the broken swing a big problem?', es: '¿Por qué el columpio roto es un problema grande?' },
        choices: [
          { ok: true, icon: '🩹', en: 'Someone could get hurt on it', es: 'Alguien se puede lastimar con él' },
          { icon: '⏳', en: 'It makes the line too long', es: 'Hace que la fila sea muy larga' },
          { icon: '🎨', en: 'It is the wrong color', es: 'Es del color equivocado' },
        ],
        hint: { en: 'Good try! Look at the sharp piece on page {page:broken}.', es: '¡Buen intento! Mira el pedazo filoso en la página {page:broken}.' },
        why: { en: 'Yes! A sharp, broken swing could hurt someone.', es: '¡Sí! Un columpio roto y filoso podría lastimar a alguien.' } },
      { kind: 'predict', after: 'leo', reveal: 'warn',
        q: { en: 'Finn says, “Someone else will tell.” What do you think Alex will do?', es: 'Finn dice: “Alguien más va a avisar.” ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🙈', en: 'Wait for someone else to tell', es: 'Esperar a que otro avise' },
          { clue: true, icon: '✋', en: 'Warn Leo and tell a grown-up', es: 'Avisarle a Leo y decirle a un adulto' },
          { icon: '🔧', en: 'Try to fix the chain alone', es: 'Tratar de arreglar la cadena sin ayuda' },
        ],
        clueWhy: { en: 'Good thinking! Don’t wait for someone else. You can be the one who tells.', es: '¡Bien pensado! No esperes a otra persona. Tú puedes ser quien avise.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'report', look: 'report',
        q: { en: 'What two things did Alex tell Ms. Dot?', es: '¿Qué dos cosas le dijo Alex a la señora Dot?' },
        choices: [
          { icon: '🍎', en: 'What Alex ate and who sat nearby', es: 'Qué comió Alex y quién se sentó cerca' },
          { ok: true, icon: '📍', en: 'What was wrong and where it was', es: 'Qué estaba mal y dónde estaba' },
          { icon: '⏰', en: 'What time it was and how long recess is', es: 'Qué hora era y cuánto dura el recreo' },
        ],
        hint: { en: 'Good try! Look at page {page:report}.', es: '¡Buen intento! Mira la página {page:report}.' },
        why: { en: 'Yes! “What” and “where” help a grown-up fix it fast.', es: '¡Sí! “Qué” y “dónde” ayudan a que un adulto lo arregle rápido.' } },
      { kind: 'vocab', after: 'finn', look: 'finn',
        q: { en: 'Alex said telling is for when…', es: 'Alex dijo que avisar es para cuando…' },
        choices: [
          { icon: '😈', en: 'you want someone to be in trouble', es: 'quieres que alguien se meta en problemas' },
          { icon: '🥱', en: 'you are bored at recess', es: 'te aburres en el recreo' },
          { ok: true, icon: '🛡️', en: 'someone could get hurt', es: 'alguien se puede lastimar' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:finn}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:finn}.' },
        why: { en: 'Yes! Telling keeps people safe.', es: '¡Sí! Avisar mantiene a la gente a salvo.' } },
    ],
    recap: [
      { kind: 'cause', look: 'sign',
        q: { en: 'Why did Ms. Dot hang a DO NOT USE sign?', es: '¿Por qué la señora Dot colgó un letrero de NO USAR?' },
        choices: [
          { ok: true, icon: '🚧', en: 'So nobody would use the broken swing before it was fixed', es: 'Para que nadie usara el columpio roto antes de arreglarlo' },
          { icon: '🙅', en: 'Because recess was over forever', es: 'Porque el recreo se había acabado para siempre' },
          { icon: '🎈', en: 'To decorate the playground', es: 'Para decorar el patio' },
        ],
        hint: { en: 'Good try! Look at page {page:sign}.', es: '¡Buen intento! Mira la página {page:sign}.' },
        why: { en: 'Yes! Alex’s report helped Ms. Dot keep everyone safe.', es: '¡Sí! El aviso de Alex ayudó a la señora Dot a cuidar a todos.' } },
      { kind: 'theme', look: 'warn',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🤷', en: 'Let someone else tell', es: 'Deja que otro avise' },
          { ok: true, icon: '⚖️', en: 'Fix small problems with words, and report big problems to a grown-up', es: 'Arregla los problemas chicos con palabras, y avísale a un adulto de los problemas grandes' },
          { icon: '🛝', en: 'Never play on swings', es: 'Nunca juegues en los columpios' },
        ],
        hint: { en: 'Good try! Think about Finn in line and the broken swing.', es: '¡Buen intento! Piensa en Finn en la fila y en el columpio roto.' },
        why: { en: 'Yes! You can be the one who tells.', es: '¡Sí! Tú puedes ser quien avise.' } },
    ],
    learned: {
      en: ['Small problems, like someone cutting in line, can often be fixed with calm words.', 'Big problems are things that could hurt someone. Report them to a grown-up right away.', 'Don’t wait for someone else to tell. You can be the one.', 'A good report says what is wrong and where it is.', 'Reporting a danger is not tattling. It keeps everyone safe.'],
      es: ['Los problemas chicos, como cuando alguien se mete en la fila, muchas veces se arreglan con palabras tranquilas.', 'Los problemas grandes son cosas que podrían lastimar a alguien. Avísale a un adulto enseguida.', 'No esperes a que otro avise. Tú puedes ser quien lo haga.', 'Un buen aviso dice qué está mal y dónde está.', 'Avisar de un peligro no es acusar. Mantiene a todos a salvo.'],
    },
  };

  BOOK_STORIES['reporting-safety--the-broken-swing'] = {
    topic: 'reporting-safety',
    title: { en: 'The Broken Swing', es: 'El columpio roto' },
    blurb: { en: 'A new story: Alex fixes a small problem with words and reports a broken swing before anyone gets hurt.', es: 'Un cuento nuevo: Alex arregla un problema chico con palabras y avisa de un columpio roto antes de que alguien se lastime.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
