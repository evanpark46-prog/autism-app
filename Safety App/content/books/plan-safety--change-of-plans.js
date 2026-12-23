/* ==========================================================================
   Hero Stories: "New Plan? Check In!" — an ORIGINAL picture book for the Making
   a Safety P.L.A.N. lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   After soccer practice, Leo invites Alex, Jamie and Finn to the plaza for
   lemonade; Leo's mom will drive. Alex texts Mom a full P.L.A.N.
   (Permission, Location, Activity, Names/Numbers) and gets a yes: home by
   six, text when you get there. At the plaza, Finn wants everyone to come
   to his house instead, where no grown-up is home until late. Alex says
   that's a new plan and checks in again. Mom says not today, since no
   grown-up will be there. Alex tells the group, Jamie and Leo stay too,
   and Finn decides the plaza is fine after all. Leo's mom drops Alex home
   before six.

   Guidance (P.L.A.N. for older kids: text all four parts; check in on
   arrival; when the plan changes, especially to a place with no adult,
   check again; it's okay to say "not this time").

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/plan-safety--change-of-plans/, painted from the Hero Movie world
   by videos/books/plan-change.
   Never use he/she for Alex or Jamie (the learner's own name can replace
   "Alex"); Spanish stays gender-neutral for both.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At the busy plaza, Alex (lavender-white bunny, yellow hoodie) looks at a phone with a thoughtful face while friends stand nearby.',
      alt: { en: 'Alex checks in about a new plan.', es: 'Alex avisa sobre un plan nuevo.' } },
    practice: { file: '01-practice.webp',
      shows: 'On the school field after practice, Leo (a puppy) holds a soccer ball and talks to Alex, Jamie (a deer) and Finn (a fox).',
      alt: { en: 'Leo invites everyone.', es: 'Leo invita a todos.' } },
    text: { file: '02-text.webp',
      shows: 'Close-up of Alex’s phone: a message made of pictures — a check mark, a map pin, a lemonade cup, three friends, and a phone.',
      alt: { en: 'Alex texts the plan.', es: 'Alex manda el plan por mensaje.' } },
    yes: { file: '03-yes.webp',
      shows: 'Alex grins at the phone. A reply bubble shows a thumbs-up and a clock at six.',
      alt: { en: 'Mom says yes.', es: 'Mamá dice que sí.' } },
    arrive: { file: '04-arrive.webp',
      shows: 'At the plaza lemonade stand, Leo’s mom (a grown-up puppy) buys lemonade for the kids. Alex types on the phone.',
      alt: { en: 'At the plaza.', es: 'En la plaza.' } },
    change: { file: '05-change.webp',
      shows: 'Finn waves his arms excitedly, pointing away from the plaza. Leo and Jamie look interested.',
      alt: { en: 'Finn has a new idea.', es: 'Finn tiene una idea nueva.' } },
    check: { file: '06-check.webp',
      shows: 'Alex steps a little away from the group and types on the phone with a serious face.',
      alt: { en: 'Alex checks in again.', es: 'Alex vuelve a avisar.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex talks to the friends with a calm face. Finn frowns a little. Jamie and Leo nod.',
      alt: { en: 'Alex tells the friends.', es: 'Alex les dice a sus amigos.' } },
    stay: { file: '08-stay.webp',
      shows: 'All four friends laugh together by the lemonade stand, holding cups. Leo’s mom smiles nearby.',
      alt: { en: 'Everyone stays at the plaza.', es: 'Todos se quedan en la plaza.' } },
    home: { file: '09-home.webp',
      shows: 'On the front porch, Mom greets Alex with a high five.',
      alt: { en: 'Home before six.', es: 'En casa antes de las seis.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'practice', pic: 'practice',
        en: ['After soccer practice, Leo bounced the ball and grinned.', '“My mom’s taking us to the plaza for lemonade. Want to come?” Jamie and Finn were in. Alex wanted to go too.'],
        es: ['Después del entrenamiento de fútbol, Leo botó el balón y sonrió.', '“Mi mamá nos va a llevar a la plaza por limonada. ¿Quieren venir?” Jamie y Finn dijeron que sí. Alex también quería ir.'] },
      { id: 'text', pic: 'text',
        en: ['Alex texted Mom the whole P.L.A.N.', '“Can I go? To the plaza lemonade stand, for about an hour, with Leo, Jamie and Finn. Leo’s mom is driving. Here’s her number.”'],
        es: ['Alex le mandó a mamá todo el P.L.A.N. por mensaje.', '“¿Puedo ir? Al puesto de limonada de la plaza, como una hora, con Leo, Jamie y Finn. La mamá de Leo maneja. Aquí está su número.”'] },
      { id: 'yes', pic: 'yes',
        en: ['Mom answered fast: “Yes! Home by six. Text me when you get there.”', 'Permission, Location, Activity, Names and Numbers. Done.'],
        es: ['Mamá contestó rápido: “¡Sí! En casa a las seis. Mándame un mensaje cuando llegues.”', 'Permiso, Lugar, Actividad, Nombres y números. Listo.'] },
      { id: 'arrive', pic: 'arrive',
        en: ['At the plaza, Leo’s mom bought everyone lemonade.', 'Alex texted Mom: “Here!”'],
        es: ['En la plaza, la mamá de Leo les compró limonada a todos.', 'Alex le escribió a mamá: “¡Ya llegué!”'] },
      { id: 'change', pic: 'change',
        en: ['Then Finn had an idea. “My parents are out until late. Let’s all go to my house and play video games!”', '“It’s just a few blocks,” he said. “We can walk.”'],
        es: ['Entonces Finn tuvo una idea. “Mis papás no van a estar hasta tarde. ¡Vamos todos a mi casa a jugar videojuegos!”', '“Está a unas cuadras”, dijo. “Podemos ir caminando.”'] },
      { id: 'check', pic: 'check',
        en: ['That sounded fun. But it wasn’t the plan. A new place, and no grown-up there.', 'Alex stepped aside and texted Mom: “Finn wants us to walk to his house. No grown-ups are home. Can I go?”'],
        es: ['Sonaba divertido. Pero no era el plan. Un lugar nuevo, y sin ningún adulto.', 'Alex se hizo a un lado y le escribió a mamá: “Finn quiere que vayamos caminando a su casa. No hay adultos ahí. ¿Puedo ir?”'] },
      { id: 'tell', pic: 'tell',
        en: ['Mom wrote back: “Not today, since no grown-up will be home. Thanks for checking. You can stay with Leo’s mom, or I’ll come get you.”', 'Alex told the group, “I can’t go this time. I’m staying here.” Finn groaned. “Come on!”'],
        es: ['Mamá contestó: “Hoy no, porque no va a haber ningún adulto. Gracias por preguntar. Puedes quedarte con la mamá de Leo, o yo paso por ti.”', 'Alex le dijo al grupo: “Esta vez no puedo ir. Me quedo aquí.” Finn se quejó. “¡Ándale!”'] },
      { id: 'stay', pic: 'stay',
        en: ['“Actually, I’ll stay too,” said Jamie. “Same,” said Leo. “Mom, can we get pretzels?”', 'Finn looked around and shrugged. “Okay, okay. The plaza is fun anyway.”'],
        es: ['“La verdad, yo también me quedo”, dijo Jamie. “Igual yo”, dijo Leo. “Mamá, ¿podemos comprar pretzels?”', 'Finn miró a su alrededor y se encogió de hombros. “Bueno, bueno. La plaza también es divertida.”'] },
      { id: 'home', pic: 'home',
        en: ['At five fifty-five, Leo’s mom dropped Alex off at home.', '“You made a plan, you checked in when you got there, and you checked in again when it changed,” said Mom. “That’s exactly how a plan works.”'],
        es: ['A las cinco cincuenta y cinco, la mamá de Leo dejó a Alex en casa.', '“Hiciste un plan, avisaste cuando llegaste y volviste a avisar cuando cambió”, dijo mamá. “Así es justo como funciona un plan.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'text', look: 'text',
        q: { en: 'What did Alex include in the text to Mom?', es: '¿Qué incluyó Alex en el mensaje a mamá?' },
        choices: [
          { ok: true, icon: '📝', en: 'Where, what, who, and Leo’s mom’s number', es: 'Dónde, qué, con quién y el número de la mamá de Leo' },
          { icon: '😀', en: 'Just a smiley face', es: 'Solo una carita feliz' },
          { icon: '🥤', en: 'Only the lemonade flavor', es: 'Solo el sabor de la limonada' },
        ],
        hint: { en: 'Good try! Look at page {page:text}.', es: '¡Buen intento! Mira la página {page:text}.' },
        why: { en: 'Yes! A full P.L.A.N. gives your grown-up everything they need.', es: '¡Sí! Un P.L.A.N. completo le da a tu adulto todo lo que necesita.' } },
      { kind: 'recall', after: 'arrive', look: 'arrive',
        q: { en: 'What did Alex do after getting to the plaza?', es: '¿Qué hizo Alex al llegar a la plaza?' },
        choices: [
          { icon: '📸', en: 'Posted a photo', es: 'Publicó una foto' },
          { ok: true, icon: '📲', en: 'Texted Mom “Here!”', es: 'Le escribió a mamá “¡Ya llegué!”' },
          { icon: '🙈', en: 'Turned off the phone', es: 'Apagó el teléfono' },
        ],
        hint: { en: 'Good try! Look at page {page:arrive}.', es: '¡Buen intento! Mira la página {page:arrive}.' },
        why: { en: 'Yes! Checking in when you arrive is part of the plan.', es: '¡Sí! Avisar cuando llegas es parte del plan.' } },
      { kind: 'infer', after: 'change', look: 'change',
        q: { en: 'What made Finn’s idea a big change from the plan?', es: '¿Qué hacía que la idea de Finn fuera un gran cambio al plan?' },
        choices: [
          { icon: '🎮', en: 'Video games are bad', es: 'Los videojuegos son malos' },
          { icon: '🥤', en: 'They would miss lemonade', es: 'Se quedarían sin limonada' },
          { ok: true, icon: '🏠', en: 'A new place, and no grown-up would be there', es: 'Un lugar nuevo, y sin ningún adulto' },
        ],
        hint: { en: 'Good try! Look at page {page:check}.', es: '¡Buen intento! Mira la página {page:check}.' },
        why: { en: 'Yes! New place plus no adult means check in first.', es: '¡Sí! Un lugar nuevo y sin adultos quiere decir que primero hay que avisar.' } },
      { kind: 'predict', after: 'change', reveal: 'check',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🚶', en: 'Walk to Finn’s house with everyone', es: 'Ir caminando a casa de Finn con todos' },
          { clue: true, icon: '📱', en: 'Check in with Mom about the new plan', es: 'Avisarle a mamá sobre el plan nuevo' },
          { icon: '🤐', en: 'Go, and tell Mom later', es: 'Ir, y decirle a mamá después' },
        ],
        clueWhy: { en: 'Good thinking! A new plan needs a new check.', es: '¡Bien pensado! Un plan nuevo necesita una nueva revisión.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'tell', look: 'tell',
        q: { en: 'How might Alex have felt saying “I can’t go this time”?', es: '¿Qué pudo haber sentido Alex al decir “Esta vez no puedo ir”?' },
        choices: [
          { ok: true, icon: '😬', en: 'A little awkward, but sure', es: 'Un poco de incomodidad, pero con seguridad' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { icon: '😡', en: 'Furious at Mom', es: 'Furia contra mamá' },
        ],
        hint: { en: 'Good try! Think about Finn groaning on page {page:tell}.', es: '¡Buen intento! Piensa en cómo se quejó Finn en la página {page:tell}.' },
        why: { en: 'Yes! Saying no to friends can feel awkward, and it can still be the right call.', es: '¡Sí! Decirles que no a tus amigos puede ser incómodo, y aun así ser lo correcto.' } },
    ],
    recap: [
      { kind: 'cause', look: 'stay',
        q: { en: 'What happened after Alex said “I’m staying here”?', es: '¿Qué pasó después de que Alex dijo “Me quedo aquí”?' },
        choices: [
          { icon: '🏃', en: 'Everyone left Alex alone', es: 'Todos dejaron a Alex sin compañía' },
          { ok: true, icon: '🤝', en: 'Jamie and Leo stayed too, and so did Finn', es: 'Jamie y Leo también se quedaron, y Finn igual' },
          { icon: '😢', en: 'Alex went home crying', es: 'Alex se fue a casa llorando' },
        ],
        hint: { en: 'Good try! Look at page {page:stay}.', es: '¡Buen intento! Mira la página {page:stay}.' },
        why: { en: 'Yes! One person speaking up can help everyone make a safe choice.', es: '¡Sí! Cuando una persona habla, puede ayudar a todos a tomar una decisión segura.' } },
      { kind: 'theme', look: 'check',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🔒', en: 'Never go anywhere with friends', es: 'Nunca vayas a ningún lado con tus amigos' },
          { icon: '🤫', en: 'Only tell your grown-up the first plan', es: 'Solo dile a tu adulto el primer plan' },
          { ok: true, icon: '🔁', en: 'Make a P.L.A.N., and check in again whenever it changes', es: 'Haz un P.L.A.N., y vuelve a avisar cada vez que cambie' },
        ],
        hint: { en: 'Good try! Think about Alex’s two texts.', es: '¡Buen intento! Piensa en los dos mensajes de Alex.' },
        why: { en: 'Yes! Plans change. Check-ins keep you safe.', es: '¡Sí! Los planes cambian. Avisar te mantiene a salvo.' } },
    ],
    learned: {
      en: ['Text all four parts of your P.L.A.N.: Permission, Location, Activity, Names and Numbers.', 'Check in when you get there.', 'If the plan changes, check in again before you go anywhere new.', 'A place with no grown-up at home is a big change. Always ask first.', 'It’s okay to say “not this time,” even if friends groan.'],
      es: ['Manda las cuatro partes de tu P.L.A.N.: Permiso, Lugar, Actividad, Nombres y números.', 'Avisa cuando llegues.', 'Si el plan cambia, vuelve a avisar antes de ir a otro lugar.', 'Un lugar sin ningún adulto en casa es un cambio grande. Siempre pregunta primero.', 'Está bien decir “esta vez no”, aunque tus amigos se quejen.'],
    },
  };

  BOOK_STORIES['plan-safety--change-of-plans'] = {
    topic: 'plan-safety',
    title: { en: 'New Plan? Check In!', es: '¿Plan nuevo? ¡Avisa!' },
    blurb: { en: 'A new story: Alex texts Mom a full P.L.A.N. for the plaza, then checks in again when Finn wants everyone at his empty house.', es: 'Un cuento nuevo: Alex le manda a mamá un P.L.A.N. completo para ir a la plaza, y vuelve a avisar cuando Finn quiere que todos vayan a su casa sin adultos.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
