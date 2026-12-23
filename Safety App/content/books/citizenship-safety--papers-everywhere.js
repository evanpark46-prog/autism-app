/* ==========================================================================
   Hero Stories: "Papers Everywhere" — an ORIGINAL picture book for the
   Being a Good Bystander (citizenship) lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   The bell rings and Kai's folder slips: papers fly all over the hallway.
   Gus laughs ("Butterfingers!") and other kids step over the papers. Kai's
   face turns red. Alex stops: "It's not funny. Anyone can drop things," and
   starts picking up papers. Leo sees Alex helping and stops too, then Ruby.
   Soon every paper is back. Ms. Bell: "One helper made more helpers."

   Guidance (bystander effect, early grades: don't just walk by; laughing at
   a mistake is unkind; you can say "It's not funny"; start helping and
   others often join; a good bystander helps or gets a grown-up).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/citizenship-safety--papers-everywhere/, painted from the Hero
   Movie world by videos/books/citi-papers.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the school hallway, Alex (lavender-white bunny, yellow hoodie), Kai (a hedgehog) and Leo (a puppy) each hold a stack of papers and smile.',
      alt: { en: 'Alex, Kai and Leo with the papers.', es: 'Alex, Kai y Leo con los papeles.' } },
    bell: { file: '01-bell.webp',
      shows: 'In the school hallway, Kai looks surprised as papers fly out of a red folder and scatter on the floor.',
      alt: { en: 'Kai’s papers fly everywhere.', es: 'Los papeles de Kai vuelan por todas partes.' } },
    laugh: { file: '02-laugh.webp',
      shows: 'Gus (a raccoon in a red hoodie) laughs and points at the papers on the floor.',
      alt: { en: 'Gus laughs.', es: 'Gus se ríe.' } },
    kai: { file: '03-kai.webp',
      shows: 'Close-up of Kai looking down at the papers with red cheeks and droopy eyes.',
      alt: { en: 'Kai feels embarrassed.', es: 'Kai siente vergüenza.' } },
    stop: { file: '04-stop.webp',
      shows: 'Alex holds up a hand toward Gus with a calm, serious face. Gus stops laughing.',
      alt: { en: '“It’s not funny.”', es: '“No es gracioso.”' } },
    help: { file: '05-help.webp',
      shows: 'Alex holds a few papers and hands them to Kai. More papers lie on the floor.',
      alt: { en: 'Alex helps Kai.', es: 'Alex ayuda a Kai.' } },
    leo: { file: '06-leo.webp',
      shows: 'Leo and Ruby (a mouse) come over, each holding papers. Alex and Kai smile.',
      alt: { en: 'Leo and Ruby help too.', es: 'Leo y Ruby también ayudan.' } },
    thanks: { file: '07-thanks.webp',
      shows: 'Kai hugs the full red folder and smiles big. Alex, Leo and Ruby smile.',
      alt: { en: 'Kai says thank you.', es: 'Kai da las gracias.' } },
    teacher: { file: '08-teacher.webp',
      shows: 'Ms. Bell (an elephant teacher) smiles at Alex in the hallway.',
      alt: { en: 'Ms. Bell talks to Alex.', es: 'La maestra Bell habla con Alex.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'bell', pic: 'bell',
        en: ['The bell rang, and everyone rushed down the hall.', 'Kai’s folder slipped. Papers flew everywhere!'],
        es: ['Sonó la campana y todos salieron deprisa por el pasillo.', 'A Kai se le resbaló la carpeta. ¡Los papeles volaron por todas partes!'] },
      { id: 'laugh', pic: 'laugh',
        en: ['“Ha! Butterfingers!” laughed Gus.', 'Other kids stepped over the papers and kept walking.'],
        es: ['“¡Ja! ¡Manos de mantequilla!”, se rio Gus.', 'Otros niños pasaron por encima de los papeles y siguieron caminando.'] },
      { id: 'kai', pic: 'kai',
        en: ['Kai looked down at the mess.', 'Kai’s face turned red.'],
        es: ['Kai miró el desorden en el piso.', 'La cara de Kai se puso roja.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex stopped walking. “It’s not funny,” Alex told Gus.', '“Anyone can drop things.”'],
        es: ['Alex dejó de caminar. “No es gracioso”, le dijo Alex a Gus.', '“A cualquiera se le pueden caer las cosas.”'] },
      { id: 'help', pic: 'help',
        en: ['Alex picked up some papers.', '“I’ll help you, Kai.”'],
        es: ['Alex recogió algunos papeles.', '“Yo te ayudo, Kai.”'] },
      { id: 'leo', pic: 'leo',
        en: ['Leo saw Alex helping and stopped too. Then Ruby stopped.', 'Soon every paper was picked up.'],
        es: ['Leo vio que Alex ayudaba y también se detuvo. Luego se detuvo Ruby.', 'Pronto recogieron todos los papeles.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['Kai hugged the folder.', '“Thanks, everyone!”'],
        es: ['Kai abrazó la carpeta.', '“¡Gracias a todos!”'] },
      { id: 'teacher', pic: 'teacher',
        en: ['Ms. Bell saw it all. “Alex, you were a good bystander.', 'One helper made more helpers!”'],
        es: ['La maestra Bell lo vio todo. “Alex, hiciste lo que hace un buen testigo.', '¡Una persona que ayuda hace que otras ayuden!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'bell', look: 'bell',
        q: { en: 'What happened to Kai’s folder?', es: '¿Qué le pasó a la carpeta de Kai?' },
        choices: [
          { ok: true, icon: '📄', en: 'It slipped, and papers flew everywhere', es: 'Se resbaló y los papeles volaron por todas partes' },
          { icon: '💧', en: 'It got wet in the rain', es: 'Se mojó con la lluvia' },
          { icon: '🎒', en: 'It was left at home', es: 'Se quedó en la casa' },
        ],
        hint: { en: 'Good try! Look at page {page:bell}.', es: '¡Buen intento! Mira la página {page:bell}.' },
        why: { en: 'Yes! The papers flew all over the hallway.', es: '¡Sí! Los papeles volaron por todo el pasillo.' } },
      { kind: 'feeling', after: 'kai', look: 'kai',
        q: { en: 'How do you think Kai felt?', es: '¿Cómo crees que se sintió Kai?' },
        choices: [
          { icon: '😎', en: 'Proud', es: 'Con orgullo' },
          { ok: true, icon: '😳', en: 'Embarrassed', es: 'Con vergüenza' },
          { icon: '😴', en: 'Sleepy', es: 'Con sueño' },
        ],
        hint: { en: 'Good try! Look at Kai’s face on page {page:kai}.', es: '¡Buen intento! Mira la cara de Kai en la página {page:kai}.' },
        why: { en: 'Yes! A red face can mean someone feels embarrassed.', es: '¡Sí! Una cara roja puede querer decir que alguien siente vergüenza.' } },
      { kind: 'infer', after: 'stop', look: 'stop',
        q: { en: 'Why did Alex tell Gus, “It’s not funny”?', es: '¿Por qué Alex le dijo a Gus: “No es gracioso”?' },
        choices: [
          { icon: '👑', en: 'Alex wanted to be the boss', es: 'Alex quería mandar' },
          { icon: '👂', en: 'Alex did not hear the joke', es: 'Alex no oyó el chiste' },
          { ok: true, icon: '💛', en: 'Laughing at someone’s mistake is unkind', es: 'Reírse del error de alguien no es amable' },
        ],
        hint: { en: 'Good try! Think about how Kai felt on page {page:kai}.', es: '¡Buen intento! Piensa en cómo se sentía Kai en la página {page:kai}.' },
        why: { en: 'Yes! Laughing made Kai feel worse.', es: '¡Sí! Las risas hacían sentir peor a Kai.' } },
      { kind: 'predict', after: 'help', reveal: 'leo',
        q: { en: 'Alex is helping Kai. What do you think the other kids will do?', es: 'Alex está ayudando a Kai. ¿Qué crees que harán los otros niños?' },
        choices: [
          { icon: '😂', en: 'Laugh even more', es: 'Reírse todavía más' },
          { clue: true, icon: '🤝', en: 'Stop and help too', es: 'Detenerse y ayudar también' },
          { icon: '🏃', en: 'Run away', es: 'Salir corriendo' },
        ],
        clueWhy: { en: 'Good thinking! When one person helps, others often join in.', es: '¡Bien pensado! Cuando alguien ayuda, otros muchas veces se unen.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'teacher', look: 'teacher',
        q: { en: 'Ms. Bell called Alex a good bystander. What is a bystander?', es: 'La maestra Bell habló de ser un buen testigo. ¿Qué es un testigo?' },
        choices: [
          { icon: '🚌', en: 'A person who drives a bus', es: 'Una persona que maneja un autobús' },
          { ok: true, icon: '👀', en: 'A person who sees something happen nearby', es: 'Una persona que ve algo que pasa cerca' },
          { icon: '🧍', en: 'A person who waits in line', es: 'Una persona que espera en la fila' },
        ],
        hint: { en: 'Good try! Think about what Alex saw in the hallway.', es: '¡Buen intento! Piensa en lo que vio Alex en el pasillo.' },
        why: { en: 'Yes! A good bystander sees a problem and helps.', es: '¡Sí! Un buen testigo ve un problema y ayuda.' } },
    ],
    recap: [
      { kind: 'cause', look: 'leo',
        q: { en: 'Why did Leo and Ruby stop to help?', es: '¿Por qué Leo y Ruby se detuvieron a ayudar?' },
        choices: [
          { ok: true, icon: '👀', en: 'They saw Alex helping', es: 'Vieron que Alex ayudaba' },
          { icon: '👩‍🏫', en: 'Ms. Bell told them to', es: 'La maestra Bell se lo pidió' },
          { icon: '📄', en: 'They dropped papers too', es: 'A ellos también se les cayeron papeles' },
        ],
        hint: { en: 'Good try! Look at page {page:leo}.', es: '¡Buen intento! Mira la página {page:leo}.' },
        why: { en: 'Yes! One helper made more helpers.', es: '¡Sí! Una persona que ayuda hace que otras ayuden.' } },
      { kind: 'theme', look: 'help',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '⏰', en: 'Keep walking so you are not late', es: 'Sigue caminando para no llegar tarde' },
          { ok: true, icon: '🤝', en: 'Don’t just walk by. When you help, others may help too', es: 'No pases de largo. Cuando ayudas, otros pueden ayudar también' },
          { icon: '😂', en: 'Laugh along so you fit in', es: 'Ríete con los demás para encajar' },
        ],
        hint: { en: 'Good try! Think about what happened after Alex helped.', es: '¡Buen intento! Piensa en lo que pasó después de que Alex ayudó.' },
        why: { en: 'Yes! Alex helped, and others joined in.', es: '¡Sí! Alex ayudó y otros se unieron.' } },
    ],
    learned: {
      en: ['If someone drops things or gets hurt, don’t just walk by.', 'Laughing at someone’s mistake is unkind.', 'You can say, “It’s not funny.”', 'Start helping. Others often join in.', 'A good bystander helps or gets a grown-up.'],
      es: ['Si a alguien se le caen las cosas o se lastima, no pases de largo.', 'Reírse del error de alguien no es amable.', 'Puedes decir: “No es gracioso”.', 'Empieza a ayudar. Muchas veces otros se unen.', 'Un buen testigo ayuda o busca a un adulto.'],
    },
  };

  BOOK_STORIES['citizenship-safety--papers-everywhere'] = {
    topic: 'citizenship-safety',
    title: { en: 'Papers Everywhere', es: 'Papeles por todas partes' },
    blurb: { en: 'A new story: Kai drops a folder in the hallway, and someone laughs. Alex stops to help, and soon others help too.', es: 'Un cuento nuevo: a Kai se le cae una carpeta en el pasillo y alguien se ríe. Alex se detiene a ayudar, y pronto otros ayudan también.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
