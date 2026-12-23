/* ==========================================================================
   Hero Stories: "Extra Time" — an ORIGINAL picture book for the
   Self-Advocacy lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   Alex's learning plan gives extra time on tests. A new teacher, Ms. Rivera,
   calls "Pencils down!" while Alex still has three problems left. Alex
   breathes, raises a hand and says what the plan says. Ms. Rivera isn't
   sure and says they're out of time. Alex stays calm: "Can I talk with you
   after class?" After class, Alex explains and asks her to check with
   Mr. Ortiz, the counselor, who shows her the plan. Ms. Rivera apologizes
   and lets Alex finish at lunch. At home, Mom names it: speaking up
   clearly and calmly, and following up when the first answer is no.

   Guidance (self-advocacy for upper elementary: know your own supports;
   state the need clearly and respectfully; if the answer is no, stay calm
   and ask to follow up; bring in a trusted adult who knows the plan).
   Written with neurodivergent learners in mind (test accommodations).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/selfadvocacy-safety--extra-time/, painted from the Hero Movie
   world by videos/books/adv-time.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Alex (lavender-white bunny, yellow hoodie) holds a card that says MY PLAN with a clock picture, and looks calm and sure.',
      alt: { en: 'Alex and the plan card.', es: 'Alex y la tarjeta del plan.' } },
    plan: { file: '01-plan.webp',
      shows: 'Close-up of a card titled MY PLAN with three pictures: a clock with a plus sign, a quiet room, and a hand raised.',
      alt: { en: 'Alex’s learning plan.', es: 'El plan de aprendizaje de Alex.' } },
    test: { file: '02-test.webp',
      shows: 'Ms. Rivera (a zebra teacher in a coral cardigan and glasses) points to “10 MIN” written on the whiteboard. Alex holds a clipboard with a test and looks worried.',
      alt: { en: 'Ten minutes left.', es: 'Quedan diez minutos.' } },
    pencils: { file: '03-pencils.webp',
      shows: 'Ms. Rivera holds up a hand. Alex grips the clipboard. Little marks around Alex show a pounding heart.',
      alt: { en: '“Pencils down!”', es: '“¡Lápices abajo!”' } },
    speak: { file: '04-speak.webp',
      shows: 'Alex raises a hand and talks calmly. Ms. Rivera listens.',
      alt: { en: 'Alex speaks up.', es: 'Alex habla.' } },
    notsure: { file: '05-notsure.webp',
      shows: 'Ms. Rivera rubs her chin, unsure. Alex answers with a calm face and an open hand.',
      alt: { en: 'Alex stays calm.', es: 'Alex mantiene la calma.' } },
    after: { file: '06-after.webp',
      shows: 'After class, Mr. Ortiz (the counselor, a sheep) shows Ms. Rivera the plan card. Alex stands beside them.',
      alt: { en: 'Mr. Ortiz shows the plan.', es: 'El señor Ortiz muestra el plan.' } },
    finish: { file: '07-finish.webp',
      shows: 'In the quiet classroom at lunch, Alex holds up the finished test on the clipboard and smiles. Ms. Rivera smiles nearby.',
      alt: { en: 'Alex finishes the test.', es: 'Alex termina el examen.' } },
    home: { file: '08-home.webp',
      shows: 'At home in the living room, Mom (a grown-up bunny) smiles proudly at Alex.',
      alt: { en: 'Alex tells Mom.', es: 'Alex le cuenta a mamá.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['Alex has a learning plan at school.', 'One part says Alex gets extra time on tests, because Alex reads slowly and thinks carefully.'],
        es: ['Alex tiene un plan de aprendizaje en la escuela.', 'Una parte dice que Alex tiene tiempo extra en los exámenes, porque Alex lee despacio y piensa con cuidado.'] },
      { id: 'test', pic: 'test',
        en: ['Ms. Rivera was a new teacher. On Friday, she gave a math test.', '“Ten minutes left!” she called. Alex was only halfway done.'],
        es: ['La maestra Rivera era nueva. El viernes, puso un examen de matemáticas.', '“¡Quedan diez minutos!”, anunció. Alex iba apenas a la mitad.'] },
      { id: 'pencils', pic: 'pencils',
        en: ['“Pencils down!” said Ms. Rivera.', 'Alex’s heart pounded. There were still three problems left.'],
        es: ['“¡Lápices abajo!”, dijo la maestra Rivera.', 'A Alex le latía fuerte el corazón. Todavía le faltaban tres problemas.'] },
      { id: 'speak', pic: 'speak',
        en: ['Alex took a slow breath and raised a hand.', '“Ms. Rivera, my plan says I get extra time on tests. May I finish at the back table?”'],
        es: ['Alex respiró despacio y levantó la mano.', '“Maestra Rivera, mi plan dice que tengo tiempo extra en los exámenes. ¿Puedo terminar en la mesa del fondo?”'] },
      { id: 'notsure', pic: 'notsure',
        en: ['Ms. Rivera looked unsure. “I don’t know about that plan. We’re out of time today.”', 'Alex stayed calm. “Okay. Can I talk with you after class?”'],
        es: ['La maestra Rivera no estaba segura. “No sé nada de ese plan. Hoy ya no hay tiempo.”', 'Alex mantuvo la calma. “Está bien. ¿Puedo hablar con usted después de clase?”'] },
      { id: 'after', pic: 'after',
        en: ['After class, Alex explained the plan again. “Could you check with Mr. Ortiz, the counselor?”', 'Mr. Ortiz came right over and showed Ms. Rivera the plan.'],
        es: ['Después de clase, Alex volvió a explicar el plan. “¿Podría consultarlo con el señor Ortiz, el consejero?”', 'El señor Ortiz llegó enseguida y le mostró el plan a la maestra Rivera.'] },
      { id: 'finish', pic: 'finish',
        en: ['“I’m sorry, Alex,” said Ms. Rivera. “Thank you for telling me. You can finish at lunch, here in my room.”', 'In the quiet room, Alex finished every problem.'],
        es: ['“Lo siento, Alex”, dijo la maestra Rivera. “Gracias por decírmelo. Puedes terminar a la hora del almuerzo, aquí en mi salón.”', 'En el salón tranquilo, Alex terminó todos los problemas.'] },
      { id: 'home', pic: 'home',
        en: ['That night, Alex told Mom what happened.', '“You spoke up clearly and calmly, and you followed up when the first answer was no,” said Mom. “That’s called self-advocacy.”'],
        es: ['Esa noche, Alex le contó a mamá lo que pasó.', '“Hablaste con claridad y calma, y volviste a intentarlo cuando la primera respuesta fue no”, dijo mamá. “Eso se llama defender lo que necesitas.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'plan', look: 'plan',
        q: { en: 'What does Alex’s learning plan say about tests?', es: '¿Qué dice el plan de aprendizaje de Alex sobre los exámenes?' },
        choices: [
          { icon: '🚫', en: 'Alex never takes tests', es: 'Alex nunca hace exámenes' },
          { ok: true, icon: '⏰', en: 'Alex gets extra time', es: 'Alex tiene tiempo extra' },
          { icon: '📱', en: 'Alex can use a phone', es: 'Alex puede usar un teléfono' },
        ],
        hint: { en: 'Good try! Look at page {page:plan}.', es: '¡Buen intento! Mira la página {page:plan}.' },
        why: { en: 'Yes! Alex gets extra time on tests.', es: '¡Sí! Alex tiene tiempo extra en los exámenes.' } },
      { kind: 'feeling', after: 'pencils', look: 'pencils',
        q: { en: 'How did Alex feel when Ms. Rivera said, “Pencils down”?', es: '¿Cómo se sintió Alex cuando la maestra Rivera dijo: “Lápices abajo”?' },
        choices: [
          { ok: true, icon: '😰', en: 'Worried, with a pounding heart', es: 'Con preocupación, y el corazón latiendo fuerte' },
          { icon: '🤩', en: 'Excited', es: 'Con emoción' },
          { icon: '😴', en: 'Sleepy', es: 'Con sueño' },
        ],
        hint: { en: 'Good try! Look at page {page:pencils}.', es: '¡Buen intento! Mira la página {page:pencils}.' },
        why: { en: 'Yes! Alex was worried. There were three problems left.', es: '¡Sí! Alex tenía preocupación. Le faltaban tres problemas.' } },
      { kind: 'predict', after: 'pencils', reveal: 'speak',
        q: { en: 'What do you think Alex will do next?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🤐', en: 'Hand in the test and say nothing', es: 'Entregar el examen sin decir nada' },
          { clue: true, icon: '🙋', en: 'Calmly tell Ms. Rivera about the plan', es: 'Decirle con calma a la maestra Rivera sobre el plan' },
          { icon: '✏️', en: 'Keep writing secretly', es: 'Seguir escribiendo a escondidas' },
        ],
        clueWhy: { en: 'Good thinking! Say what you need, clearly and calmly.', es: '¡Bien pensado! Di lo que necesitas, con claridad y calma.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'notsure', look: 'notsure',
        q: { en: 'When Ms. Rivera said no, why did Alex ask to talk after class instead of arguing?', es: 'Cuando la maestra Rivera dijo que no, ¿por qué Alex pidió hablar después de clase en lugar de discutir?' },
        choices: [
          { icon: '🏳️', en: 'Alex gave up on the plan', es: 'Alex se rindió con el plan' },
          { ok: true, icon: '🕊️', en: 'Staying calm and following up works better than arguing', es: 'Mantener la calma y volver a intentarlo funciona mejor que discutir' },
          { icon: '🤷', en: 'Alex forgot about the test', es: 'Alex se olvidó del examen' },
        ],
        hint: { en: 'Good try! Look at what happened on page {page:after}.', es: '¡Buen intento! Mira lo que pasó en la página {page:after}.' },
        why: { en: 'Yes! A calm follow-up gave Ms. Rivera time to check the plan.', es: '¡Sí! Volver a intentarlo con calma le dio tiempo a la maestra Rivera para revisar el plan.' } },
      { kind: 'vocab', after: 'home', look: 'home',
        q: { en: 'Mom said, “That’s called self-advocacy.” What is self-advocacy?', es: 'Mamá dijo: “Eso se llama defender lo que necesitas”. ¿Qué significa?' },
        choices: [
          { icon: '😤', en: 'Getting angry until people listen', es: 'Enojarse hasta que la gente escuche' },
          { icon: '🙅', en: 'Never asking anyone for anything', es: 'Nunca pedirle nada a nadie' },
          { ok: true, icon: '🗣️', en: 'Speaking up for what you need, clearly and respectfully', es: 'Pedir lo que necesitas, con claridad y respeto' },
        ],
        hint: { en: 'Good try! Think about how Alex spoke to Ms. Rivera.', es: '¡Buen intento! Piensa en cómo le habló Alex a la maestra Rivera.' },
        why: { en: 'Yes! Clear, calm and respectful.', es: '¡Sí! Con claridad, calma y respeto.' } },
    ],
    recap: [
      { kind: 'cause', look: 'after',
        q: { en: 'Why did Alex ask Ms. Rivera to check with Mr. Ortiz?', es: '¿Por qué Alex le pidió a la maestra Rivera que lo consultara con el señor Ortiz?' },
        choices: [
          { ok: true, icon: '📋', en: 'He knew the plan and could help her understand it', es: 'Él conocía el plan y podía ayudarla a entenderlo' },
          { icon: '😈', en: 'To get Ms. Rivera in trouble', es: 'Para meter en problemas a la maestra Rivera' },
          { icon: '🏃', en: 'To skip the test', es: 'Para no hacer el examen' },
        ],
        hint: { en: 'Good try! Look at page {page:after}.', es: '¡Buen intento! Mira la página {page:after}.' },
        why: { en: 'Yes! A trusted adult who knows your plan can help others understand it.', es: '¡Sí! Un adulto de confianza que conoce tu plan puede ayudar a que otras personas lo entiendan.' } },
      { kind: 'theme', look: 'speak',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙇', en: 'Always accept the first no', es: 'Aceptar siempre el primer no' },
          { ok: true, icon: '🗣️', en: 'Know what you need, ask calmly, and follow up if the answer is no', es: 'Conoce lo que necesitas, pídelo con calma, y vuelve a intentarlo si la respuesta es no' },
          { icon: '📣', en: 'Get loud so people have to listen', es: 'Gritar para que la gente tenga que escuchar' },
        ],
        hint: { en: 'Good try! Think about everything Alex did.', es: '¡Buen intento! Piensa en todo lo que hizo Alex.' },
        why: { en: 'Yes! Clear, calm, and keep going.', es: '¡Sí! Con claridad, con calma, y sin rendirse.' } },
    ],
    learned: {
      en: ['Know your own supports, like extra time.', 'Say what you need clearly and respectfully.', 'If the answer is no, stay calm and ask to talk later.', 'Bring in a trusted adult who knows your plan.', 'Speaking up for yourself is a skill you can practice.'],
      es: ['Conoce tus propios apoyos, como el tiempo extra.', 'Di lo que necesitas con claridad y respeto.', 'Si la respuesta es no, mantén la calma y pide hablar más tarde.', 'Pide ayuda a un adulto de confianza que conozca tu plan.', 'Defender lo que necesitas es algo que se puede practicar.'],
    },
  };

  BOOK_STORIES['selfadvocacy-safety--extra-time'] = {
    topic: 'selfadvocacy-safety',
    title: { en: 'Extra Time', es: 'Tiempo extra' },
    blurb: { en: 'A new story: a new teacher forgets Alex’s extra test time. Alex speaks up calmly, follows up after class, and gets the plan honored.', es: 'Un cuento nuevo: una maestra nueva olvida el tiempo extra de Alex en los exámenes. Alex habla con calma, vuelve a intentarlo después de clase y logra que se respete su plan.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
