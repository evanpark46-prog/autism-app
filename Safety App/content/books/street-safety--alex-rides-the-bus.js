/* ==========================================================================
   Hero Stories: "Alex Rides the Bus" — an ORIGINAL picture book for the
   Crossing the Street Safely lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Alex starts riding the school bus. At the stop, Alex waits three giant
   steps back from the curb, then waits for the bus to stop and the door to
   open, and holds the handrail. After school, Alex's drawing blows under the
   bus. Alex does not go after it, and tells the driver, Ms. Pip, instead.
   To cross to Dad, Alex walks ten giant steps ahead of the bus, waits for
   Ms. Pip's wave, and looks left, right and left again. The next morning
   Ms. Pip gives the drawing back.

   Safety guidance (NHTSA "School Bus Safety"; National Association for
   Pupil Transportation; Safe Kids Worldwide): stand at least three giant
   steps (6 feet) back from the curb; wait until the bus stops, the door
   opens and the driver says it's OK; use the handrail; the "danger zone" is
   10 feet around the bus, where the driver can't see you; never pick up
   something dropped near the bus, tell the driver; when crossing, walk ten
   giant steps ahead of the bus, make eye contact with the driver, wait for
   the signal, then look left, right and left again.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/street-safety--alex-rides-the-bus/, painted from the Hero Movie
   world by videos/books/street-bus.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. A yellow school bus is stopped with its red lights flashing, a red STOP sign out on its side and the door open. Alex (lavender-white bunny, yellow hoodie) waves next to the door. The driver, Ms. Pip (a green parrot in a blue uniform and cap), waves from the front window.',
      alt: { en: 'Alex waves next to the school bus.', es: 'Alex saluda junto al autobús escolar.' } },
    walk: { file: '01-walk.webp',
      shows: 'Dad (tall bunny in a straw hat) and Alex walk along the sidewalk toward a blue BUS sign.',
      alt: { en: 'Alex and Dad walk to the bus stop.', es: 'Alex y papá caminan a la parada del autobús.' } },
    wait: { file: '02-wait.webp',
      shows: 'At the bus stop, Alex stands back on the sidewalk. Three white footprints on the ground show three giant steps between Alex and the curb. Dad and Jamie (a deer in a teal hoodie) wait too.',
      alt: { en: 'Alex waits three giant steps back from the curb.', es: 'Alex espera a tres pasos de gigante de la orilla.' } },
    arrive: { file: '03-arrive.webp',
      shows: 'The school bus pulls up with red lights flashing and the STOP sign out. Alex and Jamie stand still on the sidewalk.',
      alt: { en: 'The bus stops. Alex and Jamie wait.', es: 'El autobús se detiene. Alex y Jamie esperan.' } },
    board: { file: '04-board.webp',
      shows: 'The bus door is open. Alex climbs on, holding the handrail. Ms. Pip smiles from the front window.',
      alt: { en: 'Alex holds the handrail and gets on.', es: 'Alex se agarra del pasamanos y sube.' } },
    window: { file: '05-window.webp',
      shows: 'Close-up of the bus side. Alex laughs and waves from a window. Jamie smiles from the next window.',
      alt: { en: 'Alex and Jamie ride the bus.', es: 'Alex y Jamie van en el autobús.' } },
    off: { file: '06-off.webp',
      shows: 'After school, Alex steps off the bus holding a crayon drawing of a sun and a house.',
      alt: { en: 'Alex gets off the bus with a drawing.', es: 'Alex baja del autobús con un dibujo.' } },
    drop: { file: '07-drop.webp',
      shows: 'A puff of wind blows the drawing out of Alex’s hand. It lands on the road, under the edge of the bus near a big wheel. Alex looks at it, surprised.',
      alt: { en: 'The drawing blows under the bus.', es: 'El viento lleva el dibujo debajo del autobús.' } },
    tell: { file: '08-tell.webp',
      shows: 'Alex stays on the sidewalk and talks to Ms. Pip, who has stepped down from the bus and holds up a hand: stay there. The drawing lies near the wheel.',
      alt: { en: 'Alex tells Ms. Pip about the drawing.', es: 'Alex le cuenta a la señora Pip lo del dibujo.' } },
    front: { file: '09-front.webp',
      shows: 'Ten white footprints along the sidewalk show ten giant steps between the front of the bus and Alex. Alex stands and looks at the bus. Ms. Pip waves from the windshield.',
      alt: { en: 'Alex walks ten giant steps ahead of the bus.', es: 'Alex camina diez pasos de gigante delante del autobús.' } },
    cross: { file: '10-cross.webp',
      shows: 'Alex walks across the road well in front of the stopped bus, looking left down the street.',
      alt: { en: 'Alex looks left and crosses in front of the bus.', es: 'Alex mira a la izquierda y cruza delante del autobús.' } },
    thanks: { file: '11-thanks.webp',
      shows: 'The next morning, Ms. Pip stands by the open bus door and hands the drawing back to Alex, who laughs.',
      alt: { en: 'Ms. Pip gives the drawing back.', es: 'La señora Pip le devuelve el dibujo.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'walk', pic: 'walk',
        en: ['Today was Alex’s first day riding the school bus.', 'Dad and Alex walked to the bus stop together.', 'Alex’s tummy felt fluttery, but Alex knew the bus rules.'],
        es: ['Hoy era el primer día de Alex en el autobús escolar.', 'Papá acompañó a Alex a la parada.', 'Alex sentía cosquillas en la panza, pero se sabía las reglas del autobús.'] },
      { id: 'wait', pic: 'wait',
        en: ['At the stop, Alex counted three giant steps back from the curb.', '“This is where I wait,” Alex said.', 'Jamie came and waited there too.'],
        es: ['En la parada, Alex contó tres pasos de gigante hacia atrás desde la orilla.', '“Aquí espero”, dijo Alex.', 'Jamie llegó y también esperó ahí.'] },
      { id: 'arrive', pic: 'arrive',
        en: ['Here came the big yellow bus! Red lights flashed. The STOP sign swung out.', 'Alex wanted to run to the door.', 'But Alex waited until the bus stopped all the way and the door opened.'],
        es: ['¡Ahí venía el gran autobús amarillo! Las luces rojas parpadeaban. El letrero de ALTO se abrió.', 'Alex quería correr a la puerta.', 'Pero Alex esperó a que el autobús se detuviera por completo y se abriera la puerta.'] },
      { id: 'board', pic: 'board',
        en: ['“Good morning! I’m Ms. Pip, your driver,” said the bus driver.', 'Alex held the handrail and climbed the big steps.', 'One, two, three!'],
        es: ['“¡Buenos días! Soy la señora Pip, la conductora”, dijo ella.', 'Alex se agarró del pasamanos y subió los escalones grandes.', '¡Uno, dos, tres!'] },
      { id: 'window', pic: 'window',
        en: ['Alex sat down next to Jamie.', 'They stayed in their seats, facing forward.', 'Alex waved out the window. This was fun!'],
        es: ['Alex se sentó junto a Jamie.', 'Se quedaron en sus asientos, mirando hacia adelante.', 'Alex saludó por la ventana. ¡Qué divertido!'] },
      { id: 'off', pic: 'off',
        en: ['After school, the bus stopped at Alex’s stop again.', 'Alex held the handrail and stepped down.', 'Alex had a new drawing to show Dad.'],
        es: ['Después de la escuela, el autobús paró otra vez en la parada de Alex.', 'Alex se agarró del pasamanos y bajó.', 'Alex tenía un dibujo nuevo para enseñarle a papá.'] },
      { id: 'drop', pic: 'drop',
        en: ['Whoosh! The wind blew the drawing out of Alex’s hand.', 'It landed under the bus, by the big wheel.', 'Alex wanted to grab it.'],
        es: ['¡Fuuu! El viento le quitó el dibujo de la mano a Alex.', 'Cayó debajo del autobús, junto a la llanta grande.', 'Alex quería agarrarlo.'] },
      { id: 'tell', pic: 'tell',
        en: ['But Alex remembered: never go near the bus to pick something up. The driver might not see you.', '“Ms. Pip! My drawing went under the bus!”', '“Thank you for telling me,” said Ms. Pip. “Stay right there. I’ll get it later.”'],
        es: ['Pero Alex recordó: nunca te acerques al autobús para recoger algo. Es posible que la conductora no te vea.', '“¡Señora Pip! ¡Mi dibujo quedó debajo del autobús!”', '“Gracias por avisarme”, dijo la señora Pip. “Quédate ahí. Luego lo saco.”'] },
      { id: 'front', pic: 'front',
        en: ['Dad was waiting across the street.', 'Alex walked ten giant steps ahead of the bus, to where Ms. Pip could see.', 'Alex looked at Ms. Pip. Ms. Pip waved: OK, go!'],
        es: ['Papá esperaba al otro lado de la calle.', 'Alex caminó diez pasos de gigante delante del autobús, hasta donde se veía bien desde el asiento de la señora Pip.', 'Alex miró a la señora Pip. Ella saludó con la mano: ¡adelante!'] },
      { id: 'cross', pic: 'cross',
        en: ['Alex looked left, right, and left again.', 'No cars were moving. Alex walked across to Dad.', '“You did every bus rule!” said Dad.'],
        es: ['Alex miró a la izquierda, a la derecha y otra vez a la izquierda.', 'Ningún carro se movía. Alex cruzó hasta donde estaba papá.', '“¡Seguiste todas las reglas del autobús!”, dijo papá.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['The next morning, Ms. Pip had a surprise.', '“I found your drawing after my route,” she said.', '“Thank you, Ms. Pip!” said Alex, and smiled the whole way to school.'],
        es: ['A la mañana siguiente, la señora Pip tenía una sorpresa.', '“Encontré tu dibujo después de mi recorrido”, dijo.', '“¡Gracias, señora Pip!”, dijo Alex, y sonrió todo el camino a la escuela.'] },
    ],
    questions: [
      { kind: 'recall', after: 'wait', look: 'wait',
        q: { en: 'How far back from the curb did Alex wait?', es: '¿A qué distancia de la orilla esperó Alex?' },
        choices: [
          { ok: true, icon: '👣', en: 'Three giant steps', es: 'Tres pasos de gigante' },
          { icon: '🦶', en: 'Right on the edge', es: 'Justo en la orilla' },
          { icon: '🏠', en: 'Back at home', es: 'En su casa' },
        ],
        hint: { en: 'Good try! Look at the footprints on page {page:wait}.', es: '¡Buen intento! Mira las huellas en la página {page:wait}.' },
        why: { en: 'Yes! Three giant steps back keeps you away from the bus as it pulls in.', es: '¡Sí! Tres pasos de gigante te mantienen lejos del autobús cuando llega.' } },
      { kind: 'cause', after: 'arrive', look: 'arrive',
        q: { en: 'Why did Alex wait before going to the door?', es: '¿Por qué esperó Alex antes de ir a la puerta?' },
        choices: [
          { ok: true, icon: '🚌', en: 'To wait until the bus stopped and the door opened', es: 'Para esperar a que el autobús se detuviera y se abriera la puerta' },
          { icon: '🎒', en: 'To find a lost shoe', es: 'Para buscar un zapato perdido' },
          { icon: '🐦', en: 'To watch a bird', es: 'Para ver un pájaro' },
        ],
        hint: { en: 'Good try! Look at page {page:arrive}.', es: '¡Buen intento! Mira la página {page:arrive}.' },
        why: { en: 'Yes! A moving bus is dangerous. Wait until it stops and the door opens.', es: '¡Sí! Un autobús en movimiento es peligroso. Espera a que se detenga y abra la puerta.' } },
      { kind: 'feeling', after: 'drop', look: 'drop',
        q: { en: 'How did Alex feel when the drawing blew away?', es: '¿Qué sintió Alex cuando el viento se llevó el dibujo?' },
        choices: [
          { ok: true, icon: '😮', en: 'Surprised and worried', es: 'Sorpresa y preocupación' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { icon: '😡', en: 'Angry at Jamie', es: 'Enojo con Jamie' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! It’s OK to feel worried. Even then, stay away from the bus and tell the driver.', es: '¡Sí! Está bien sentir preocupación. Aun así, aléjate del autobús y avísale a quien maneja.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '👀', en: 'Alex’s eyes are wide and a hand is out', es: 'Alex tiene los ojos muy abiertos y la mano estirada' },
            { icon: '😂', en: 'Alex is laughing', es: 'Alex se está riendo' },
            { icon: '😴', en: 'Alex’s eyes are closed', es: 'Alex tiene los ojos cerrados' },
          ],
          hint: { en: 'Look at page {page:drop}.', es: 'Mira la página {page:drop}.' },
          why: { en: 'Yes! Wide eyes and a reaching hand are clues.', es: '¡Sí! Los ojos abiertos y la mano estirada son pistas.' } } },
      { kind: 'predict', after: 'drop', reveal: 'tell',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🗣️', en: 'Tell the bus driver', es: 'Avisarle a la conductora' },
          { icon: '🏃', en: 'Crawl under the bus to get it', es: 'Meterse debajo del autobús para sacarlo' },
          { icon: '😭', en: 'Cry and run home', es: 'Llorar y correr a casa' },
        ],
        clueWhy: { en: 'Good thinking! Alex knows the bus rules, and Ms. Pip is right there.', es: '¡Bien pensado! Alex se sabe las reglas del autobús, y la señora Pip está ahí.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'front', look: 'front',
        q: { en: 'Why did Alex walk ten giant steps ahead of the bus before crossing?', es: '¿Por qué caminó Alex diez pasos de gigante delante del autobús antes de cruzar?' },
        choices: [
          { ok: true, icon: '👀', en: 'So Ms. Pip could see Alex', es: 'Para que la señora Pip pudiera ver a Alex' },
          { icon: '🏃', en: 'To get some exercise', es: 'Para hacer ejercicio' },
          { icon: '🌸', en: 'To look at flowers', es: 'Para ver unas flores' },
        ],
        hint: { en: 'Good try! Look at page {page:front}.', es: '¡Buen intento! Mira la página {page:front}.' },
        why: { en: 'Yes! Right next to the bus, the driver can’t see you. Ten giant steps ahead, the driver can.', es: '¡Sí! Muy cerca del autobús, quien maneja no te ve. A diez pasos de gigante, sí.' } },
      { kind: 'vocab', after: 'front', look: 'front',
        q: { en: 'Ms. Pip waved to Alex. What did the wave mean?', es: 'La señora Pip saludó a Alex con la mano. ¿Qué quería decir?' },
        choices: [
          { ok: true, icon: '👋', en: '“I see you. It’s OK to cross now.”', es: '“Te veo. Ya puedes cruzar.”' },
          { icon: '🛑', en: '“Go back on the bus.”', es: '“Vuelve a subir al autobús.”' },
          { icon: '👋', en: '“Goodbye forever.”', es: '“Adiós para siempre.”' },
        ],
        hint: { en: 'Good try! Look at what Ms. Pip’s wave said on page {page:front}.', es: '¡Buen intento! Mira lo que quería decir el saludo en la página {page:front}.' },
        why: { en: 'Yes! Wait for the driver’s signal before you cross.', es: '¡Sí! Espera la señal de quien maneja antes de cruzar.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'cross',
        q: { en: 'After Ms. Pip waved, what did Alex do next?', es: 'Después de que la señora Pip saludó, ¿qué hizo Alex?' },
        choices: [
          { ok: true, icon: '👀', en: 'Looked left, right, and left again, then crossed', es: 'Miró a la izquierda, a la derecha y otra vez a la izquierda, y cruzó' },
          { icon: '🏃', en: 'Ran across without looking', es: 'Cruzó corriendo sin mirar' },
          { icon: '🚌', en: 'Went back for the drawing', es: 'Regresó por el dibujo' },
        ],
        hint: { en: 'Good try! Look at page {page:cross}.', es: '¡Buen intento! Mira la página {page:cross}.' },
        why: { en: 'Yes! Even with the bus stopped, always look for cars yourself.', es: '¡Sí! Aunque el autobús esté parado, siempre fíjate en los carros.' } },
      { kind: 'theme', look: 'thanks',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🚌', en: 'Follow the bus rules, and tell the driver if something goes wrong', es: 'Sigue las reglas del autobús y avísale a quien maneja si algo sale mal' },
          { icon: '🖍️', en: 'Never make drawings', es: 'Nunca hagas dibujos' },
          { icon: '💨', en: 'Wind is scary', es: 'El viento da miedo' },
        ],
        hint: { en: 'Good try! Think about what Alex did each time.', es: '¡Buen intento! Piensa en lo que hizo Alex cada vez.' },
        why: { en: 'Yes! The bus rules keep you safe, and the driver is there to help.', es: '¡Sí! Las reglas del autobús te cuidan, y quien maneja está para ayudarte.' } },
    ],
    learned: {
      en: ['Wait three giant steps back from the curb.', 'Wait until the bus stops all the way and the door opens.', 'Hold the handrail on the steps.', 'If you drop something near the bus, don’t go get it. Tell the driver.', 'To cross, walk ten giant steps ahead of the bus, so the driver can see you.', 'Wait for the driver’s signal, then look left, right, and left again.'],
      es: ['Espera a tres pasos de gigante de la orilla.', 'Espera a que el autobús se detenga por completo y se abra la puerta.', 'Agárrate del pasamanos en los escalones.', 'Si se te cae algo cerca del autobús, no vayas por ello. Avísale a quien maneja.', 'Para cruzar, camina diez pasos de gigante delante del autobús, para que quien maneja te vea.', 'Espera la señal de quien maneja y luego mira a la izquierda, a la derecha y otra vez a la izquierda.'],
    },
  };

  BOOK_STORIES['street-safety--alex-rides-the-bus'] = {
    topic: 'street-safety',
    title: { en: 'Alex Rides the Bus', es: 'Alex va en el autobús' },
    blurb: { en: 'A new story: the first bus ride, a drawing that blows under the bus, and ten giant steps.', es: 'Un cuento nuevo: el primer viaje en autobús, un dibujo que vuela debajo del autobús y diez pasos de gigante.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
