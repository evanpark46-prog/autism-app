/* ==========================================================================
   Hero Stories: "Meet Me at the Big Clock" — an ORIGINAL picture book for the
   If I Get Separated lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Alex and Grandma go to the Saturday fair in the plaza. First they make a
   plan: if we get separated, meet at the big clock. Grandma writes her
   phone number on Alex's arm. Alex stops to watch a juggler; when Alex turns
   around, Grandma is gone. Alex takes slow breaths, walks to the big clock
   (staying in the plaza, not going to the parking lot), and asks the worker
   at the Help booth (name tag) to call the number. Alex waits at the booth
   with the worker, not going anywhere else. Grandma comes. On the way home
   Alex practices Grandma's number as a little song.

   Safety guidance (NCMEC / KidSmartz, U.S. Department of Justice "Know the
   rules"): make a plan and a meeting spot before you go somewhere busy;
   know your grown-up's phone number (or carry it); if separated, don't
   leave the area or go to the parking lot; ask a worker with a name tag or
   a mom with kids for help; stay where people can see you and don't go off
   with anyone.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/lost-safety--meeting-spot/, painted from the Hero Movie world by
   videos/books/lost-meeting-spot (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) and Grandma (bunny, lavender cardigan, glasses) stand under the big green clock in the plaza, smiling.',
      alt: { en: 'Alex and Grandma smile under the big clock.', es: 'Alex y la abuela sonríen debajo del reloj grande.' } },
    fair: { file: '01-fair.webp',
      shows: 'The plaza is full of fair booths and flags. Alex and Grandma walk in together.',
      alt: { en: 'Alex and Grandma arrive at the fair in the plaza.', es: 'Alex y la abuela llegan a la feria en la plaza.' } },
    plan: { file: '02-plan.webp',
      shows: 'Grandma points up at the big green clock. Alex looks up at it.',
      alt: { en: 'Grandma points to the big clock.', es: 'La abuela señala el reloj grande.' } },
    number: { file: '03-number.webp',
      shows: 'Grandma writes her phone number on Alex’s arm with a marker. Alex holds the arm out.',
      alt: { en: 'Grandma writes her phone number on Alex’s arm.', es: 'La abuela escribe su número de teléfono en el brazo de Alex.' } },
    juggler: { file: '04-juggler.webp',
      shows: 'A juggler (a monkey) tosses colorful balls in the air. Alex watches, smiling.',
      alt: { en: 'Alex watches a juggler.', es: 'Alex mira a un malabarista.' } },
    gone: { file: '05-gone.webp',
      shows: 'Alex turns around among the booths with a worried face. Grandma is nowhere in sight.',
      alt: { en: 'Alex turns around. Grandma is gone.', es: 'Alex se da la vuelta. La abuela ya no está.' } },
    breathe: { file: '06-breathe.webp',
      shows: 'Alex stands still with a hand on the chest, taking a slow breath (breath lines).',
      alt: { en: 'Alex takes slow breaths.', es: 'Alex respira despacio.' } },
    clock: { file: '07-clock.webp',
      shows: 'Alex stands under the big green clock, looking around for Grandma.',
      alt: { en: 'Alex waits under the big clock.', es: 'Alex espera debajo del reloj grande.' } },
    booth: { file: '08-booth.webp',
      shows: 'At the Help booth near the clock, Alex talks to a worker with a name tag (a turtle in a blue cardigan) and shows the number on the arm.',
      alt: { en: 'Alex shows the number to the worker at the Help booth.', es: 'Alex le enseña el número a la trabajadora del puesto de ayuda.' } },
    call: { file: '09-call.webp',
      shows: 'The worker talks on a phone. Alex waits beside the booth.',
      alt: { en: 'The worker calls Grandma.', es: 'La trabajadora llama a la abuela.' } },
    found: { file: '10-found.webp',
      shows: 'Grandma hurries over and hugs Alex by the Help booth.',
      alt: { en: 'Grandma hugs Alex.', es: 'La abuela abraza a Alex.' } },
    home: { file: '11-home.webp',
      shows: 'Walking home on the sidewalk, Alex sings and counts on the fingers. Grandma smiles.',
      alt: { en: 'Alex practices Grandma’s phone number on the way home.', es: 'Alex practica el número de la abuela de camino a casa.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L2 = {
    pages: [
      { id: 'fair', pic: 'fair',
        en: ['On Saturday, Alex and Grandma went to the fair in the plaza.', 'There were flags, booths and lots and lots of people.'],
        es: ['El sábado, Alex y la abuela fueron a la feria de la plaza.', 'Había banderitas, puestos y muchísima gente.'] },
      { id: 'plan', pic: 'plan',
        en: ['“Before we start, let’s make a plan,” said Grandma.', 'She pointed to the big green clock.', '“If we get separated, meet me at the big clock.”'],
        es: ['“Antes de empezar, hagamos un plan”, dijo la abuela.', 'Señaló el reloj verde y grande.', '“Si nos separamos, nos vemos en el reloj grande.”'] },
      { id: 'number', pic: 'number',
        en: ['Then Grandma wrote her phone number on Alex’s arm.', '“If you can’t find me, ask a worker with a name tag to call this number.”', '“Got it,” said Alex.'],
        es: ['Luego la abuela escribió su número de teléfono en el brazo de Alex.', '“Si no me encuentras, pídele a un trabajador con gafete que llame a este número.”', '“Entendido”, dijo Alex.'] },
      { id: 'juggler', pic: 'juggler',
        en: ['A juggler was tossing five balls in the air.', 'Alex stopped to watch. Up, up, up!'],
        es: ['Un malabarista lanzaba cinco pelotas al aire.', 'Alex se detuvo a mirar. ¡Arriba, arriba, arriba!'] },
      { id: 'gone', pic: 'gone',
        en: ['When the show ended, Alex turned around.', 'Grandma was gone!', 'Alex’s heart beat fast.'],
        es: ['Cuando terminó el show, Alex se dio la vuelta.', '¡La abuela ya no estaba!', 'El corazón de Alex latía rápido.'] },
      { id: 'breathe', pic: 'breathe',
        en: ['Alex took three slow breaths. In… and out.', 'Then Alex remembered the plan.', 'Meet at the big clock.'],
        es: ['Alex respiró despacio tres veces. Adentro… y afuera.', 'Entonces Alex recordó el plan.', 'Nos vemos en el reloj grande.'] },
      { id: 'clock', pic: 'clock',
        en: ['Alex walked to the big clock.', 'Alex did not leave the plaza or go to the parking lot.', 'But Grandma wasn’t there yet.'],
        es: ['Alex caminó hasta el reloj grande.', 'Alex no se salió de la plaza ni fue al estacionamiento.', 'Pero la abuela todavía no estaba ahí.'] },
      { id: 'booth', pic: 'booth',
        en: ['Not far from the clock was a Help booth.', 'The worker there had a name tag.', '“I can’t find my grandma,” said Alex. “Her number is on my arm. Can you call her?”'],
        es: ['Cerca del reloj había un puesto de ayuda.', 'La trabajadora de ahí tenía un gafete.', '“No encuentro a mi abuela”, dijo Alex. “Su número está en mi brazo. ¿Puede llamarla?”'] },
      { id: 'call', pic: 'call',
        en: ['The worker called the number.', '“Your grandma is on her way,” she said. “Let’s wait right here by the booth.”', 'Alex stayed by the booth, where everyone could see.'],
        es: ['La trabajadora llamó al número.', '“Tu abuela ya viene”, dijo. “Vamos a esperar aquí, junto al puesto.”', 'Alex se quedó junto al puesto, donde todos podían ver.'] },
      { id: 'found', pic: 'found',
        en: ['A minute later, Grandma hurried over.', '“Alex! I’m so glad you remembered our plan!”', 'She gave Alex the biggest hug.'],
        es: ['Un minuto después, la abuela llegó apurada.', '“¡Alex! ¡Qué bueno que recordaste nuestro plan!”', 'Le dio a Alex el abrazo más grande.'] },
      { id: 'home', pic: 'home',
        en: ['On the way home, Alex turned Grandma’s number into a little song.', 'Alex sang it again and again.', 'Next time, Alex won’t even need the marker!'],
        es: ['De camino a casa, Alex convirtió el número de la abuela en una cancioncita.', 'Alex la cantó una y otra vez.', '¡La próxima vez, Alex ni siquiera va a necesitar el marcador!'] },
    ],
    questions: [
      { kind: 'recall', after: 'plan', look: 'plan',
        q: { en: 'What was Grandma and Alex’s meeting spot?', es: '¿Cuál era el lugar de encuentro de la abuela y Alex?' },
        choices: [
          { ok: true, icon: '🕰️', en: 'The big clock', es: 'El reloj grande' },
          { icon: '🚗', en: 'The parking lot', es: 'El estacionamiento' },
          { icon: '🤹', en: 'The juggler', es: 'El malabarista' },
        ],
        hint: { en: 'Good try! Look at where Grandma pointed.', es: '¡Buen intento! Mira adónde señaló la abuela.' },
        why: { en: 'Yes! The big clock is easy to see and stays in one place.', es: '¡Sí! El reloj grande se ve fácil y siempre está en el mismo lugar.' } },
      { kind: 'infer', after: 'number', look: 'number',
        q: { en: 'Why did Grandma write her number on Alex’s arm?', es: '¿Por qué la abuela escribió su número en el brazo de Alex?' },
        choices: [
          { ok: true, icon: '📞', en: 'So a helper could call her', es: 'Para que un ayudante pudiera llamarla' },
          { icon: '🎨', en: 'For a drawing', es: 'Para hacer un dibujo' },
          { icon: '🔢', en: 'For math homework', es: 'Para la tarea de matemáticas' },
        ],
        hint: { en: 'Good try! Look at what Grandma said.', es: '¡Buen intento! Mira lo que dijo la abuela.' },
        why: { en: 'Yes! A worker could call that number if they got separated.', es: '¡Sí! Un trabajador podría llamar a ese número si se separaban.' } },
      { kind: 'predict', after: 'gone', reveal: 'breathe',
        q: { en: 'Grandma is gone! What do you think Alex will do?', es: '¡La abuela no está! ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🕰️', en: 'Remember the plan', es: 'Recordar el plan' },
          { icon: '🚗', en: 'Run to the parking lot', es: 'Correr al estacionamiento' },
          { icon: '🙈', en: 'Hide under a table', es: 'Esconderse debajo de una mesa' },
        ],
        clueWhy: { en: 'Good thinking! Alex and Grandma made a plan.', es: '¡Bien pensado! Alex y la abuela hicieron un plan.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'cause', after: 'booth', look: 'booth',
        q: { en: 'Why did Alex ask the worker at the Help booth?', es: '¿Por qué Alex le pidió ayuda a la trabajadora del puesto de ayuda?' },
        choices: [
          { ok: true, icon: '🪪', en: 'She worked there and had a name tag', es: 'Trabajaba ahí y tenía un gafete' },
          { icon: '🍋', en: 'She had lemonade', es: 'Tenía limonada' },
          { icon: '🎈', en: 'She had balloons', es: 'Tenía globos' },
        ],
        hint: { en: 'Good try! Look at what the worker wore.', es: '¡Buen intento! Mira lo que traía la trabajadora.' },
        why: { en: 'Yes! Workers with name tags are good helpers to ask.', es: '¡Sí! Los trabajadores con gafete son buenos ayudantes a quienes pedirles ayuda.' } },
      { kind: 'feeling', after: 'found', look: 'found',
        q: { en: 'How did Grandma feel when she found Alex?', es: '¿Qué sintió la abuela cuando encontró a Alex?' },
        choices: [
          { ok: true, icon: '😊', en: 'Glad and proud', es: 'Alegría y orgullo' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at what Grandma said.', es: '¡Buen intento! Mira lo que dijo la abuela.' },
        why: { en: 'Yes! She was glad Alex remembered the plan.', es: '¡Sí! Le dio gusto que Alex recordara el plan.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🤗', en: 'She said she was glad and gave a big hug', es: 'Dijo que le daba gusto y dio un abrazo grande' },
            { icon: '🙅', en: 'She walked away', es: 'Se fue caminando' },
            { icon: '📱', en: 'She looked at her phone', es: 'Miró su teléfono' },
          ],
          hint: { en: 'Look at page {page:found}.', es: 'Mira la página {page:found}.' },
          why: { en: 'Yes! Her words and her hug show how she felt.', es: '¡Sí! Sus palabras y su abrazo muestran lo que sintió.' } } },
    ],
    recap: [
      { kind: 'sequence', look: 'clock',
        q: { en: 'What did Alex do right after the slow breaths?', es: '¿Qué hizo Alex justo después de respirar despacio?' },
        choices: [
          { ok: true, icon: '🕰️', en: 'Walked to the big clock', es: 'Caminó al reloj grande' },
          { icon: '🎵', en: 'Sang the number song', es: 'Cantó la canción del número' },
          { icon: '🤹', en: 'Watched the juggler', es: 'Miró al malabarista' },
        ],
        hint: { en: 'Good try! Look at page {page:clock}.', es: '¡Buen intento! Mira la página {page:clock}.' },
        why: { en: 'Yes! Alex went straight to the meeting spot.', es: '¡Sí! Alex fue directo al lugar de encuentro.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🗺️', en: 'Make a plan before you go somewhere busy', es: 'Haz un plan antes de ir a un lugar con mucha gente' },
          { icon: '🤹', en: 'Juggling is hard', es: 'Hacer malabares es difícil' },
          { icon: '🍋', en: 'Fairs have lemonade', es: 'En las ferias hay limonada' },
        ],
        hint: { en: 'Good try! Think about what helped Alex.', es: '¡Buen intento! Piensa en qué ayudó a Alex.' },
        why: { en: 'Yes! A meeting spot and a phone number made it easy to find each other.', es: '¡Sí! Un lugar de encuentro y un número de teléfono hicieron fácil encontrarse.' } },
    ],
    learned: {
      en: ['Before you go somewhere busy, pick a meeting spot.', 'Know your grown-up’s phone number, or carry it with you.', 'If you get separated, take slow breaths and remember the plan.', 'Stay inside the place. Don’t go to the parking lot.', 'Ask a worker with a name tag, or a mom with kids, for help.', 'Wait where people can see you. Don’t go off with anyone.', 'Practice the phone number until you know it by heart.'],
      es: ['Antes de ir a un lugar con mucha gente, escoge un lugar de encuentro.', 'Apréndete el número de teléfono de tu adulto o tráelo contigo.', 'Si te separas, respira despacio y recuerda el plan.', 'Quédate dentro del lugar. No vayas al estacionamiento.', 'Pídele ayuda a un trabajador con gafete o a una mamá con niños.', 'Espera donde la gente te pueda ver. No te vayas con nadie.', 'Practica el número de teléfono hasta que te lo sepas de memoria.'],
    },
  };

  BOOK_STORIES['lost-safety--meeting-spot'] = {
    topic: 'lost-safety',
    title: { en: 'Meet Me at the Big Clock', es: 'Nos vemos en el reloj grande' },
    blurb: { en: 'A new story: a busy fair, a meeting spot, and a phone number on Alex’s arm.', es: 'Un cuento nuevo: una feria con mucha gente, un lugar de encuentro y un número en el brazo de Alex.' },
    scenes: S, cover: 'cover', band: 1, levels: [L2],
  };
})();
