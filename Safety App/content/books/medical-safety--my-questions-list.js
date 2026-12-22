/* ==========================================================================
   Hero Stories: "My Questions List" — an ORIGINAL picture book for the Going
   to the Doctor or Dentist lesson (not the Hero Movie or lesson story).
   The 4th–5th story (band 2) of the lesson's three original stories.

   Alex's stomach has hurt for three days. Before the visit, Alex and Dad
   write a list of symptoms and questions. In the exam room the ceiling
   light is bright and humming, so Alex asks Dr. Lin to turn it down. Alex
   reads the list out loud. Dr. Lin explains that she needs to press on
   Alex's belly under the hoodie, says why, and asks first, with Dad in the
   room (the body-safety rule for checkups). Alex points to exactly where it
   hurts and asks the last question on the list. At home, Dad measures the
   medicine and explains that only a trusted grown-up gives medicine. The
   next morning Alex sees gummy vitamins that look like candy and asks Dad
   first. By Thursday Alex feels better and checks off the list.

   Guidance (American Academy of Pediatrics, preparing for a visit: write
   down symptoms and questions; AAP and child-protection guidance on
   medical exams: a parent or chaperone present, the clinician explains
   what and why first; Poison control / AAP medicine safety: only a trusted
   adult gives medicine, read and measure the dose, vitamins can be harmful
   in large amounts, store them up and away; sensory accommodations such as
   dimming lights can be requested).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/medical-safety--my-questions-list/, painted from the Hero Movie
   world by videos/books/med-questions.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In a doctor’s office, Alex (lavender-white bunny, yellow hoodie) sits on the exam table holding a small paper list and grins. Dr. Lin (a panda in a white coat) and Dad (bunny in a green sweater and straw hat) smile.',
      alt: { en: 'Alex brings a list to the doctor.', es: 'Alex lleva una lista al médico.' } },
    sick: { file: '01-sick.webp',
      shows: 'In the living room, Alex holds both hands on the tummy, with ears down and a worried face. Dad looks worried and talks with an open hand.',
      alt: { en: 'Alex’s stomach hurts.', es: 'A Alex le duele el estómago.' } },
    list: { file: '02-list.webp',
      shows: 'In the kitchen, Alex holds a small paper list. Dad points at it. A close-up shows the list: a clock, a sore tummy, a plate and fork, and a question mark, each with lines of writing.',
      alt: { en: 'Alex and Dad write a list.', es: 'Alex y papá escriben una lista.' } },
    lights: { file: '03-lights.webp',
      shows: 'In the exam room, a long ceiling light glows brightly. Alex sits on the exam table holding the list, with ears down, squinting up at the light. Dr. Lin and Dad stand nearby.',
      alt: { en: 'The ceiling light is too bright.', es: 'La luz del techo es demasiado fuerte.' } },
    dim: { file: '04-dim.webp',
      shows: 'The room is dimmer. Dr. Lin reaches to a light switch on the wall. Alex sits on the exam table and smiles. Dad stands nearby.',
      alt: { en: 'Dr. Lin turns the light down.', es: 'La doctora Lin baja la luz.' } },
    read: { file: '05-read.webp',
      shows: 'In the dim room, Alex reads from the paper list. Dr. Lin listens and smiles. Dad stands nearby.',
      alt: { en: 'Alex reads the list out loud.', es: 'Alex lee la lista en voz alta.' } },
    ask: { file: '06-ask.webp',
      shows: 'Alex sits on the exam table and listens. Dr. Lin talks with an open hand. Dad stands close by and smiles.',
      alt: { en: 'Dr. Lin explains and asks first.', es: 'La doctora Lin explica y pregunta primero.' } },
    check: { file: '07-check.webp',
      shows: 'Dr. Lin gently presses one hand on Alex’s tummy. Alex holds a hand on the tummy too, with ears down and mouth open, as if saying “ow.”',
      alt: { en: 'Alex shows where it hurts.', es: 'Alex enseña dónde le duele.' } },
    answer: { file: '08-answer.webp',
      shows: 'Alex holds the list and asks a question. Dr. Lin answers with an open hand. Dad smiles.',
      alt: { en: 'Alex asks the last question.', es: 'Alex hace la última pregunta.' } },
    medicine: { file: '09-medicine.webp',
      shows: 'In the kitchen, Dad holds an orange medicine bottle in one hand and a small measuring cup with red medicine in the other. Alex watches.',
      alt: { en: 'Dad measures the medicine.', es: 'Papá mide la medicina.' } },
    gummy: { file: '10-gummy.webp',
      shows: 'In the kitchen, a clear jar of colorful gummy vitamins sits on the table. Alex stares at it. A thought cloud shows wrapped candy.',
      alt: { en: 'Alex sees gummy vitamins that look like candy.', es: 'Alex ve unas vitaminas de gomita que parecen dulces.' } },
    asked: { file: '11-ask.webp',
      shows: 'Dad holds the jar of gummy vitamins up high and smiles. Alex points at the jar and talks.',
      alt: { en: 'Alex asks Dad first.', es: 'Alex le pregunta primero a papá.' } },
    better: { file: '12-better.webp',
      shows: 'In the living room, Alex holds the list and laughs. Dad laughs too. A close-up shows the list with a green check mark next to every line.',
      alt: { en: 'Alex feels better and checks off the list.', es: 'Alex se siente mejor y marca la lista.' } },
  };

  /* ---------------- 4th–5th ---------------- */
  const L1 = {
    pages: [
      { id: 'sick', pic: 'sick',
        en: ['Alex’s stomach had hurt on and off for three days. It hurt the most after lunch.', 'Dad made an appointment with Dr. Lin for Wednesday.'],
        es: ['A Alex le dolía el estómago de vez en cuando desde hacía tres días. Le dolía más después del almuerzo.', 'Papá hizo una cita con la doctora Lin para el miércoles.'] },
      { id: 'list', pic: 'list',
        en: ['“At the doctor, it can be hard to remember everything,” said Dad. “Let’s make a list.”', 'Alex wrote down the symptoms, the things your body feels when you are sick: when the pain started, where it hurt, and what Alex had eaten. At the bottom, Alex wrote questions.'],
        es: ['“En el médico puede ser difícil acordarse de todo”, dijo papá. “Hagamos una lista.”', 'Alex escribió los síntomas, o sea, lo que siente tu cuerpo cuando te enfermas: cuándo empezó el dolor, dónde dolía y qué había comido Alex. Al final, Alex escribió unas preguntas.'] },
      { id: 'lights', pic: 'lights',
        en: ['In the exam room, the ceiling light was very bright, and it made a humming sound.', 'Alex’s eyes started to hurt. It was hard to think about the list.'],
        es: ['En el consultorio, la luz del techo era muy fuerte y hacía un zumbido.', 'A Alex le empezaron a doler los ojos. Era difícil pensar en la lista.'] },
      { id: 'dim', pic: 'dim',
        en: ['Alex remembered that it is okay to ask for what you need. “Could you turn the light down, please?” Alex asked.', '“Of course,” said Dr. Lin, and dimmed the lights. Alex’s shoulders relaxed.'],
        es: ['Alex se acordó de que está bien pedir lo que necesitas. “¿Podría bajar la luz, por favor?”, preguntó Alex.', '“Claro que sí”, dijo la doctora Lin, y bajó la luz. Los hombros de Alex se relajaron.'] },
      { id: 'read', pic: 'read',
        en: ['Alex read the list out loud: “It started on Saturday. It hurts around my belly button. It is worse after I eat.”', 'Dr. Lin listened carefully. “This list helps me a lot,” she said.'],
        es: ['Alex leyó la lista en voz alta: “Empezó el sábado. Me duele alrededor del ombligo. Es peor después de comer.”', 'La doctora Lin escuchó con atención. “Esta lista me ayuda mucho”, dijo.'] },
      { id: 'ask', pic: 'ask',
        en: ['“I need to press gently on your belly,” said Dr. Lin. “I will lift your hoodie a little. Your dad will stay right here. Is that okay?”', 'Alex knew the rule. A doctor checks under your clothes only to keep you healthy, with a grown-up you trust in the room, and tells you first.'],
        es: ['“Necesito apretar suavemente tu barriga”, dijo la doctora Lin. “Voy a levantar un poco tu sudadera. Tu papá se va a quedar aquí. ¿Está bien?”', 'Alex conocía la regla. Un médico revisa debajo de tu ropa solo para cuidar tu salud, con un adulto de confianza en el cuarto, y te avisa primero.'] },
      { id: 'check', pic: 'check',
        en: ['Alex nodded, and Dad stood close. Dr. Lin pressed gently in different places.', '“Ow, there!” said Alex, and pointed. Telling exactly where it hurts helps the doctor figure out what is wrong.'],
        es: ['Alex dijo que sí con la cabeza, y papá se quedó cerca. La doctora Lin apretó suavemente en distintos lugares.', '“¡Ay, ahí!”, dijo Alex, y señaló. Decir exactamente dónde duele ayuda al médico a saber qué pasa.'] },
      { id: 'answer', pic: 'answer',
        en: ['“I think a stomach bug is causing this. It should go away in a few days,” said Dr. Lin. “Your dad can give you medicine to help.”', 'Alex looked at the last question on the list. “Can I go to school?” “If you feel better by Thursday, yes,” said Dr. Lin.'],
        es: ['“Creo que es un virus del estómago. Se debe quitar en unos días”, dijo la doctora Lin. “Tu papá te puede dar una medicina para ayudarte.”', 'Alex miró la última pregunta de la lista. “¿Puedo ir a la escuela?” “Si te sientes mejor para el jueves, sí”, dijo la doctora Lin.'] },
      { id: 'medicine', pic: 'medicine',
        en: ['At home, Dad read the label and measured the medicine in a little cup.', '“Only take medicine from a grown-up you trust,” said Dad. “Too much, or the wrong kind, can make you sick.”'],
        es: ['En casa, papá leyó la etiqueta y midió la medicina en un vasito.', '“Solo toma medicina que te dé un adulto de confianza”, dijo papá. “Demasiada, o la que no es, te puede enfermar.”'] },
      { id: 'gummy', pic: 'gummy',
        en: ['The next morning, Alex saw a jar of gummy vitamins on the kitchen table.', 'They were red, yellow, green and blue, just like candy. Alex really wanted one.'],
        es: ['A la mañana siguiente, Alex vio un frasco de vitaminas de gomita en la mesa de la cocina.', 'Eran rojas, amarillas, verdes y azules, igual que dulces. Alex tenía muchas ganas de comerse una.'] },
      { id: 'asked', pic: 'asked',
        en: ['“Dad, can I have one of these?” Alex asked. “Thank you for asking first,” said Dad.', '“Vitamins can be like medicine. Too many can make you sick. You can have one with breakfast, and then I will put the jar up high.”'],
        es: ['“Papá, ¿me puedo comer una de estas?”, preguntó Alex. “Gracias por preguntar primero”, dijo papá.', '“Las vitaminas pueden ser como medicina. Demasiadas te pueden enfermar. Puedes comer una con el desayuno, y luego voy a poner el frasco en un lugar alto.”'] },
      { id: 'better', pic: 'better',
        en: ['By Thursday, Alex’s stomach felt better. Alex put a check mark next to every line on the list.', '“Next time I go to the doctor, I will make a list again,” said Alex.'],
        es: ['Para el jueves, Alex ya se sentía mejor del estómago. Alex puso una palomita junto a cada línea de la lista.', '“La próxima vez que vaya al médico, voy a hacer una lista otra vez”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'vocab', after: 'list', look: 'list',
        q: { en: 'What are symptoms?', es: '¿Qué son los síntomas?' },
        choices: [
          { icon: '🩺', en: 'The names of a doctor’s tools', es: 'Los nombres de las herramientas del médico' },
          { ok: true, icon: '🤒', en: 'The things your body feels when you are sick', es: 'Lo que siente tu cuerpo cuando te enfermas' },
          { icon: '🏫', en: 'Questions about school', es: 'Preguntas sobre la escuela' },
        ],
        hint: { en: 'Good try! Look at page {page:list}.', es: '¡Buen intento! Mira la página {page:list}.' },
        why: { en: 'Yes! Writing down your symptoms helps you remember them at the doctor.', es: '¡Sí! Escribir tus síntomas te ayuda a acordarte de ellos en el médico.' } },
      { kind: 'cause', after: 'lights', look: 'lights',
        q: { en: 'What made it hard for Alex to think in the exam room?', es: '¿Qué hizo que a Alex le costara pensar en el consultorio?' },
        choices: [
          { ok: true, icon: '💡', en: 'The light was very bright and humming', es: 'La luz era muy fuerte y hacía un zumbido' },
          { icon: '🗣️', en: 'Dad was talking too much', es: 'Papá hablaba demasiado' },
          { icon: '🍔', en: 'Alex was hungry', es: 'Alex tenía hambre' },
        ],
        hint: { en: 'Good try! Look at page {page:lights}.', es: '¡Buen intento! Mira la página {page:lights}.' },
        why: { en: 'Yes! Bright light and noise can make it hard to think.', es: '¡Sí! La luz fuerte y el ruido pueden hacer difícil pensar.' } },
      { kind: 'infer', after: 'dim', look: 'dim',
        q: { en: 'Why was it a good idea for Alex to ask Dr. Lin to turn the light down?', es: '¿Por qué fue buena idea que Alex le pidiera a la doctora Lin bajar la luz?' },
        choices: [
          { icon: '👻', en: 'So the room would look spooky', es: 'Para que el cuarto se viera de miedo' },
          { icon: '😴', en: 'So Alex could take a nap', es: 'Para que Alex pudiera dormir una siesta' },
          { ok: true, icon: '🧠', en: 'So Alex could feel calm and think about the list', es: 'Para que Alex sintiera calma y pudiera pensar en la lista' },
        ],
        hint: { en: 'Good try! Look at Alex’s shoulders on page {page:dim}.', es: '¡Buen intento! Mira los hombros de Alex en la página {page:dim}.' },
        why: { en: 'Yes! Asking for what you need helps you take part in your own checkup.', es: '¡Sí! Pedir lo que necesitas te ayuda a participar en tu propio chequeo.' } },
      { kind: 'recall', after: 'check', look: 'ask',
        q: { en: 'What makes it okay for a doctor to check under your clothes?', es: '¿Qué hace que esté bien que un médico revise debajo de tu ropa?' },
        choices: [
          { ok: true, icon: '👨‍👧', en: 'It is to keep you healthy, a trusted grown-up is in the room, and the doctor tells you first', es: 'Es para cuidar tu salud, hay un adulto de confianza en el cuarto y el médico te avisa primero' },
          { icon: '🤫', en: 'It is a secret, and no one else is there', es: 'Es un secreto y no hay nadie más' },
          { icon: '🙂', en: 'Anyone can do it if they ask nicely', es: 'Cualquier persona lo puede hacer si lo pide amablemente' },
        ],
        hint: { en: 'Good try! Look at the rule on page {page:ask}.', es: '¡Buen intento! Mira la regla en la página {page:ask}.' },
        why: { en: 'Yes! If something at a checkup ever feels wrong, say “stop” and tell a grown-up you trust.', es: '¡Sí! Si algo en un chequeo no se siente bien, di “alto” y díselo a un adulto de confianza.' } },
      { kind: 'predict', after: 'gummy', reveal: 'asked',
        q: { en: 'The gummy vitamins look like candy, and Alex wants one. What do you think Alex will do?', es: 'Las vitaminas de gomita parecen dulces y Alex quiere una. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🍬', en: 'Eat a handful, because they taste like candy', es: 'Comerse un puñado, porque saben a dulce' },
          { clue: true, icon: '🙋', en: 'Ask Dad first', es: 'Preguntarle primero a papá' },
          { icon: '🎒', en: 'Hide some in a backpack for later', es: 'Esconder unas en la mochila para después' },
        ],
        clueWhy: { en: 'Good thinking! Dad said to take medicine only from a grown-up you trust.', es: '¡Bien pensado! Papá dijo que solo tomes medicina que te dé un adulto de confianza.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
    ],
    recap: [
      { kind: 'sequence', look: 'read',
        q: { en: 'What did Alex do right after Dr. Lin turned the light down?', es: '¿Qué hizo Alex justo después de que la doctora Lin bajó la luz?' },
        choices: [
          { icon: '🚪', en: 'Went home', es: 'Se fue a casa' },
          { ok: true, icon: '📝', en: 'Read the list out loud', es: 'Leyó la lista en voz alta' },
          { icon: '🍪', en: 'Ate a snack', es: 'Comió algo' },
        ],
        hint: { en: 'Good try! Look at page {page:read}.', es: '¡Buen intento! Mira la página {page:read}.' },
        why: { en: 'Yes! Once the light was down, Alex could read the list.', es: '¡Sí! Cuando bajó la luz, Alex pudo leer la lista.' } },
      { kind: 'theme', look: 'better',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🤐', en: 'Doctors know everything, so you do not need to talk', es: 'Los médicos lo saben todo, así que no necesitas hablar' },
          { icon: '💊', en: 'Take medicine whenever you feel sick', es: 'Toma medicina cada vez que te sientas mal' },
          { ok: true, icon: '📋', en: 'Coming with a list and speaking up helps you get good care', es: 'Llegar con una lista y decir lo que necesitas te ayuda a recibir buena atención' },
        ],
        hint: { en: 'Good try! Look at what Alex said on the last page.', es: '¡Buen intento! Mira lo que dijo Alex en la última página.' },
        why: { en: 'Yes! You are part of your own care team.', es: '¡Sí! Tú eres parte de tu propio equipo de salud.' } },
    ],
    learned: {
      en: ['Before a visit, write down your symptoms and your questions.', 'You can ask for what you need, like dimmer lights or a break.', 'A doctor checks under your clothes only to keep you healthy, with a trusted grown-up in the room, and tells you first. If anything feels wrong, say “stop” and tell a trusted grown-up.', 'Only take medicine, including vitamins, from a grown-up you trust.', 'Vitamins can look like candy, but too many can make you sick.'],
      es: ['Antes de la visita, escribe tus síntomas y tus preguntas.', 'Puedes pedir lo que necesitas, como menos luz o un descanso.', 'Un médico revisa debajo de tu ropa solo para cuidar tu salud, con un adulto de confianza en el cuarto, y te avisa primero. Si algo no se siente bien, di “alto” y díselo a un adulto de confianza.', 'Solo toma medicinas, incluso vitaminas, que te dé un adulto de confianza.', 'Las vitaminas pueden parecer dulces, pero demasiadas te pueden enfermar.'],
    },
  };

  BOOK_STORIES['medical-safety--my-questions-list'] = {
    topic: 'medical-safety',
    title: { en: 'My Questions List', es: 'Mi lista de preguntas' },
    blurb: { en: 'A new story: Alex brings a list of symptoms and questions to the doctor, speaks up, and learns about medicine safety.', es: 'Un cuento nuevo: Alex lleva una lista de síntomas y preguntas al médico, dice lo que necesita y aprende sobre las medicinas.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
