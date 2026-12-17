/* ==========================================================================
   Hero Stories: "Alex's Fire Drill" — an ORIGINAL picture book for the
   Fire Safety lesson (not the Hero Movie story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Firefighter Sam visits Alex's class. With the mask on, Sam looks and
   sounds different, and Alex feels a little scared. Sam explains: in a
   fire, don't hide, come to a firefighter. The class practices Stop, Drop
   and Roll. Later the fire alarm rings for a drill: Alex covers both ears,
   leaves the drawing behind, lines up, walks (not runs) out to the meeting
   spot, and Ms. Bell counts everyone. At home, Alex asks Dad where the
   family meeting spot is.

   Safety guidance (NFPA / Sparky, U.S. Fire Administration): firefighters
   in gear can look scary, so meet them and never hide from them; Stop, Drop
   and Roll (cover your face) if your clothes catch fire; in a drill or a
   real alarm, leave your things, walk in a line, go to the meeting spot and
   stay with your teacher. Covering your ears or wearing ear muffs is fine;
   keep walking.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/fire-safety--fire-drill/, painted from the Hero Movie world by
   videos/books/fire-drill (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) stands outside the school beside Firefighter Sam (a lion in a tan fire coat and red helmet). Both wave.',
      alt: { en: 'Alex and Firefighter Sam wave outside the school.', es: 'Alex y el bombero Sam saludan afuera de la escuela.' } },
    class: { file: '01-class.webp',
      shows: 'Alex’s classroom. Ms. Bell, the teacher (an elephant in an orange cardigan), stands at the front by the board. Alex and classmates listen.',
      alt: { en: 'Ms. Bell talks to the class.', es: 'La maestra Bell le habla a la clase.' } },
    visit: { file: '02-visit.webp',
      shows: 'Firefighter Sam stands in front of the class in a tan fire coat and red helmet, holding up a mask. Alex and classmates look on.',
      alt: { en: 'Firefighter Sam shows the class a mask.', es: 'El bombero Sam le muestra una máscara a la clase.' } },
    mask: { file: '03-mask.webp',
      shows: 'Sam wears the mask over the face, with breathing sound lines. Alex leans back a little with wide eyes, hands held together.',
      alt: { en: 'Sam wears the mask. Alex feels a little scared.', es: 'Sam se pone la máscara. Alex siente un poco de miedo.' } },
    helper: { file: '04-helper.webp',
      shows: 'Sam crouches down to Alex’s height with the mask pushed up and a kind face. Alex waves back.',
      alt: { en: 'Sam crouches down and smiles. Alex waves.', es: 'Sam se agacha y sonríe. Alex saluda.' } },
    roll: { file: '05-roll.webp',
      shows: 'On a mat, Alex lies on the side, hands over the face, rolling. Sam and Ms. Bell watch and cheer.',
      alt: { en: 'Alex practices Stop, Drop and Roll with hands over the face.', es: 'Alex practica “Detente, tírate y rueda” con las manos sobre la cara.' } },
    alarm: { file: '06-alarm.webp',
      shows: 'Later, the red fire alarm on the wall flashes and rings (sound lines). Alex covers both ears. Ms. Bell raises a hand.',
      alt: { en: 'The fire alarm rings. Alex covers both ears.', es: 'Suena la alarma de incendios. Alex se tapa los oídos.' } },
    line: { file: '07-line.webp',
      shows: 'Alex’s drawing stays on the little table. Alex stands in a line of classmates, looking back at it. Ms. Bell is at the door, at the front of the line.',
      alt: { en: 'Alex leaves the drawing and gets in line.', es: 'Alex deja el dibujo y se forma en la fila.' } },
    hall: { file: '08-hall.webp',
      shows: 'The class walks in a line down the school hallway. Alex walks with one hand over an ear. Nobody runs.',
      alt: { en: 'The class walks in a line down the hallway.', es: 'La clase camina en fila por el pasillo.' } },
    outside: { file: '09-outside.webp',
      shows: 'Outside on the playground, the class stands together by the MEET HERE sign. Ms. Bell holds a clipboard and counts.',
      alt: { en: 'Outside, Ms. Bell counts the class.', es: 'Afuera, la maestra Bell cuenta a la clase.' } },
    clap: { file: '10-clap.webp',
      shows: 'Firefighter Sam claps for the class. Alex smiles and stands tall.',
      alt: { en: 'Sam claps for the class. Alex stands tall.', es: 'Sam le aplaude a la clase. Alex se para derechito.' } },
    home: { file: '11-home.webp',
      shows: 'At home in the kitchen, Alex talks to Dad (tall grey-lilac bunny, straw sun hat, green striped polo). Dad listens.',
      alt: { en: 'At home, Alex talks to Dad.', es: 'En casa, Alex habla con papá.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L2 = {
    pages: [
      { id: 'class', pic: 'class',
        en: ['“Today we have a special visitor,” said Ms. Bell.', '“A firefighter is coming to our class!”', 'Alex sat up tall.'],
        es: ['“Hoy tenemos una visita especial”, dijo la maestra Bell.', '“¡Un bombero va a venir a nuestra clase!”', 'Alex se sentó derechito.'] },
      { id: 'visit', pic: 'visit',
        en: ['Firefighter Sam wore a big coat and a red helmet.', '“My gear keeps me safe from heat and smoke,” said Sam.', '“Now I will put on my mask.”'],
        es: ['El bombero Sam traía un abrigo grande y un casco rojo.', '“Mi equipo me protege del calor y del humo”, dijo Sam.', '“Ahora me voy a poner la máscara.”'] },
      { id: 'mask', pic: 'mask',
        en: ['The mask made a loud sound. Hhhh. Sssss.', 'Sam looked very different.', 'Alex felt a little scared.'],
        es: ['La máscara hacía un ruido fuerte. Jjjj. Ssss.', 'Sam se veía muy diferente.', 'Alex sintió un poco de miedo.'] },
      { id: 'helper', pic: 'helper',
        en: ['Sam crouched down and pushed up the mask.', '“I look different, but I’m still me,” said Sam.', '“In a fire, don’t hide. Come to me. I am here to help.”'],
        es: ['Sam se agachó y se subió la máscara.', '“Me veo diferente, pero sigo siendo yo”, dijo Sam.', '“En un incendio, no te escondas. Ven conmigo. Estoy aquí para ayudar.”'] },
      { id: 'roll', pic: 'roll',
        en: ['Then Sam taught the class Stop, Drop and Roll.', '“If your clothes ever catch fire, stop. Drop to the ground. Cover your face. Roll!”', 'Alex rolled back and forth on the mat.'],
        es: ['Luego Sam le enseñó a la clase “Detente, tírate y rueda”.', '“Si tu ropa se prende, detente. Tírate al suelo. Tápate la cara. ¡Rueda!”', 'Alex rodó de un lado a otro sobre la colchoneta.'] },
      { id: 'alarm', pic: 'alarm',
        en: ['After lunch, the fire alarm rang. RING! RING!', 'It was very loud. Alex covered both ears.', '“Fire drill!” said Ms. Bell. “Leave your things and line up.”'],
        es: ['Después del almuerzo, sonó la alarma de incendios. ¡RIIING! ¡RIIING!', 'Sonaba muy fuerte. Alex se tapó los oídos.', '“¡Simulacro de incendio!”, dijo la maestra Bell. “Dejen sus cosas y hagan una fila.”'] },
      { id: 'line', pic: 'line',
        en: ['Alex wanted to finish a drawing.', 'But in a fire drill, you leave your things.', 'Alex put down the crayon and got in line.'],
        es: ['Alex quería terminar un dibujo.', 'Pero en un simulacro, dejas tus cosas.', 'Alex dejó el crayón y se formó en la fila.'] },
      { id: 'hall', pic: 'hall',
        en: ['The class walked down the hall. Nobody ran.', 'The alarm was still loud.', 'Alex kept one hand over an ear and kept walking.'],
        es: ['La clase caminó por el pasillo. Nadie corrió.', 'La alarma seguía sonando fuerte.', 'Alex se tapó un oído con la mano y siguió caminando.'] },
      { id: 'outside', pic: 'outside',
        en: ['Outside, they went to the meeting spot by the fence.', 'Ms. Bell counted. “Eighteen, nineteen, twenty.”', '“Everyone is here!”'],
        es: ['Afuera, fueron al lugar de encuentro junto a la cerca.', 'La maestra Bell contó: “Dieciocho, diecinueve, veinte.”', '“¡Aquí están todos!”'] },
      { id: 'clap', pic: 'clap',
        en: ['Firefighter Sam clapped.', '“You walked, you stayed together, and you went to your meeting spot,” said Sam.', '“That was a great drill!”'],
        es: ['El bombero Sam aplaudió.', '“Caminaron, se quedaron juntos y fueron a su lugar de encuentro”, dijo Sam.', '“¡Fue un gran simulacro!”'] },
      { id: 'home', pic: 'home',
        en: ['At home, Alex told Dad about the drill.', '“Dad, where is our meeting spot at home?”', '“Great question,” said Dad. “Let’s pick one together.”'],
        es: ['En casa, Alex le contó a papá sobre el simulacro.', '“Papá, ¿dónde está nuestro lugar de encuentro en casa?”', '“Muy buena pregunta”, dijo papá. “Vamos a escoger uno.”'] },
    ],
    questions: [
      { kind: 'feeling', after: 'mask', look: 'mask',
        q: { en: 'How did Alex feel when Sam put on the mask?', es: '¿Qué sintió Alex cuando Sam se puso la máscara?' },
        choices: [
          { ok: true, icon: '😟', en: 'A little scared', es: 'Un poco de miedo' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { icon: '😠', en: 'Mad', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! The mask was loud, and Sam looked different.', es: '¡Sí! La máscara hacía ruido y Sam se veía diferente.' },
        then: {
          q: { en: 'Why did Alex feel that way?', es: '¿Por qué se sintió así Alex?' },
          choices: [
            { ok: true, icon: '😷', en: 'The mask was loud, and Sam looked different', es: 'La máscara hacía ruido y Sam se veía diferente' },
            { icon: '🍎', en: 'Alex was hungry', es: 'Alex tenía hambre' },
            { icon: '🖍️', en: 'Alex lost a crayon', es: 'Alex perdió un crayón' },
          ],
          hint: { en: 'Look at page {page:mask}.', es: 'Mira la página {page:mask}.' },
          why: { en: 'Yes! New sounds and looks can feel scary. Sam is still a helper.', es: '¡Sí! Los ruidos y las cosas nuevas pueden dar miedo. Sam sigue siendo un ayudante.' } } },
      { kind: 'recall', after: 'helper', look: 'helper',
        q: { en: 'What should you do if you see a firefighter in a fire?', es: '¿Qué debes hacer si ves a un bombero en un incendio?' },
        choices: [
          { ok: true, icon: '🧑‍🚒', en: 'Go to the firefighter', es: 'Ir con el bombero' },
          { icon: '🛏️', en: 'Hide under the bed', es: 'Esconderte debajo de la cama' },
          { icon: '🚪', en: 'Hide in the closet', es: 'Esconderte en el clóset' },
        ],
        hint: { en: 'Good try! Look at what Sam said.', es: '¡Buen intento! Mira lo que dijo Sam.' },
        why: { en: 'Yes! Don’t hide. Firefighters are there to help you.', es: '¡Sí! No te escondas. Los bomberos están ahí para ayudarte.' } },
      { kind: 'sequence', after: 'roll', look: 'roll',
        q: { en: 'If your clothes catch fire, what do you do?', es: 'Si tu ropa se prende, ¿qué haces?' },
        choices: [
          { ok: true, icon: '🛑', en: 'Stop, drop, cover your face and roll', es: 'Detenerte, tirarte, taparte la cara y rodar' },
          { icon: '🏃', en: 'Run fast', es: 'Correr rápido' },
          { icon: '💨', en: 'Blow on it', es: 'Soplarle' },
        ],
        hint: { en: 'Good try! Look at what Sam taught.', es: '¡Buen intento! Mira lo que enseñó Sam.' },
        why: { en: 'Yes! Running makes fire bigger. Stop, drop and roll puts it out.', es: '¡Sí! Correr hace el fuego más grande. Detenerte, tirarte y rodar lo apaga.' } },
      { kind: 'predict', after: 'alarm', reveal: 'line',
        q: { en: 'Alex wants to finish a drawing. What do you think Alex will do?', es: 'Alex quiere terminar un dibujo. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🚶', en: 'Leave the drawing and line up', es: 'Dejar el dibujo y formarse en la fila' },
          { icon: '🖍️', en: 'Keep drawing', es: 'Seguir dibujando' },
          { icon: '🎒', en: 'Pack up everything first', es: 'Guardar todo primero' },
        ],
        clueWhy: { en: 'Good thinking! Ms. Bell said to leave your things.', es: '¡Bien pensado! La maestra Bell dijo que dejaran sus cosas.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'outside', look: 'outside',
        q: { en: 'Why did Ms. Bell count the class?', es: '¿Por qué la maestra Bell contó a la clase?' },
        choices: [
          { ok: true, icon: '✅', en: 'To make sure everyone got out', es: 'Para asegurarse de que todos salieron' },
          { icon: '🎲', en: 'To play a game', es: 'Para jugar' },
          { icon: '🍕', en: 'To get lunch', es: 'Para ir a almorzar' },
        ],
        hint: { en: 'Good try! Look at what Ms. Bell said.', es: '¡Buen intento! Mira lo que dijo la maestra Bell.' },
        why: { en: 'Yes! At the meeting spot, grown-ups count to make sure everyone is safe.', es: '¡Sí! En el lugar de encuentro, los adultos cuentan para saber que todos están a salvo.' } },
    ],
    recap: [
      { kind: 'recall', look: 'hall',
        q: { en: 'The alarm was loud. What did Alex do?', es: 'La alarma sonaba fuerte. ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '🙉', en: 'Covered an ear and kept walking', es: 'Se tapó un oído y siguió caminando' },
          { icon: '🛑', en: 'Stopped in the hall', es: 'Se detuvo en el pasillo' },
          { icon: '🏃', en: 'Ran ahead', es: 'Se adelantó corriendo' },
        ],
        hint: { en: 'Good try! Look at page {page:hall}.', es: '¡Buen intento! Mira la página {page:hall}.' },
        why: { en: 'Yes! It’s okay to cover your ears. Just keep walking with your class.', es: '¡Sí! Está bien taparse los oídos. Solo sigue caminando con tu clase.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What did Alex want to do at home?', es: '¿Qué quería hacer Alex en casa?' },
        choices: [
          { ok: true, icon: '🌳', en: 'Pick a family meeting spot', es: 'Escoger un lugar de encuentro para la familia' },
          { icon: '🔥', en: 'Play with fire', es: 'Jugar con fuego' },
          { icon: '📺', en: 'Watch TV', es: 'Ver la tele' },
        ],
        hint: { en: 'Good try! Look at what Alex asked Dad.', es: '¡Buen intento! Mira lo que le preguntó Alex a papá.' },
        why: { en: 'Yes! Every family needs a meeting spot outside.', es: '¡Sí! Cada familia necesita un lugar de encuentro afuera.' } },
    ],
    learned: {
      en: ['Firefighters in gear look and sound different, but they are helpers.', 'In a fire, never hide. Go to a firefighter.', 'If your clothes catch fire: stop, drop, cover your face and roll.', 'When the alarm rings, leave your things and line up.', 'Walk, don’t run. You can cover your ears and keep walking.', 'Go to the meeting spot and stay with your teacher.', 'Have a meeting spot at home, too.'],
      es: ['Los bomberos con su equipo se ven y se oyen diferentes, pero son ayudantes.', 'En un incendio, nunca te escondas. Ve con un bombero.', 'Si tu ropa se prende: detente, tírate, tápate la cara y rueda.', 'Cuando suena la alarma, deja tus cosas y haz una fila.', 'Camina, no corras. Te puedes tapar los oídos y seguir caminando.', 'Ve al lugar de encuentro y quédate con tu maestra o maestro.', 'Ten también un lugar de encuentro en casa.'],
    },
  };

  BOOK_STORIES['fire-safety--fire-drill'] = {
    topic: 'fire-safety',
    title: { en: 'Alex’s Fire Drill', es: 'El simulacro de incendio de Alex' },
    blurb: { en: 'A new story: a firefighter visit, Stop, Drop and Roll, and a loud fire drill.', es: 'Un cuento nuevo: la visita de un bombero, “detente, tírate y rueda” y un simulacro con mucho ruido.' },
    scenes: S, cover: 'cover', band: 1, levels: [L2],
  };
})();
