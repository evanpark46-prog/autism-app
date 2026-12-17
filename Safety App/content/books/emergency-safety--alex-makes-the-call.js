/* ==========================================================================
   Hero Stories: "Alex Makes the Call" — an ORIGINAL picture book for the
   Calling for Help in an Emergency lesson (not the Hero Movie or lesson
   story). The 1st–3rd grade story (band 1) of the lesson's three original
   stories.

   Dad stands on a step stool to change a light bulb, slips, falls, and
   doesn't answer. Alex taps Dad's shoulder and calls his name: no answer.
   Alex uses the Emergency button on Dad's locked phone to call 911. The
   dispatcher asks what happened, the address (Alex learned "12 Oak Street"
   at school), and whether Dad is breathing. She asks Alex not to move Dad,
   to unlock the front door and turn on the porch light, and to stay on the
   line. Dad wakes up confused; Alex tells him to stay still because help is
   coming. Firefighters arrive. Later, Dad is okay and hugs Alex.

   Safety guidance (911.gov / NENA; American Red Cross; Safe Kids): if
   someone won't wake up, call 911 right away; most phones can call 911 even
   when locked (Emergency / SOS); know your address; answer the dispatcher's
   questions and follow directions; don't move someone who fell; unlock the
   door and turn on an outside light so responders can get in and find the
   house; stay on the line until told to hang up.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/emergency-safety--alex-makes-the-call/, painted from the Hero
   Movie world by videos/books/emergency-call.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds a phone to the ear in the living room, looking calm. A round picture shows the 911 dispatcher (a penguin with a headset) on the other end.',
      alt: { en: 'Alex talks to the 911 dispatcher on the phone.', es: 'Alex habla por teléfono con la operadora del 911.' } },
    bulb: { file: '01-bulb.webp',
      shows: 'Dad (tall bunny in a straw hat and green vest) stands on a red step stool, reaching up to change a ceiling light bulb. Alex watches.',
      alt: { en: 'Dad changes a light bulb on a step stool.', es: 'Papá cambia un foco parado en un banquito.' } },
    fall: { file: '02-fall.webp',
      shows: 'The step stool is tipped over. Dad lies on the floor with his eyes closed. Alex looks shocked, ears down.',
      alt: { en: 'Dad fell. He lies on the floor with his eyes closed.', es: 'Papá se cayó. Está en el piso con los ojos cerrados.' } },
    check: { file: '03-check.webp',
      shows: 'Alex kneels near Dad’s head and taps his shoulder, calling to him. Dad’s eyes stay closed.',
      alt: { en: 'Alex taps Dad and calls his name.', es: 'Alex le toca el hombro a papá y lo llama.' } },
    phone: { file: '04-phone.webp',
      shows: 'Close-up: Alex holds Dad’s phone. The screen shows a red SOS emergency button.',
      alt: { en: 'Alex presses the emergency button on Dad’s phone.', es: 'Alex presiona el botón de emergencia del teléfono de papá.' } },
    answer: { file: '05-answer.webp',
      shows: 'Alex holds the phone to the ear. A round picture shows the 911 dispatcher answering.',
      alt: { en: 'The 911 dispatcher answers.', es: 'Contesta la operadora del 911.' } },
    address: { file: '06-address.webp',
      shows: 'Alex says the address into the phone. The words “12 Oak Street” float in the air. The dispatcher listens.',
      alt: { en: 'Alex says, “12 Oak Street.”', es: 'Alex dice: “Calle Oak número 12”.' } },
    breathing: { file: '07-breathing.webp',
      shows: 'Alex kneels by Dad with the phone at the ear, watching Dad’s chest. Little green marks show Dad’s chest going up and down.',
      alt: { en: 'Alex watches Dad breathe.', es: 'Alex mira si papá respira.' } },
    door: { file: '08-door.webp',
      shows: 'Alex reaches for the front door to unlock it. A porch light glows by the door.',
      alt: { en: 'Alex unlocks the door. The porch light is on.', es: 'Alex abre el seguro de la puerta. La luz de afuera está prendida.' } },
    wake: { file: '09-wake.webp',
      shows: 'Dad, still lying down, opens his eyes and looks confused. Alex kneels beside him and holds out a calm hand.',
      alt: { en: 'Dad wakes up. Alex tells him to stay still.', es: 'Papá despierta. Alex le dice que no se mueva.' } },
    arrive: { file: '10-arrive.webp',
      shows: 'A firefighter (a lion in a red helmet) kneels next to Dad on the floor. Alex stands nearby. The front door is open.',
      alt: { en: 'A firefighter comes to help Dad.', es: 'Un bombero llega a ayudar a papá.' } },
    hug: { file: '11-hug.webp',
      shows: 'Later, Dad kneels and hugs Alex in the living room. Both are smiling.',
      alt: { en: 'Dad hugs Alex.', es: 'Papá abraza a Alex.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'bulb', pic: 'bulb',
        en: ['The living room light went out.', 'Dad climbed on the step stool to change the bulb.', '“Almost got it,” he said.'],
        es: ['Se apagó la luz de la sala.', 'Papá se subió al banquito para cambiar el foco.', '“Ya casi”, dijo.'] },
      { id: 'fall', pic: 'fall',
        en: ['The stool wobbled. Crash!', 'Dad fell and hit his head on the floor.', 'His eyes were closed.'],
        es: ['El banquito se tambaleó. ¡Pum!', 'Papá se cayó y se golpeó la cabeza contra el piso.', 'Tenía los ojos cerrados.'] },
      { id: 'check', pic: 'check',
        en: ['Alex tapped Dad’s shoulder. “Dad! Dad, wake up!”', 'Dad didn’t answer.', 'Alex’s heart pounded. This was an emergency.'],
        es: ['Alex le tocó el hombro a papá. “¡Papá! ¡Papá, despierta!”', 'Papá no contestó.', 'A Alex le latía fuerte el corazón. Era una emergencia.'] },
      { id: 'phone', pic: 'phone',
        en: ['Dad’s phone was locked.', 'But Alex remembered: the Emergency button works even on a locked phone.', 'Alex pressed it and called 911.'],
        es: ['El teléfono de papá estaba bloqueado.', 'Pero Alex recordó: el botón de Emergencia funciona aunque el teléfono esté bloqueado.', 'Alex lo presionó y llamó al 911.'] },
      { id: 'answer', pic: 'answer',
        en: ['“911. What is your emergency?” asked a calm voice.', 'Alex took a breath.', '“My dad fell and hit his head. He won’t wake up.”'],
        es: ['“911. ¿Cuál es su emergencia?”, preguntó una voz tranquila.', 'Alex respiró hondo.', '“Mi papá se cayó y se golpeó la cabeza. No despierta.”'] },
      { id: 'address', pic: 'address',
        en: ['“What is your address?”', 'Alex knew it from the address song at school.', '“12 Oak Street!”'],
        es: ['“¿Cuál es su dirección?”', 'Alex la sabía por la canción de la dirección de la escuela.', '“¡Calle Oak número 12!”'] },
      { id: 'breathing', pic: 'breathing',
        en: ['“Is your dad breathing? Watch his chest.”', 'Alex looked. Dad’s chest went up and down.', '“Yes, he’s breathing.” “Good job. Don’t move him.”'],
        es: ['“¿Tu papá respira? Mírale el pecho.”', 'Alex miró. El pecho de papá subía y bajaba.', '“Sí, respira.” “Muy bien. No lo muevas.”'] },
      { id: 'door', pic: 'door',
        en: ['“Can you unlock the front door and turn on the porch light?”', 'Alex did both, then hurried back to Dad.', '“Stay on the phone with me,” said the dispatcher.'],
        es: ['“¿Puedes quitarle el seguro a la puerta y prender la luz de afuera?”', 'Alex hizo las dos cosas y regresó rápido con papá.', '“Sigue en el teléfono conmigo”, dijo la operadora.'] },
      { id: 'wake', pic: 'wake',
        en: ['Dad opened his eyes. “What… happened?”', '“You fell,” said Alex. “Stay still, Dad.', 'Help is coming.”'],
        es: ['Papá abrió los ojos. “¿Qué… pasó?”', '“Te caíste”, dijo Alex. “No te muevas, papá.', 'Ya viene la ayuda.”'] },
      { id: 'arrive', pic: 'arrive',
        en: ['Sirens! The firefighters walked right in the open door.', '“You can hang up now,” said the dispatcher.', '“You did a great job, Alex.”'],
        es: ['¡Sirenas! Los bomberos entraron directo por la puerta abierta.', '“Ya puedes colgar”, dijo la operadora.', '“Lo hiciste muy bien, Alex.”'] },
      { id: 'hug', pic: 'hug',
        en: ['The doctor said Dad would be okay.', 'At home, Dad gave Alex a big hug.', '“You stayed calm, and you knew our address. You helped me.”'],
        es: ['El médico dijo que papá iba a estar bien.', 'En casa, papá le dio un abrazo grande a Alex.', '“Mantuviste la calma y sabías nuestra dirección. Me ayudaste.”'] },
    ],
    questions: [
      { kind: 'infer', after: 'check', look: 'check',
        q: { en: 'How did Alex know it was an emergency?', es: '¿Cómo supo Alex que era una emergencia?' },
        choices: [
          { ok: true, icon: '😴', en: 'Dad hit his head and would not wake up', es: 'Papá se golpeó la cabeza y no despertaba' },
          { icon: '💡', en: 'The light went out', es: 'Se apagó la luz' },
          { icon: '🪑', en: 'The stool fell over', es: 'Se cayó el banquito' },
        ],
        hint: { en: 'Good try! Look at what happened when Alex called Dad’s name.', es: '¡Buen intento! Mira lo que pasó cuando Alex llamó a papá.' },
        why: { en: 'Yes! Someone who won’t wake up needs 911 right away.', es: '¡Sí! Si alguien no despierta, hay que llamar al 911 de inmediato.' } },
      { kind: 'recall', after: 'phone', look: 'phone',
        q: { en: 'Dad’s phone was locked. How did Alex call 911?', es: 'El teléfono de papá estaba bloqueado. ¿Cómo llamó Alex al 911?' },
        choices: [
          { ok: true, icon: '🆘', en: 'With the Emergency button', es: 'Con el botón de Emergencia' },
          { icon: '🔑', en: 'Alex guessed the password', es: 'Alex adivinó la contraseña' },
          { icon: '⏳', en: 'Alex waited for Dad to wake up', es: 'Alex esperó a que papá despertara' },
        ],
        hint: { en: 'Good try! Look at page {page:phone}.', es: '¡Buen intento! Mira la página {page:phone}.' },
        why: { en: 'Yes! Most phones can call 911 even when they are locked.', es: '¡Sí! Casi todos los teléfonos pueden llamar al 911 aunque estén bloqueados.' } },
      { kind: 'feeling', after: 'answer', look: 'answer',
        q: { en: 'Alex’s heart was pounding. What did Alex do to stay calm?', es: 'A Alex le latía fuerte el corazón. ¿Qué hizo para mantener la calma?' },
        choices: [
          { ok: true, icon: '🌬️', en: 'Took a breath', es: 'Respiró hondo' },
          { icon: '📢', en: 'Screamed', es: 'Gritó' },
          { icon: '🏃', en: 'Ran outside', es: 'Salió corriendo' },
        ],
        hint: { en: 'Good try! Look at page {page:answer}.', es: '¡Buen intento! Mira la página {page:answer}.' },
        why: { en: 'Yes! A breath helps you talk clearly to the dispatcher.', es: '¡Sí! Respirar hondo te ayuda a hablar claro con la operadora.' } },
      { kind: 'vocab', after: 'address', look: 'address',
        q: { en: 'Why did the dispatcher need Alex’s address?', es: '¿Por qué la operadora necesitaba la dirección de Alex?' },
        choices: [
          { ok: true, icon: '🚒', en: 'So helpers know where to go', es: 'Para que los ayudantes sepan adónde ir' },
          { icon: '✉️', en: 'To send a letter', es: 'Para mandar una carta' },
          { icon: '🎂', en: 'For a birthday party', es: 'Para una fiesta de cumpleaños' },
        ],
        hint: { en: 'Good try! Think about who was coming.', es: '¡Buen intento! Piensa en quién iba a llegar.' },
        why: { en: 'Yes! Knowing your address helps help get to you fast.', es: '¡Sí! Saber tu dirección hace que la ayuda llegue rápido.' } },
      { kind: 'cause', after: 'door', look: 'door',
        q: { en: 'Why did the dispatcher ask Alex to unlock the door and turn on the porch light?', es: '¿Por qué la operadora le pidió a Alex quitar el seguro y prender la luz de afuera?' },
        choices: [
          { ok: true, icon: '🏠', en: 'So the firefighters could find the house and get in fast', es: 'Para que los bomberos encontraran la casa y entraran rápido' },
          { icon: '🌙', en: 'Because it was bedtime', es: 'Porque era hora de dormir' },
          { icon: '🐱', en: 'To let the cat out', es: 'Para sacar al gato' },
        ],
        hint: { en: 'Good try! Look at how the firefighters came in on page {page:arrive}.', es: '¡Buen intento! Mira cómo entraron los bomberos en la página {page:arrive}.' },
        why: { en: 'Yes! A light and an open door help helpers reach you fast.', es: '¡Sí! Una luz prendida y la puerta sin seguro ayudan a que lleguen rápido.' } },
      { kind: 'predict', after: 'wake', reveal: 'arrive',
        q: { en: 'Dad woke up. Should Alex hang up the phone now?', es: 'Papá despertó. ¿Debe Alex colgar el teléfono ya?' },
        choices: [
          { clue: true, icon: '📞', en: 'No. Stay on until the dispatcher says to hang up', es: 'No. Seguir hasta que la operadora diga que cuelgue' },
          { icon: '👋', en: 'Yes. Dad is awake now', es: 'Sí. Papá ya despertó' },
          { icon: '🎮', en: 'Yes, and play a game', es: 'Sí, y ponerse a jugar' },
        ],
        clueWhy: { en: 'Good thinking! The dispatcher said, “Stay on the phone with me.”', es: '¡Bien pensado! La operadora dijo: “Sigue en el teléfono conmigo”.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'breathing',
        q: { en: 'What did the dispatcher ask Alex to check?', es: '¿Qué le pidió la operadora a Alex que revisara?' },
        choices: [
          { ok: true, icon: '🫁', en: 'If Dad was breathing', es: 'Si papá respiraba' },
          { icon: '📺', en: 'If the TV was on', es: 'Si la tele estaba prendida' },
          { icon: '🍪', en: 'If there were cookies', es: 'Si había galletas' },
        ],
        hint: { en: 'Good try! Look at page {page:breathing}.', es: '¡Buen intento! Mira la página {page:breathing}.' },
        why: { en: 'Yes! Alex watched Dad’s chest go up and down.', es: '¡Sí! Alex miró cómo subía y bajaba el pecho de papá.' } },
      { kind: 'theme', look: 'hug',
        q: { en: 'What helped Alex the most in this emergency?', es: '¿Qué ayudó más a Alex en esta emergencia?' },
        choices: [
          { ok: true, icon: '🧠', en: 'Staying calm, knowing the address, and following the dispatcher', es: 'Mantener la calma, saber la dirección y seguir a la operadora' },
          { icon: '🏃', en: 'Running to find a neighbor first', es: 'Correr primero a buscar a un vecino' },
          { icon: '🙈', en: 'Waiting for someone else to call', es: 'Esperar a que alguien más llamara' },
        ],
        hint: { en: 'Good try! Look at what Dad said.', es: '¡Buen intento! Mira lo que dijo papá.' },
        why: { en: 'Yes! Calm, your address, and listening to the dispatcher.', es: '¡Sí! Calma, tu dirección y escuchar a la operadora.' } },
    ],
    learned: {
      en: ['If someone is hurt and won’t wake up, call 911 right away.', 'Most phones can call 911 even when locked: look for Emergency or SOS.', 'Take a breath and tell what happened.', 'Know your address by heart.', 'Do what the dispatcher says. Don’t move someone who fell.', 'Unlock the door and turn on an outside light if they ask.', 'Stay on the phone until the dispatcher says you can hang up.'],
      es: ['Si alguien está lastimado y no despierta, llama al 911 de inmediato.', 'Casi todos los teléfonos llaman al 911 aunque estén bloqueados: busca Emergencia o SOS.', 'Respira hondo y cuenta qué pasó.', 'Apréndete tu dirección de memoria.', 'Haz lo que diga la operadora. No muevas a alguien que se cayó.', 'Quita el seguro de la puerta y prende la luz de afuera si te lo piden.', 'Sigue en el teléfono hasta que la operadora diga que puedes colgar.'],
    },
  };

  BOOK_STORIES['emergency-safety--alex-makes-the-call'] = {
    topic: 'emergency-safety',
    title: { en: 'Alex Makes the Call', es: 'Alex hace la llamada' },
    blurb: { en: 'A new story: a wobbly stool, a locked phone, and a calm voice on the line.', es: 'Un cuento nuevo: un banquito que se tambalea, un teléfono bloqueado y una voz tranquila en la línea.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
