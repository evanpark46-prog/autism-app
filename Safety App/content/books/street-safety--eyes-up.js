/* ==========================================================================
   Hero Stories: "Eyes Up, Phone Down" — an ORIGINAL picture book for the
   Street Safety lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Alex and Jamie walk to the library on their own for the first time.
   Dad's three rules: eyes up, phone down; cross only at the corner when
   the walk signal is on; call if it starts getting dark. Jamie watches a
   video with earbuds and almost steps into the street on the hand signal;
   Alex calls "Wait!" Jamie puts the phone away. On the walk signal, Alex
   still looks for cars and waits until a turning driver sees them and
   stops. At the library they lose track of time; at 5:30 it is getting
   dark, so Alex calls Dad, who walks them home with a flashlight and
   clip-on lights.

   Safety guidance (NHTSA and Safe Kids Worldwide pedestrian safety;
   AAP on independent walking): put phones and earbuds away near streets;
   cross at corners and crosswalks with the walk signal; a walk signal does
   not mean every car will stop, so look and make eye contact with drivers;
   be extra careful at dusk and in the dark, wear lights or reflective gear,
   and have a plan to call a grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/street-safety--eyes-up/, painted from the Hero Movie world by
   videos/books/street-eyes-up.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) and Jamie (a deer in a teal hoodie) walk toward a crosswalk on Maple Street. The walk signal shows the walking person.',
      alt: { en: 'Alex and Jamie walk to a crosswalk.', es: 'Alex y Jamie caminan hacia un cruce peatonal.' } },
    ask: { file: '01-ask.webp',
      shows: 'In the living room, Alex asks Dad (tall bunny in a straw hat) with an open hand. Dad smiles and explains, palm up.',
      alt: { en: 'Dad tells Alex the rules.', es: 'Papá le dice las reglas a Alex.' } },
    walk: { file: '02-walk.webp',
      shows: 'On the neighborhood sidewalk, Jamie walks with earbuds in, eyes down on a phone. Alex walks beside Jamie, looking ahead.',
      alt: { en: 'Jamie looks at a phone while walking.', es: 'Jamie mira un teléfono mientras camina.' } },
    almost: { file: '03-almost.webp',
      shows: 'At the corner, the signal shows the hand (wait). Jamie, eyes on the phone, steps toward the street. Alex looks surprised and holds out an arm.',
      alt: { en: 'Alex holds out an arm. “Jamie, wait!”', es: 'Alex estira el brazo. “¡Jamie, espera!”' } },
    pocket: { file: '04-pocket.webp',
      shows: 'At the corner, the signal still shows the hand. Jamie, phone and earbuds put away, turns to talk to Alex. Alex smiles.',
      alt: { en: 'Jamie puts the phone away.', es: 'Jamie guarda el teléfono.' } },
    car: { file: '05-car.webp',
      shows: 'The walk signal shows the walking person. A green car has stopped in the road; the driver waves. Alex waves back at the driver while Jamie watches.',
      alt: { en: 'The driver sees Alex and waves.', es: 'El conductor ve a Alex y saluda con la mano.' } },
    cross: { file: '06-cross.webp',
      shows: 'Alex and Jamie walk across the crosswalk inside the white stripes. The green car waits.',
      alt: { en: 'Alex and Jamie cross the street.', es: 'Alex y Jamie cruzan la calle.' } },
    library: { file: '07-library.webp',
      shows: 'In the library, Alex and Jamie hold books and smile at each other. The round window shows a sunny day. The wall clock shows 4:00.',
      alt: { en: 'Alex and Jamie read at the library.', es: 'Alex y Jamie leen en la biblioteca.' } },
    late: { file: '08-late.webp',
      shows: 'The round window shows a purple and orange evening sky. The wall clock shows 5:30. Alex, holding a phone, looks up in surprise. Jamie looks at Alex.',
      alt: { en: 'The clock says 5:30. It is getting dark.', es: 'El reloj marca las 5:30. Está oscureciendo.' } },
    call: { file: '09-call.webp',
      shows: 'Alex holds a phone to one ear and talks. The round window behind shows the evening sky.',
      alt: { en: 'Alex calls Dad.', es: 'Alex llama a papá.' } },
    dusk: { file: '10-dusk.webp',
      shows: 'At dusk, Dad shines a flashlight ahead as Dad, Alex and Jamie cross at the crosswalk. Small lights glow on Alex’s and Jamie’s clothes. The walk signal shows the walking person.',
      alt: { en: 'Dad walks Alex and Jamie home with a flashlight.', es: 'Papá acompaña a Alex y a Jamie a casa con una linterna.' } },
    home: { file: '11-home.webp',
      shows: 'In the living room, Alex laughs and high-fives Dad. Jamie waves.',
      alt: { en: 'Alex and Dad high-five at home.', es: 'Alex y papá chocan la mano en casa.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'ask', pic: 'ask',
        en: ['Alex and Jamie wanted to walk to the library on Maple Street, on their own for the first time.', 'Dad said yes, with three rules. “Eyes up, phone down. Cross only at the corner, when the walk signal is on. And if it starts getting dark, call me.”', '“Got it,” said Alex.'],
        es: ['Alex y Jamie querían ir caminando a la biblioteca de la calle Maple, por primera vez sin un adulto.', 'Papá dijo que sí, con tres reglas. “Ojos arriba, teléfono abajo. Crucen solo en la esquina, cuando esté la señal de cruzar. Y si empieza a oscurecer, llámenme.”', '“Entendido”, dijo Alex.'] },
      { id: 'walk', pic: 'walk',
        en: ['Halfway there, Jamie pulled out a phone and put in earbuds to watch a funny video.', 'Jamie walked with eyes on the screen and didn’t hear Alex say, “Look at that dog!”', 'Alex kept eyes up and looked ahead down the sidewalk.'],
        es: ['A mitad del camino, Jamie sacó un teléfono y se puso los audífonos para ver un video chistoso.', 'Jamie caminaba con los ojos en la pantalla y no oyó cuando Alex dijo: “¡Mira ese perro!”', 'Alex mantuvo los ojos arriba y miraba hacia adelante por la acera.'] },
      { id: 'almost', pic: 'almost',
        en: ['At the corner, the signal showed a hand. The hand means stop and wait.', 'But Jamie kept walking toward the street, eyes on the video.', '“Jamie, wait! The hand is on!” Alex called, and held out an arm.'],
        es: ['En la esquina, la señal mostraba una mano. La mano quiere decir: alto, espera.', 'Pero Jamie siguió caminando hacia la calle, con los ojos en el video.', '“¡Jamie, espera! ¡Está la mano!”, gritó Alex, y estiró el brazo.'] },
      { id: 'pocket', pic: 'pocket',
        en: ['Jamie stopped at the curb and looked up, just as a car zoomed past.', '“Whoa. I didn’t even see the signal,” Jamie said, and took out the earbuds.', 'Jamie put the phone in a pocket. “Eyes up, phone down. Got it.”'],
        es: ['Jamie se detuvo en la orilla de la acera y levantó la vista, justo cuando un carro pasó rápido.', '“Uy. Ni vi la señal”, dijo Jamie, y se quitó los audífonos.', 'Jamie guardó el teléfono en el bolsillo. “Ojos arriba, teléfono abajo. Entendido.”'] },
      { id: 'car', pic: 'car',
        en: ['Then the walking person lit up. Time to go?', 'Not yet. Alex looked left, right, and left again. A car was turning onto Maple Street.', 'Alex looked right at the driver. The driver saw them, stopped, and waved. Alex waved back.'],
        es: ['Luego se encendió la figura que camina. ¿Ya podían cruzar?', 'Todavía no. Alex miró a la izquierda, a la derecha y otra vez a la izquierda. Un carro estaba dando vuelta hacia la calle Maple.', 'Alex miró a los ojos al conductor. El conductor los vio, se detuvo y saludó con la mano. Alex también saludó.'] },
      { id: 'cross', pic: 'cross',
        en: ['With the car stopped, Alex and Jamie crossed inside the white stripes.', 'They kept looking as they walked, all the way to the other side.', 'Jamie grinned. “That’s a lot of looking.” “That’s how we stay safe,” said Alex.'],
        es: ['Con el carro detenido, Alex y Jamie cruzaron por dentro de las rayas blancas.', 'Siguieron mirando mientras caminaban, hasta llegar al otro lado.', 'Jamie sonrió. “Es mucho mirar.” “Así nos cuidamos”, dijo Alex.'] },
      { id: 'library', pic: 'library',
        en: ['They got to the library at 4:00.', 'Alex found a book about sharks, and Jamie found one about space. They swapped books and showed each other the best pictures.', 'The time flew by.'],
        es: ['Llegaron a la biblioteca a las 4:00.', 'Alex encontró un libro de tiburones y Jamie uno del espacio. Intercambiaron libros y se enseñaron las mejores ilustraciones.', 'El tiempo se pasó volando.'] },
      { id: 'late', pic: 'late',
        en: ['Alex looked up at the clock. 5:30!', 'Outside the window, the sky was turning purple and orange. It was getting dark.', '“Remember my dad’s rule?” Alex said. Jamie nodded.'],
        es: ['Alex levantó la vista hacia el reloj. ¡Las 5:30!', 'Por la ventana, el cielo se estaba poniendo morado y anaranjado. Estaba oscureciendo.', '“¿Te acuerdas de la regla de mi papá?”, dijo Alex. Jamie dijo que sí con la cabeza.'] },
      { id: 'call', pic: 'call',
        en: ['Alex called Dad. “It’s getting dark. Can you walk us home?”', '“Thanks for calling,” said Dad. “When it gets dark, it’s harder for drivers to see you. Wait inside. I’m on my way.”', 'So they waited by the front door, where it was bright.'],
        es: ['Alex llamó a papá. “Está oscureciendo. ¿Nos puedes acompañar a casa?”', '“Gracias por llamar”, dijo papá. “Cuando oscurece, a los conductores les cuesta más verlos. Esperen adentro. Ya voy para allá.”', 'Así que esperaron junto a la puerta de entrada, donde había luz.'] },
      { id: 'dusk', pic: 'dusk',
        en: ['Dad came with a flashlight and two little clip-on lights.', 'Dad clipped one on Alex and one on Jamie. “Now drivers can see you from far away.”', 'At the corner, they waited for the walk signal, looked for cars, and crossed.'],
        es: ['Papá llegó con una linterna y dos lucecitas de clip.', 'Le puso una a Alex y otra a Jamie. “Ahora los conductores los pueden ver desde lejos.”', 'En la esquina, esperaron la señal de cruzar, buscaron carros y cruzaron.'] },
      { id: 'home', pic: 'home',
        en: ['At home, Dad gave Alex a high five.', '“You kept your eyes up, you helped Jamie at the corner, and you called when it got dark,” said Dad.', '“Three for three,” said Alex. Jamie waved. “Next time, my phone stays in my pocket!”'],
        es: ['En casa, papá chocó la mano con Alex.', '“Mantuviste los ojos arriba, ayudaste a Jamie en la esquina y llamaste cuando empezó a oscurecer”, dijo papá.', '“Tres de tres”, dijo Alex. Jamie saludó con la mano. “¡La próxima vez, mi teléfono se queda en el bolsillo!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'ask', look: 'ask',
        q: { en: 'What were Dad’s three rules?', es: '¿Cuáles eran las tres reglas de papá?' },
        choices: [
          { ok: true, icon: '👀', en: 'Eyes up and phone down, cross at the corner with the walk signal, and call if it gets dark', es: 'Ojos arriba y teléfono abajo, cruzar en la esquina con la señal de cruzar, y llamar si oscurece' },
          { icon: '🏃', en: 'Walk fast, stay quiet, and take a shortcut', es: 'Caminar rápido, no hablar y tomar un atajo' },
          { icon: '📱', en: 'Watch videos so the walk feels shorter', es: 'Ver videos para que el camino se sienta más corto' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Three rules for walking on your own: eyes up, cross at the corner, and call when it gets dark.', es: '¡Sí! Tres reglas para caminar sin un adulto: ojos arriba, cruzar en la esquina y llamar cuando oscurece.' } },
      { kind: 'vocab', after: 'walk', look: 'walk',
        q: { en: 'The phone distracted Jamie. What does “distracted” mean?', es: 'El teléfono distrajo a Jamie. ¿Qué quiere decir “distraerse”?' },
        choices: [
          { ok: true, icon: '🎧', en: 'Your attention is on something else, so you miss what’s around you', es: 'Poner la atención en otra cosa y no darte cuenta de lo que pasa a tu alrededor' },
          { icon: '😴', en: 'Very sleepy', es: 'Tener mucho sueño' },
          { icon: '💨', en: 'Walking very fast', es: 'Caminar muy rápido' },
        ],
        hint: { en: 'Good try! Look at what Jamie didn’t hear on page {page:walk}.', es: '¡Buen intento! Mira lo que Jamie no oyó en la página {page:walk}.' },
        why: { en: 'Yes! With eyes on a screen and earbuds in, it’s easy to miss cars, signals and friends.', es: '¡Sí! Con los ojos en la pantalla y los audífonos puestos, es fácil no ver los carros, las señales ni a tus amigos.' } },
      { kind: 'cause', after: 'almost', look: 'almost',
        q: { en: 'Why did Jamie almost step into the street?', es: '¿Por qué Jamie casi se bajó a la calle?' },
        choices: [
          { ok: true, icon: '📱', en: 'Jamie was watching a video and didn’t see the hand signal', es: 'Jamie estaba viendo un video y no vio la señal de la mano' },
          { icon: '🚶', en: 'The walk signal was on', es: 'La señal de cruzar estaba encendida' },
          { icon: '🗣️', en: 'Alex said it was time to go', es: 'Alex dijo que ya podían cruzar' },
        ],
        hint: { en: 'Good try! Look at page {page:almost}.', es: '¡Buen intento! Mira la página {page:almost}.' },
        why: { en: 'Yes! Jamie’s eyes were on the phone, not on the signal.', es: '¡Sí! Jamie tenía los ojos en el teléfono, no en la señal.' } },
      { kind: 'predict', after: 'pocket', reveal: 'car',
        q: { en: 'Soon the walk signal will come on. What do you think Alex will do first?', es: 'Pronto se va a encender la señal de cruzar. ¿Qué crees que hará Alex primero?' },
        choices: [
          { clue: true, icon: '🚗', en: 'Look for cars and make sure the drivers see them', es: 'Buscar carros y asegurarse de que los conductores los vean' },
          { icon: '🏃', en: 'Run across as fast as possible', es: 'Cruzar corriendo lo más rápido posible' },
          { icon: '📱', en: 'Check the phone one more time', es: 'Mirar el teléfono una vez más' },
        ],
        clueWhy: { en: 'Good thinking! A walk signal doesn’t stop every car, so you still look.', es: '¡Bien pensado! La señal de cruzar no detiene a todos los carros, así que igual hay que mirar.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'call', look: 'call',
        q: { en: 'Why did Alex call Dad instead of walking home in the dark?', es: '¿Por qué Alex llamó a papá en vez de caminar a casa en la oscuridad?' },
        choices: [
          { ok: true, icon: '🌙', en: 'When it gets dark, drivers have a harder time seeing people walking', es: 'Cuando oscurece, a los conductores les cuesta más ver a la gente que camina' },
          { icon: '📚', en: 'Alex wanted to stay and read more', es: 'Alex quería quedarse a leer más' },
          { icon: '🦌', en: 'Jamie didn’t want to walk', es: 'Jamie no quería caminar' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:call}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:call}.' },
        why: { en: 'Yes! In the dark, it’s safer to walk with a grown-up and wear lights.', es: '¡Sí! En la oscuridad, es más seguro caminar con un adulto y llevar luces.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'dusk',
        q: { en: 'What happened after Alex called Dad?', es: '¿Qué pasó después de que Alex llamó a papá?' },
        choices: [
          { ok: true, icon: '🔦', en: 'Dad came with a flashlight and clip-on lights', es: 'Papá llegó con una linterna y lucecitas de clip' },
          { icon: '🏃', en: 'Alex and Jamie ran home in the dark', es: 'Alex y Jamie se fueron corriendo a casa en la oscuridad' },
          { icon: '🚌', en: 'Alex and Jamie took the bus', es: 'Alex y Jamie tomaron el autobús' },
        ],
        hint: { en: 'Good try! Look at page {page:dusk}.', es: '¡Buen intento! Mira la página {page:dusk}.' },
        why: { en: 'Yes! Lights help drivers see you after dark.', es: '¡Sí! Las luces ayudan a que los conductores te vean cuando oscurece.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '👀', en: 'Near streets, keep your eyes up and make sure drivers can see you', es: 'Cerca de la calle, mantén los ojos arriba y asegúrate de que los conductores te vean' },
          { icon: '📚', en: 'Libraries are open late', es: 'Las bibliotecas abren hasta tarde' },
          { icon: '🦈', en: 'Shark books are the best books', es: 'Los libros de tiburones son los mejores' },
        ],
        hint: { en: 'Good try! Look at what Dad said at the end.', es: '¡Buen intento! Mira lo que dijo papá al final.' },
        why: { en: 'Yes! Pay attention, and help drivers see you, day or night.', es: '¡Sí! Pon atención y ayuda a que los conductores te vean, de día o de noche.' } },
    ],
    learned: {
      en: ['Near streets, put your phone and earbuds away: eyes up, phone down.', 'Cross at the corner or crosswalk, when the walk signal is on.', 'The hand means stop and wait.', 'Even on the walk signal, look left, right and left again, and make sure drivers see you.', 'Keep looking while you cross.', 'When it starts getting dark, call your grown-up.', 'After dark, walk with a grown-up and wear lights so drivers can see you.'],
      es: ['Cerca de la calle, guarda el teléfono y los audífonos: ojos arriba, teléfono abajo.', 'Cruza en la esquina o en el cruce peatonal, cuando esté la señal de cruzar.', 'La mano quiere decir: alto, espera.', 'Aunque esté la señal de cruzar, mira a la izquierda, a la derecha y otra vez a la izquierda, y asegúrate de que los conductores te vean.', 'Sigue mirando mientras cruzas.', 'Cuando empiece a oscurecer, llama a tu adulto.', 'De noche, camina con un adulto y lleva luces para que los conductores te vean.'],
    },
  };

  BOOK_STORIES['street-safety--eyes-up'] = {
    topic: 'street-safety',
    title: { en: 'Eyes Up, Phone Down', es: 'Ojos arriba, teléfono abajo' },
    blurb: { en: 'A new story: a first walk to the library without a grown-up, a phone that grabs all of Jamie’s attention, and a sky that gets dark too soon.', es: 'Un cuento nuevo: la primera caminata a la biblioteca sin un adulto, un teléfono que se lleva toda la atención de Jamie y un cielo que oscurece demasiado pronto.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
