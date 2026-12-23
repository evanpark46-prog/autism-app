/* ==========================================================================
   Hero Stories: "I Get to Go Too" — an ORIGINAL picture book for the
   Knowing My Rights lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   Ms. Bell announces a class trip to the science museum. Then Mr. Hale, who
   is planning the trip, tells Alex it might be better to stay behind in the
   library because the museum is loud and crowded. Alex feels left out. At
   home Mom listens: "You have the same right to go as everyone else. Let's
   make a plan." Alex explains to Mr. Hale and Ms. Bell: loud places are
   hard, but I want to learn too. Together they plan accommodations
   (noise-canceling headphones, a quiet break spot, a buddy). Mr. Hale
   apologizes for deciding without asking. On trip day Alex boards the bus.

   Guidance (rights, upper elementary: every kid has the right to be included
   and to take part; a difference or disability is not a reason to be left
   out; speak up when something feels unfair; accommodations help you join;
   adults should ask you, not decide for you).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/rights-safety--i-get-to-go-too/, painted from the Hero Movie
   world by videos/books/rights-trip.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At the bus stop, Alex (lavender-white bunny, yellow hoodie) wears big blue headphones and smiles next to Leo (a puppy).',
      alt: { en: 'Alex and Leo ready for the trip.', es: 'Alex y Leo antes de la excursión.' } },
    news: { file: '01-news.webp',
      shows: 'In the classroom, Ms. Bell (an elephant teacher) points to a dinosaur drawing on the whiteboard. Alex and Leo cheer.',
      alt: { en: 'A class trip!', es: '¡Una excursión!' } },
    left: { file: '02-left.webp',
      shows: 'Mr. Hale (a hippo in a purple cardigan) talks to Alex with a clipboard. Alex looks surprised.',
      alt: { en: 'Mr. Hale talks to Alex.', es: 'El señor Hale habla con Alex.' } },
    feel: { file: '03-feel.webp',
      shows: 'Close-up of Alex with drooping ears and a sad face, holding a trip note.',
      alt: { en: 'Alex feels left out.', es: 'Alex se siente fuera del grupo.' } },
    home: { file: '04-home.webp',
      shows: 'In the living room, Mom (a grown-up bunny) listens to Alex with a kind face.',
      alt: { en: 'Alex tells Mom.', es: 'Alex le cuenta a mamá.' } },
    meet: { file: '05-meet.webp',
      shows: 'In the classroom, Alex speaks calmly. Mom, Ms. Bell and Mr. Hale listen.',
      alt: { en: 'Alex explains.', es: 'Alex explica.' } },
    plan: { file: '06-plan.webp',
      shows: 'Ms. Bell holds up a plan card with pictures of headphones, a quiet spot and two friends.',
      alt: { en: 'The plan.', es: 'El plan.' } },
    sorry: { file: '07-sorry.webp',
      shows: 'Mr. Hale puts a hand on his chest and apologizes to Alex. Alex nods.',
      alt: { en: 'Mr. Hale says sorry.', es: 'El señor Hale pide disculpas.' } },
    trip: { file: '08-trip.webp',
      shows: 'At the bus stop on trip day, Alex wears headphones and stands next to Leo. Ms. Bell waves them toward the bus.',
      alt: { en: 'Trip day!', es: '¡Día de la excursión!' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'news', pic: 'news',
        en: ['“Next Friday, we’re going to the science museum!” said Ms. Bell.', 'Alex couldn’t wait to see the giant dinosaur bones.'],
        es: ['“¡El próximo viernes vamos al museo de ciencias!”, dijo la maestra Bell.', 'Alex se moría de ganas de ver los huesos de dinosaurio gigantes.'] },
      { id: 'left', pic: 'left',
        en: ['After class, Mr. Hale, who was planning the trip, stopped Alex.', '“The museum is loud and crowded. Maybe you’d be happier staying here in the library.”'],
        es: ['Después de clase, el señor Hale, que organizaba la excursión, habló con Alex.', '“El museo es ruidoso y hay mucha gente. Tal vez estarías mejor aquí, en la biblioteca.”'] },
      { id: 'feel', pic: 'feel',
        en: ['Alex’s stomach sank. Everyone else was going.', 'Was it fair to be left out just because loud places are hard?'],
        es: ['A Alex se le encogió el estómago. Todos los demás iban a ir.', '¿Era justo quedarse fuera solo porque los lugares ruidosos son difíciles?'] },
      { id: 'home', pic: 'home',
        en: ['At home, Alex told Mom. Mom listened to every word.', '“You have the same right to go as everyone else,” Mom said. “Let’s make a plan.”'],
        es: ['En casa, Alex le contó a mamá. Mamá escuchó cada palabra.', '“Tienes el mismo derecho de ir que todos los demás”, dijo mamá. “Hagamos un plan.”'] },
      { id: 'meet', pic: 'meet',
        en: ['The next day, Alex and Mom met with Ms. Bell and Mr. Hale.', 'Alex said calmly, “Loud places are hard for me. But I want to learn, too.”'],
        es: ['Al día siguiente, Alex y mamá hablaron con la maestra Bell y el señor Hale.', 'Alex dijo con calma: “Los lugares ruidosos son difíciles para mí. Pero yo también quiero aprender”.'] },
      { id: 'plan', pic: 'plan',
        en: ['Together they made a plan: noise-canceling headphones, a quiet spot for breaks, and Leo as a buddy.', 'These were accommodations: changes that help someone take part.'],
        es: ['Hicieron un plan en equipo: audífonos que bloquean el ruido, un lugar tranquilo para descansar y Leo como compañero.', 'Eran adaptaciones: cambios que ayudan a alguien a participar.'] },
      { id: 'sorry', pic: 'sorry',
        en: ['Mr. Hale nodded slowly. “I’m sorry, Alex.', 'I should have asked you, instead of deciding for you.”'],
        es: ['El señor Hale asintió despacio. “Lo siento, Alex.', 'Debí preguntarte en vez de decidir por ti.”'] },
      { id: 'trip', pic: 'trip',
        en: ['On trip day, Alex put on the headphones and stood with Leo at the bus stop.', '“I get to go too,” Alex said with a big smile.'],
        es: ['El día de la excursión, Alex se puso los audífonos y esperó el autobús con Leo.', '“Yo también voy”, dijo Alex con una gran sonrisa.'] },
    ],
    questions: [
      { kind: 'recall', after: 'news', look: 'news',
        q: { en: 'Where was the class going?', es: '¿A dónde iba a ir la clase?' },
        choices: [
          { icon: '🦁', en: 'The zoo', es: 'Al zoológico' },
          { ok: true, icon: '🦕', en: 'The science museum', es: 'Al museo de ciencias' },
          { icon: '🏖️', en: 'The beach', es: 'A la playa' },
        ],
        hint: { en: 'Good try! Look at page {page:news}.', es: '¡Buen intento! Mira la página {page:news}.' },
        why: { en: 'Yes! The science museum, with dinosaur bones.', es: '¡Sí! Al museo de ciencias, con huesos de dinosaurio.' } },
      { kind: 'infer', after: 'left', look: 'left',
        q: { en: 'Why did Mr. Hale think Alex should stay behind?', es: '¿Por qué el señor Hale pensó que Alex debía quedarse?' },
        choices: [
          { ok: true, icon: '🔊', en: 'He thought the loud museum would be too hard for Alex', es: 'Pensó que el museo ruidoso sería muy difícil para Alex' },
          { icon: '⚠️', en: 'Alex was in trouble', es: 'Alex estaba en problemas' },
          { icon: '🚌', en: 'The bus was full', es: 'El autobús estaba lleno' },
        ],
        hint: { en: 'Good try! Look at what Mr. Hale said on page {page:left}.', es: '¡Buen intento! Mira lo que dijo el señor Hale en la página {page:left}.' },
        why: { en: 'Yes! But he decided for Alex without asking.', es: '¡Sí! Pero decidió por Alex sin preguntar.' } },
      { kind: 'feeling', after: 'feel', look: 'feel',
        q: { en: 'How did Alex feel?', es: '¿Cómo se sintió Alex?' },
        choices: [
          { icon: '😌', en: 'Relieved', es: 'Con alivio' },
          { icon: '🥱', en: 'Bored', es: 'Con aburrimiento' },
          { ok: true, icon: '😞', en: 'Left out and upset', es: 'Con tristeza, por quedarse fuera' },
        ],
        hint: { en: 'Good try! Look at page {page:feel}.', es: '¡Buen intento! Mira la página {page:feel}.' },
        why: { en: 'Yes! Being left out hurts.', es: '¡Sí! Quedarse fuera duele.' } },
      { kind: 'predict', after: 'home', reveal: 'meet',
        q: { en: 'Mom said, “Let’s make a plan.” What do you think Alex and Mom will do?', es: 'Mamá dijo: “Hagamos un plan”. ¿Qué crees que harán Alex y mamá?' },
        choices: [
          { icon: '🏠', en: 'Skip the trip', es: 'No ir a la excursión' },
          { clue: true, icon: '🤝', en: 'Meet with the school to plan supports', es: 'Hablar con la escuela para planear apoyos' },
          { icon: '😠', en: 'Yell at Mr. Hale', es: 'Gritarle al señor Hale' },
        ],
        clueWhy: { en: 'Good thinking! Talking it through can fix an unfair choice.', es: '¡Bien pensado! Hablarlo puede arreglar una decisión injusta.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'plan', look: 'plan',
        q: { en: 'What is an accommodation?', es: '¿Qué es una adaptación?' },
        choices: [
          { icon: '🏨', en: 'A hotel room', es: 'Un cuarto de hotel' },
          { ok: true, icon: '🎧', en: 'A change that helps someone take part, like headphones', es: 'Un cambio que ayuda a alguien a participar, como unos audífonos' },
          { icon: '⛔', en: 'A punishment', es: 'Un castigo' },
        ],
        hint: { en: 'Good try! Look at page {page:plan}.', es: '¡Buen intento! Mira la página {page:plan}.' },
        why: { en: 'Yes! Accommodations help everyone join in.', es: '¡Sí! Las adaptaciones ayudan a que todos participen.' } },
    ],
    recap: [
      { kind: 'cause', look: 'sorry',
        q: { en: 'Why did Mr. Hale say sorry?', es: '¿Por qué el señor Hale pidió disculpas?' },
        choices: [
          { icon: '🚌', en: 'He was late for the bus', es: 'Llegó tarde al autobús' },
          { ok: true, icon: '🙋', en: 'He decided for Alex instead of asking, and Alex had the right to go', es: 'Decidió por Alex en vez de preguntar, y Alex tenía derecho a ir' },
          { icon: '🦕', en: 'He broke a dinosaur bone', es: 'Rompió un hueso de dinosaurio' },
        ],
        hint: { en: 'Good try! Look at page {page:sorry}.', es: '¡Buen intento! Mira la página {page:sorry}.' },
        why: { en: 'Yes! Adults should ask kids, not decide for them.', es: '¡Sí! Los adultos deben preguntar, no decidir por los niños.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🌈', en: 'Every kid has the right to take part. Speak up, and plan supports that help', es: 'Todos los niños tienen derecho a participar. Habla y planea apoyos que ayuden' },
          { icon: '🏠', en: 'If something is hard, it is better to stay home', es: 'Si algo es difícil, es mejor quedarse en casa' },
          { icon: '🤐', en: 'Never question a grown-up’s plan', es: 'Nunca cuestiones el plan de un adulto' },
        ],
        hint: { en: 'Good try! Think about what Mom said.', es: '¡Buen intento! Piensa en lo que dijo mamá.' },
        why: { en: 'Yes! Alex spoke up and got to go too.', es: '¡Sí! Alex habló y también pudo ir.' } },
    ],
    learned: {
      en: ['Every kid has the right to be included.', 'Being different is not a reason to be left out.', 'You can speak up calmly when something feels unfair.', 'Supports like headphones or breaks can help you join in.', 'Trusted adults can help you make a plan.'],
      es: ['Todos los niños tienen derecho a que los incluyan.', 'Ser diferente no es una razón para dejarte fuera.', 'Puedes hablar con calma cuando algo parece injusto.', 'Apoyos como audífonos o descansos pueden ayudarte a participar.', 'Los adultos de confianza pueden ayudarte a hacer un plan.'],
    },
  };

  BOOK_STORIES['rights-safety--i-get-to-go-too'] = {
    topic: 'rights-safety',
    title: { en: 'I Get to Go Too', es: 'Yo también voy' },
    blurb: { en: 'A new story: Alex is told to skip the loud museum trip. With Mom’s help, Alex speaks up, a plan is made, and Alex gets to go too.', es: 'Un cuento nuevo: le dicen a Alex que no vaya a la excursión al museo ruidoso. Con ayuda de mamá, Alex habla, hacen un plan y Alex también va.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
