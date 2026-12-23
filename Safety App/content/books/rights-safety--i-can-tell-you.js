/* ==========================================================================
   Hero Stories: "I Can Tell You" — an ORIGINAL picture book for the
   Knowing My Rights lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Alex's wrist hurts after a fall at the park, so Dad takes Alex to Dr. Lin.
   Dr. Lin asks Dad all the questions, and Dad isn't sure. Alex knows the
   answers (it's Alex's wrist!), raises a hand and says politely, "Excuse
   me, I can tell you." Dr. Lin turns to Alex: "You know your body best."
   Alex explains exactly how it hurts; Dr. Lin wraps it. "Kids have the
   right to be heard."

   Guidance (rights, early grades: the right to be heard and to have a say
   about your own body and health; speak up politely; adults should listen).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/rights-safety--i-can-tell-you/, painted from the Hero Movie
   world by videos/books/rights-doctor.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At the doctor’s office, Alex (lavender-white bunny, yellow hoodie) sits on the exam table with a white wrap on one wrist and smiles at Dr. Lin (a panda in a white coat).',
      alt: { en: 'Alex and Dr. Lin.', es: 'Alex y la doctora Lin.' } },
    hurt: { file: '01-hurt.webp',
      shows: 'Alex sits on the exam table holding one wrist with a worried face. Dad (a tall bunny in a straw hat) stands nearby.',
      alt: { en: 'Alex’s wrist hurts.', es: 'A Alex le duele la muñeca.' } },
    ask: { file: '02-ask.webp',
      shows: 'Dr. Lin, holding a clipboard, talks to Dad. Alex sits on the table.',
      alt: { en: 'Dr. Lin asks Dad.', es: 'La doctora Lin le pregunta a papá.' } },
    unsure: { file: '03-unsure.webp',
      shows: 'Dad scratches his head, unsure. A question mark floats above.',
      alt: { en: 'Dad is not sure.', es: 'Papá no está seguro.' } },
    know: { file: '04-know.webp',
      shows: 'Close-up of Alex looking at the hurt wrist with a thinking face. A lightbulb glows.',
      alt: { en: 'Alex knows the answers.', es: 'Alex sabe las respuestas.' } },
    speak: { file: '05-speak.webp',
      shows: 'Alex raises the other hand politely and speaks. Dr. Lin and Dad turn to listen.',
      alt: { en: '“Excuse me, I can tell you.”', es: '“Disculpe, yo le puedo decir.”' } },
    listen: { file: '06-listen.webp',
      shows: 'Dr. Lin smiles at Alex and leans in to listen.',
      alt: { en: 'Dr. Lin listens to Alex.', es: 'La doctora Lin escucha a Alex.' } },
    explain: { file: '07-explain.webp',
      shows: 'Dr. Lin wraps Alex’s wrist with a white bandage while Alex explains.',
      alt: { en: 'Dr. Lin wraps the wrist.', es: 'La doctora Lin venda la muñeca.' } },
    proud: { file: '08-proud.webp',
      shows: 'Dad gives Alex a thumbs-up. Alex smiles with a wrapped wrist. Dr. Lin smiles.',
      alt: { en: 'Dad is proud of Alex.', es: 'Papá está orgulloso de Alex.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'hurt', pic: 'hurt',
        en: ['Alex’s wrist hurt after a fall at the park.', 'Dad took Alex to see Dr. Lin.'],
        es: ['A Alex le dolía la muñeca después de una caída en el parque.', 'Papá llevó a Alex con la doctora Lin.'] },
      { id: 'ask', pic: 'ask',
        en: ['Dr. Lin asked Dad, “Where does it hurt most?', 'Does it hurt all the time, or only sometimes?”'],
        es: ['La doctora Lin le preguntó a papá: “¿Dónde le duele más?', '¿Le duele todo el tiempo o solo a veces?”'] },
      { id: 'unsure', pic: 'unsure',
        en: ['Dad scratched his head.', '“Hmm. I’m not sure.”'],
        es: ['Papá se rascó la cabeza.', '“Mmm. No estoy seguro.”'] },
      { id: 'know', pic: 'know',
        en: ['Alex knew the answers.', 'It was Alex’s wrist, after all!'],
        es: ['Alex sabía las respuestas.', '¡Después de todo, era la muñeca de Alex!'] },
      { id: 'speak', pic: 'speak',
        en: ['Alex raised a hand.', '“Excuse me, Dr. Lin. I can tell you. It’s my wrist.”'],
        es: ['Alex levantó la mano.', '“Disculpe, doctora Lin. Yo le puedo decir. Es mi muñeca.”'] },
      { id: 'listen', pic: 'listen',
        en: ['Dr. Lin turned to Alex and smiled.', '“Thank you! You know your body best.”'],
        es: ['La doctora Lin miró a Alex y sonrió.', '“¡Gracias! Tú conoces tu cuerpo mejor que nadie.”'] },
      { id: 'explain', pic: 'explain',
        en: ['“It hurts when I bend it this way,” said Alex, “but not when I keep it still.”', 'Dr. Lin listened carefully, then wrapped the wrist.'],
        es: ['“Me duele cuando la doblo así”, dijo Alex, “pero no cuando la dejo quieta”.', 'La doctora Lin escuchó con atención y luego le vendó la muñeca.'] },
      { id: 'proud', pic: 'proud',
        en: ['“Kids have the right to be heard,” said Dr. Lin.', 'Dad gave a thumbs-up. “You spoke up, Alex!”'],
        es: ['“Los niños tienen derecho a que los escuchen”, dijo la doctora Lin.', 'Papá levantó el pulgar. “¡Hablaste y te escucharon, Alex!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'Who did Dr. Lin ask the questions to at first?', es: '¿A quién le hizo las preguntas la doctora Lin al principio?' },
        choices: [
          { ok: true, icon: '👨', en: 'Dad', es: 'A papá' },
          { icon: '🐰', en: 'Alex', es: 'A Alex' },
          { icon: '👩‍⚕️', en: 'A nurse', es: 'A una enfermera' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Dr. Lin asked Dad first.', es: '¡Sí! La doctora Lin le preguntó primero a papá.' } },
      { kind: 'infer', after: 'know', look: 'know',
        q: { en: 'Why did Alex know the answers better than Dad?', es: '¿Por qué Alex sabía las respuestas mejor que papá?' },
        choices: [
          { icon: '📚', en: 'Alex read a doctor book', es: 'Alex leyó un libro de doctores' },
          { ok: true, icon: '✋', en: 'It was Alex’s own wrist, so Alex could feel it', es: 'Era la muñeca de Alex, así que Alex la sentía' },
          { icon: '🎲', en: 'Alex guessed', es: 'Alex adivinó' },
        ],
        hint: { en: 'Good try! Look at page {page:know}.', es: '¡Buen intento! Mira la página {page:know}.' },
        why: { en: 'Yes! Only Alex could feel exactly how it hurt.', es: '¡Sí! Solo Alex podía sentir exactamente cómo le dolía.' } },
      { kind: 'predict', after: 'know', reveal: 'speak',
        q: { en: 'Alex knows the answers. What do you think Alex will do?', es: 'Alex sabe las respuestas. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🤐', en: 'Stay quiet', es: 'Quedarse en silencio' },
          { icon: '🚪', en: 'Walk out', es: 'Salirse' },
          { clue: true, icon: '🙋', en: 'Speak up politely', es: 'Hablar con amabilidad' },
        ],
        clueWhy: { en: 'Good thinking! Alex can tell Dr. Lin.', es: '¡Bien pensado! Alex le puede decir a la doctora Lin.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'listen', look: 'listen',
        q: { en: 'How do you think Alex felt when Dr. Lin listened?', es: '¿Cómo crees que se sintió Alex cuando la doctora Lin escuchó?' },
        choices: [
          { ok: true, icon: '😊', en: 'Respected and proud', es: 'Con respeto y orgullo' },
          { icon: '😠', en: 'Angry', es: 'Con enojo' },
          { icon: '😴', en: 'Sleepy', es: 'Con sueño' },
        ],
        hint: { en: 'Good try! Look at page {page:listen}.', es: '¡Buen intento! Mira la página {page:listen}.' },
        why: { en: 'Yes! It feels good when people listen to you.', es: '¡Sí! Se siente bien cuando te escuchan.' } },
      { kind: 'vocab', after: 'proud', look: 'proud',
        q: { en: 'Dr. Lin said kids have “the right to be heard.” What does that mean?', es: 'La doctora Lin dijo que los niños tienen “derecho a que los escuchen”. ¿Qué significa?' },
        choices: [
          { icon: '📢', en: 'Kids can be as loud as they want', es: 'Los niños pueden hacer todo el ruido que quieran' },
          { ok: true, icon: '👂', en: 'People should listen to what kids have to say', es: 'La gente debe escuchar lo que los niños tienen que decir' },
          { icon: '🎧', en: 'Kids have good ears', es: 'Los niños oyen muy bien' },
        ],
        hint: { en: 'Good try! Think about what Dr. Lin did when Alex spoke.', es: '¡Buen intento! Piensa en lo que hizo la doctora Lin cuando Alex habló.' },
        why: { en: 'Yes! Your words matter, and people should listen.', es: '¡Sí! Tus palabras importan, y la gente debe escucharte.' } },
    ],
    recap: [
      { kind: 'cause', look: 'listen',
        q: { en: 'Why did Dr. Lin say, “You know your body best”?', es: '¿Por qué la doctora Lin dijo: “Tú conoces tu cuerpo mejor que nadie”?' },
        choices: [
          { ok: true, icon: '✋', en: 'Alex could feel exactly where and how it hurt', es: 'Alex podía sentir dónde y cómo le dolía' },
          { icon: '🩺', en: 'Alex is a doctor', es: 'Alex es médico' },
          { icon: '🙈', en: 'Dr. Lin was not listening', es: 'La doctora Lin no estaba escuchando' },
        ],
        hint: { en: 'Good try! Look at page {page:explain}.', es: '¡Buen intento! Mira la página {page:explain}.' },
        why: { en: 'Yes! Alex’s details helped Dr. Lin help Alex.', es: '¡Sí! Lo que dijo Alex ayudó a la doctora Lin a ayudar.' } },
      { kind: 'theme', look: 'speak',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🤫', en: 'Kids should stay quiet at the doctor', es: 'Los niños deben quedarse en silencio en el doctor' },
          { ok: true, icon: '🗣️', en: 'You have the right to speak up about your own body and be heard', es: 'Tienes derecho a hablar sobre tu propio cuerpo y a que te escuchen' },
          { icon: '🎲', en: 'Grown-ups always know everything', es: 'Los adultos siempre lo saben todo' },
        ],
        hint: { en: 'Good try! Think about what Alex did on page {page:speak}.', es: '¡Buen intento! Piensa en lo que hizo Alex en la página {page:speak}.' },
        why: { en: 'Yes! Alex spoke up politely, and Dr. Lin listened.', es: '¡Sí! Alex habló con amabilidad, y la doctora Lin escuchó.' } },
    ],
    learned: {
      en: ['You know your body best.', 'You have the right to be heard.', 'You can speak up politely: “Excuse me, I can tell you.”', 'Good grown-ups listen to kids.', 'Clear details help others help you.'],
      es: ['Tú conoces tu cuerpo mejor que nadie.', 'Tienes derecho a que te escuchen.', 'Puedes hablar con amabilidad: “Disculpe, yo le puedo decir”.', 'Los buenos adultos escuchan a los niños.', 'Dar detalles claros ayuda a que te ayuden.'],
    },
  };

  BOOK_STORIES['rights-safety--i-can-tell-you'] = {
    topic: 'rights-safety',
    title: { en: 'I Can Tell You', es: 'Yo le puedo decir' },
    blurb: { en: 'A new story: at the doctor, Dr. Lin asks Dad all the questions about Alex’s hurt wrist. Alex speaks up: “I can tell you. It’s my wrist.”', es: 'Un cuento nuevo: en el consultorio, la doctora Lin le pregunta todo a papá sobre la muñeca de Alex. Alex habla: “Yo le puedo decir. Es mi muñeca”.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
