/* ==========================================================================
   Hero Stories: "No Badge" — an ORIGINAL picture book for the Tattling vs.
   Telling (reporting) lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   In class, Finn keeps tapping on Alex's desk: a small problem, so Alex
   asks him to stop, and he does. Later, on a hall pass, Alex sees a grown-up
   Alex doesn't know, with no visitor badge, trying classroom door handles,
   and the side door propped open with a rock. Alex doesn't talk to the
   person, block them, or touch the door; Alex walks straight to the office
   and tells Ms. Lopez what, where, and what the person looks like. Ms. Lopez
   radios the principal, Mr. Diaz, and keeps Alex in the office. It turns
   out the grown-up was a dad dropping off a forgotten lunch who skipped
   sign-in. Alex feels embarrassed, but Mr. Diaz says the school would
   rather check a hundred times, and the propped door was a real danger.
   The next morning the dad waves, wearing a visitor badge.

   Guidance (school safety practice for students: report unknown adults
   without a visitor badge and propped-open doors to staff; don't approach
   or confront; a good report gives what, where and a description;
   "see something, say something" — it's okay if it turns out to be
   nothing).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/reporting-safety--no-badge/, painted from the Hero Movie world by
   videos/books/rep-badge.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the school hallway, Alex (lavender-white bunny, yellow hoodie) holds a hall pass and looks down the hall, alert.',
      alt: { en: 'Alex in the school hallway.', es: 'Alex en el pasillo de la escuela.' } },
    tap: { file: '01-tap.webp',
      shows: 'In the classroom, Finn (a fox) taps a pencil on Alex’s desk. Alex turns and talks to Finn calmly.',
      alt: { en: 'Alex asks Finn to stop tapping.', es: 'Alex le pide a Finn que deje de golpear el escritorio.' } },
    pass: { file: '02-pass.webp',
      shows: 'Ms. Bell (an elephant teacher) hands Alex a hall pass and a folded note.',
      alt: { en: 'Alex gets a hall pass.', es: 'Alex recibe un pase para el pasillo.' } },
    grownup: { file: '03-grownup.webp',
      shows: 'Down the hallway, a tall grown-up Alex doesn’t know (a sloth in a gray sweater and green cap) pulls on a classroom door handle. There is no badge on the sweater. Alex stops, far away.',
      alt: { en: 'A grown-up with no badge tries a door.', es: 'Un adulto sin gafete intenta abrir una puerta.' } },
    door: { file: '04-door.webp',
      shows: 'At the end of the hallway, the side door is propped open with a rock. Alex looks at it with a worried face.',
      alt: { en: 'The side door is propped open.', es: 'La puerta lateral está abierta con una piedra.' } },
    think: { file: '05-think.webp',
      shows: 'Close-up: Alex thinks. A thought bubble shows a walking figure heading to a door labeled OFFICE.',
      alt: { en: 'Alex decides what to do.', es: 'Alex decide qué hacer.' } },
    office: { file: '06-office.webp',
      shows: 'At the school office counter, Alex talks to Ms. Lopez (an otter in a teal cardigan) behind the counter. A sign on the counter says ALL VISITORS SIGN IN HERE.',
      alt: { en: 'Alex tells the office.', es: 'Alex le avisa a la oficina.' } },
    radio: { file: '07-radio.webp',
      shows: 'Ms. Lopez speaks into a walkie-talkie. Alex sits on a bench in the office and takes a deep breath.',
      alt: { en: 'Ms. Lopez calls the principal.', es: 'La señora López llama al director.' } },
    answer: { file: '08-answer.webp',
      shows: 'Mr. Diaz, the principal (a dog in a blue sweater), comes into the office and talks to Alex with a calm face.',
      alt: { en: 'Mr. Diaz explains what happened.', es: 'El señor Díaz explica lo que pasó.' } },
    hundred: { file: '09-hundred.webp',
      shows: 'Mr. Diaz smiles and holds out an open hand. Alex looks relieved. Ms. Lopez smiles behind the counter.',
      alt: { en: '“We would rather check a hundred times.”', es: '“Preferimos revisar cien veces.”' } },
    wave: { file: '10-wave.webp',
      shows: 'The next morning in the hallway, the sloth dad wears a bright VISITOR badge and waves. Alex waves back.',
      alt: { en: 'The dad waves, wearing a badge.', es: 'El papá saluda con su gafete puesto.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'tap', pic: 'tap',
        en: ['During math, Finn kept tapping his pencil on Alex’s desk. Tap, tap, tap.', 'It was annoying, but it was a small problem. “Finn, can you please stop tapping? I’m trying to focus.” Finn stopped.'],
        es: ['Durante la clase de matemáticas, Finn no dejaba de golpear el escritorio de Alex con su lápiz. Tac, tac, tac.', 'Era molesto, pero era un problema chico. “Finn, ¿puedes dejar de golpear, por favor? Me estoy tratando de concentrar.” Finn paró.'] },
      { id: 'pass', pic: 'pass',
        en: ['Later, Ms. Bell gave Alex a hall pass. “Please take this note to the library.”', 'At Alex’s school, every visitor signs in at the office and wears a bright visitor badge.'],
        es: ['Más tarde, la señora Bell le dio a Alex un pase para el pasillo. “Por favor, lleva esta nota a la biblioteca.”', 'En la escuela de Alex, todos los visitantes se registran en la oficina y usan un gafete de visitante bien visible.'] },
      { id: 'grownup', pic: 'grownup',
        en: ['Halfway down the hall, Alex stopped. A grown-up Alex had never seen was pulling on a classroom door.', 'Tall. Gray sweater. Green cap. And no visitor badge.'],
        es: ['A mitad del pasillo, Alex se detuvo. Un adulto que Alex nunca había visto estaba jalando la puerta de un salón.', 'Alto. Suéter gris. Gorra verde. Y sin gafete de visitante.'] },
      { id: 'door', pic: 'door',
        en: ['Then Alex noticed something else. The side door at the end of the hall was propped open with a rock.', 'That door is supposed to stay closed and locked.'],
        es: ['Luego Alex notó algo más. La puerta lateral al final del pasillo estaba abierta, sostenida con una piedra.', 'Esa puerta debe estar siempre cerrada con llave.'] },
      { id: 'think', pic: 'think',
        en: ['Alex didn’t go up to the person. Alex didn’t try to block anyone or close the door alone.', 'This was a big problem for a grown-up to check. Alex turned around and walked straight to the office.'],
        es: ['Alex no se acercó a la persona. Alex no trató de detener a nadie ni de cerrar la puerta sin ayuda.', 'Este era un problema grande que un adulto tenía que revisar. Alex se dio la vuelta y caminó directo a la oficina.'] },
      { id: 'office', pic: 'office',
        en: ['“Ms. Lopez,” said Alex, “there’s a grown-up with no badge in the second-grade hall by the art room, trying door handles.”', '“Tall, gray sweater, green cap. And the side door is propped open with a rock.”'],
        es: ['“Señora López”, dijo Alex, “hay un adulto sin gafete en el pasillo de segundo grado, junto al salón de arte, jalando las puertas.”', '“Es alto, con suéter gris y gorra verde. Y la puerta lateral está abierta con una piedra.”'] },
      { id: 'radio', pic: 'radio',
        en: ['Ms. Lopez picked up her walkie-talkie right away. “Mr. Diaz, please check the second-grade hall and the side door.”', '“You can wait here with me, Alex.” Alex sat on the bench and took a slow breath.'],
        es: ['La señora López tomó su radio enseguida. “Señor Díaz, por favor revise el pasillo de segundo grado y la puerta lateral.”', '“Puedes esperar aquí conmigo, Alex.” Alex se sentó en la banca y respiró despacio.'] },
      { id: 'answer', pic: 'answer',
        en: ['A few minutes later, Mr. Diaz, the principal, came in.', '“It was a dad bringing his son’s forgotten lunch,” he said. “He came in the side door and skipped the office. He has a badge now, and the door is shut.”'],
        es: ['Unos minutos después, entró el señor Díaz, el director.', '“Era un papá que traía el almuerzo que se le olvidó a su hijo”, dijo. “Entró por la puerta lateral y no pasó por la oficina. Ya tiene su gafete, y la puerta está cerrada.”'] },
      { id: 'hundred', pic: 'hundred',
        en: ['Alex’s face felt hot. “Sorry. I guess it was nothing.”', '“It wasn’t nothing,” said Mr. Diaz. “We would rather check a hundred times than miss one. And that open door was a real problem. Thank you, Alex.”'],
        es: ['A Alex se le puso la cara caliente. “Perdón. Creo que no era nada.”', '“Sí era algo”, dijo el señor Díaz. “Preferimos revisar cien veces que no darnos cuenta una vez. Y esa puerta abierta sí era un problema. Gracias, Alex.”'] },
      { id: 'wave', pic: 'wave',
        en: ['The next morning, Alex saw the same dad in the hall, wearing a bright VISITOR badge.', 'He waved. Alex waved back and smiled.'],
        es: ['A la mañana siguiente, Alex vio al mismo papá en el pasillo, con un gafete de VISITANTE bien visible.', 'Él saludó con la mano. Alex le devolvió el saludo y sonrió.'] },
    ],
    questions: [
      { kind: 'recall', after: 'tap', look: 'tap',
        q: { en: 'Finn kept tapping. How did Alex handle that small problem?', es: 'Finn no dejaba de golpear. ¿Cómo manejó Alex ese problema chico?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'Asked Finn politely to stop', es: 'Le pidió a Finn con amabilidad que parara' },
          { icon: '🚪', en: 'Left the classroom without asking', es: 'Salió del salón sin pedir permiso' },
          { icon: '😡', en: 'Yelled at Finn in front of everyone', es: 'Le gritó a Finn frente a todos' },
        ],
        hint: { en: 'Good try! Look at page {page:tap}.', es: '¡Buen intento! Mira la página {page:tap}.' },
        why: { en: 'Yes! Calm words fixed it. No grown-up needed.', es: '¡Sí! Unas palabras tranquilas lo arreglaron. No hizo falta un adulto.' } },
      { kind: 'infer', after: 'door', look: 'grownup',
        q: { en: 'Which details made Alex think a grown-up should check?', es: '¿Qué detalles hicieron que Alex pensara que un adulto tenía que revisar?' },
        choices: [
          { icon: '🧢', en: 'The person was wearing a cap', es: 'La persona llevaba gorra' },
          { ok: true, icon: '🪪', en: 'No visitor badge, trying doors, and a propped-open door', es: 'Sin gafete, jalando puertas, y una puerta abierta con una piedra' },
          { icon: '📏', en: 'The person was tall', es: 'La persona era alta' },
        ],
        hint: { en: 'Good try! Look at pages {page:grownup} and {page:door}.', es: '¡Buen intento! Mira las páginas {page:grownup} y {page:door}.' },
        why: { en: 'Yes! Those things together are worth reporting.', es: '¡Sí! Esas cosas juntas son motivo para avisar.' } },
      { kind: 'predict', after: 'door', reveal: 'think',
        q: { en: 'What do you think Alex will do next?', es: '¿Qué crees que hará Alex ahora?' },
        choices: [
          { icon: '🗣️', en: 'Go ask the grown-up who they are', es: 'Ir a preguntarle al adulto quién es' },
          { icon: '🚪', en: 'Run and close the side door alone', es: 'Correr a cerrar la puerta lateral sin ayuda' },
          { clue: true, icon: '🏫', en: 'Walk straight to the office and tell', es: 'Caminar directo a la oficina y avisar' },
        ],
        clueWhy: { en: 'Good thinking! Let a grown-up check. Your job is to tell.', es: '¡Bien pensado! Deja que un adulto revise. Tu trabajo es avisar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'office', look: 'office',
        q: { en: 'What did Alex include in the report?', es: '¿Qué incluyó Alex en su aviso?' },
        choices: [
          { icon: '🍕', en: 'What Alex wanted for lunch', es: 'Lo que Alex quería almorzar' },
          { ok: true, icon: '📍', en: 'What was happening, where, and what the person looked like', es: 'Qué pasaba, dónde, y cómo era la persona' },
          { icon: '🤔', en: 'A guess about the person’s name', es: 'Una suposición sobre el nombre de la persona' },
        ],
        hint: { en: 'Good try! Look at page {page:office}.', es: '¡Buen intento! Mira la página {page:office}.' },
        why: { en: 'Yes! What, where and a description help grown-ups act fast.', es: '¡Sí! Qué, dónde y una descripción ayudan a los adultos a actuar rápido.' } },
      { kind: 'feeling', after: 'hundred', look: 'hundred',
        q: { en: 'How did Alex feel when it turned out to be a dad?', es: '¿Qué sintió Alex cuando resultó que era un papá?' },
        choices: [
          { icon: '🥳', en: 'Excited', es: 'Emoción' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { ok: true, icon: '😳', en: 'Embarrassed', es: 'Vergüenza' },
        ],
        hint: { en: 'Good try! Look at page {page:hundred}.', es: '¡Buen intento! Mira la página {page:hundred}.' },
        why: { en: 'Yes! But Mr. Diaz said reporting was still the right choice.', es: '¡Sí! Pero el señor Díaz dijo que avisar igual fue lo correcto.' } },
    ],
    recap: [
      { kind: 'cause', look: 'hundred',
        q: { en: 'Why did Mr. Diaz thank Alex, even though it was a dad?', es: '¿Por qué el señor Díaz le dio las gracias a Alex, aunque era un papá?' },
        choices: [
          { ok: true, icon: '🛡️', en: 'Checking keeps everyone safe, and the open door was a real danger', es: 'Revisar mantiene a todos a salvo, y la puerta abierta sí era un peligro' },
          { icon: '🎁', en: 'Alex brought the dad a present', es: 'Alex le llevó un regalo al papá' },
          { icon: '🏃', en: 'Alex ran very fast', es: 'Alex corrió muy rápido' },
        ],
        hint: { en: 'Good try! Look at what Mr. Diaz said on page {page:hundred}.', es: '¡Buen intento! Mira lo que dijo el señor Díaz en la página {page:hundred}.' },
        why: { en: 'Yes! It’s okay if a report turns out to be nothing.', es: '¡Sí! Está bien si un aviso resulta no ser nada.' } },
      { kind: 'theme', look: 'think',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🕵️', en: 'Handle every danger by yourself', es: 'Resuelve cada peligro sin ayuda' },
          { icon: '🤐', en: 'Only report it if you are sure', es: 'Solo avisa si estás seguro' },
          { ok: true, icon: '📣', en: 'If something seems unsafe, tell a trusted adult, even if you’re not sure', es: 'Si algo parece peligroso, avísale a un adulto de confianza, aunque no tengas la certeza' },
        ],
        hint: { en: 'Good try! Think about what Alex did instead of going up to the person.', es: '¡Buen intento! Piensa en lo que hizo Alex en vez de acercarse a la persona.' },
        why: { en: 'Yes! See something, say something.', es: '¡Sí! Si ves algo, dilo.' } },
    ],
    learned: {
      en: ['Small problems, like someone tapping your desk, can often be handled with polite words.', 'At school, a grown-up you don’t know without a visitor badge, or a propped-open outside door, should be reported.', 'Don’t go up to the person or try to handle it yourself. Walk to a trusted adult.', 'A good report says what is happening, where, and what the person looks like.', 'It’s okay if it turns out to be nothing. Grown-ups would rather check.'],
      es: ['Los problemas chicos, como cuando alguien golpea tu escritorio, muchas veces se manejan con palabras amables.', 'En la escuela, hay que avisar de un adulto desconocido sin gafete de visitante, o de una puerta exterior abierta con algo.', 'No te acerques a la persona ni trates de resolverlo sin ayuda. Camina hacia un adulto de confianza.', 'Un buen aviso dice qué está pasando, dónde, y cómo es la persona.', 'Está bien si resulta no ser nada. Los adultos prefieren revisar.'],
    },
  };

  BOOK_STORIES['reporting-safety--no-badge'] = {
    topic: 'reporting-safety',
    title: { en: 'No Badge', es: 'Sin gafete' },
    blurb: { en: 'A new story: Alex sees a grown-up with no visitor badge and an open side door, and reports it to the office.', es: 'Un cuento nuevo: Alex ve a un adulto sin gafete de visitante y una puerta lateral abierta, y le avisa a la oficina.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
