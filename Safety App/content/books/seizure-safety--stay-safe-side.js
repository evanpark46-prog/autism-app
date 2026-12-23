/* ==========================================================================
   Hero Stories: "Stay, Safe, Side" — an ORIGINAL picture book for the
   Seizure Awareness & Safety lesson (not the Hero Movie or lesson story).
   The 4th–6th story (band 1) of the lesson's three original stories.

   Before a Saturday at the park, Riley (who has epilepsy) hands Dad a
   seizure action plan: Stay, Safe, Side, and call 911 if a seizure lasts
   more than 5 minutes. While playing catch, Riley says "I feel funny" (a
   warning feeling) and Alex calls Dad. Riley has a seizure on the grass:
   Dad times it, Alex moves the ball and bottle away, Dad puts his jacket
   under Riley's head and rolls Riley onto one side; nobody holds Riley down
   or puts anything in the mouth. Alex politely asks onlookers to give room.
   It stops at two minutes, so Dad follows the plan and calls Riley's mom.
   Alex calmly tells Riley what happened. Later Riley and Alex make a class
   poster about seizure first aid.

   Guidance (Epilepsy Foundation "Stay, Safe, Side" and Seizure Action
   Plans; CDC seizure first aid): time the seizure; move hard objects away;
   cushion the head; turn onto one side; never restrain or put anything in
   the mouth; follow the person's plan; call 911 if over 5 minutes, if it
   is a first seizure, if there is trouble breathing, or an injury; stay
   with the person and speak calmly as they recover; give them privacy.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). This lesson
   uses youth+teen grade labels, so band 1 shows as 4th–6th. Pictures:
   img/book/seizure-safety--stay-safe-side/, painted from the Hero Movie
   world by videos/books/seiz-park.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On a park trail, Riley (a raccoon in a green hoodie) holds a red ball and grins. Alex (lavender-white bunny, yellow hoodie) grins. Dad (bunny in a green sweater and straw hat) holds a small card with a purple top.',
      alt: { en: 'Alex, Riley and Dad at the park.', es: 'Alex, Riley y papá en el parque.' } },
    plan: { file: '01-plan.webp',
      shows: 'On the park trail, Riley holds out a small card to Dad and talks. Dad smiles. Alex listens.',
      alt: { en: 'Riley gives Dad a seizure plan.', es: 'Riley le da a papá un plan para convulsiones.' } },
    steps: { file: '02-steps.webp',
      shows: 'Dad holds the card and reads it. A close-up of the card shows three pictures: a clock, a pillow and a curved arrow, and at the bottom “911” in red. Riley smiles.',
      alt: { en: 'Dad reads the three steps.', es: 'Papá lee los tres pasos.' } },
    play: { file: '03-play.webp',
      shows: 'Alex and Riley play catch on the grass and laugh. A red ball flies between them. Dad watches from the trail.',
      alt: { en: 'Alex and Riley play catch.', es: 'Alex y Riley juegan a lanzar la pelota.' } },
    funny: { file: '04-funny.webp',
      shows: 'Riley stands still with a worried face and talks. The ball is on the grass. Alex looks worried.',
      alt: { en: 'Riley says, “I feel funny.”', es: 'Riley dice: “Siento algo raro.”' } },
    stay: { file: '05-stay.webp',
      shows: 'Riley lies on the grass with zigzag lines that show shaking. Dad kneels and holds up a phone. A close-up of the phone shows a timer at 0:15. Alex stands nearby.',
      alt: { en: 'Dad starts a timer.', es: 'Papá pone un cronómetro.' } },
    safe: { file: '06-safe.webp',
      shows: 'Dad kneels by Riley, whose head is on a folded green jacket. Alex walks away carrying the ball.',
      alt: { en: 'Dad puts a jacket under Riley’s head.', es: 'Papá pone una chaqueta debajo de la cabeza de Riley.' } },
    side: { file: '07-side.webp',
      shows: 'Riley lies on one side with knees bent and the head on the jacket. Dad kneels nearby and talks. Alex stands calmly.',
      alt: { en: 'Dad rolls Riley onto one side.', es: 'Papá pone a Riley de lado.' } },
    crowd: { file: '08-crowd.webp',
      shows: 'Two people on the trail stop and stare. Alex faces them and holds up a hand, palm out, and talks. Dad kneels by Riley, who lies on one side.',
      alt: { en: 'Alex asks people to give Riley room.', es: 'Alex les pide a las personas que le den espacio a Riley.' } },
    stop: { file: '09-stop.webp',
      shows: 'Riley lies still on one side with eyes closed. Dad holds a phone to his ear. A close-up of the timer shows 2:00. Alex looks calm.',
      alt: { en: 'The seizure stops, and Dad calls Riley’s mom.', es: 'La convulsión se detiene y papá llama a la mamá de Riley.' } },
    wake: { file: '10-wake.webp',
      shows: 'Riley sits on the grass with sleepy eyes. Alex kneels close by and talks softly with an open hand.',
      alt: { en: 'Alex tells Riley what happened.', es: 'Alex le cuenta a Riley lo que pasó.' } },
    mom: { file: '11-mom.webp',
      shows: 'Riley’s mom (a raccoon in a teal cardigan) rests a hand on Riley’s head and smiles. Alex and Dad smile.',
      alt: { en: 'Riley’s mom arrives.', es: 'Llega la mamá de Riley.' } },
    class: { file: '12-class.webp',
      shows: 'In a classroom, Riley points to a poster with three round pictures: a clock, a pillow and a curved arrow. Alex stands beside Riley and grins.',
      alt: { en: 'Riley and Alex share a seizure poster.', es: 'Riley y Alex presentan un cartel sobre convulsiones.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['On Saturday, Dad took Alex and Riley to the park. Before they started, Riley handed Dad a card.', '“I have epilepsy. That means I sometimes have seizures,” said Riley. “This is my seizure plan. My mom says every grown-up I am with should have it.”'],
        es: ['El sábado, papá llevó a Alex y a Riley al parque. Antes de empezar, Riley le dio una tarjeta a papá.', '“Tengo epilepsia. Eso quiere decir que a veces tengo convulsiones”, dijo Riley. “Este es mi plan para convulsiones. Mi mamá dice que todos los adultos con los que estoy deben tenerlo.”'] },
      { id: 'steps', pic: 'steps',
        en: ['Dad read the card out loud: “Stay, Safe, Side. Stay with Riley and time the seizure. Keep the area safe. Gently turn Riley onto one side.”', '“And call 911 if it lasts more than 5 minutes,” Riley added. “My mom’s number is on the back.”'],
        es: ['Papá leyó la tarjeta en voz alta: “Quédate, Seguro, de Lado. Quédate con Riley y mide cuánto dura la convulsión. Mantén el área segura. Con cuidado, pon a Riley de lado.”', '“Y llama al 911 si dura más de 5 minutos”, agregó Riley. “El número de mi mamá está atrás.”'] },
      { id: 'play', pic: 'play',
        en: ['Alex and Riley played catch on the grass. Riley could throw really far.', 'Dad watched from the trail.'],
        es: ['Alex y Riley jugaron a lanzar la pelota en el pasto. Riley podía lanzarla muy lejos.', 'Papá miraba desde el sendero.'] },
      { id: 'funny', pic: 'funny',
        en: ['Then Riley stopped. “I feel funny,” Riley said slowly.', 'Alex remembered that some people get a warning feeling before a seizure. “Dad!” Alex called.'],
        es: ['De repente, Riley se detuvo. “Siento algo raro”, dijo Riley despacio.', 'Alex se acordó de que algunas personas sienten un aviso antes de una convulsión. “¡Papá!”, llamó Alex.'] },
      { id: 'stay', pic: 'stay',
        en: ['Riley dropped to the grass, and Riley’s body began to stiffen and jerk. Dad hurried over and started a timer on his phone.', '“Stay with me, Alex,” said Dad. “We stay calm, and we stay with Riley.”'],
        es: ['Riley cayó al pasto, y el cuerpo de Riley empezó a ponerse rígido y a sacudirse. Papá vino rápido y puso un cronómetro en su teléfono.', '“Quédate conmigo, Alex”, dijo papá. “Mantenemos la calma y nos quedamos con Riley.”'] },
      { id: 'safe', pic: 'safe',
        en: ['Alex moved the ball and the water bottle out of the way. Dad folded his jacket and slid it under Riley’s head.', 'Nobody held Riley down, and nobody put anything in Riley’s mouth.'],
        es: ['Alex quitó la pelota y la botella de agua del camino. Papá dobló su chaqueta y la puso debajo de la cabeza de Riley.', 'Nadie le sujetó el cuerpo a Riley, y nadie le puso nada en la boca.'] },
      { id: 'side', pic: 'side',
        en: ['Dad gently rolled Riley onto one side. “This helps Riley breathe,” he said.', 'Alex checked the timer. One minute.'],
        es: ['Con cuidado, papá puso a Riley de lado. “Así Riley puede respirar mejor”, dijo.', 'Alex revisó el cronómetro. Un minuto.'] },
      { id: 'crowd', pic: 'crowd',
        en: ['Some people on the trail stopped to stare. Alex held up a hand. “Please give Riley some room,” Alex said politely. “A grown-up is helping.”', 'The people stepped back.'],
        es: ['Unas personas en el sendero se detuvieron a mirar. Alex levantó la mano. “Por favor, denle espacio a Riley”, dijo Alex con amabilidad. “Un adulto está ayudando.”', 'Las personas se hicieron para atrás.'] },
      { id: 'stop', pic: 'stop',
        en: ['At two minutes, the shaking stopped. Riley was breathing, but Riley’s eyes were still closed.', 'It was less than 5 minutes, so Dad followed the plan and called Riley’s mom.'],
        es: ['A los dos minutos, el temblor se detuvo. Riley respiraba, pero todavía tenía los ojos cerrados.', 'Duró menos de 5 minutos, así que papá siguió el plan y llamó a la mamá de Riley.'] },
      { id: 'wake', pic: 'wake',
        en: ['Slowly, Riley sat up. Riley was very tired and mixed up.', 'Alex knelt down and spoke softly: “You had a seizure. You are at the park, and you are safe. Your mom is on her way.”'],
        es: ['Poco a poco, Riley se sentó. Riley tenía mucho sueño y no sabía dónde estaba.', 'Alex se agachó y habló bajito: “Tuviste una convulsión. Estás en el parque y no te va a pasar nada. Tu mamá ya viene.”'] },
      { id: 'mom', pic: 'mom',
        en: ['Riley’s mom came quickly. “You followed the plan perfectly,” she told Dad and Alex.', '“Thank you for staying with Riley.”'],
        es: ['La mamá de Riley llegó rápido. “Siguieron el plan perfectamente”, les dijo a papá y a Alex.', '“Gracias por quedarse con Riley.”'] },
      { id: 'class', pic: 'class',
        en: ['On Monday, Riley and Alex made a poster about seizure first aid for their class.', '“Stay, Safe, Side,” said Riley. “If you see a seizure, get a grown-up and stay with your friend.”'],
        es: ['El lunes, Riley y Alex hicieron un cartel sobre primeros auxilios para convulsiones para su clase.', '“Quédate, Seguro, de Lado”, dijo Riley. “Si ves una convulsión, busca a un adulto y quédate con la persona.”'] },
    ],
    questions: [
      { kind: 'vocab', after: 'plan', look: 'plan',
        q: { en: 'Riley has epilepsy. What does that mean?', es: 'Riley tiene epilepsia. ¿Qué quiere decir eso?' },
        choices: [
          { icon: '🌾', en: 'Riley is allergic to grass', es: 'Riley tiene alergia al pasto' },
          { ok: true, icon: '🧠', en: 'Riley sometimes has seizures', es: 'Riley a veces tiene convulsiones' },
          { icon: '⚽', en: 'Riley cannot play sports', es: 'Riley no puede hacer deportes' },
        ],
        hint: { en: 'Good try! Look at what Riley said on page {page:plan}.', es: '¡Buen intento! Mira lo que dijo Riley en la página {page:plan}.' },
        why: { en: 'Yes! And Riley can still play catch, run and have fun.', es: '¡Sí! Y Riley igual puede jugar a la pelota, correr y divertirse.' } },
      { kind: 'recall', after: 'steps', look: 'steps',
        q: { en: 'What are the three steps on Riley’s plan?', es: '¿Cuáles son los tres pasos del plan de Riley?' },
        choices: [
          { icon: '🔥', en: 'Stop, Drop, Roll', es: 'Detente, Tírate, Rueda' },
          { icon: '🏃', en: 'Run, Hide, Yell', es: 'Corre, Escóndete, Grita' },
          { ok: true, icon: '⏱️', en: 'Stay, Safe, Side', es: 'Quédate, Seguro, de Lado' },
        ],
        hint: { en: 'Good try! Look at page {page:steps}.', es: '¡Buen intento! Mira la página {page:steps}.' },
        why: { en: 'Yes! Stay and time it, keep the area safe, and turn the person onto one side.', es: '¡Sí! Quédate y mide el tiempo, mantén el área segura y pon a la persona de lado.' } },
      { kind: 'infer', after: 'funny', look: 'funny',
        q: { en: 'Why did Alex call Dad when Riley said, “I feel funny”?', es: '¿Por qué Alex llamó a papá cuando Riley dijo: “Siento algo raro”?' },
        choices: [
          { ok: true, icon: '⚠️', en: 'Alex knew it could be a warning before a seizure', es: 'Alex sabía que podía ser un aviso antes de una convulsión' },
          { icon: '🏠', en: 'Alex wanted to go home', es: 'Alex quería irse a casa' },
          { icon: '😜', en: 'Alex thought Riley was joking', es: 'Alex pensó que Riley estaba bromeando' },
        ],
        hint: { en: 'Good try! Look at what Alex remembered on page {page:funny}.', es: '¡Buen intento! Mira lo que recordó Alex en la página {page:funny}.' },
        why: { en: 'Yes! Getting a grown-up early gives everyone time to get ready.', es: '¡Sí! Llamar pronto a un adulto da tiempo para prepararse.' } },
      { kind: 'predict', after: 'side', reveal: 'crowd',
        q: { en: 'People on the trail start to stare at Riley. What do you think Alex will do?', es: 'Unas personas en el sendero empiezan a mirar a Riley. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '📱', en: 'Ask them to take a video', es: 'Pedirles que graben un video' },
          { clue: true, icon: '✋', en: 'Politely ask them to give Riley room', es: 'Pedirles con amabilidad que le den espacio a Riley' },
          { icon: '😠', en: 'Yell at them to go away', es: 'Gritarles que se vayan' },
        ],
        clueWhy: { en: 'Good thinking! Space and privacy help the person who is having a seizure.', es: '¡Bien pensado! El espacio y la privacidad ayudan a la persona que tiene la convulsión.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'cause', after: 'stop', look: 'stop',
        q: { en: 'Why did Dad call Riley’s mom instead of 911?', es: '¿Por qué papá llamó a la mamá de Riley en vez de al 911?' },
        choices: [
          { icon: '❓', en: 'Dad forgot the number for 911', es: 'Papá olvidó el número del 911' },
          { ok: true, icon: '📋', en: 'It lasted less than 5 minutes, and the plan said to call Mom', es: 'Duró menos de 5 minutos, y el plan decía que llamara a la mamá' },
          { icon: '🙊', en: 'Riley asked Dad not to call anyone', es: 'Riley le pidió a papá que no llamara a nadie' },
        ],
        hint: { en: 'Good try! Look at page {page:stop}.', es: '¡Buen intento! Mira la página {page:stop}.' },
        why: { en: 'Yes! The timer told Dad which step in the plan came next.', es: '¡Sí! El cronómetro le dijo a papá qué paso del plan seguía.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'safe',
        q: { en: 'What did Alex do while Dad put his jacket under Riley’s head?', es: '¿Qué hizo Alex mientras papá ponía su chaqueta debajo de la cabeza de Riley?' },
        choices: [
          { icon: '✊', en: 'Held Riley’s arms still', es: 'Le sujetó los brazos a Riley' },
          { ok: true, icon: '⚽', en: 'Moved the ball and the water bottle away', es: 'Quitó la pelota y la botella de agua' },
          { icon: '🍦', en: 'Went to buy a snack', es: 'Fue a comprar algo de comer' },
        ],
        hint: { en: 'Good try! Look at page {page:safe}.', es: '¡Buen intento! Mira la página {page:safe}.' },
        why: { en: 'Yes! Moving hard things away keeps the area safe.', es: '¡Sí! Quitar las cosas duras mantiene el área segura.' } },
      { kind: 'theme', look: 'class',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🦸', en: 'Knowing the steps helps you stay calm and help a friend', es: 'Saber los pasos te ayuda a mantener la calma y ayudar a un amigo' },
          { icon: '🚷', en: 'Stay away from anyone who has seizures', es: 'Aléjate de cualquier persona que tenga convulsiones' },
          { icon: '🩺', en: 'Only doctors can help during a seizure', es: 'Solo los médicos pueden ayudar durante una convulsión' },
        ],
        hint: { en: 'Good try! Look at what Riley said on page {page:class}.', es: '¡Buen intento! Mira lo que dijo Riley en la página {page:class}.' },
        why: { en: 'Yes! Alex and Dad stayed calm because they knew the plan.', es: '¡Sí! Alex y papá mantuvieron la calma porque conocían el plan.' } },
    ],
    learned: {
      en: ['Epilepsy means a person sometimes has seizures. Many people with epilepsy have a seizure plan.', 'Stay: stay with the person and time the seizure. Safe: move hard things away and put something soft under the head. Side: gently turn the person onto one side.', 'Never hold the person down, and never put anything in their mouth.', 'Call 911 if a seizure lasts more than 5 minutes, if it is the person’s first seizure, or if they are hurt or have trouble breathing.', 'Give the person room and privacy, and speak calmly while they wake up.'],
      es: ['Tener epilepsia quiere decir que una persona a veces tiene convulsiones. Muchas personas con epilepsia tienen un plan para convulsiones.', 'Quédate: quédate con la persona y mide cuánto dura la convulsión. Seguro: quita las cosas duras y pon algo suave debajo de la cabeza. De lado: con cuidado, pon a la persona de lado.', 'Nunca le sujetes el cuerpo a la persona, y nunca le pongas nada en la boca.', 'Llama al 911 si una convulsión dura más de 5 minutos, si es la primera convulsión de la persona, o si se lastimó o le cuesta respirar.', 'Dale espacio y privacidad a la persona, y háblale con calma mientras despierta.'],
    },
  };

  BOOK_STORIES['seizure-safety--stay-safe-side'] = {
    topic: 'seizure-safety',
    title: { en: 'Stay, Safe, Side', es: 'Quédate, Seguro, de Lado' },
    blurb: { en: 'A new story: Riley has a seizure at the park, and Alex and Dad follow Riley’s seizure plan.', es: 'Un cuento nuevo: Riley tiene una convulsión en el parque, y Alex y papá siguen el plan para convulsiones de Riley.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
