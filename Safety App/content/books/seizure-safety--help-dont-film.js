/* ==========================================================================
   Hero Stories: "Help, Don't Film" — an ORIGINAL picture book for the
   Seizure Awareness & Safety lesson (not the Hero Movie or lesson story).
   The Teens story (band 2) of the lesson's three original stories.

   At the plaza, a delivery worker falls and has a seizure. Two teens start
   recording; Alex says "Don't film. Help." Alex times it by the plaza
   clock, moves the cart and boxes, Jamie puts a backpack under the head,
   and Alex notices a medical ID bracelet (epilepsy). Alex rolls the worker
   onto one side. At five minutes it is still going, so Jamie calls 911 and
   gives the location, start time and the medical ID. Alex tells the
   paramedic what happened. As the worker wakes up, Alex asks the teens to
   delete the videos. Later Jamie admits freezing, and Alex sums up the
   steps.

   Guidance (Epilepsy Foundation "Stay, Safe, Side"; CDC seizure first aid;
   Epilepsy Foundation guidance on privacy and on medical IDs): time the
   seizure; clear the area; cushion the head; turn onto one side; never
   restrain or put anything in the mouth; call 911 if it lasts 5 minutes or
   more, repeats, is a first seizure, happens in water, or the person is
   hurt or has trouble breathing; check for a medical ID; tell responders
   the start time and length; stay until the person is fully awake; respect
   privacy (do not record or post).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). This lesson
   uses youth+teen grade labels, so band 2 shows as Teens. Pictures:
   img/book/seizure-safety--help-dont-film/, painted from the Hero Movie
   world by videos/books/seiz-plaza.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In a busy plaza, a delivery worker (a squirrel in a green cap and shirt) lies on one side with eyes closed. Alex (lavender-white bunny, yellow hoodie) kneels nearby. Jamie (a fawn in a teal hoodie) stands close.',
      alt: { en: 'Alex and Jamie help a stranger in the plaza.', es: 'Alex y Jamie ayudan a un desconocido en la plaza.' } },
    plaza: { file: '01-plaza.webp',
      shows: 'Alex and Jamie laugh together in the plaza. A delivery worker pushes a hand cart stacked with boxes past the Help booth.',
      alt: { en: 'Alex and Jamie at the plaza.', es: 'Alex y Jamie en la plaza.' } },
    fall: { file: '02-fall.webp',
      shows: 'The delivery worker lies on the ground with zigzag lines that show shaking. The cart has tipped over and boxes are on the ground. Alex and Jamie look surprised.',
      alt: { en: 'The worker falls and starts to shake.', es: 'El repartidor se cae y empieza a temblar.' } },
    film: { file: '03-film.webp',
      shows: 'Two teens, a fox and a mouse, hold up phones toward the worker. Alex faces them with a hand up, palm out, and a serious face.',
      alt: { en: 'Alex tells the teens, “Don’t film. Help.”', es: 'Alex les dice a los jóvenes: “No graben. Ayuden.”' } },
    stay: { file: '04-stay.webp',
      shows: 'Alex and Jamie stand by the plaza clock post. A close-up of the clock shows 2:10. The worker lies nearby, shaking.',
      alt: { en: 'Alex checks the clock.', es: 'Alex mira el reloj.' } },
    safe: { file: '05-safe.webp',
      shows: 'Jamie kneels by the worker, whose head rests on a purple backpack. Alex moves the empty cart and a box away.',
      alt: { en: 'Alex and Jamie make the area safe.', es: 'Alex y Jamie hacen segura el área.' } },
    id: { file: '06-id.webp',
      shows: 'Alex kneels by the worker and looks at the worker’s wrist. A close-up shows a silver bracelet with a red medical symbol.',
      alt: { en: 'Alex finds a medical ID bracelet.', es: 'Alex encuentra una pulsera de identificación médica.' } },
    side: { file: '07-side.webp',
      shows: 'The worker lies on one side with knees bent, head on the backpack. Alex kneels close. Jamie kneels on the other side.',
      alt: { en: 'Alex rolls the worker onto one side.', es: 'Alex pone al repartidor de lado.' } },
    five: { file: '08-five.webp',
      shows: 'Alex looks up at the plaza clock with a worried face. A close-up of the clock shows 2:15. The worker is still shaking.',
      alt: { en: 'Five minutes have passed.', es: 'Ya pasaron cinco minutos.' } },
    call: { file: '09-call.webp',
      shows: 'Jamie holds a phone to one ear and talks calmly. Alex kneels by the worker, who lies on one side.',
      alt: { en: 'Jamie calls 911.', es: 'Jamie llama al 911.' } },
    arrive: { file: '10-arrive.webp',
      shows: 'A paramedic (a lion in firefighter gear) carries a red medical bag toward the worker. Alex talks with an open hand.',
      alt: { en: 'Alex tells the paramedic what happened.', es: 'Alex le cuenta al paramédico lo que pasó.' } },
    privacy: { file: '11-privacy.webp',
      shows: 'The worker sits up with sleepy eyes next to the kneeling paramedic. Alex talks to the two teens with an open hand. The fox lowers the phone and looks sorry.',
      alt: { en: 'Alex asks the teens to delete the videos.', es: 'Alex les pide a los jóvenes que borren los videos.' } },
    after: { file: '12-after.webp',
      shows: 'By the plaza clock, Alex talks with an open hand and smiles. Jamie listens and smiles.',
      alt: { en: 'Alex and Jamie talk about what happened.', es: 'Alex y Jamie hablan de lo que pasó.' } },
  };

  /* ---------------- Teens ---------------- */
  const L1 = {
    pages: [
      { id: 'plaza', pic: 'plaza',
        en: ['On Saturday afternoon, Alex and Jamie were at the plaza, sharing a lemonade and making plans for the week.', 'A delivery worker pushed a cart stacked with boxes past the Help booth.'],
        es: ['El sábado por la tarde, Alex y Jamie estaban en la plaza, compartiendo una limonada y haciendo planes para la semana.', 'Un repartidor pasó junto al puesto de Ayuda empujando un carrito lleno de cajas.'] },
      { id: 'fall', pic: 'fall',
        en: ['Suddenly the worker cried out and fell. The cart tipped over, and boxes slid across the ground.', 'The worker’s arms and legs began to stiffen and jerk. Jamie could not move.'],
        es: ['De repente, el repartidor dio un grito y se cayó. El carrito se volteó y las cajas se resbalaron por el suelo.', 'Los brazos y las piernas del repartidor empezaron a ponerse rígidos y a sacudirse. Jamie no se podía mover.'] },
      { id: 'film', pic: 'film',
        en: ['Two teens nearby pulled out their phones and started recording.', '“Don’t film. Help,” Alex said firmly. “Would you want a video of this online if it were you?”'],
        es: ['Dos jóvenes que estaban cerca sacaron sus teléfonos y empezaron a grabar.', '“No graben. Ayuden”, dijo Alex con firmeza. “¿Les gustaría que hubiera un video así de ustedes en internet?”'] },
      { id: 'stay', pic: 'stay',
        en: ['Alex knew the first step: Stay. Alex looked up at the plaza clock. It was 2:10.', '“Jamie, stay with me,” Alex said. “I’m timing it.”'],
        es: ['Alex sabía el primer paso: Quédate. Alex miró el reloj de la plaza. Eran las 2:10.', '“Jamie, quédate conmigo”, dijo Alex. “Estoy midiendo el tiempo.”'] },
      { id: 'safe', pic: 'safe',
        en: ['Next, Safe. Alex rolled the cart and the boxes out of the way. Jamie slid a soft backpack under the worker’s head.', 'Neither of them tried to hold the worker down or put anything in the worker’s mouth.'],
        es: ['Luego, Seguro. Alex quitó el carrito y las cajas del camino. Jamie puso una mochila suave debajo de la cabeza del repartidor.', 'Ninguno de los dos trató de sujetarle el cuerpo ni de ponerle nada en la boca.'] },
      { id: 'id', pic: 'id',
        en: ['Alex noticed a medical ID bracelet on the worker’s wrist. It said the worker has epilepsy.', 'A medical ID tells helpers about a health condition when a person cannot speak for themselves.'],
        es: ['Alex vio una pulsera de identificación médica en la muñeca del repartidor. Decía que tiene epilepsia.', 'Una identificación médica les avisa a quienes ayudan sobre una condición de salud cuando la persona no puede hablar.'] },
      { id: 'side', pic: 'side',
        en: ['Then, Side. Alex gently rolled the worker onto one side, so saliva could drain out and breathing would be easier.', 'The shaking kept going.'],
        es: ['Después, de Lado. Con cuidado, Alex puso al repartidor de lado, para que la saliva pudiera salir y le fuera más fácil respirar.', 'El temblor seguía.'] },
      { id: 'five', pic: 'five',
        en: ['Alex checked the clock again. It was 2:15. Five minutes, and the seizure had not stopped.', '“That’s five minutes. We need 911,” Alex said.'],
        es: ['Alex volvió a mirar el reloj. Eran las 2:15. Cinco minutos, y la convulsión no se había detenido.', '“Ya son cinco minutos. Hay que llamar al 911”, dijo Alex.'] },
      { id: 'call', pic: 'call',
        en: ['Jamie called 911 and spoke clearly: “A person is having a seizure at the plaza, by the clock. It started at 2:10 and is still going. There is a medical ID for epilepsy.”', 'The dispatcher told Jamie to stay on the line and keep the worker on one side.'],
        es: ['Jamie llamó al 911 y habló con claridad: “Una persona está teniendo una convulsión en la plaza, junto al reloj. Empezó a las 2:10 y sigue. Tiene una identificación médica de epilepsia.”', 'La operadora le dijo a Jamie que siguiera en la línea y que mantuvieran al repartidor de lado.'] },
      { id: 'arrive', pic: 'arrive',
        en: ['Paramedics arrived a few minutes later. Alex told them exactly what happened: when it started, how long it lasted, and what the bracelet said.', '“That information helps us a lot,” said the paramedic.'],
        es: ['Los paramédicos llegaron unos minutos después. Alex les contó exactamente lo que pasó: cuándo empezó, cuánto duró y qué decía la pulsera.', '“Esa información nos ayuda mucho”, dijo el paramédico.'] },
      { id: 'privacy', pic: 'privacy',
        en: ['As the worker slowly woke up, tired and confused, Alex turned to the teens. “Please delete those videos. This is someone’s private health emergency.”', 'One teen looked embarrassed and deleted the video right there.'],
        es: ['Mientras el repartidor despertaba poco a poco, con sueño y sin entender bien qué pasaba, Alex se dirigió a los jóvenes. “Por favor, borren esos videos. Es una emergencia de salud privada de otra persona.”', 'Uno de los jóvenes sintió vergüenza y borró el video ahí mismo.'] },
      { id: 'after', pic: 'after',
        en: ['Later, Jamie said quietly, “I froze. I didn’t know what to do.”', '“That’s okay,” said Alex. “Now you know: Stay, Safe, Side. Time it. Call 911 at five minutes. And help, don’t film.”'],
        es: ['Más tarde, Jamie dijo en voz baja: “No me pude mover. No sabía qué hacer.”', '“Está bien”, dijo Alex. “Ahora ya sabes: Quédate, Seguro, de Lado. Mide el tiempo. Llama al 911 a los cinco minutos. Y ayuda, no grabes.”'] },
    ],
    questions: [
      { kind: 'infer', after: 'film', look: 'film',
        q: { en: 'Why did Alex tell the teens not to film?', es: '¿Por qué Alex les dijo a los jóvenes que no grabaran?' },
        choices: [
          { icon: '📵', en: 'Phones make seizures worse', es: 'Los teléfonos empeoran las convulsiones' },
          { ok: true, icon: '🔒', en: 'A seizure is a private health emergency, and filming does not help', es: 'Una convulsión es una emergencia de salud privada, y grabar no ayuda' },
          { icon: '👮', en: 'The video would get the worker in trouble', es: 'El video metería en problemas al repartidor' },
        ],
        hint: { en: 'Good try! Look at what Alex asked on page {page:film}.', es: '¡Buen intento! Mira lo que preguntó Alex en la página {page:film}.' },
        why: { en: 'Yes! The person cannot agree to being recorded, and the video could follow them online.', es: '¡Sí! La persona no puede decir si quiere que la graben, y el video podría quedarse en internet.' } },
      { kind: 'recall', after: 'stay', look: 'stay',
        q: { en: 'Why did Alex look at the plaza clock?', es: '¿Por qué Alex miró el reloj de la plaza?' },
        choices: [
          { icon: '🏠', en: 'To see if it was time to go home', es: 'Para ver si ya era hora de irse a casa' },
          { icon: '🕒', en: 'To check when the Help booth closed', es: 'Para ver a qué hora cerraba el puesto de Ayuda' },
          { ok: true, icon: '⏱️', en: 'To time how long the seizure lasted', es: 'Para medir cuánto duraba la convulsión' },
        ],
        hint: { en: 'Good try! Look at page {page:stay}.', es: '¡Buen intento! Mira la página {page:stay}.' },
        why: { en: 'Yes! The time tells you when to call 911, and paramedics need it.', es: '¡Sí! El tiempo te dice cuándo llamar al 911, y los paramédicos lo necesitan.' } },
      { kind: 'vocab', after: 'id', look: 'id',
        q: { en: 'What is a medical ID bracelet?', es: '¿Qué es una pulsera de identificación médica?' },
        choices: [
          { ok: true, icon: '⚕️', en: 'It tells helpers about a person’s health condition', es: 'Les avisa a quienes ayudan sobre la condición de salud de una persona' },
          { icon: '🎟️', en: 'A ticket to get into the plaza', es: 'Un boleto para entrar a la plaza' },
          { icon: '💍', en: 'Jewelry that is just for decoration', es: 'Una joya que es solo de adorno' },
        ],
        hint: { en: 'Good try! Look at page {page:id}.', es: '¡Buen intento! Mira la página {page:id}.' },
        why: { en: 'Yes! It speaks for the person when they cannot.', es: '¡Sí! Habla por la persona cuando ella no puede.' } },
      { kind: 'cause', after: 'side', look: 'side',
        q: { en: 'Why did Alex roll the worker onto one side?', es: '¿Por qué Alex puso al repartidor de lado?' },
        choices: [
          { icon: '😴', en: 'So the worker could take a nap', es: 'Para que el repartidor durmiera una siesta' },
          { ok: true, icon: '🫁', en: 'So saliva could drain and breathing would be easier', es: 'Para que la saliva pudiera salir y fuera más fácil respirar' },
          { icon: '🛑', en: 'So the shaking would stop right away', es: 'Para que el temblor se detuviera enseguida' },
        ],
        hint: { en: 'Good try! Look at page {page:side}.', es: '¡Buen intento! Mira la página {page:side}.' },
        why: { en: 'Yes! Turning someone onto one side protects their breathing.', es: '¡Sí! Poner a alguien de lado protege su respiración.' } },
      { kind: 'predict', after: 'five', reveal: 'call',
        q: { en: 'It has been five minutes, and the seizure is still going. What do you think will happen next?', es: 'Ya pasaron cinco minutos y la convulsión sigue. ¿Qué crees que pasará ahora?' },
        choices: [
          { icon: '⏳', en: 'They wait ten more minutes', es: 'Esperan diez minutos más' },
          { icon: '💧', en: 'They pour water on the worker’s face', es: 'Le echan agua en la cara al repartidor' },
          { clue: true, icon: '📞', en: 'Someone calls 911', es: 'Alguien llama al 911' },
        ],
        clueWhy: { en: 'Good thinking! A seizure that lasts five minutes or more is an emergency.', es: '¡Bien pensado! Una convulsión que dura cinco minutos o más es una emergencia.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
    ],
    recap: [
      { kind: 'sequence', look: 'arrive',
        q: { en: 'When the paramedics came, what did Alex tell them?', es: 'Cuando llegaron los paramédicos, ¿qué les dijo Alex?' },
        choices: [
          { ok: true, icon: '📋', en: 'When it started, how long it lasted, and what the bracelet said', es: 'Cuándo empezó, cuánto duró y qué decía la pulsera' },
          { icon: '📱', en: 'Where to find the videos online', es: 'Dónde encontrar los videos en internet' },
          { icon: '🤷', en: 'Nothing, because it was not Alex’s business', es: 'Nada, porque no era asunto de Alex' },
        ],
        hint: { en: 'Good try! Look at page {page:arrive}.', es: '¡Buen intento! Mira la página {page:arrive}.' },
        why: { en: 'Yes! Clear facts help paramedics decide what to do.', es: '¡Sí! Los datos claros ayudan a los paramédicos a decidir qué hacer.' } },
      { kind: 'theme', look: 'after',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🚶', en: 'Walk away when a stranger has a seizure', es: 'Aléjate cuando un desconocido tenga una convulsión' },
          { ok: true, icon: '🦸', en: 'Know the steps, time it, call 911 at five minutes, and protect the person’s privacy', es: 'Sabe los pasos, mide el tiempo, llama al 911 a los cinco minutos y protege la privacidad de la persona' },
          { icon: '🎥', en: 'Record emergencies so you can share them', es: 'Graba las emergencias para poder compartirlas' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:after}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:after}.' },
        why: { en: 'Yes! Helping well means both first aid and respect.', es: '¡Sí! Ayudar bien quiere decir dar primeros auxilios y también respeto.' } },
    ],
    learned: {
      en: ['Stay, Safe, Side: stay and time the seizure; clear hard objects and cushion the head; gently turn the person onto one side.', 'Never hold the person down, and never put anything in their mouth.', 'Call 911 if a seizure lasts 5 minutes or more, if another one starts, if it is a first seizure, if it happens in water, or if the person is hurt or has trouble breathing.', 'Check for a medical ID, and tell responders when it started and how long it lasted.', 'Stay until the person is fully awake. Do not record or post: a seizure is a private health emergency.'],
      es: ['Quédate, Seguro, de Lado: quédate y mide el tiempo; quita las cosas duras y protege la cabeza; con cuidado, pon a la persona de lado.', 'Nunca le sujetes el cuerpo a la persona, y nunca le pongas nada en la boca.', 'Llama al 911 si una convulsión dura 5 minutos o más, si empieza otra, si es la primera convulsión, si pasa en el agua, o si la persona se lastimó o le cuesta respirar.', 'Busca una identificación médica, y diles a los paramédicos cuándo empezó y cuánto duró.', 'Quédate hasta que la persona despierte por completo. No grabes ni publiques: una convulsión es una emergencia de salud privada.'],
    },
  };

  BOOK_STORIES['seizure-safety--help-dont-film'] = {
    topic: 'seizure-safety',
    title: { en: 'Help, Don’t Film', es: 'Ayuda, no grabes' },
    blurb: { en: 'A new story: a stranger has a seizure in the plaza, and Alex uses Stay, Safe, Side, times it, gets 911 at five minutes, and stops people from filming.', es: 'Un cuento nuevo: un desconocido tiene una convulsión en la plaza, y Alex usa Quédate, Seguro, de Lado, mide el tiempo, pide el 911 a los cinco minutos y evita que la gente grabe.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
