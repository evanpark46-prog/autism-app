/* ==========================================================================
   Hero Stories: "No Thanks" — an ORIGINAL picture book for the Healthy
   Relationships & Dating Safety lesson (not the lesson story).
   The Teens, easier-reading story (band 0) of the lesson's three original
   stories.

   Alex asks Kai to the school dance. Kai says, "Thanks for asking. But no
   thanks." Alex feels sad and embarrassed and wants to ask "Why not?
   Please?", but remembers that no means no. "Okay. Thanks for telling
   me." Leo says to ask again tomorrow; Alex says asking again is
   pressure. Mom: it's okay to feel sad; you were brave to ask and kind to
   accept the answer. Alex goes to the dance with friends, and Kai and
   Alex stay friendly.

   Guidance (healthy relationships, teens: respecting someone else's no;
   repeated asking is pressure; rejection feelings are normal and can be
   talked through; respect keeps friendships).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/dating-safety--no-thanks/, painted from the Hero Movie world by
   videos/books/date-dance.
   Never use he/she for Alex or Jamie (the learner's own name can replace
   "Alex"). Spanish stays gender-neutral for both.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. At a school dance with colored lights, Alex (lavender-white bunny, yellow hoodie), Leo (a puppy) and Jamie (a deer) dance and laugh.',
      alt: { en: 'Alex and friends at the dance.', es: 'Alex con sus amistades en el baile.' } },
    dance: { file: '01-dance.webp',
      shows: 'In the school hallway, a bright poster with a disco ball hangs on the board. Alex looks over at Kai (a hedgehog) and smiles shyly.',
      alt: { en: 'The dance is on Friday.', es: 'El baile es el viernes.' } },
    ask: { file: '02-ask.webp',
      shows: 'Alex talks to Kai. Kai smiles kindly and holds up a hand as if to say no thanks.',
      alt: { en: 'Alex asks Kai.', es: 'Alex invita a Kai.' } },
    sad: { file: '03-sad.webp',
      shows: 'Close-up of Alex with droopy ears, red cheeks and a sad face.',
      alt: { en: 'Alex feels sad.', es: 'Alex siente tristeza.' } },
    okay: { file: '04-okay.webp',
      shows: 'Alex nods to Kai with a small, calm smile. Kai smiles back.',
      alt: { en: '“Okay. Thanks for telling me.”', es: '“Está bien. Gracias por decírmelo.”' } },
    friend: { file: '05-friend.webp',
      shows: 'In the hallway, Leo talks to Alex. Alex shakes a hand as if to say no.',
      alt: { en: 'Leo and Alex talk.', es: 'Leo y Alex hablan.' } },
    mom: { file: '06-mom.webp',
      shows: 'On the living-room couch, Mom (a grown-up bunny) listens to Alex with a kind face.',
      alt: { en: 'Alex talks to Mom.', es: 'Alex habla con mamá.' } },
    party: { file: '07-party.webp',
      shows: 'At the dance, colored lights glow. Alex, Leo and Jamie dance together in a group.',
      alt: { en: 'Dancing with friends.', es: 'Bailando en grupo.' } },
    wave: { file: '08-wave.webp',
      shows: 'At the dance, Kai waves from the side. Alex waves back with a smile.',
      alt: { en: 'Alex and Kai wave.', es: 'Alex y Kai se saludan.' } },
  };

  /* ---------------- Teens (easier reading) ---------------- */
  const L1 = {
    pages: [
      { id: 'dance', pic: 'dance',
        en: ['The school dance was on Friday. Alex wanted to go with Kai.', 'Alex liked Kai a lot.'],
        es: ['El baile de la escuela era el viernes. Alex quería ir con Kai.', 'A Alex le gustaba mucho Kai.'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex took a deep breath. “Kai, do you want to go to the dance with me?”', 'Kai smiled. “Thanks for asking. But no thanks.”'],
        es: ['Alex respiró hondo. “Kai, ¿quieres ir al baile conmigo?”', 'Kai sonrió. “Gracias por invitarme. Pero no, gracias.”'] },
      { id: 'sad', pic: 'sad',
        en: ['Alex’s face felt hot. Alex felt sad and a little embarrassed.', 'Alex wanted to say, “Why not? Please?”'],
        es: ['A Alex le ardía la cara. Alex sentía tristeza y un poco de vergüenza.', 'Alex quería decir: “¿Por qué no? ¿Porfa?”'] },
      { id: 'okay', pic: 'okay',
        en: ['But Alex remembered: no means no, even when it is hard to hear.', '“Okay,” said Alex. “Thanks for telling me.”'],
        es: ['Pero Alex recordó: no es no, aunque cueste escucharlo.', '“Está bien”, dijo Alex. “Gracias por decírmelo.”'] },
      { id: 'friend', pic: 'friend',
        en: ['Later, Leo said, “Ask again tomorrow. Maybe Kai will change their mind.”', '“No,” said Alex. “Kai already answered. Asking again is pressure.”'],
        es: ['Más tarde, Leo dijo: “Pregúntale otra vez mañana. A lo mejor cambia de idea.”', '“No”, dijo Alex. “Kai ya contestó. Preguntar otra vez es presionar.”'] },
      { id: 'mom', pic: 'mom',
        en: ['At home, Alex told Mom. “I still feel sad.”', '“It’s okay to feel sad,” said Mom. “You were brave to ask, and kind to accept the answer.”'],
        es: ['En casa, Alex le contó a mamá: “Todavía siento tristeza.”', '“Está bien sentir tristeza”, dijo mamá. “Tuviste valor para preguntar y fuiste amable al aceptar la respuesta.”'] },
      { id: 'party', pic: 'party',
        en: ['On Friday, Alex went to the dance with Leo and Jamie.', 'They danced in a big group and laughed a lot.'],
        es: ['El viernes, Alex fue al baile con Leo y Jamie.', 'Bailaron en un grupo grande y se rieron mucho.'] },
      { id: 'wave', pic: 'wave',
        en: ['Kai waved from across the room. Alex waved back with a smile.', 'They were still friendly, because Alex respected Kai’s no.'],
        es: ['Kai saludó desde el otro lado del salón. Alex le devolvió el saludo con una sonrisa.', 'Su amistad seguía bien, porque Alex respetó el no de Kai.'] },
    ],
    questions: [
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'What did Kai say?', es: '¿Qué dijo Kai?' },
        choices: [
          { ok: true, icon: '🙅', en: '“No thanks”', es: '“No, gracias”' },
          { icon: '🙌', en: '“Yes!”', es: '“¡Sí!”' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Kai said, “Thanks for asking. But no thanks.”', es: '¡Sí! Kai dijo: “Gracias por invitarme. Pero no, gracias.”' } },
      { kind: 'feeling', after: 'sad', look: 'sad',
        q: { en: 'How did Alex feel after Kai said no?', es: '¿Cómo se sintió Alex cuando Kai dijo que no?' },
        choices: [
          { icon: '🥱', en: 'Bored', es: 'Con aburrimiento' },
          { ok: true, icon: '😞', en: 'Sad and a little embarrassed', es: 'Con tristeza y un poco de vergüenza' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:sad}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:sad}.' },
        why: { en: 'Yes! Hearing no can hurt. Those feelings are normal.', es: '¡Sí! Escuchar un no puede doler. Esos sentimientos son normales.' } },
      { kind: 'predict', after: 'sad', reveal: 'okay',
        q: { en: 'Alex wants to say, “Please?” What do you think Alex will do?', es: 'Alex quiere decir: “¿Porfa?”. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🔁', en: 'Keep asking until Kai says yes', es: 'Seguir preguntando hasta que Kai diga que sí' },
          { clue: true, icon: '🙂', en: 'Say okay and accept the answer', es: 'Decir que está bien y aceptar la respuesta' },
        ],
        clueWhy: { en: 'Good thinking! No means no, even when it is hard to hear.', es: '¡Bien pensado! No es no, aunque cueste escucharlo.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'friend', look: 'friend',
        q: { en: 'Why didn’t Alex ask Kai again the next day?', es: '¿Por qué Alex no le volvió a preguntar a Kai al día siguiente?' },
        choices: [
          { ok: true, icon: '✋', en: 'Kai already answered, and asking again is pressure', es: 'Kai ya había contestado, y preguntar otra vez es presionar' },
          { icon: '🤷', en: 'Alex forgot about the dance', es: 'Alex se olvidó del baile' },
        ],
        hint: { en: 'Good try! Look at what Alex told Leo on page {page:friend}.', es: '¡Buen intento! Mira lo que Alex le dijo a Leo en la página {page:friend}.' },
        why: { en: 'Yes! Asking again and again pushes someone to change their answer.', es: '¡Sí! Preguntar una y otra vez empuja a alguien a cambiar su respuesta.' } },
      { kind: 'vocab', after: 'wave', look: 'wave',
        q: { en: 'Alex respected Kai’s no. What does respect mean here?', es: 'Alex respetó el no de Kai. ¿Qué quiere decir respetar aquí?' },
        choices: [
          { icon: '⏳', en: 'Waiting a day and asking again', es: 'Esperar un día y volver a preguntar' },
          { ok: true, icon: '🤝', en: 'Accepting someone’s choice', es: 'Aceptar la decisión de alguien' },
        ],
        hint: { en: 'Good try! Think about what Alex said on page {page:okay}.', es: '¡Buen intento! Piensa en lo que dijo Alex en la página {page:okay}.' },
        why: { en: 'Yes! Respect means accepting Kai’s choice.', es: '¡Sí! Respetar es aceptar la decisión de Kai.' } },
    ],
    recap: [
      { kind: 'cause', look: 'mom',
        q: { en: 'Why did Mom say Alex was kind?', es: '¿Por qué mamá dijo que Alex fue amable?' },
        choices: [
          { icon: '🎁', en: 'Alex gave Kai a present', es: 'Alex le dio un regalo a Kai' },
          { ok: true, icon: '💛', en: 'Alex accepted Kai’s answer', es: 'Alex aceptó la respuesta de Kai' },
        ],
        hint: { en: 'Good try! Look at page {page:mom}.', es: '¡Buen intento! Mira la página {page:mom}.' },
        why: { en: 'Yes! Accepting a no is kind, even when it hurts.', es: '¡Sí! Aceptar un no es amable, aunque duela.' } },
      { kind: 'theme', look: 'wave',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '✅', en: 'When someone says no, accept it, even if you feel sad', es: 'Cuando alguien dice que no, acéptalo, aunque sientas tristeza' },
          { icon: '🔁', en: 'Keep asking, because no can turn into yes', es: 'Sigue preguntando, porque un no puede volverse sí' },
        ],
        hint: { en: 'Good try! Think about what Alex did after Kai said no.', es: '¡Buen intento! Piensa en lo que hizo Alex después de que Kai dijo que no.' },
        why: { en: 'Yes! Alex accepted the no and stayed friendly with Kai.', es: '¡Sí! Alex aceptó el no y siguió en buena relación con Kai.' } },
    ],
    learned: {
      en: ['It takes courage to ask someone out.', 'No means no, even when it is hard to hear.', 'Asking again and again is pressure.', 'It is okay to feel sad. Talk to someone you trust.', 'Respecting a no can keep a friendship strong.'],
      es: ['Hace falta valor para invitar a alguien a salir.', 'No es no, aunque cueste escucharlo.', 'Preguntar una y otra vez es presionar.', 'Está bien sentir tristeza. Habla con alguien de confianza.', 'Respetar un no puede mantener fuerte una amistad.'],
    },
  };

  BOOK_STORIES['dating-safety--no-thanks'] = {
    topic: 'dating-safety',
    title: { en: 'No Thanks', es: 'No, gracias' },
    blurb: { en: 'A new story: Alex asks Kai to the school dance, and Kai says no. It hurts, but Alex respects the answer.', es: 'Un cuento nuevo: Alex invita a Kai al baile de la escuela, y Kai dice que no. Duele, pero Alex respeta la respuesta.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
