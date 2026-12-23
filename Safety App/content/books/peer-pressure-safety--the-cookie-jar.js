/* ==========================================================================
   Hero Stories: "The Cookie Jar" — an ORIGINAL picture book for the
   Peer Pressure lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Ms. Bell steps into the hall for a minute. Finn and Ruby dare Alex to grab
   a cookie from the jar on her desk: "She won't notice! Everyone already
   took one." Alex's heart beats fast; Alex stops and thinks, then says no
   and gives a reason. Leo stands with Alex: "Me neither." When Ms. Bell
   comes back, Alex asks the right way, and Ms. Bell says everyone gets a
   cookie after lunch.

   Guidance (peer pressure, early grades: "everyone is doing it" is not a
   reason; stop and think "Is this okay?"; say no and give your reason;
   stand with a friend who agrees; ask a grown-up the right way).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/peer-pressure-safety--the-cookie-jar/, painted from the Hero
   Movie world by videos/books/peer-cookie.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Ms. Bell (an elephant teacher) holds out a big glass cookie jar. Alex (lavender-white bunny, yellow hoodie) and Leo (a puppy) smile, each holding a cookie.',
      alt: { en: 'Alex, Leo, Ms. Bell and the cookie jar.', es: 'Alex, Leo, la maestra Bell y el frasco de galletas.' } },
    jar: { file: '01-jar.webp',
      shows: 'A big glass jar full of cookies sits on Ms. Bell’s desk. Ms. Bell waves as she steps toward the door.',
      alt: { en: 'The cookie jar on Ms. Bell’s desk.', es: 'El frasco de galletas en el escritorio de la maestra Bell.' } },
    dare: { file: '02-dare.webp',
      shows: 'Finn (a fox) grins and points at the cookie jar. Ruby stands next to Finn. Alex looks at the jar.',
      alt: { en: 'Finn dares Alex to take a cookie.', es: 'Finn reta a Alex a tomar una galleta.' } },
    everyone: { file: '03-everyone.webp',
      shows: 'Ruby spreads both arms wide, saying “everyone.” Finn laughs. Alex looks unsure.',
      alt: { en: '“Everyone already took one!”', es: '“¡Ya todos tomaron una!”' } },
    think: { file: '04-think.webp',
      shows: 'Close-up of Alex with a hand on the chin, thinking. A little red heart beats fast, and a thought bubble shows the cookie jar with a question mark.',
      alt: { en: 'Alex stops to think.', es: 'Alex se detiene a pensar.' } },
    no: { file: '05-no.webp',
      shows: 'Alex holds up a hand and speaks calmly. Finn and Ruby look surprised.',
      alt: { en: 'Alex says no and gives a reason.', es: 'Alex dice que no y da una razón.' } },
    leo: { file: '06-leo.webp',
      shows: 'Leo steps up and stands right next to Alex, smiling. Finn and Ruby shrug.',
      alt: { en: 'Leo stands with Alex.', es: 'Leo se pone del lado de Alex.' } },
    ask: { file: '07-ask.webp',
      shows: 'Ms. Bell is back at her desk. Alex raises a hand to ask a question. Leo stands next to Alex.',
      alt: { en: 'Alex asks Ms. Bell.', es: 'Alex le pregunta a la maestra Bell.' } },
    after: { file: '08-after.webp',
      shows: 'After lunch, Ms. Bell holds out the cookie jar. Alex, Leo and Finn each hold a cookie and smile.',
      alt: { en: 'Cookies for everyone after lunch.', es: 'Galletas para todos después del almuerzo.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'jar', pic: 'jar',
        en: ['Ms. Bell kept a big jar of cookies on her desk.', 'One day, she said, “I’ll be right back,” and stepped into the hall.'],
        es: ['La maestra Bell tenía un frasco grande de galletas en su escritorio.', 'Un día dijo: “Ya vuelvo”, y salió al pasillo.'] },
      { id: 'dare', pic: 'dare',
        en: ['Finn grinned and pointed at the jar.', '“Alex, grab a cookie! She won’t notice.”'],
        es: ['Finn sonrió y señaló el frasco.', '“¡Alex, agarra una galleta! No se va a dar cuenta.”'] },
      { id: 'everyone', pic: 'everyone',
        en: ['“Everyone already took one,” said Ruby.', '“Come on, it’s just one cookie!”'],
        es: ['“Ya todos tomaron una”, dijo Ruby.', '“¡Ándale, es solo una galleta!”'] },
      { id: 'think', pic: 'think',
        en: ['Alex’s heart beat fast. Cookies are yummy.', 'But Alex stopped to think: “Is this okay?”'],
        es: ['A Alex le latía rápido el corazón. Las galletas son ricas.', 'Pero Alex se detuvo a pensar: “¿Esto está bien?”'] },
      { id: 'no', pic: 'no',
        en: ['“No,” said Alex. “Those are Ms. Bell’s cookies.', 'We should not take them without asking.”'],
        es: ['“No”, dijo Alex. “Esas galletas son de la maestra Bell.', 'No debemos tomarlas sin pedir permiso.”'] },
      { id: 'leo', pic: 'leo',
        en: ['Leo stepped up next to Alex. “Me neither,” said Leo.', 'Finn and Ruby shrugged and went back to their seats.'],
        es: ['Leo se paró junto a Alex. “Yo tampoco”, dijo Leo.', 'Finn y Ruby se encogieron de hombros y volvieron a sus lugares.'] },
      { id: 'ask', pic: 'ask',
        en: ['When Ms. Bell came back, Alex raised a hand.', '“May we have a cookie, please?”'],
        es: ['Cuando la maestra Bell regresó, Alex levantó la mano.', '“¿Podemos comer una galleta, por favor?”'] },
      { id: 'after', pic: 'after',
        en: ['Ms. Bell smiled. “Thank you for asking. That is honesty!', 'Everyone gets one after lunch.” And everyone did.'],
        es: ['La maestra Bell sonrió. “Gracias por preguntar. ¡Eso es actuar con honestidad!', 'Todos comerán una después del almuerzo.” Y así fue.'] },
    ],
    questions: [
      { kind: 'recall', after: 'jar', look: 'jar',
        q: { en: 'Where were the cookies?', es: '¿Dónde estaban las galletas?' },
        choices: [
          { icon: '🎒', en: 'In Alex’s backpack', es: 'En la mochila de Alex' },
          { ok: true, icon: '🫙', en: 'In a jar on Ms. Bell’s desk', es: 'En un frasco en el escritorio de la maestra Bell' },
          { icon: '🏠', en: 'In the kitchen at home', es: 'En la cocina de la casa' },
        ],
        hint: { en: 'Good try! Look at page {page:jar}.', es: '¡Buen intento! Mira la página {page:jar}.' },
        why: { en: 'Yes! The cookie jar was on Ms. Bell’s desk.', es: '¡Sí! El frasco estaba en el escritorio de la maestra Bell.' } },
      { kind: 'infer', after: 'everyone', look: 'everyone',
        q: { en: 'Why did Ruby say, “Everyone already took one”?', es: '¿Por qué Ruby dijo: “Ya todos tomaron una”?' },
        choices: [
          { ok: true, icon: '👥', en: 'To make Alex feel like everybody was doing it', es: 'Para que Alex sintiera que todos lo estaban haciendo' },
          { icon: '🔢', en: 'To help Alex count cookies', es: 'Para ayudar a Alex a contar galletas' },
          { icon: '👩‍🏫', en: 'Because Ms. Bell said it was okay', es: 'Porque la maestra Bell dijo que estaba bien' },
        ],
        hint: { en: 'Good try! Did Ms. Bell say it was okay? Look at page {page:jar}.', es: '¡Buen intento! ¿La maestra Bell dijo que estaba bien? Mira la página {page:jar}.' },
        why: { en: 'Yes! “Everyone is doing it” is a way to push someone. It is not a good reason.', es: '¡Sí! “Todos lo hacen” es una forma de presionar. No es una buena razón.' } },
      { kind: 'predict', after: 'think', reveal: 'no',
        q: { en: 'Alex asked, “Is this okay?” What do you think Alex will do?', es: 'Alex se preguntó: “¿Esto está bien?”. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🍪', en: 'Grab two cookies', es: 'Agarrar dos galletas' },
          { clue: true, icon: '✋', en: 'Say no and give a reason', es: 'Decir que no y dar una razón' },
          { icon: '🙈', en: 'Hide under a table', es: 'Esconderse debajo de una mesa' },
        ],
        clueWhy: { en: 'Good thinking! Taking without asking is not okay.', es: '¡Bien pensado! Tomar algo sin pedir permiso no está bien.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'leo', look: 'leo',
        q: { en: 'How do you think Alex felt when Leo said, “Me neither”?', es: '¿Cómo crees que se sintió Alex cuando Leo dijo: “Yo tampoco”?' },
        choices: [
          { icon: '😠', en: 'Angry', es: 'Con enojo' },
          { ok: true, icon: '😊', en: 'Glad to have a friend on the same side', es: 'Con alegría de tener un amigo del mismo lado' },
          { icon: '😨', en: 'Scared', es: 'Con miedo' },
        ],
        hint: { en: 'Good try! Look at Alex and Leo on page {page:leo}.', es: '¡Buen intento! Mira a Alex y a Leo en la página {page:leo}.' },
        why: { en: 'Yes! Saying no is easier with a friend next to you.', es: '¡Sí! Decir que no es más fácil con un amigo a tu lado.' } },
      { kind: 'vocab', after: 'after', look: 'after',
        q: { en: 'Ms. Bell said, “That is honesty!” What does honesty mean?', es: 'La maestra Bell dijo: “¡Eso es actuar con honestidad!”. ¿Qué significa honestidad?' },
        choices: [
          { icon: '🏃', en: 'Being the fastest', es: 'Ser lo más rápido posible' },
          { icon: '📢', en: 'Talking loudly', es: 'Hablar fuerte' },
          { ok: true, icon: '🤝', en: 'Telling the truth and not taking what is not yours', es: 'Decir la verdad y no tomar lo que no es tuyo' },
        ],
        hint: { en: 'Good try! Think about what Alex did instead of grabbing a cookie.', es: '¡Buen intento! Piensa en lo que hizo Alex en vez de agarrar una galleta.' },
        why: { en: 'Yes! Alex asked instead of taking. That is honesty.', es: '¡Sí! Alex preguntó en vez de tomar. Eso es honestidad.' } },
    ],
    recap: [
      { kind: 'cause', look: 'no',
        q: { en: 'Why did Alex say no to Finn and Ruby?', es: '¿Por qué Alex les dijo que no a Finn y a Ruby?' },
        choices: [
          { icon: '🤢', en: 'Alex does not like cookies', es: 'A Alex no le gustan las galletas' },
          { ok: true, icon: '🙅', en: 'Taking things without asking is not okay', es: 'Tomar cosas sin pedir permiso no está bien' },
          { icon: '😠', en: 'Alex was mad at Finn', es: 'Alex sentía enojo con Finn' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:no}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:no}.' },
        why: { en: 'Yes! The cookies were Ms. Bell’s, so Alex asked first.', es: '¡Sí! Las galletas eran de la maestra Bell, así que Alex preguntó primero.' } },
      { kind: 'theme', look: 'ask',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🐑', en: 'Do whatever everyone else does', es: 'Hacer lo que hacen todos' },
          { icon: '🚫', en: 'Never eat cookies at school', es: 'Nunca comer galletas en la escuela' },
          { ok: true, icon: '💪', en: 'You can say no to friends when something is not okay, and ask the right way', es: 'Puedes decirles que no a tus amigos cuando algo no está bien, y pedir las cosas como se debe' },
        ],
        hint: { en: 'Good try! Think about what Alex said and did.', es: '¡Buen intento! Piensa en lo que Alex dijo e hizo.' },
        why: { en: 'Yes! Alex said no, then asked the right way.', es: '¡Sí! Alex dijo que no y después pidió las cosas como se debe.' } },
    ],
    learned: {
      en: ['“Everyone is doing it” is not a good reason.', 'Stop and think: “Is this okay?”', 'Say no, and give your reason.', 'Stand with a friend who agrees.', 'Ask a grown-up the right way.'],
      es: ['“Todos lo hacen” no es una buena razón.', 'Detente a pensar: “¿Esto está bien?”', 'Di que no y da tu razón.', 'Ponte del lado de alguien que piensa igual.', 'Pídele las cosas a un adulto como se debe.'],
    },
  };

  BOOK_STORIES['peer-pressure-safety--the-cookie-jar'] = {
    topic: 'peer-pressure-safety',
    title: { en: 'The Cookie Jar', es: 'El frasco de galletas' },
    blurb: { en: 'A new story: friends dare Alex to sneak a cookie from Ms. Bell’s jar. “Everyone already took one!” Alex stops, thinks, and says no.', es: 'Un cuento nuevo: unos amigos retan a Alex a tomar a escondidas una galleta del frasco de la maestra Bell. “¡Ya todos tomaron una!” Alex se detiene, piensa y dice que no.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
