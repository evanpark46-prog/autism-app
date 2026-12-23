/* ==========================================================================
   Hero Stories: "My Headphones" — an ORIGINAL picture book for the
   Bullying lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Alex wears headphones in loud places; they make the noise feel smaller.
   At recess, a kid named Tate grabs them ("Baby earmuffs!") and holds them
   up high. Tate does it again the next day, and the next. Alex stands tall:
   "Stop. Give them back. That is not okay." Then Alex walks to Ms. Dot, the
   recess aide, who gets the headphones back, names it as bullying, and
   talks to Tate and the teacher. At home, Dad says needing headphones is
   okay and being teased is never Alex's fault; if it happens again, tell
   again. Leo becomes Alex's recess buddy: "Your headphones are cool!"

   Guidance (bullying for early elementary: bullying is mean on purpose,
   again and again; say stop in a strong voice and walk to a grown-up; tell
   every time; tools that help you are okay; it is never your fault; a buddy
   helps). Written with neurodivergent learners in mind (sensory tools).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/bullying-safety--my-headphones/, painted from the Hero Movie
   world by videos/books/bully-phones.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the playground, Alex (lavender-white bunny, yellow hoodie) wears blue headphones and smiles. Leo (a puppy) stands next to Alex.',
      alt: { en: 'Alex in headphones, with Leo.', es: 'Alex con audífonos, y Leo.' } },
    loud: { file: '01-loud.webp',
      shows: 'On a busy playground, Alex wears blue headphones and looks calm. Small zigzag noise marks float in the air.',
      alt: { en: 'Alex wears headphones.', es: 'Alex usa audífonos.' } },
    grab: { file: '02-grab.webp',
      shows: 'Tate (a beaver in a green hoodie) holds Alex’s headphones up high and laughs. Alex looks surprised.',
      alt: { en: 'Tate grabs the headphones.', es: 'Tate agarra los audífonos.' } },
    again: { file: '03-again.webp',
      shows: 'Tate holds up the headphones again, laughing. Big zigzag noise marks fill the air. Alex looks sad with droopy ears.',
      alt: { en: 'Tate does it again.', es: 'Tate lo vuelve a hacer.' } },
    stop: { file: '04-stop.webp',
      shows: 'Alex holds up a hand like a stop sign with a serious face. Tate looks surprised.',
      alt: { en: 'Alex says stop.', es: 'Alex dice que pare.' } },
    tell: { file: '05-tell.webp',
      shows: 'Alex talks to Ms. Dot (a duck recess aide in a bright vest with a whistle), who leans down and listens.',
      alt: { en: 'Alex tells Ms. Dot.', es: 'Alex le dice a la señora Dot.' } },
    help: { file: '06-help.webp',
      shows: 'Ms. Dot hands the blue headphones back to Alex, who smiles with relief.',
      alt: { en: 'Ms. Dot helps.', es: 'La señora Dot ayuda.' } },
    dad: { file: '07-dad.webp',
      shows: 'At home on the couch, Alex sits with Dad (a grown-up bunny), who smiles kindly and talks.',
      alt: { en: 'Alex tells Dad.', es: 'Alex le cuenta a papá.' } },
    buddy: { file: '08-buddy.webp',
      shows: 'On the playground, Leo points at Alex’s headphones with a curious smile. Alex smiles back.',
      alt: { en: 'Leo is Alex’s buddy.', es: 'Leo es el compañero de Alex.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'loud', pic: 'loud',
        en: ['Loud places can feel too big for Alex’s ears.', 'So Alex wears headphones. They make the noise feel smaller.'],
        es: ['Los lugares ruidosos pueden sentirse demasiado fuertes para las orejas de Alex.', 'Por eso Alex usa audífonos. Hacen que el ruido se sienta más pequeño.'] },
      { id: 'grab', pic: 'grab',
        en: ['At recess, a kid named Tate grabbed Alex’s headphones.', '“Look! Baby earmuffs!” Tate held them up high and laughed.'],
        es: ['En el recreo, un niño que se llama Tate le quitó los audífonos a Alex.', '“¡Miren! ¡Orejeras de bebé!” Tate los levantó bien alto y se rio.'] },
      { id: 'again', pic: 'again',
        en: ['The next day, Tate did it again. And again the day after that.', 'Alex heard laughing. Alex’s tummy felt tight, and the noise felt huge.'],
        es: ['Al día siguiente, Tate lo volvió a hacer. Y otra vez al día siguiente.', 'Alex oyó risas. A Alex se le apretó la panza, y el ruido se sentía enorme.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex took a deep breath and stood tall.', '“Stop. Give them back. That is not okay.”'],
        es: ['Alex respiró hondo y se enderezó.', '“Para. Devuélvemelos. Eso no está bien.”'] },
      { id: 'tell', pic: 'tell',
        en: ['Then Alex walked to Ms. Dot, the recess aide.', '“Tate keeps taking my headphones on purpose. Every day.”'],
        es: ['Luego Alex caminó hacia la señora Dot, la ayudante del recreo.', '“Tate me quita los audífonos a propósito. Todos los días.”'] },
      { id: 'help', pic: 'help',
        en: ['Ms. Dot got the headphones back. “Thank you for telling me.”', '“That is bullying, and it is not okay. I will talk to Tate, and to your teacher.”'],
        es: ['La señora Dot recuperó los audífonos. “Gracias por decírmelo.”', '“Eso es acoso escolar, y no está bien. Voy a hablar con Tate, y con tu maestra.”'] },
      { id: 'dad', pic: 'dad',
        en: ['That night, Alex told Dad. “Your headphones help you,” said Dad. “Needing them is okay.”', '“Being teased is never your fault. If it happens again, tell a grown-up again.”'],
        es: ['Esa noche, Alex le contó a papá. “Tus audífonos te ayudan”, dijo papá. “Está bien necesitarlos.”', '“Que se burlen de ti nunca es tu culpa. Si vuelve a pasar, díselo otra vez a un adulto.”'] },
      { id: 'buddy', pic: 'buddy',
        en: ['The next day, Leo was Alex’s recess buddy. “Your headphones are cool,” said Leo. “How do they work?”', 'Tate stayed away. And Alex smiled.'],
        es: ['Al día siguiente, Leo fue el compañero de recreo de Alex. “Tus audífonos son geniales”, dijo Leo. “¿Cómo funcionan?”', 'Tate no se acercó. Y Alex sonrió.'] },
    ],
    questions: [
      { kind: 'recall', after: 'grab', look: 'grab',
        q: { en: 'What did Tate do at recess?', es: '¿Qué hizo Tate en el recreo?' },
        choices: [
          { icon: '🍎', en: 'Shared a snack with Alex', es: 'Compartió un bocadillo con Alex' },
          { ok: true, icon: '🎧', en: 'Grabbed Alex’s headphones', es: 'Le quitó los audífonos a Alex' },
          { icon: '🔧', en: 'Fixed Alex’s headphones', es: 'Arregló los audífonos de Alex' },
        ],
        hint: { en: 'Good try! Look at page {page:grab}.', es: '¡Buen intento! Mira la página {page:grab}.' },
        why: { en: 'Yes! Tate grabbed the headphones and laughed.', es: '¡Sí! Tate le quitó los audífonos y se rio.' } },
      { kind: 'infer', after: 'again', look: 'again',
        q: { en: 'How can you tell this was bullying, not an accident?', es: '¿Cómo sabes que esto era acoso escolar, y no algo sin querer?' },
        choices: [
          { ok: true, icon: '🔁', en: 'Tate did it on purpose, again and again', es: 'Tate lo hacía a propósito, una y otra vez' },
          { icon: '🤭', en: 'Tate tripped one time', es: 'Tate se tropezó una vez' },
          { icon: '🙏', en: 'Tate said sorry', es: 'Tate pidió perdón' },
        ],
        hint: { en: 'Good try! Look at page {page:again}.', es: '¡Buen intento! Mira la página {page:again}.' },
        why: { en: 'Yes! Mean on purpose, again and again, is bullying.', es: '¡Sí! Ser cruel a propósito, una y otra vez, es acoso escolar.' } },
      { kind: 'predict', after: 'stop', reveal: 'tell',
        q: { en: 'Alex said, “Stop.” What do you think Alex will do next?', es: 'Alex dijo: “Para”. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '😠', en: 'Grab something of Tate’s', es: 'Quitarle algo a Tate' },
          { clue: true, icon: '🧑‍🏫', en: 'Walk to a grown-up and tell', es: 'Ir con un adulto y decirle' },
          { icon: '🙈', en: 'Never wear headphones again', es: 'No volver a usar audífonos nunca' },
        ],
        clueWhy: { en: 'Good thinking! Say stop, then tell a grown-up.', es: '¡Bien pensado! Di que pare, y luego dile a un adulto.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'help', look: 'help',
        q: { en: 'Ms. Dot said, “That is bullying.” What is bullying?', es: 'La señora Dot dijo: “Eso es acoso escolar”. ¿Qué es el acoso escolar?' },
        choices: [
          { icon: '🏃', en: 'Playing tag at recess', es: 'Jugar a las traes en el recreo' },
          { icon: '🙏', en: 'Saying sorry after an accident', es: 'Pedir perdón después de un accidente' },
          { ok: true, icon: '😠', en: 'Being mean to someone on purpose, again and again', es: 'Ser cruel con alguien a propósito, una y otra vez' },
        ],
        hint: { en: 'Good try! Think about what Tate kept doing.', es: '¡Buen intento! Piensa en lo que Tate seguía haciendo.' },
        why: { en: 'Yes! Bullying is mean on purpose, again and again.', es: '¡Sí! El acoso escolar es ser cruel a propósito, una y otra vez.' } },
      { kind: 'feeling', after: 'buddy', look: 'buddy',
        q: { en: 'How did Alex feel with Leo as a recess buddy?', es: '¿Cómo se sintió Alex con Leo de compañero de recreo?' },
        choices: [
          { ok: true, icon: '😊', en: 'Happy and safe', es: 'Feliz y con calma' },
          { icon: '😨', en: 'Scared', es: 'Con miedo' },
          { icon: '😡', en: 'Angry', es: 'Con enojo' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:buddy}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:buddy}.' },
        why: { en: 'Yes! A kind buddy helps.', es: '¡Sí! Un buen compañero ayuda.' } },
    ],
    recap: [
      { kind: 'cause', look: 'loud',
        q: { en: 'Why does Alex wear headphones?', es: '¿Por qué Alex usa audífonos?' },
        choices: [
          { icon: '🙈', en: 'To hide from friends', es: 'Para esconderse de sus amistades' },
          { ok: true, icon: '🎧', en: 'They make loud noise feel smaller', es: 'Hacen que el ruido fuerte se sienta más pequeño' },
          { icon: '🦫', en: 'Because Tate said to', es: 'Porque Tate se lo dijo' },
        ],
        hint: { en: 'Good try! Look at page {page:loud}.', es: '¡Buen intento! Mira la página {page:loud}.' },
        why: { en: 'Yes! The headphones help Alex, and that is okay.', es: '¡Sí! Los audífonos ayudan a Alex, y eso está bien.' } },
      { kind: 'theme', look: 'dad',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'If someone bullies you, say stop and tell a grown-up. It is not your fault.', es: 'Si alguien te acosa, di que pare y dile a un adulto. No es tu culpa.' },
          { icon: '🎭', en: 'Change who you are so no one teases you', es: 'Cambiar cómo eres para que nadie se burle' },
          { icon: '🤐', en: 'Keep bullying to yourself', es: 'Guardarte el acoso para ti' },
        ],
        hint: { en: 'Good try! Think about what Dad said on page {page:dad}.', es: '¡Buen intento! Piensa en lo que dijo papá en la página {page:dad}.' },
        why: { en: 'Yes! Say stop, tell a grown-up, and remember: it is never your fault.', es: '¡Sí! Di que pare, dile a un adulto, y recuerda: nunca es tu culpa.' } },
    ],
    learned: {
      en: ['Bullying is being mean on purpose, again and again.', 'Say “Stop” in a strong voice, then walk to a grown-up.', 'Tell a grown-up every time it happens.', 'Things that help you, like headphones, are okay to use.', 'Bullying is never your fault.'],
      es: ['El acoso escolar es ser cruel a propósito, una y otra vez.', 'Di “Para” con voz fuerte, y luego ve con un adulto.', 'Dile a un adulto cada vez que pase.', 'Las cosas que te ayudan, como los audífonos, están bien.', 'El acoso escolar nunca es tu culpa.'],
    },
  };

  BOOK_STORIES['bullying-safety--my-headphones'] = {
    topic: 'bullying-safety',
    title: { en: 'My Headphones', es: 'Mis audífonos' },
    blurb: { en: 'A new story: Tate keeps grabbing the headphones that help Alex in loud places. Alex says stop, tells a grown-up, and finds a kind recess buddy.', es: 'Un cuento nuevo: Tate le quita una y otra vez a Alex los audífonos que le ayudan en lugares ruidosos. Alex dice que pare, le dice a un adulto y encuentra un buen compañero de recreo.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
