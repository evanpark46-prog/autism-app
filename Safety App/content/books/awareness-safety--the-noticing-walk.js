/* ==========================================================================
   Hero Stories: "The Noticing Walk" — an ORIGINAL picture book for the
   Paying Attention to My Surroundings lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   On a park trail with Grandma, Alex plays a game on Grandma's phone while
   walking and trips on a tree root. Grandma's rule: phones are for sitting,
   not walking. They play the Noticing Game instead (look, listen, tell):
   Alex hears a bike bell and steps to the side; spots a rope and a TRAIL
   CLOSED sign and stays on the open trail; names landmarks (the big map
   sign, the ranger station with the green roof) and a helper (the ranger
   in uniform). At a bench, Grandma hands the phone back: now it's game time.

   Guidance (child awareness habits: keep screens away while walking; look
   and listen; obey signs; notice landmarks and who can help).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/awareness-safety--the-noticing-walk/, painted from the Hero Movie
   world by videos/books/aware-walk.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On a sunny park trail, Alex (lavender-white bunny, yellow hoodie) walks next to Grandma, looking around with bright eyes.',
      alt: { en: 'Alex and Grandma on the park trail.', es: 'Alex y la abuela en el sendero del parque.' } },
    phone: { file: '01-phone.webp',
      shows: 'Alex walks on the trail staring down at a phone. Grandma walks beside Alex.',
      alt: { en: 'Alex looks at a phone while walking.', es: 'Alex mira un teléfono mientras camina.' } },
    trip: { file: '02-trip.webp',
      shows: 'Alex stumbles over a big tree root. Grandma catches Alex’s arm.',
      alt: { en: 'Alex trips on a root.', es: 'Alex se tropieza con una raíz.' } },
    deal: { file: '03-deal.webp',
      shows: 'Alex hands the phone to Grandma, who puts it in her bag and smiles.',
      alt: { en: 'Alex gives Grandma the phone.', es: 'Alex le da el teléfono a la abuela.' } },
    bell: { file: '04-bell.webp',
      shows: 'A kid on a bike rides past and waves. Alex and Grandma stand at the side of the trail.',
      alt: { en: 'Alex steps aside for a bike.', es: 'Alex se hace a un lado para dejar pasar una bici.' } },
    closed: { file: '05-closed.webp',
      shows: 'A rope blocks a side path with a red TRAIL CLOSED sign. Alex points at the sign.',
      alt: { en: 'Alex spots a TRAIL CLOSED sign.', es: 'Alex ve un letrero de SENDERO CERRADO.' } },
    landmark: { file: '06-landmark.webp',
      shows: 'Alex points at the big wooden trail map sign. Grandma nods.',
      alt: { en: 'Alex points at the trail map.', es: 'Alex señala el mapa del sendero.' } },
    ranger: { file: '07-ranger.webp',
      shows: 'Near the ranger station, a park ranger in a tan uniform and hat waves. Alex waves back.',
      alt: { en: 'Alex waves to the ranger.', es: 'Alex saluda al guardaparques.' } },
    bench: { file: '08-bench.webp',
      shows: 'Alex and Grandma sit on a bench. Grandma hands Alex the phone. Alex grins.',
      alt: { en: 'Game time on the bench.', es: 'Hora de jugar en la banca.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'phone', pic: 'phone',
        en: ['Alex and Grandma went for a walk on the park trail.', 'Alex played a game on Grandma’s phone. Tap, tap, tap. Alex’s eyes never left the screen.'],
        es: ['Alex y la abuela salieron a caminar por el sendero del parque.', 'Alex jugaba un juego en el teléfono de la abuela. Tap, tap, tap. Alex no despegaba los ojos de la pantalla.'] },
      { id: 'trip', pic: 'trip',
        en: ['Suddenly, Alex’s foot hit a big tree root. “Whoa!”', 'Grandma caught Alex’s arm just in time.'],
        es: ['De repente, el pie de Alex chocó con una raíz grande. “¡Uy!”', 'La abuela agarró a Alex del brazo justo a tiempo.'] },
      { id: 'deal', pic: 'deal',
        en: ['“Phones are for sitting, not walking,” said Grandma.', '“Let’s play the Noticing Game instead. Look, listen, and tell me what you notice.” Alex handed her the phone.'],
        es: ['“El teléfono es para cuando estamos sentados, no caminando”, dijo la abuela.', '“Mejor juguemos al Juego de Fijarse. Mira, escucha y dime qué notas.” Alex le dio el teléfono.'] },
      { id: 'bell', pic: 'bell',
        en: ['Ding, ding! Alex heard a bike bell behind them.', '“A bike!” Alex stepped to the side of the trail. The rider zoomed past. “Thanks!”'],
        es: ['¡Tilín, tilín! Alex oyó el timbre de una bici detrás de ellos.', '“¡Una bici!” Alex se hizo a un lado del sendero. El ciclista pasó rápido. “¡Gracias!”'] },
      { id: 'closed', pic: 'closed',
        en: ['Next, Alex noticed a rope across a little path, with a red sign.', '“TRAIL CLOSED,” Alex read. “That way isn’t safe today. Let’s stay on the open trail.”'],
        es: ['Después, Alex notó una cuerda atravesada en un caminito, con un letrero rojo.', '“SENDERO CERRADO”, leyó Alex. “Por ahí no es seguro hoy. Sigamos por el sendero abierto.”'] },
      { id: 'landmark', pic: 'landmark',
        en: ['“What big things could help us find our way back?” asked Grandma.', '“The big map sign!” said Alex. “And the ranger station with the green roof.”'],
        es: ['“¿Qué cosas grandes nos podrían ayudar a encontrar el camino de regreso?”, preguntó la abuela.', '“¡El letrero grande con el mapa!”, dijo Alex. “Y la estación de guardaparques con el techo verde.”'] },
      { id: 'ranger', pic: 'ranger',
        en: ['“And if we ever got separated?” asked Grandma.', '“I’d go to a ranger,” said Alex. “Rangers wear uniforms and badges.” The ranger waved hello.'],
        es: ['“¿Y si alguna vez nos separáramos?”, preguntó la abuela.', '“Iría con un guardaparques”, dijo Alex. “Los guardaparques usan uniforme y placa.” El guardaparques saludó con la mano.'] },
      { id: 'bench', pic: 'bench',
        en: ['They sat down on a bench. Alex counted on five fingers: a bike, a closed trail, the map, the station, the ranger.', 'Grandma smiled and handed back the phone. “Now we’re sitting. Game time!”'],
        es: ['Se sentaron en una banca. Alex contó con cinco dedos: una bici, un sendero cerrado, el mapa, la estación, el guardaparques.', 'La abuela sonrió y le devolvió el teléfono. “Ahora estamos sentados. ¡A jugar!”'] },
    ],
    questions: [
      { kind: 'cause', after: 'trip', look: 'trip',
        q: { en: 'Why did Alex trip on the root?', es: '¿Por qué Alex se tropezó con la raíz?' },
        choices: [
          { icon: '🏃', en: 'Alex was running a race', es: 'Alex estaba en una carrera' },
          { ok: true, icon: '📱', en: 'Alex was looking at the phone, not the trail', es: 'Alex miraba el teléfono, no el sendero' },
          { icon: '👟', en: 'Alex’s shoe was untied', es: 'Alex tenía el zapato desatado' },
        ],
        hint: { en: 'Good try! Look at page {page:phone}.', es: '¡Buen intento! Mira la página {page:phone}.' },
        why: { en: 'Yes! Eyes on a screen can’t see the trail.', es: '¡Sí! Los ojos en la pantalla no pueden ver el sendero.' } },
      { kind: 'recall', after: 'deal', look: 'deal',
        q: { en: 'What is Grandma’s phone rule?', es: '¿Cuál es la regla de la abuela sobre el teléfono?' },
        choices: [
          { icon: '🌙', en: 'Phones are only for nighttime', es: 'El teléfono es solo para la noche' },
          { icon: '🚶', en: 'Phones are for walking', es: 'El teléfono es para caminar' },
          { ok: true, icon: '🪑', en: 'Phones are for sitting, not walking', es: 'El teléfono es para estar sentados, no caminando' },
        ],
        hint: { en: 'Good try! Look at page {page:deal}.', es: '¡Buen intento! Mira la página {page:deal}.' },
        why: { en: 'Yes! When you move, keep your eyes up.', es: '¡Sí! Cuando te mueves, mantén los ojos arriba.' } },
      { kind: 'predict', after: 'deal', reveal: 'bell',
        q: { en: 'Alex hears a bike bell behind them. What will Alex do?', es: 'Alex oye el timbre de una bici detrás. ¿Qué hará Alex?' },
        choices: [
          { icon: '🛑', en: 'Stop in the middle of the trail', es: 'Pararse en medio del sendero' },
          { clue: true, icon: '↔️', en: 'Step to the side of the trail', es: 'Hacerse a un lado del sendero' },
          { icon: '🙉', en: 'Cover both ears', es: 'Taparse los oídos' },
        ],
        clueWhy: { en: 'Good thinking! Listening helps you notice what’s coming.', es: '¡Bien pensado! Escuchar te ayuda a notar lo que viene.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'closed', look: 'closed',
        q: { en: 'Why did Alex stay on the open trail?', es: '¿Por qué Alex siguió por el sendero abierto?' },
        choices: [
          { ok: true, icon: '🚧', en: 'The sign said the other path was closed', es: 'El letrero decía que el otro camino estaba cerrado' },
          { icon: '🍦', en: 'There was ice cream that way', es: 'Por ahí había helado' },
          { icon: '😴', en: 'Alex wanted to go home', es: 'Alex quería irse a casa' },
        ],
        hint: { en: 'Good try! Look at page {page:closed}.', es: '¡Buen intento! Mira la página {page:closed}.' },
        why: { en: 'Yes! Signs tell us where it is safe to go.', es: '¡Sí! Los letreros nos dicen por dónde es seguro ir.' } },
      { kind: 'recall', after: 'ranger', look: 'ranger',
        q: { en: 'Who would Alex go to if they got separated?', es: '¿Con quién iría Alex si se separaran?' },
        choices: [
          { icon: '🚲', en: 'The kid on the bike', es: 'El niño de la bici' },
          { icon: '🐿️', en: 'A squirrel', es: 'Una ardilla' },
          { ok: true, icon: '🧢', en: 'A ranger in uniform', es: 'Un guardaparques con uniforme' },
        ],
        hint: { en: 'Good try! Look at page {page:ranger}.', es: '¡Buen intento! Mira la página {page:ranger}.' },
        why: { en: 'Yes! Noticing helpers ahead of time is smart.', es: '¡Sí! Fijarte en quién puede ayudar antes de necesitarlo es muy inteligente.' } },
    ],
    recap: [
      { kind: 'vocab', look: 'landmark',
        q: { en: 'A landmark is something big you can use to find your way. Which one is a landmark?', es: 'Un punto de referencia es algo grande que te ayuda a encontrar el camino. ¿Cuál es un punto de referencia?' },
        choices: [
          { icon: '🍃', en: 'A tiny leaf', es: 'Una hojita' },
          { ok: true, icon: '🗺️', en: 'The big map sign', es: 'El letrero grande con el mapa' },
          { icon: '☁️', en: 'A moving cloud', es: 'Una nube que se mueve' },
        ],
        hint: { en: 'Good try! Look at page {page:landmark}.', es: '¡Buen intento! Mira la página {page:landmark}.' },
        why: { en: 'Yes! Big things that stay put make good landmarks.', es: '¡Sí! Las cosas grandes que no se mueven son buenos puntos de referencia.' } },
      { kind: 'theme', look: 'deal',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '📱', en: 'Play games while you walk', es: 'Juega mientras caminas' },
          { ok: true, icon: '👀', en: 'Look and listen to notice what’s around you', es: 'Mira y escucha para notar lo que hay a tu alrededor' },
          { icon: '🏠', en: 'Never go to the park', es: 'Nunca vayas al parque' },
        ],
        hint: { en: 'Good try! Think about the Noticing Game.', es: '¡Buen intento! Piensa en el Juego de Fijarse.' },
        why: { en: 'Yes! Noticing keeps you safe.', es: '¡Sí! Fijarte en las cosas te mantiene a salvo.' } },
    ],
    learned: {
      en: ['Screens are for sitting, not walking. Keep your eyes up when you move.', 'Listen, too. A bike bell means step to the side.', 'Signs like TRAIL CLOSED tell you where it is safe to go.', 'Notice landmarks, like a big map sign, to help find your way.', 'Notice helpers, like a ranger in uniform, before you need one.'],
      es: ['Las pantallas son para cuando te sientas, no para caminar. Mantén los ojos arriba cuando te mueves.', 'Escucha también. El timbre de una bici quiere decir que te hagas a un lado.', 'Letreros como SENDERO CERRADO te dicen por dónde es seguro ir.', 'Fíjate en puntos de referencia, como un letrero grande con un mapa, para encontrar el camino.', 'Fíjate en quién te puede ayudar, como un guardaparques con uniforme, antes de necesitarlo.'],
    },
  };

  BOOK_STORIES['awareness-safety--the-noticing-walk'] = {
    topic: 'awareness-safety',
    title: { en: 'The Noticing Walk', es: 'Paseo con ojos atentos' },
    blurb: { en: 'A new story: on a park trail, Alex trades Grandma’s phone for the Noticing Game, and spots bikes, signs, landmarks and helpers.', es: 'Un cuento nuevo: en el sendero del parque, Alex cambia el teléfono de la abuela por el Juego de Fijarse, y nota bicis, letreros, puntos de referencia y ayudantes.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
