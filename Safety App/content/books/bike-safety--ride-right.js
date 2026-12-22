/* ==========================================================================
   Hero Stories: "Ride Right" — an ORIGINAL picture book for the Bike
   Safety lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Alex, Jamie and Leo get permission to ride to the library on quiet
   streets with a bike lane, home by 5:00. Before leaving, Alex notices
   Leo's chin strap is unbuckled ("a helmet only works when it's
   buckled"). They ride single file on the right, with traffic. Leo wants
   to ride on the other side of the street as a shortcut; Alex explains
   why riding against traffic is dangerous. Alex rides a door's length
   away from parked cars — and a car door swings open ahead; there is
   room, Alex slows, gives the stop signal and calls "Stopping!". Full stop
   at the stop sign; right-turn hand signal into the library. They lock
   the bikes. Inside, time flies: at 4:35 the sun is getting low. Alex:
   "We said home by five. Let's go now, while it's light," texts Dad,
   and turns on the front white light and back red light. Home at 4:55.

   Guidance (NHTSA "Bicycle Safety" / "Kids and Bikes"; League of American
   Bicyclists; Safe Kids Worldwide): helmet buckled and snug; ride with
   traffic, on the right, single file; stay a door's length from parked
   cars; full stops at stop signs; hand signals (left arm out = left,
   right arm out = right, left arm down = stop); be seen: white front
   light, red rear light, avoid riding at dusk/dark; have a plan and check
   in with your grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/bike-safety--ride-right/, painted from the Hero Movie world by
   videos/books/bike-ride.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On a quiet street, Alex (lavender-white bunny, yellow hoodie, red helmet) rides a blue bike in front, smiling. Jamie (a deer in a teal hoodie) and Leo (a puppy in a red shirt) ride behind in a line, all wearing helmets.',
      alt: { en: 'Alex, Jamie and Leo ride in a line.', es: 'Alex, Jamie y Leo andan en fila.' } },
    plan: { file: '01-plan.webp',
      shows: 'On the sidewalk by the house, Dad (tall bunny in a straw hat and green vest) talks with an open hand. Alex, Jamie and Leo stand by their bikes and listen.',
      alt: { en: 'Dad and the riders agree on the plan.', es: 'Papá y los ciclistas se ponen de acuerdo en el plan.' } },
    strap: { file: '02-strap.webp',
      shows: 'Alex points to Leo’s helmet. Leo’s chin strap hangs loose. Leo looks surprised.',
      alt: { en: 'Leo’s chin strap is not buckled.', es: 'La correa del casco de Leo no está abrochada.' } },
    line: { file: '03-line.webp',
      shows: 'Alex, Jamie and Leo ride in a single line on the right side of the street, all going the same way.',
      alt: { en: 'They ride single file, with traffic.', es: 'Andan en fila, en el mismo sentido que los carros.' } },
    shortcut: { file: '04-shortcut.webp',
      shows: 'The riders have stopped by the curb. Leo points back the other way. Alex shakes a hand “no” and explains.',
      alt: { en: 'Leo wants to ride on the wrong side.', es: 'Leo quiere andar por el lado equivocado.' } },
    cars: { file: '05-cars.webp',
      shows: 'Cars are parked along the street. Alex rides past them, leaving a big space between the bike and the cars.',
      alt: { en: 'Alex rides a door’s length away from parked cars.', es: 'Alex anda a un largo de puerta de los carros estacionados.' } },
    door: { file: '06-door.webp',
      shows: 'Ahead, the door of a parked car swings open. Alex has room, slows down and holds the left arm down with the palm back.',
      alt: { en: 'A car door opens! Alex has room to stop.', es: '¡Se abre la puerta de un carro! Alex tiene espacio para detenerse.' } },
    stopSign: { file: '07-stop-sign.webp',
      shows: 'The three riders wait at a red stop sign with their feet down, looking both ways.',
      alt: { en: 'A full stop at the stop sign.', es: 'Un alto total en la señal de alto.' } },
    turn: { file: '08-turn.webp',
      shows: 'Alex rides and holds the right arm straight out to the side. Jamie and Leo follow.',
      alt: { en: 'Alex signals a right turn.', es: 'Alex hace la señal para girar a la derecha.' } },
    lock: { file: '09-lock.webp',
      shows: 'By a library sign, Alex locks the blue bike to a bike rack. Jamie and Leo park their bikes too.',
      alt: { en: 'They lock their bikes at the library.', es: 'Dejan las bicis con candado en la biblioteca.' } },
    late: { file: '10-late.webp',
      shows: 'Outside the library, the sky glows orange. Alex looks at a phone and talks to Jamie and Leo.',
      alt: { en: 'The sun is getting low.', es: 'El sol está bajando.' } },
    lights: { file: '11-lights.webp',
      shows: 'In the early evening, the riders ride home in a line. Alex’s bike has a white light in front and a red light in back.',
      alt: { en: 'Lights on: white in front, red in back.', es: 'Luces prendidas: blanca adelante, roja atrás.' } },
    home: { file: '12-home.webp',
      shows: 'At home, Dad smiles with an open hand. Alex, Jamie and Leo grin next to their bikes.',
      alt: { en: 'Home before five.', es: 'En casa antes de las cinco.' } },
  };

  /* ---------------- 4th–5th ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['Alex, Jamie and Leo wanted to ride their bikes to the library.', 'Dad said yes, with a plan: take the quiet streets with the bike lane, text when you get there, and be home by five o’clock.', '“Deal,” said Alex.'],
        es: ['Alex, Jamie y Leo querían ir en bici a la biblioteca.', 'Papá dijo que sí, con un plan: ir por las calles tranquilas con carril para bicis, avisar al llegar y volver a casa antes de las cinco.', '“Trato hecho”, dijo Alex.'] },
      { id: 'strap', pic: 'strap',
        en: ['Before they left, Alex noticed something. Leo’s chin strap was hanging loose.', '“A helmet only works when it’s buckled,” said Alex.', 'Click! Leo buckled it and did the check: Eyes, Ears, Mouth.'],
        es: ['Antes de salir, Alex notó algo. La correa del casco de Leo colgaba suelta.', '“El casco solo sirve si está abrochado”, dijo Alex.', '¡Clic! Leo se lo abrochó e hizo la prueba: ojos, orejas, boca.'] },
      { id: 'line', pic: 'line',
        en: ['They rode in the bike lane, single file: Alex, then Jamie, then Leo.', 'They stayed on the right side of the street and went the same way as the cars.'],
        es: ['Anduvieron por el carril para bicis, en fila: Alex, luego Jamie, luego Leo.', 'Se quedaron en el lado derecho de la calle y fueron en el mismo sentido que los carros.'] },
      { id: 'shortcut', pic: 'shortcut',
        en: ['At the corner, Leo pointed across the street. “Let’s ride on that side. It’s shorter!”', '“That would put us against traffic,” said Alex. “Cars would come straight at us, and drivers don’t look for bikes coming the wrong way.”', '“We ride with traffic,” said Jamie. Leo nodded.'],
        es: ['En la esquina, Leo señaló al otro lado de la calle. “Vamos por ese lado. ¡Es más corto!”', '“Así iríamos en contra del tráfico”, dijo Alex. “Los carros vendrían directo hacia nosotros, y los conductores no esperan bicis que vienen en sentido contrario”.', '“Andamos en el mismo sentido que los carros”, dijo Jamie. Leo asintió.'] },
      { id: 'cars', pic: 'cars',
        en: ['Next came a row of parked cars.', 'Alex rode a door’s length away from them.', 'Dad had taught that a door can open at any time, so Alex watched for people sitting inside the cars.'],
        es: ['Luego venía una fila de carros estacionados.', 'Alex anduvo a un largo de puerta de distancia.', 'Papá le había enseñado que una puerta se puede abrir en cualquier momento, así que Alex se fijaba si había gente sentada adentro de los carros.'] },
      { id: 'door', pic: 'door',
        en: ['Suddenly, a car door swung open ahead!', 'Because Alex had left space, there was room. Alex squeezed the brakes, put the left arm down with the palm back for “stop,” and called, “Stopping!”', 'Jamie and Leo stopped too. “Sorry!” said the driver. “I didn’t see you.”'],
        es: ['¡De repente, se abrió la puerta de un carro más adelante!', 'Como Alex había dejado espacio, hubo lugar. Alex apretó los frenos, bajó el brazo izquierdo con la palma hacia atrás para decir “alto”, y avisó: “¡Me detengo!”', 'Jamie y Leo también se detuvieron. “¡Perdón!”, dijo el conductor. “No vi que venían”.'] },
      { id: 'stopSign', pic: 'stopSign',
        en: ['At the stop sign, they came to a full stop with their feet down.', 'They looked left, right and left again.', 'A car went by first. Then the street was clear.'],
        es: ['En la señal de alto, se detuvieron por completo, con los pies en el piso.', 'Miraron a la izquierda, a la derecha y otra vez a la izquierda.', 'Primero pasó un carro. Luego la calle quedó libre.'] },
      { id: 'turn', pic: 'turn',
        en: ['The library was on the right.', 'Alex held the right arm straight out to signal a right turn.', 'Jamie and Leo saw the signal and followed.'],
        es: ['La biblioteca estaba a la derecha.', 'Alex estiró el brazo derecho hacia el lado para hacer la señal de girar a la derecha.', 'Jamie y Leo vieron la señal y siguieron a Alex.'] },
      { id: 'lock', pic: 'lock',
        en: ['They locked their bikes to the bike rack.', 'Alex texted Dad: “We’re at the library.”', 'Dad wrote back: “Great. Home by 5:00.”'],
        es: ['Dejaron las bicis con candado en el estacionamiento para bicis.', 'Alex le escribió a papá: “Ya llegamos a la biblioteca”.', 'Papá contestó: “Muy bien. En casa antes de las 5:00”.'] },
      { id: 'late', pic: 'late',
        en: ['Inside, they found great books, and time went fast.', 'When they came out, it was 4:35. The sun was getting low, and Jamie’s bike had no lights.', '“We said home by five,” said Alex. “Let’s go now, while it’s still light.” Alex texted Dad: “Leaving now.”'],
        es: ['Adentro encontraron libros geniales, y el tiempo pasó rápido.', 'Cuando salieron, eran las 4:35. El sol estaba bajando, y la bici de Jamie no tenía luces.', '“Dijimos que en casa antes de las cinco”, dijo Alex. “Vámonos ya, mientras todavía hay luz”. Alex le escribió a papá: “Ya salimos”.'] },
      { id: 'lights', pic: 'lights',
        en: ['Alex turned on the bike lights: white in front, red in back.', 'Jamie rode in the middle, so the riders in front and behind had lights.', 'They rode home in a line, the same careful way.'],
        es: ['Alex prendió las luces de la bici: blanca adelante y roja atrás.', 'Jamie iba en el medio, así que los ciclistas de adelante y de atrás tenían luces.', 'Volvieron a casa en fila, con el mismo cuidado.'] },
      { id: 'home', pic: 'home',
        en: ['They got home at 4:55.', '“You rode like a team,” said Dad.', '“Ride right, be seen and signal,” said Alex. “Every ride.”'],
        es: ['Llegaron a casa a las 4:55.', '“Anduvieron como un equipo”, dijo papá.', '“Anda por la derecha, que te vean, y haz las señales”, dijo Alex. “En cada paseo”.'] },
    ],
    questions: [
      { kind: 'recall', after: 'strap', look: 'strap',
        q: { en: 'What was wrong with Leo’s helmet?', es: '¿Qué tenía el casco de Leo?' },
        choices: [
          { icon: '🎨', en: 'It was the wrong color', es: 'Era del color equivocado' },
          { ok: true, icon: '🔓', en: 'The chin strap was not buckled', es: 'La correa no estaba abrochada' },
          { icon: '🧢', en: 'It was a baseball cap', es: 'Era una gorra de béisbol' },
        ],
        hint: { en: 'Good try! Look at page {page:strap}.', es: '¡Buen intento! Mira la página {page:strap}.' },
        why: { en: 'Yes! A helmet only works when it’s buckled.', es: '¡Sí! El casco solo sirve si está abrochado.' } },
      { kind: 'cause', after: 'shortcut', look: 'shortcut',
        q: { en: 'Why is riding against traffic dangerous?', es: '¿Por qué es peligroso andar en contra del tráfico?' },
        choices: [
          { ok: true, icon: '🚗', en: 'Cars come straight at you, and drivers don’t expect bikes coming the wrong way', es: 'Los carros vienen directo hacia ti, y los conductores no esperan bicis en sentido contrario' },
          { icon: '🌬️', en: 'The wind is stronger on that side', es: 'El viento es más fuerte de ese lado' },
          { icon: '📏', en: 'It is a longer way to go', es: 'Es un camino más largo' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:shortcut}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:shortcut}.' },
        why: { en: 'Yes! Ride with traffic, on the right.', es: '¡Sí! Anda en el mismo sentido que los carros, por la derecha.' } },
      { kind: 'infer', after: 'door', look: 'cars',
        q: { en: 'Why did Alex ride a door’s length away from the parked cars?', es: '¿Por qué Alex anduvo a un largo de puerta de los carros estacionados?' },
        choices: [
          { icon: '🏎️', en: 'To go faster', es: 'Para ir más rápido' },
          { icon: '👋', en: 'To wave at the drivers', es: 'Para saludar a los conductores' },
          { ok: true, icon: '🚪', en: 'So there is room if a car door opens', es: 'Para tener espacio si se abre la puerta de un carro' },
        ],
        hint: { en: 'Good try! Look at pages {page:cars} and {page:door}.', es: '¡Buen intento! Mira las páginas {page:cars} y {page:door}.' },
        why: { en: 'Yes! The space gave Alex time to stop.', es: '¡Sí! El espacio le dio tiempo a Alex para detenerse.' },
        then: {
          q: { en: 'What hand signal means “stop”?', es: '¿Qué señal con la mano quiere decir “alto”?' },
          choices: [
            { ok: true, icon: '✋', en: 'Left arm down, palm back', es: 'El brazo izquierdo hacia abajo, con la palma hacia atrás' },
            { icon: '👉', en: 'Right arm straight out', es: 'El brazo derecho estirado hacia el lado' },
            { icon: '🙌', en: 'Both arms up', es: 'Los dos brazos arriba' },
          ],
          hint: { en: 'Look at page {page:door}.', es: 'Mira la página {page:door}.' },
          why: { en: 'Right! A right arm straight out means a right turn.', es: '¡Correcto! El brazo derecho estirado quiere decir girar a la derecha.' } } },
      { kind: 'recall', after: 'stopSign', look: 'stopSign',
        q: { en: 'What did the riders do at the stop sign?', es: '¿Qué hicieron los ciclistas en la señal de alto?' },
        choices: [
          { icon: '🐢', en: 'Slowed down a little and kept going', es: 'Bajaron un poco la velocidad y siguieron' },
          { ok: true, icon: '🛑', en: 'Came to a full stop and looked left, right and left again', es: 'Se detuvieron por completo y miraron a la izquierda, a la derecha y otra vez a la izquierda' },
          { icon: '🔔', en: 'Rang their bells and rode through', es: 'Tocaron el timbre y pasaron' },
        ],
        hint: { en: 'Good try! Look at page {page:stopSign}.', es: '¡Buen intento! Mira la página {page:stopSign}.' },
        why: { en: 'Yes! Bikes follow stop signs too.', es: '¡Sí! Las bicis también respetan las señales de alto.' } },
      { kind: 'predict', after: 'lock', reveal: 'late',
        q: { en: 'It is 4:35 and the sun is getting low. What do you think Alex will do?', es: 'Son las 4:35 y el sol está bajando. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '📚', en: 'Stay and read until dark', es: 'Quedarse a leer hasta que oscurezca' },
          { icon: '🤫', en: 'Ride home later and not tell Dad', es: 'Volver más tarde y no avisarle a papá' },
          { clue: true, icon: '🏠', en: 'Leave now, text Dad and turn on the bike lights', es: 'Salir ya, avisarle a papá y prender las luces de la bici' },
        ],
        clueWhy: { en: 'Good thinking! Stick to the plan and be seen.', es: '¡Bien pensado! Sigue el plan y haz que te vean.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
    ],
    recap: [
      { kind: 'sequence', look: 'turn',
        q: { en: 'How did Alex show the others that the group was turning right?', es: '¿Cómo les mostró Alex a los demás que iban a girar a la derecha?' },
        choices: [
          { ok: true, icon: '👉', en: 'Held the right arm straight out', es: 'Estiró el brazo derecho hacia el lado' },
          { icon: '📣', en: 'Shouted very loudly', es: 'Gritó muy fuerte' },
          { icon: '🙈', en: 'Just turned without a signal', es: 'Giró sin hacer ninguna señal' },
        ],
        hint: { en: 'Good try! Look at page {page:turn}.', es: '¡Buen intento! Mira la página {page:turn}.' },
        why: { en: 'Yes! Signals tell drivers and riders what you will do.', es: '¡Sí! Las señales les dicen a los conductores y ciclistas lo que vas a hacer.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🏁', en: 'Shortcuts are always better', es: 'Los atajos siempre son mejores' },
          { ok: true, icon: '🚲', en: 'Ride with traffic, be seen, signal, and stick to the plan', es: 'Anda en el mismo sentido que los carros, haz que te vean, haz señales y sigue el plan' },
          { icon: '🌙', en: 'Riding at night is the most fun', es: 'Andar de noche es lo más divertido' },
        ],
        hint: { en: 'Good try! Think about the whole story.', es: '¡Buen intento! Piensa en todo el cuento.' },
        why: { en: 'Yes! That’s how Alex, Jamie and Leo rode like a team.', es: '¡Sí! Así Alex, Jamie y Leo anduvieron como un equipo.' } },
    ],
    learned: {
      en: ['Buckle your helmet every time. It only works when it’s buckled.', 'Ride on the right, with traffic, in single file.', 'Stay a door’s length away from parked cars.', 'Come to a full stop at stop signs.', 'Hand signals: left arm out for left, right arm out for right, left arm down for stop.', 'Be seen: bright clothes, a white light in front and a red light in back. Plan to be home before dark, and check in with your grown-up.'],
      es: ['Abróchate el casco siempre. Solo sirve si está abrochado.', 'Anda por la derecha, en el mismo sentido que los carros, en fila.', 'Mantente a un largo de puerta de los carros estacionados.', 'Detente por completo en las señales de alto.', 'Señales con la mano: brazo izquierdo estirado para la izquierda, brazo derecho estirado para la derecha, brazo izquierdo hacia abajo para alto.', 'Haz que te vean: ropa de color vivo, luz blanca adelante y luz roja atrás. Planea volver antes de que oscurezca, y avísale a tu adulto.'],
    },
  };

  BOOK_STORIES['bike-safety--ride-right'] = {
    topic: 'bike-safety',
    title: { en: 'Ride Right', es: 'Anda por la derecha' },
    blurb: { en: 'A new story: Alex, Jamie and Leo ride to the library and back, like a team.', es: 'Un cuento nuevo: Alex, Jamie y Leo van en bici a la biblioteca y vuelven, como un equipo.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
