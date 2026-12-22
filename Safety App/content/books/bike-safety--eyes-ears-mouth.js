/* ==========================================================================
   Hero Stories: "Eyes, Ears, Mouth!" — an ORIGINAL picture book for the
   Bike Safety lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex gets a new scooter. Dad: helmet first, every time you ride —
   scooter, bike or skates. They do the helmet check: Eyes (look up, see
   the front of the helmet, low on the forehead), Ears (the straps make a V
   under each ear), Mouth (open wide, the helmet hugs your head — buckle
   snug). Alex rides on the sidewalk with Dad close by and stops before the
   street. Jamie wants to ride "one quick lap" with the helmet hanging on
   the handlebars; Alex says "Helmet first! Every time," and they do the
   check together. At home Alex hangs the helmet by the door.

   Guidance (NHTSA "Easy Steps to Properly Fit a Bicycle Helmet": eyes /
   ears / mouth check; AAP; Safe Kids Worldwide): wear a helmet every ride,
   for bikes, scooters and skates; young kids ride away from the street
   with a grown-up watching; stop before the street.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/bike-safety--eyes-ears-mouth/, painted from the Hero Movie
   world by videos/books/bike-eyes.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the sidewalk, Alex (lavender-white bunny, yellow hoodie) stands on a red scooter, wearing a red helmet, and grins. Dad (tall bunny in a straw hat and green vest) smiles nearby.',
      alt: { en: 'Alex on a scooter, wearing a helmet.', es: 'Alex en un scooter, con casco.' } },
    gift: { file: '01-gift.webp',
      shows: 'On the sidewalk by the house, Alex grins next to a shiny red scooter. Dad smiles.',
      alt: { en: 'Alex gets a new scooter.', es: 'Alex tiene un scooter nuevo.' } },
    helmet: { file: '02-helmet.webp',
      shows: 'Dad holds up a red helmet. Alex looks at it.',
      alt: { en: 'Dad holds up a helmet.', es: 'Papá muestra un casco.' } },
    eyes: { file: '03-eyes.webp',
      shows: 'Close up: Alex wears the helmet and looks up at the front edge of it.',
      alt: { en: 'Eyes: Alex looks up and sees the helmet.', es: 'Ojos: Alex mira hacia arriba y ve el casco.' } },
    ears: { file: '04-ears.webp',
      shows: 'Close up: the helmet straps make a V shape on each side of Alex’s face.',
      alt: { en: 'Ears: the straps make a V.', es: 'Orejas: las correas forman una V.' } },
    mouth: { file: '05-mouth.webp',
      shows: 'Close up: Alex opens wide, and the helmet stays snug on Alex’s head.',
      alt: { en: 'Mouth: open wide. The helmet hugs Alex’s head.', es: 'Boca: abre grande. El casco abraza la cabeza de Alex.' } },
    ride: { file: '06-ride.webp',
      shows: 'Alex rides the scooter along the sidewalk, wearing the helmet and smiling. Dad walks close behind.',
      alt: { en: 'Alex rides on the sidewalk. Dad walks close by.', es: 'Alex anda por la acera. Papá camina cerquita.' } },
    stop: { file: '07-stop.webp',
      shows: 'Alex stops the scooter at the end of the sidewalk, before the street, and looks back at Dad.',
      alt: { en: 'Alex stops before the street.', es: 'Alex se detiene antes de la calle.' } },
    jamie: { file: '08-jamie.webp',
      shows: 'Jamie (a deer in a teal hoodie) stands with a bike. Jamie’s helmet hangs on the handlebars.',
      alt: { en: 'Jamie’s helmet is on the handlebars.', es: 'El casco de Jamie está en el manubrio.' } },
    first: { file: '09-first.webp',
      shows: 'Alex talks to Jamie with an open hand, smiling and wearing a helmet. Jamie listens.',
      alt: { en: 'Alex says, “Helmet first! Every time.”', es: 'Alex dice: “¡Primero el casco! Siempre”.' } },
    check: { file: '10-check.webp',
      shows: 'Jamie wears the helmet now and opens wide. Alex opens wide too. Both laugh.',
      alt: { en: 'Alex and Jamie do the helmet check together.', es: 'Alex y Jamie hacen juntos la prueba del casco.' } },
    together: { file: '11-together.webp',
      shows: 'Alex on the scooter and Jamie on the bike ride slowly along the sidewalk, both in helmets, laughing. Dad walks behind.',
      alt: { en: 'Alex and Jamie ride together.', es: 'Alex y Jamie andan juntos.' } },
    hook: { file: '12-hook.webp',
      shows: 'On the front porch, Alex hangs the red helmet on a hook by the door, smiling.',
      alt: { en: 'Alex hangs the helmet by the door.', es: 'Alex cuelga el casco junto a la puerta.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'gift', pic: 'gift',
        en: ['Alex got a new red scooter!', '“Can I ride it now?” asked Alex.'],
        es: ['¡Alex tenía un scooter rojo nuevo!', '“¿Puedo andar ahora?”, preguntó Alex.'] },
      { id: 'helmet', pic: 'helmet',
        en: ['Dad held up a red helmet.', '“First, a helmet,” said Dad.', '“Every time you ride: scooter, bike or skates.”'],
        es: ['Papá mostró un casco rojo.', '“Primero, el casco”, dijo papá.', '“Cada vez que andes: en scooter, en bici o en patines”.'] },
      { id: 'eyes', pic: 'eyes',
        en: ['“Let’s do the helmet check,” said Dad. “Eyes, Ears, Mouth!”', '“Eyes: look up.”', 'Alex looked up and saw the front of the helmet. It sat low, just above Alex’s eyes.'],
        es: ['“Hagamos la prueba del casco”, dijo papá. “¡Ojos, orejas, boca!”', '“Ojos: mira hacia arriba”.', 'Alex miró hacia arriba y vio el frente del casco. Estaba bajito, justo arriba de los ojos de Alex.'] },
      { id: 'ears', pic: 'ears',
        en: ['“Ears: feel the straps.”', 'The straps made a V under each ear.'],
        es: ['“Orejas: toca las correas”.', 'Las correas formaban una V debajo de cada oreja.'] },
      { id: 'mouth', pic: 'mouth',
        en: ['“Mouth: open wide.”', 'Alex opened wide. The helmet hugged Alex’s head.', '“Snug!” said Dad. “Now you can ride.”'],
        es: ['“Boca: abre grande”.', 'Alex abrió grande. El casco abrazó la cabeza de Alex.', '“¡Bien ajustado!”, dijo papá. “Ahora sí puedes andar”.'] },
      { id: 'ride', pic: 'ride',
        en: ['Alex rode the scooter on the sidewalk.', 'Dad walked close by.', 'Push, push, glide!'],
        es: ['Alex anduvo en scooter por la acera.', 'Papá caminaba cerquita.', '¡Empuja, empuja, y a deslizarse!'] },
      { id: 'stop', pic: 'stop',
        en: ['At the end of the sidewalk was the street.', 'Alex stopped and waited for Dad.', '“Great stopping!” said Dad.'],
        es: ['Al final de la acera estaba la calle.', 'Alex se detuvo y esperó a papá.', '“¡Muy bien, te detuviste!”, dijo papá.'] },
      { id: 'jamie', pic: 'jamie',
        en: ['Then Jamie came out with a bike.', 'Jamie’s helmet was hanging on the handlebars.', '“I’ll just ride one quick lap,” said Jamie.'],
        es: ['Luego salió Jamie con su bici.', 'El casco de Jamie colgaba del manubrio.', '“Solo voy a dar una vuelta rápida”, dijo Jamie.'] },
      { id: 'first', pic: 'first',
        en: ['“Helmet first!” said Alex. “Every time. Even for one lap.”', 'Jamie put on the helmet.'],
        es: ['“¡Primero el casco!”, dijo Alex. “Siempre. Aunque sea una vuelta”.', 'Jamie se puso el casco.'] },
      { id: 'check', pic: 'check',
        en: ['They did the helmet check together.', '“Eyes, Ears, Mouth!”', 'Both helmets were snug.'],
        es: ['Hicieron juntos la prueba del casco.', '“¡Ojos, orejas, boca!”', 'Los dos cascos estaban bien ajustados.'] },
      { id: 'together', pic: 'together',
        en: ['Alex and Jamie rode slowly on the sidewalk.', 'Dad walked close behind.', 'They laughed the whole way.'],
        es: ['Alex y Jamie anduvieron despacito por la acera.', 'Papá caminaba cerquita, detrás.', 'Se rieron todo el camino.'] },
      { id: 'hook', pic: 'hook',
        en: ['Back home, Alex hung the helmet on a hook by the door.', 'Now it is ready for next time.', 'Helmet first, every time!'],
        es: ['De vuelta en casa, Alex colgó el casco en un gancho junto a la puerta.', 'Así está listo para la próxima vez.', '¡Primero el casco, siempre!'] },
    ],
    questions: [
      { kind: 'recall', after: 'helmet', look: 'helmet',
        q: { en: 'What did Alex need before riding?', es: '¿Qué necesitaba Alex antes de andar?' },
        choices: [
          { ok: true, icon: '⛑️', en: 'A helmet', es: 'Un casco' },
          { icon: '🧢', en: 'A cap', es: 'Una gorra' },
        ],
        hint: { en: 'Good try! Look at page {page:helmet}.', es: '¡Buen intento! Mira la página {page:helmet}.' },
        why: { en: 'Yes! A helmet, every time you ride.', es: '¡Sí! Un casco, cada vez que andes.' } },
      { kind: 'sequence', after: 'mouth', look: 'eyes',
        q: { en: 'What are the three parts of the helmet check?', es: '¿Cuáles son las tres partes de la prueba del casco?' },
        choices: [
          { icon: '🦶', en: 'Hands, Feet, Knees', es: 'Manos, pies, rodillas' },
          { ok: true, icon: '👀', en: 'Eyes, Ears, Mouth', es: 'Ojos, orejas, boca' },
        ],
        hint: { en: 'Good try! Look at page {page:eyes}.', es: '¡Buen intento! Mira la página {page:eyes}.' },
        why: { en: 'Yes! Eyes, Ears, Mouth!', es: '¡Sí! ¡Ojos, orejas, boca!' } },
      { kind: 'predict', after: 'ride', reveal: 'stop',
        q: { en: 'Alex comes to the end of the sidewalk. What do you think Alex will do?', es: 'Alex llega al final de la acera. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🛑', en: 'Stop and wait for Dad', es: 'Detenerse y esperar a papá' },
          { icon: '🛴', en: 'Ride into the street', es: 'Seguir andando a la calle' },
        ],
        clueWhy: { en: 'Good thinking! Stop before the street.', es: '¡Bien pensado! Detente antes de la calle.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'jamie', look: 'jamie',
        q: { en: 'Where was Jamie’s helmet?', es: '¿Dónde estaba el casco de Jamie?' },
        choices: [
          { icon: '🙂', en: 'On Jamie’s head', es: 'En la cabeza de Jamie' },
          { ok: true, icon: '🚲', en: 'Hanging on the handlebars', es: 'Colgando del manubrio' },
        ],
        hint: { en: 'Good try! Look at page {page:jamie}.', es: '¡Buen intento! Mira la página {page:jamie}.' },
        why: { en: 'Yes! A helmet only works on your head.', es: '¡Sí! El casco solo sirve en tu cabeza.' } },
      { kind: 'cause', after: 'first', look: 'first',
        q: { en: 'Why did Alex say “Helmet first” to Jamie?', es: '¿Por qué Alex le dijo “Primero el casco” a Jamie?' },
        choices: [
          { ok: true, icon: '⛑️', en: 'A helmet keeps your head safe, even for one lap', es: 'El casco cuida tu cabeza, aunque sea una vuelta' },
          { icon: '🎨', en: 'Alex liked the color', es: 'A Alex le gustaba el color' },
        ],
        hint: { en: 'Good try! Look at page {page:first}.', es: '¡Buen intento! Mira la página {page:first}.' },
        why: { en: 'Yes! Every time, even for a short ride.', es: '¡Sí! Siempre, aunque sea un paseo corto.' } },
    ],
    recap: [
      { kind: 'feeling', look: 'together',
        q: { en: 'How did Alex and Jamie feel riding together?', es: '¿Qué sintieron Alex y Jamie al andar juntos?' },
        choices: [
          { ok: true, icon: '😄', en: 'Happy', es: 'Alegría' },
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
        ],
        hint: { en: 'Good try! Look at page {page:together}.', es: '¡Buen intento! Mira la página {page:together}.' },
        why: { en: 'Yes! They laughed the whole way.', es: '¡Sí! Se rieron todo el camino.' } },
      { kind: 'theme', look: 'hook',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '⛑️', en: 'Helmet first, every time you ride', es: 'Primero el casco, cada vez que andes' },
          { icon: '🏁', en: 'Ride as fast as you can', es: 'Anda lo más rápido que puedas' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! And do the check: Eyes, Ears, Mouth.', es: '¡Sí! Y haz la prueba: ojos, orejas, boca.' } },
    ],
    learned: {
      en: ['Wear a helmet every time you ride: scooter, bike or skates.', 'Do the helmet check: Eyes, Ears, Mouth.', 'Eyes: look up and see the front of the helmet.', 'Ears: the straps make a V under each ear.', 'Mouth: open wide. The helmet should hug your head.', 'Ride where your grown-up says, and stop before the street.'],
      es: ['Usa casco cada vez que andes: en scooter, en bici o en patines.', 'Haz la prueba del casco: ojos, orejas, boca.', 'Ojos: mira hacia arriba y ve el frente del casco.', 'Orejas: las correas forman una V debajo de cada oreja.', 'Boca: abre grande. El casco debe abrazar tu cabeza.', 'Anda donde diga tu adulto, y detente antes de la calle.'],
    },
  };

  BOOK_STORIES['bike-safety--eyes-ears-mouth'] = {
    topic: 'bike-safety',
    title: { en: 'Eyes, Ears, Mouth!', es: '¡Ojos, orejas, boca!' },
    blurb: { en: 'A new story: Alex gets a scooter and learns the helmet check.', es: 'Un cuento nuevo: Alex tiene un scooter y aprende la prueba del casco.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
