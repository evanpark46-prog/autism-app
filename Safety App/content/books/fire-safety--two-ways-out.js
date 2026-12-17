/* ==========================================================================
   Hero Stories: "Two Ways Out" — an ORIGINAL picture book for the
   Fire Safety lesson (not the Hero Movie story).
   The 4th–6th grade story (band 2) of the lesson's three original stories.

   Jamie tells Alex about a toaster fire at Jamie's house: everyone got out
   because the smoke alarm went off and the family had a plan. Alex asks
   Dad, and they make one: test the smoke alarm, draw a map with two ways
   out of every room, pick a meeting spot (the mailbox). In a night drill
   Alex feels the door with the back of a hand, crawls low under pretend
   smoke, remembers Mr. Floppy but keeps going (get out, stay out), and the
   family meets at the mailbox in under two minutes.

   Safety guidance (NFPA home escape planning, U.S. Fire Administration,
   American Red Cross): test smoke alarms every month; know two ways out of
   every room; pick an outside meeting place; practice twice a year, also at
   night; feel the door with the back of your hand and use your second way
   out if it is hot; get low and go under smoke; close doors behind you;
   get out, stay out, never go back for things or pets (tell firefighters);
   call 911 from outside. Aim to be out in two minutes.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/fire-safety--two-ways-out/, painted from the Hero Movie world by
   videos/books/fire-two-ways-out (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) holds up a hand-drawn map of the house with green arrows. Mom and Dad (bunnies) stand behind, smiling, in front of the house.',
      alt: { en: 'Alex holds up a map of the house. Mom and Dad smile.', es: 'Alex muestra un mapa de la casa. Mamá y papá sonríen.' } },
    jamie: { file: '01-jamie.webp',
      shows: 'On the sidewalk after school, Jamie (Alex’s friend) talks with open hands. Alex listens closely.',
      alt: { en: 'Jamie tells Alex about the fire.', es: 'Jamie le cuenta a Alex sobre el incendio.' } },
    ask: { file: '02-ask.webp',
      shows: 'At home in the kitchen, Alex asks Dad (tall grey-lilac bunny, green striped polo) a question. Dad listens.',
      alt: { en: 'Alex asks Dad about a fire plan.', es: 'Alex le pregunta a papá sobre un plan para incendios.' } },
    test: { file: '03-test.webp',
      shows: 'Dad reaches up and presses the test button on the smoke alarm. Sound lines: BEEP. Alex covers one ear and holds a calendar.',
      alt: { en: 'Dad presses the test button on the smoke alarm.', es: 'Papá aprieta el botón de prueba de la alarma de humo.' } },
    map: { file: '04-map.webp',
      shows: 'Close on the map Alex draws with a green crayon: the rooms of the house with green arrows for the ways out, and a star outside at the red mailbox.',
      alt: { en: 'Alex’s map shows two ways out of every room and a star at the mailbox.', es: 'El mapa de Alex muestra dos salidas de cada cuarto y una estrella en el buzón.' } },
    spot: { file: '05-spot.webp',
      shows: 'Outside in front of the house, Alex, Mom and Dad stand by the mailbox. Alex points to it.',
      alt: { en: 'The family picks the mailbox as the meeting spot.', es: 'La familia escoge el buzón como lugar de encuentro.' } },
    door: { file: '06-door.webp',
      shows: 'Night. Alex stands by the bedroom door and touches it with the back of one hand before opening it.',
      alt: { en: 'At night, Alex feels the bedroom door with the back of a hand.', es: 'En la noche, Alex toca la puerta del cuarto con el dorso de la mano.' } },
    crawl: { file: '07-crawl.webp',
      shows: 'Alex crawls low across the living room under a layer of grey pretend smoke near the ceiling.',
      alt: { en: 'Alex crawls low under the pretend smoke.', es: 'Alex gatea por debajo del humo de mentiritas.' } },
    floppy: { file: '08-floppy.webp',
      shows: 'Still crawling, Alex looks back over a shoulder. A thought bubble shows Mr. Floppy, the toy bunny, on the bed.',
      alt: { en: 'Alex thinks of Mr. Floppy, the toy bunny, but keeps going.', es: 'Alex piensa en el Señor Orejitas, el conejo de peluche, pero sigue adelante.' } },
    meet: { file: '09-meet.webp',
      shows: 'Night, in front of the house. Alex reaches the mailbox. Mom holds up a phone showing a timer. Dad comes out the door.',
      alt: { en: 'Alex reaches the mailbox. Mom checks the timer.', es: 'Alex llega al buzón. Mamá mira el cronómetro.' } },
    back: { file: '10-back.webp',
      shows: 'At the mailbox, Mom kneels and talks to Alex seriously but kindly. Dad stands beside them.',
      alt: { en: 'Mom tells Alex to never go back inside.', es: 'Mamá le dice a Alex que nunca regrese adentro.' } },
    fridge: { file: '11-fridge.webp',
      shows: 'Morning in the kitchen. Alex hangs the escape map on the fridge. Mr. Floppy sits on the counter.',
      alt: { en: 'Alex puts the map on the fridge. Mr. Floppy is safe on the counter.', es: 'Alex pega el mapa en el refri. El Señor Orejitas está en la barra.' } },
  };

  /* ---------------- 4th–6th grade ---------------- */
  const L3 = {
    pages: [
      { id: 'jamie', pic: 'jamie',
        en: ['“We had a fire at my house last week,” Jamie told Alex after school.', '“The toaster caught fire in the middle of the night. The smoke alarm woke us up.”', '“We all got out. My mom says it’s because we had a plan.”'],
        es: ['“La semana pasada hubo un incendio en mi casa”, le contó Jamie a Alex después de la escuela.', '“La tostadora se prendió a medianoche. La alarma de humo nos despertó.”', '“Todos salimos. Mi mamá dice que fue porque teníamos un plan.”'] },
      { id: 'ask', pic: 'ask',
        en: ['That night, Alex couldn’t stop thinking about it.', '“Dad, do we have a fire plan?”', 'Dad was quiet for a second. “Not a real one. Let’s make one tonight.”'],
        es: ['Esa noche, Alex no dejaba de pensar en eso.', '“Papá, ¿tenemos un plan para incendios?”', 'Papá se quedó callado un segundo. “No uno de verdad. Vamos a hacer uno esta noche.”'] },
      { id: 'test', pic: 'test',
        en: ['First they tested the smoke alarm. Dad pressed the button. BEEP!', '“If it doesn’t beep, it needs a new battery,” Dad said.', 'Alex wrote “Test alarm” on the first day of every month on the calendar.'],
        es: ['Primero probaron la alarma de humo. Papá apretó el botón. ¡BIIIP!', '“Si no suena, necesita una pila nueva”, dijo papá.', 'Alex escribió “Probar la alarma” en el primer día de cada mes del calendario.'] },
      { id: 'map', pic: 'map',
        en: ['Next, Alex drew a map of the house.', 'Every room needed two ways out, like a door and a window.', 'Alex drew green arrows for each way out.'],
        es: ['Después, Alex dibujó un mapa de la casa.', 'Cada cuarto necesitaba dos salidas, como una puerta y una ventana.', 'Alex dibujó flechas verdes para cada salida.'] },
      { id: 'spot', pic: 'spot',
        en: ['Then they walked outside to choose a meeting spot.', '“Somewhere that stays in the same place,” Mom said. “And far enough from the house.”', '“The mailbox!” said Alex. Alex drew a star on the map.'],
        es: ['Luego salieron para escoger un lugar de encuentro.', '“Algo que siempre esté en el mismo lugar”, dijo mamá. “Y bastante lejos de la casa.”', '“¡El buzón!”, dijo Alex. Alex dibujó una estrella en el mapa.'] },
      { id: 'door', pic: 'door',
        en: ['A week later, the smoke alarm went off at bedtime. It was a practice drill!', 'Alex didn’t open the bedroom door right away. Alex touched it with the back of one hand.', 'It felt cool. If it had been hot, Alex would have used the window, the second way out.'],
        es: ['Una semana después, la alarma de humo sonó a la hora de dormir. ¡Era un simulacro!', 'Alex no abrió la puerta del cuarto enseguida. La tocó con el dorso de la mano.', 'Estaba fría. Si hubiera estado caliente, Alex habría usado la ventana, la segunda salida.'] },
      { id: 'crawl', pic: 'crawl',
        en: ['Dad had hung grey paper streamers near the ceiling as pretend smoke.', 'Smoke rises, so the cleanest air is down low.', 'Alex got low and crawled toward the front door, closing the bedroom door behind.'],
        es: ['Papá había colgado tiras de papel gris cerca del techo como humo de mentiritas.', 'El humo sube, así que el aire más limpio está abajo.', 'Alex se agachó y gateó hacia la puerta de la entrada, después de cerrar la puerta del cuarto.'] },
      { id: 'floppy', pic: 'floppy',
        en: ['Halfway down the hall, Alex stopped. Mr. Floppy was still on the bed!', 'Alex wanted to go back. But then Alex remembered the rule.', 'Get out, and stay out. Alex kept crawling.'],
        es: ['A mitad del pasillo, Alex se detuvo. ¡El Señor Orejitas seguía en la cama!', 'Alex quería regresar. Pero entonces Alex recordó la regla.', 'Sal y quédate afuera. Alex siguió gateando.'] },
      { id: 'meet', pic: 'meet',
        en: ['Alex ran to the mailbox. Mom was already there with the timer.', '“One minute and fifty seconds,” Mom said. “Under two minutes!”', '“Who calls 911?” Dad asked. “Whoever gets out first,” said Alex, “from outside.”'],
        es: ['Alex corrió al buzón. Mamá ya estaba ahí con el cronómetro.', '“Un minuto y cincuenta segundos”, dijo mamá. “¡Menos de dos minutos!”', '“¿Quién llama al 911?”, preguntó papá. “El primero que salga”, dijo Alex, “desde afuera.”'] },
      { id: 'back', pic: 'back',
        en: ['“I almost went back for Mr. Floppy,” Alex admitted.', 'Mom knelt down. “In a real fire, never go back inside. Not for toys, and not even for pets.”', '“Tell the firefighters. They have the gear to go in. You don’t.”'],
        es: ['“Casi regreso por el Señor Orejitas”, admitió Alex.', 'Mamá se arrodilló. “En un incendio de verdad, nunca regreses adentro. Ni por los juguetes, ni siquiera por las mascotas.”', '“Avísales a los bomberos. Ellos tienen el equipo para entrar. Tú no.”'] },
      { id: 'fridge', pic: 'fridge',
        en: ['The next morning, Alex hung the map on the fridge.', '“We’ll practice again in six months,” said Dad.', 'At school, Alex told Jamie, “Now we have a plan, too.”'],
        es: ['A la mañana siguiente, Alex pegó el mapa en el refri.', '“Vamos a practicar otra vez en seis meses”, dijo papá.', 'En la escuela, Alex le dijo a Jamie: “Ahora nosotros también tenemos un plan.”'] },
    ],
    questions: [
      { kind: 'cause', after: 'jamie', look: 'jamie',
        q: { en: 'Why did Jamie’s family get out safely?', es: '¿Por qué la familia de Jamie salió a salvo?' },
        choices: [
          { ok: true, icon: '🚨', en: 'The smoke alarm woke them, and they had a plan', es: 'La alarma de humo los despertó y tenían un plan' },
          { icon: '🍞', en: 'The toaster turned itself off', es: 'La tostadora se apagó sola' },
          { icon: '🍀', en: 'They were lucky', es: 'Tuvieron suerte' },
        ],
        hint: { en: 'Good try! Look at what Jamie said.', es: '¡Buen intento! Mira lo que dijo Jamie.' },
        why: { en: 'Yes! A working smoke alarm and a plan they practiced got them out.', es: '¡Sí! Una alarma que funcionaba y un plan que habían practicado los ayudaron a salir.' } },
      { kind: 'recall', after: 'map', look: 'map',
        q: { en: 'How many ways out does every room need?', es: '¿Cuántas salidas necesita cada cuarto?' },
        choices: [
          { ok: true, icon: '✌️', en: 'Two', es: 'Dos' },
          { icon: '☝️', en: 'One', es: 'Una' },
          { icon: '🚫', en: 'None', es: 'Ninguna' },
        ],
        hint: { en: 'Good try! Look at Alex’s map.', es: '¡Buen intento! Mira el mapa de Alex.' },
        why: { en: 'Yes! If one way is blocked by fire or smoke, you use the other.', es: '¡Sí! Si el fuego o el humo bloquean una salida, usas la otra.' } },
      { kind: 'infer', after: 'door', look: 'door',
        q: { en: 'Why did Alex touch the door before opening it?', es: '¿Por qué Alex tocó la puerta antes de abrirla?' },
        choices: [
          { ok: true, icon: '✋', en: 'A hot door means fire on the other side', es: 'Una puerta caliente quiere decir que hay fuego del otro lado' },
          { icon: '🧹', en: 'To check if it was dirty', es: 'Para ver si estaba sucia' },
          { icon: '🔒', en: 'To see if it was locked', es: 'Para ver si tenía llave' },
        ],
        hint: { en: 'Good try! Look at what Alex would do if it was hot.', es: '¡Buen intento! Mira qué haría Alex si estaba caliente.' },
        why: { en: 'Yes! If the door is hot, keep it closed and use your second way out.', es: '¡Sí! Si la puerta está caliente, déjala cerrada y usa tu segunda salida.' } },
      { kind: 'predict', after: 'floppy', reveal: 'meet',
        q: { en: 'Mr. Floppy is still on the bed. What do you think Alex will do?', es: 'El Señor Orejitas sigue en la cama. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🚪', en: 'Keep going and get out', es: 'Seguir adelante y salir' },
          { icon: '🧸', en: 'Go back for Mr. Floppy', es: 'Regresar por el Señor Orejitas' },
          { icon: '🛏️', en: 'Hide under the bed', es: 'Esconderse debajo de la cama' },
        ],
        clueWhy: { en: 'Good thinking! Alex remembered: get out, stay out.', es: '¡Bien pensado! Alex recordó: sal y quédate afuera.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'theme', after: 'back', look: 'back',
        q: { en: 'What is the most important rule Mom shares?', es: '¿Cuál es la regla más importante que comparte mamá?' },
        choices: [
          { ok: true, icon: '🚫', en: 'Never go back inside. Tell the firefighters.', es: 'Nunca regreses adentro. Avísales a los bomberos.' },
          { icon: '🧸', en: 'Always save your toys first', es: 'Siempre salva primero tus juguetes' },
          { icon: '🐶', en: 'Go back in for pets', es: 'Regresa adentro por las mascotas' },
        ],
        hint: { en: 'Good try! Look at what Mom said.', es: '¡Buen intento! Mira lo que dijo mamá.' },
        why: { en: 'Yes! Things can be replaced. You can’t. Firefighters have gear to go in.', es: '¡Sí! Las cosas se pueden reponer. Tú no. Los bomberos tienen equipo para entrar.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'test',
        q: { en: 'What did Alex and Dad do first to make the plan?', es: '¿Qué fue lo primero que hicieron Alex y papá para el plan?' },
        choices: [
          { ok: true, icon: '🚨', en: 'Tested the smoke alarm', es: 'Probaron la alarma de humo' },
          { icon: '⏱️', en: 'Timed the drill', es: 'Midieron el tiempo del simulacro' },
          { icon: '🧲', en: 'Hung the map on the fridge', es: 'Pegaron el mapa en el refri' },
        ],
        hint: { en: 'Good try! Look at page {page:test}.', es: '¡Buen intento! Mira la página {page:test}.' },
        why: { en: 'Yes! First the alarm, then the map, then the meeting spot.', es: '¡Sí! Primero la alarma, después el mapa y luego el lugar de encuentro.' } },
      { kind: 'recall', look: 'crawl',
        q: { en: 'Why did Alex crawl low?', es: '¿Por qué Alex gateó?' },
        choices: [
          { ok: true, icon: '💨', en: 'Smoke rises, so the cleanest air is down low', es: 'El humo sube, así que el aire más limpio está abajo' },
          { icon: '🔍', en: 'To look for Mr. Floppy', es: 'Para buscar al Señor Orejitas' },
          { icon: '😴', en: 'Alex was tired', es: 'Alex tenía sueño' },
        ],
        hint: { en: 'Good try! Look at page {page:crawl}.', es: '¡Buen intento! Mira la página {page:crawl}.' },
        why: { en: 'Yes! Get low and go: the air near the floor is cleaner.', es: '¡Sí! Agáchate y sal: el aire cerca del piso está más limpio.' } },
    ],
    learned: {
      en: ['Test smoke alarms every month. No beep means a new battery.', 'Know two ways out of every room.', 'Pick a meeting spot outside that stays in one place.', 'Feel the door with the back of your hand. If it’s hot, use your second way out.', 'Get low and go under smoke, and close doors behind you.', 'Get out and stay out. Never go back in for toys or pets. Tell the firefighters.', 'Call 911 from outside.', 'Practice your plan twice a year, even at night.'],
      es: ['Prueba las alarmas de humo cada mes. Si no suenan, necesitan una pila nueva.', 'Debes saber dos salidas de cada cuarto.', 'Escoge un lugar de encuentro afuera que siempre esté en el mismo lugar.', 'Toca la puerta con el dorso de la mano. Si está caliente, usa tu segunda salida.', 'Agáchate y sal por debajo del humo, y cierra las puertas detrás de ti.', 'Sal y quédate afuera. Nunca regreses por juguetes ni mascotas. Avísales a los bomberos.', 'Llama al 911 desde afuera.', 'Practica tu plan dos veces al año, también de noche.'],
    },
  };

  BOOK_STORIES['fire-safety--two-ways-out'] = {
    topic: 'fire-safety',
    title: { en: 'Two Ways Out', es: 'Dos salidas' },
    blurb: { en: 'A new story: a friend’s fire, a family escape map, and a night drill.', es: 'Un cuento nuevo: el incendio en casa de Jamie, un mapa para escapar y un simulacro de noche.' },
    scenes: S, cover: 'cover', band: 2, levels: [L3],
  };
})();
