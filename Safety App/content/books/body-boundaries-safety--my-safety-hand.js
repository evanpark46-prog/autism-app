/* ==========================================================================
   Hero Stories: "My Safety Hand" — an ORIGINAL picture book for the Body
   Boundaries lesson (not the Hero Movie or lesson story).
   The 4th–6th grade story (band 2) of the lesson's three original stories.

   The school counselor, Mr. Ortiz, teaches three body rules (my body
   belongs to me; private parts are private: the parts a swimsuit covers,
   with the doctor-checkup-with-your-grown-up exception; no secrets about
   touching) and has everyone trace a "safety hand" with five trusted
   grown-ups, one per finger: if the first one doesn't help, keep telling.
   At soccer practice, teammate Finn keeps poking Alex hard and grabbing
   Alex's shirt "as a joke." Alex says stop; Finn does it again. Alex tells
   Coach Dee, who is busy and says "Just ignore it." Alex remembers the
   safety hand, tells Mom at pickup, and Mom talks to Coach. Next day Coach
   apologizes for not listening, has talked with Finn, and Finn stops.

   Guidance (Protective Behaviours "network hand"; NSPCC "Talk PANTS"
   (the underwear/swimsuit rule); Committee for Children body-safety
   lessons; AAP): name several trusted adults; private parts are the parts
   covered by a swimsuit, and touches there are only for health or hygiene
   with a parent/caregiver present; no secrets about touching; say stop;
   if an adult doesn't help, keep telling until someone does; "jokes" that
   hurt or that keep going after "stop" are not okay.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/body-boundaries-safety--my-safety-hand/, painted from the Hero
   Movie world by videos/books/body-hand.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the school field, Alex (lavender-white bunny, yellow hoodie) smiles and holds up a paper with a traced hand; each fingertip has a colored dot. Mom (a bunny in a teal dress) smiles beside Alex.',
      alt: { en: 'Alex holds up a safety hand paper.', es: 'Alex muestra el papel de su mano de seguridad.' } },
    visit: { file: '01-visit.webp',
      shows: 'In the classroom, Mr. Ortiz, the school counselor (a sheep in a green cardigan with a heart pin), talks to the class. Alex and two classmates listen.',
      alt: { en: 'Mr. Ortiz visits Alex’s class.', es: 'El señor Ortiz visita la clase de Alex.' } },
    rules: { file: '02-rules.webp',
      shows: 'Mr. Ortiz holds up three fingers and talks. Alex listens carefully.',
      alt: { en: 'Mr. Ortiz shares three body rules.', es: 'El señor Ortiz comparte tres reglas del cuerpo.' } },
    private: { file: '03-private.webp',
      shows: 'Mr. Ortiz talks with an open hand. Alex and a classmate listen and nod.',
      alt: { en: 'Mr. Ortiz explains what private parts are.', es: 'El señor Ortiz explica cuáles son las partes privadas.' } },
    trace: { file: '04-trace.webp',
      shows: 'Alex holds a paper with a traced hand outline. Each fingertip has a colored dot. Alex looks proud.',
      alt: { en: 'Alex traces a safety hand.', es: 'Alex dibuja su mano de seguridad.' } },
    keep: { file: '05-keep.webp',
      shows: 'Mr. Ortiz talks to Alex, who holds the safety hand paper and listens.',
      alt: { en: 'Mr. Ortiz says: keep telling until someone helps.', es: 'El señor Ortiz dice: sigue contando hasta que alguien te ayude.' } },
    poke: { file: '06-poke.webp',
      shows: 'At soccer practice on the school field, Finn (a cat in a purple jersey with the number 7) laughs and reaches toward Alex. Alex looks surprised and leans away.',
      alt: { en: 'Finn pokes Alex at soccer practice.', es: 'Finn le pica a Alex en el entrenamiento de fútbol.' } },
    stop: { file: '07-stop.webp',
      shows: 'Alex holds up one hand like a stop sign with a serious face. Finn laughs with open hands.',
      alt: { en: 'Alex says, “Stop, Finn.”', es: 'Alex dice: “Para, Finn”.' } },
    coach: { file: '08-coach.webp',
      shows: 'Coach Dee (a dog in a blue polo and cap with a whistle) carries orange cones and walks away, looking busy. Alex stands behind with an open hand, looking worried.',
      alt: { en: 'Coach Dee is busy and says, “Just ignore it.”', es: 'La entrenadora Dee está ocupada y dice: “No le hagas caso”.' } },
    think: { file: '09-think.webp',
      shows: 'Alex stands alone, thinking. A thought bubble shows the safety hand paper.',
      alt: { en: 'Alex remembers the safety hand.', es: 'Alex se acuerda de la mano de seguridad.' } },
    mom: { file: '10-mom.webp',
      shows: 'At pickup by the field, Alex talks to Mom with an open hand. Mom listens closely.',
      alt: { en: 'Alex tells Mom everything.', es: 'Alex le cuenta todo a mamá.' } },
    thanks: { file: '11-thanks.webp',
      shows: 'Mom talks kindly to Alex with an open hand. Alex looks relieved.',
      alt: { en: 'Mom thanks Alex for telling.', es: 'Mamá le da las gracias a Alex por contarle.' } },
    sorry: { file: '12-sorry.webp',
      shows: 'The next day on the field, Coach Dee bends down a little and talks to Alex. Finn stands nearby, looking sorry.',
      alt: { en: 'Coach Dee says sorry and talks with Finn.', es: 'La entrenadora Dee pide perdón y habla con Finn.' } },
    end: { file: '13-end.webp',
      shows: 'Alex grins and holds up the safety hand paper. Finn kicks a soccer ball nearby, smiling.',
      alt: { en: 'Alex holds up the safety hand.', es: 'Alex muestra la mano de seguridad.' } },
  };

  /* ---------------- 4th–6th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'visit', pic: 'visit',
        en: ['Mr. Ortiz, the school counselor, came to Alex’s class.', '“Today we are talking about body boundaries,” he said.', '“A boundary is a line that keeps you safe and comfortable.”'],
        es: ['El señor Ortiz, el consejero de la escuela, vino a la clase de Alex.', '“Hoy vamos a hablar de los límites del cuerpo”, dijo.', '“Un límite es una línea que te ayuda a estar a salvo y a gusto”.'] },
      { id: 'rules', pic: 'rules',
        en: ['Mr. Ortiz held up three fingers.', '“Rule one: your body belongs to you. Rule two: private parts are private. Rule three: no secrets about touching.”'],
        es: ['El señor Ortiz levantó tres dedos.', '“Regla uno: tu cuerpo es tuyo. Regla dos: las partes privadas son privadas. Regla tres: no hay secretos sobre los toques”.'] },
      { id: 'private', pic: 'private',
        en: ['“Private parts are the parts of your body that a swimsuit covers,” said Mr. Ortiz.', '“No one should touch them or ask to see them.', 'The only exception is to keep you healthy, like a checkup at the doctor with your grown-up there.”'],
        es: ['“Las partes privadas son las partes del cuerpo que cubre el traje de baño”, dijo el señor Ortiz.', '“Nadie debe tocarlas ni pedir verlas.', 'La única excepción es para cuidar tu salud, como una revisión con el doctor estando tu adulto ahí”.'] },
      { id: 'trace', pic: 'trace',
        en: ['Then everyone traced a hand on paper.', 'On each finger, they wrote a grown-up they trust.', 'Alex wrote Mom, Dad, Grandma, Ms. Bell and Coach Dee.'],
        es: ['Luego todos dibujaron el contorno de una mano en papel.', 'En cada dedo escribieron a un adulto de confianza.', 'Alex escribió mamá, papá, la abuela, la maestra Bell y la entrenadora Dee.'] },
      { id: 'keep', pic: 'keep',
        en: ['“This is your safety hand,” said Mr. Ortiz.', '“If something does not feel right, tell someone on your hand.', 'If the first person does not help, keep telling until someone does.”'],
        es: ['“Esta es tu mano de seguridad”, dijo el señor Ortiz.', '“Si algo no se siente bien, cuéntale a alguien de tu mano.', 'Si la primera persona no te ayuda, sigue contando hasta que alguien lo haga”.'] },
      { id: 'poke', pic: 'poke',
        en: ['After school, Alex went to soccer practice.', 'A teammate named Finn thought it was funny to poke Alex hard in the side and grab Alex’s shirt.', 'It hurt, and Alex did not like it.'],
        es: ['Después de clases, Alex fue al entrenamiento de fútbol.', 'A un compañero del equipo, Finn, le parecía chistoso picarle fuerte a Alex en el costado y jalarle la camiseta.', 'Le dolía, y a Alex no le gustaba.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex held up a hand. “Stop, Finn. I don’t like that.”', 'Finn laughed. “Relax, it’s a joke!”', 'Then Finn did it again.'],
        es: ['Alex levantó la mano. “Para, Finn. No me gusta”.', 'Finn se rió. “¡Tranquilidad, es una broma!”', 'Luego Finn lo volvió a hacer.'] },
      { id: 'coach', pic: 'coach',
        en: ['Alex told Coach Dee what Finn was doing.', 'But Coach was busy carrying cones.', '“Just ignore it,” Coach said, and walked away.'],
        es: ['Alex le contó a la entrenadora Dee lo que hacía Finn.', 'Pero la entrenadora estaba ocupada cargando conos.', '“No le hagas caso”, dijo, y se fue.'] },
      { id: 'think', pic: 'think',
        en: ['Alex felt confused and a little alone.', 'Alex had told a grown-up. Why didn’t it help?', 'Then Alex remembered the safety hand: keep telling until someone helps.'],
        es: ['Alex sintió confusión y un poco de soledad.', 'Alex le había contado a un adulto. ¿Por qué no sirvió?', 'Entonces Alex se acordó de la mano de seguridad: sigue contando hasta que alguien te ayude.'] },
      { id: 'mom', pic: 'mom',
        en: ['At pickup, Alex told Mom everything:', 'what Finn did, that Alex said stop, and what Coach said.'],
        es: ['A la hora de la salida, Alex le contó todo a mamá:', 'lo que hizo Finn, que Alex dijo que parara, y lo que dijo la entrenadora.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['“Thank you for telling me,” said Mom. “You did the right thing, and you did not give up.', 'Finn should have stopped when you said stop. I will talk to Coach Dee.”'],
        es: ['“Gracias por contarme”, dijo mamá. “Hiciste lo correcto, y no te rendiste.', 'Finn debió parar cuando dijiste que parara. Voy a hablar con la entrenadora Dee”.'] },
      { id: 'sorry', pic: 'sorry',
        en: ['The next day, Coach Dee found Alex.', '“I’m sorry I didn’t listen. That was not okay. I talked with Finn.”', 'Finn said sorry too, and Finn stopped.'],
        es: ['Al día siguiente, la entrenadora Dee buscó a Alex.', '“Perdón por no escucharte. Eso no estuvo bien. Ya hablé con Finn”.', 'Finn también pidió perdón, y dejó de hacerlo.'] },
      { id: 'end', pic: 'end',
        en: ['Alex looked at the safety hand.', 'Five people who can help.', 'And if one person doesn’t help, Alex knows what to do: keep telling.'],
        es: ['Alex miró su mano de seguridad.', 'Cinco personas que pueden ayudar.', 'Y si una persona no ayuda, Alex sabe qué hacer: seguir contando.'] },
    ],
    questions: [
      { kind: 'vocab', after: 'visit', look: 'visit',
        q: { en: 'Mr. Ortiz talked about “boundaries.” What is a boundary?', es: 'El señor Ortiz habló de los “límites”. ¿Qué es un límite?' },
        choices: [
          { ok: true, icon: '🛡️', en: 'A line that keeps you safe and comfortable', es: 'Una línea que te ayuda a estar a salvo y a gusto' },
          { icon: '⚽', en: 'The edge of a soccer field', es: 'La orilla de una cancha de fútbol' },
          { icon: '📏', en: 'A kind of ruler', es: 'Un tipo de regla para medir' },
        ],
        hint: { en: 'Good try! Look at what Mr. Ortiz said on page {page:visit}.', es: '¡Buen intento! Mira lo que dijo el señor Ortiz en la página {page:visit}.' },
        why: { en: 'Yes! Body boundaries help you stay safe and comfortable.', es: '¡Sí! Los límites del cuerpo te ayudan a estar a salvo y a gusto.' } },
      { kind: 'recall', after: 'private', look: 'private',
        q: { en: 'When is it okay for someone to check your private parts?', es: '¿Cuándo está bien que alguien revise tus partes privadas?' },
        choices: [
          { ok: true, icon: '🩺', en: 'At a doctor checkup, with your grown-up there', es: 'En una revisión con el doctor, estando tu adulto ahí' },
          { icon: '🤫', en: 'Any time, if it is kept a secret', es: 'Cuando sea, si se guarda en secreto' },
          { icon: '🎮', en: 'When a friend asks during a game', es: 'Cuando un amigo lo pide en un juego' },
        ],
        hint: { en: 'Good try! Look at the exception on page {page:private}.', es: '¡Buen intento! Mira la excepción en la página {page:private}.' },
        why: { en: 'Yes! The only exception is to keep you healthy, with your grown-up there.', es: '¡Sí! La única excepción es para cuidar tu salud, estando tu adulto ahí.' } },
      { kind: 'infer', after: 'keep', look: 'keep',
        q: { en: 'Why does a safety hand have five people, not just one?', es: '¿Por qué una mano de seguridad tiene cinco personas, y no solo una?' },
        choices: [
          { ok: true, icon: '🖐️', en: 'If one person can’t help, you can tell the next one', es: 'Si una persona no puede ayudar, le puedes contar a la siguiente' },
          { icon: '🎉', en: 'So you can invite them to a party', es: 'Para invitarlos a una fiesta' },
          { icon: '✏️', en: 'Because hands are fun to draw', es: 'Porque las manos son divertidas de dibujar' },
        ],
        hint: { en: 'Good try! Look at what Mr. Ortiz said on page {page:keep}.', es: '¡Buen intento! Mira lo que dijo el señor Ortiz en la página {page:keep}.' },
        why: { en: 'Yes! Keep telling until someone helps.', es: '¡Sí! Sigue contando hasta que alguien te ayude.' } },
      { kind: 'predict', after: 'coach', reveal: 'think',
        q: { en: 'Coach Dee said, “Just ignore it.” What do you think Alex will do?', es: 'La entrenadora dijo: “No le hagas caso”. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🖐️', en: 'Tell another grown-up from the safety hand', es: 'Contarle a otro adulto de la mano de seguridad' },
          { icon: '🤐', en: 'Never tell anyone again', es: 'No volver a contarle a nadie' },
          { icon: '👊', en: 'Poke Finn back', es: 'Picarle a Finn también' },
        ],
        clueWhy: { en: 'Good thinking! The safety hand has more people who can help.', es: '¡Bien pensado! La mano de seguridad tiene más personas que pueden ayudar.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'feeling', after: 'think', look: 'think',
        q: { en: 'How did Alex feel after Coach walked away?', es: '¿Qué sintió Alex cuando la entrenadora se fue?' },
        choices: [
          { ok: true, icon: '😕', en: 'Confused and a little alone', es: 'Confusión y un poco de soledad' },
          { icon: '😆', en: 'Excited and silly', es: 'Emoción y ganas de bromear' },
          { icon: '😴', en: 'Tired and sleepy', es: 'Cansancio y sueño' },
        ],
        hint: { en: 'Good try! Look at page {page:think}.', es: '¡Buen intento! Mira la página {page:think}.' },
        why: { en: 'Yes! Alex had told a grown-up, and it didn’t help yet.', es: '¡Sí! Alex le había contado a un adulto, y todavía no había servido.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '❓', en: 'Alex wondered, “Why didn’t it help?”', es: 'Alex se preguntó: “¿Por qué no sirvió?”' },
            { icon: '⚽', en: 'Alex scored a goal', es: 'Alex metió un gol' },
            { icon: '🍕', en: 'Alex asked for pizza', es: 'Alex pidió pizza' },
          ],
          hint: { en: 'Look at Alex’s question on page {page:think}.', es: 'Mira la pregunta de Alex en la página {page:think}.' },
          why: { en: 'Right! Alex’s question shows the confusion.', es: '¡Correcto! La pregunta de Alex muestra su confusión.' } } },
    ],
    recap: [
      { kind: 'cause', look: 'sorry',
        q: { en: 'Why did Finn finally stop?', es: '¿Por qué Finn por fin dejó de hacerlo?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'Alex kept telling, Mom talked to Coach, and Coach talked with Finn', es: 'Alex siguió contando, mamá habló con la entrenadora, y la entrenadora habló con Finn' },
          { icon: '🌧️', en: 'It started to rain', es: 'Empezó a llover' },
          { icon: '🙈', en: 'Alex ignored it', es: 'Alex no le hizo caso' },
        ],
        hint: { en: 'Good try! Look at page {page:sorry}.', es: '¡Buen intento! Mira la página {page:sorry}.' },
        why: { en: 'Yes! Telling again got Alex the help Alex needed.', es: '¡Sí! Contar otra vez le trajo a Alex la ayuda que necesitaba.' } },
      { kind: 'theme', look: 'end',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🖐️', en: 'Your body belongs to you, and if one grown-up doesn’t help, keep telling', es: 'Tu cuerpo es tuyo, y si un adulto no ayuda, sigue contando' },
          { icon: '😶', en: 'If a grown-up says ignore it, you should stay quiet', es: 'Si un adulto dice que no le hagas caso, debes quedarte en silencio' },
          { icon: '😂', en: 'Hurting someone is fine if it’s a joke', es: 'Lastimar a alguien está bien si es una broma' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! You deserve help, and you can keep telling until you get it.', es: '¡Sí! Mereces ayuda, y puedes seguir contando hasta recibirla.' } },
    ],
    learned: {
      en: ['Your body belongs to you.', 'Private parts are the parts a swimsuit covers. No one should touch them or ask to see them, except to keep you healthy, like a doctor checkup with your grown-up there.', 'No secrets about touching.', 'Make a safety hand: five grown-ups you trust.', 'Say “Stop.” A “joke” that hurts, or keeps going after you say stop, is not okay.', 'If the first grown-up doesn’t help, keep telling until someone does.'],
      es: ['Tu cuerpo es tuyo.', 'Las partes privadas son las que cubre el traje de baño. Nadie debe tocarlas ni pedir verlas, excepto para cuidar tu salud, como una revisión con el doctor estando tu adulto ahí.', 'No hay secretos sobre los toques.', 'Haz una mano de seguridad: cinco adultos de confianza.', 'Di “Para”. Una “broma” que lastima, o que sigue después de que dices que pare, no está bien.', 'Si el primer adulto no ayuda, sigue contando hasta que alguien lo haga.'],
    },
  };

  BOOK_STORIES['body-boundaries-safety--my-safety-hand'] = {
    topic: 'body-boundaries-safety',
    title: { en: 'My Safety Hand', es: 'Mi mano de seguridad' },
    blurb: { en: 'A new story: Alex learns three body rules, makes a safety hand, and keeps telling until a grown-up helps.', es: 'Un cuento nuevo: Alex aprende tres reglas del cuerpo, hace su mano de seguridad y sigue contando hasta que un adulto le ayuda.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
