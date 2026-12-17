/* ==========================================================================
   Hero Stories: "Inside the Buoys" — an ORIGINAL picture book for the
   Water Safety lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Alex, Jamie and Dad go to Willow Lake. Dad's rules: swim inside the
   buoys, where the lifeguard can see you, and stay with your buddy. Dad
   checks the life jackets (they don't ride up over the chin) and watches
   from the shore with his phone put away. Jamie wants to swim out to a raft
   past the buoys; Alex feels uneasy, says no, and suggests asking the
   lifeguard. The lifeguard explains the raft is for strong swimmers who
   pass the deep-water test. Buddy check: buddies grab hands and hold them
   up. Thunder: everybody out ("When thunder roars, go indoors"). At home,
   Dad suggests swim lessons.

   Safety guidance (American Red Cross; American Academy of Pediatrics;
   National Weather Service): swim only in areas with a lifeguard and
   inside the marked swim area; always swim with a buddy; wear a properly
   fitted U.S. Coast Guard-approved life jacket (check the fit by lifting at
   the shoulders: it should not ride up over the chin); a grown-up water
   watcher stays focused, without a phone; get out of the water at the first
   sound of thunder; swim lessons build water skills.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/water-safety--inside-the-buoys/, painted from the Hero Movie
   world by videos/books/water-buoys (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny) and Jamie (a deer) wear orange life jackets and cheer on the sand at a lake beach. Red and white buoys float in the water behind them.',
      alt: { en: 'Alex and Jamie wear life jackets at the lake.', es: 'Alex y Jamie con chalecos salvavidas en el lago.' } },
    lake: { file: '01-lake.webp',
      shows: 'Dad (tall bunny in a straw hat) carries a blue cooler across the sand. Alex and Jamie walk happily beside him toward the lake.',
      alt: { en: 'Dad, Alex and Jamie walk to the lake.', es: 'Papá, Alex y Jamie caminan hacia el lago.' } },
    rules: { file: '02-rules.webp',
      shows: 'Dad kneels and points out at the water toward the line of buoys. Jamie and Alex listen.',
      alt: { en: 'Dad points at the buoys.', es: 'Papá señala las boyas.' } },
    jackets: { file: '03-jackets.webp',
      shows: 'Dad kneels and checks Jamie’s life jacket by lifting at the shoulders. Alex, in a life jacket, buckles the straps.',
      alt: { en: 'Dad checks the life jackets.', es: 'Papá revisa los chalecos salvavidas.' } },
    play: { file: '04-play.webp',
      shows: 'Alex and Jamie stand waist-deep in the lake inside the buoys, tossing a beach ball. Dad stands on the sand with his arms folded, watching.',
      alt: { en: 'Alex and Jamie play ball in the water. Dad watches.', es: 'Alex y Jamie juegan con una pelota en el agua. Papá vigila.' } },
    raft: { file: '05-raft.webp',
      shows: 'Jamie points excitedly at a wooden raft floating far out, past the line of buoys. Alex looks at it in surprise.',
      alt: { en: 'Jamie points at a raft past the buoys.', es: 'Jamie señala una plataforma más allá de las boyas.' } },
    think: { file: '06-think.webp',
      shows: 'Close-up: Alex stands in the water with a hand on the tummy and a worried, thinking face, looking out at the raft past the buoys.',
      alt: { en: 'Alex feels worried and thinks.', es: 'Alex se preocupa y piensa.' } },
    say: { file: '07-say.webp',
      shows: 'In the water, Alex holds up a hand and talks to Jamie calmly. Jamie frowns.',
      alt: { en: 'Alex says no. Jamie frowns.', es: 'Alex dice que no. Jamie frunce el ceño.' } },
    ask: { file: '08-ask.webp',
      shows: 'On the sand by the lifeguard tower, the lifeguard (a bear in a red GUARD shirt) kneels and talks with Alex and Jamie.',
      alt: { en: 'Alex and Jamie talk with the lifeguard.', es: 'Alex y Jamie hablan con el salvavidas.' } },
    buddy: { file: '09-buddy.webp',
      shows: 'In the water, Alex and Jamie grab hands and hold them up together, smiling. On the sand, the lifeguard blows a whistle and raises an arm.',
      alt: { en: 'Buddy check! Alex and Jamie hold hands up.', es: '¡Revisión de compañeros! Alex y Jamie levantan las manos juntas.' } },
    thunder: { file: '10-thunder.webp',
      shows: 'Dark storm clouds and a lightning bolt over the lake. Dad, Jamie and Alex walk away from the water across the sand. The lifeguard waves everyone out.',
      alt: { en: 'Thunder! Everyone leaves the water.', es: '¡Truenos! Todos salen del agua.' } },
    home: { file: '11-home.webp',
      shows: 'At home in the living room, rain streaks the window. Dad holds up a swim-lessons flyer. Alex and Jamie smile.',
      alt: { en: 'Dad shows a swim lessons flyer at home.', es: 'En casa, papá muestra un folleto de clases de natación.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'lake', pic: 'lake',
        en: ['On Saturday, Alex and Jamie went to Willow Lake with Dad.', 'Dad carried the cooler.', 'The lake sparkled in the sun.'],
        es: ['El sábado, Alex y Jamie fueron al lago Willow con papá.', 'Papá llevaba la hielera.', 'El lago brillaba con el sol.'] },
      { id: 'rules', pic: 'rules',
        en: ['Dad pointed at the red and white buoys bobbing on the water.', '“Swim inside the buoys, where the lifeguard can see you,” he said.', '“And stay with your buddy.”'],
        es: ['Papá señaló las boyas rojas y blancas que flotaban en el agua.', '“Naden dentro de las boyas, a la vista del salvavidas”, dijo.', '“Y no se separen de su compañero.”'] },
      { id: 'jackets', pic: 'jackets',
        en: ['Alex and Jamie buckled their life jackets.', 'Dad lifted each one by the shoulders. The jackets stayed put and did not slide up over their chins.', '“Snug and safe,” said Dad.'],
        es: ['Alex y Jamie se abrocharon los chalecos salvavidas.', 'Papá levantó cada chaleco por los hombros. Los chalecos no se movieron ni subieron hasta la barbilla.', '“Bien ajustados y seguros”, dijo papá.'] },
      { id: 'play', pic: 'play',
        en: ['Alex and Jamie waded in up to their waists and tossed a ball.', 'Dad stood at the edge of the water and watched.', 'His phone stayed in the bag.'],
        es: ['Alex y Jamie entraron al agua hasta la cintura y se pasaron una pelota.', 'Papá se quedó en la orilla, vigilando.', 'Su teléfono se quedó en la bolsa.'] },
      { id: 'raft', pic: 'raft',
        en: ['“Look!” said Jamie. A wooden raft floated far out, past the buoys.', '“Let’s swim out there! It’ll be fun!”'],
        es: ['“¡Mira!”, dijo Jamie. Una plataforma de madera flotaba lejos, más allá de las boyas.', '“¡Vamos a nadar hasta allá! ¡Será divertido!”'] },
      { id: 'think', pic: 'think',
        en: ['Alex’s tummy felt tight.', 'Past the buoys, the water gets deep fast.', 'And the lifeguard watches the swimmers inside the buoys.'],
        es: ['Alex sintió la panza apretada.', 'Más allá de las boyas, el agua se hace honda muy rápido.', 'Y el salvavidas cuida a quienes nadan dentro de las boyas.'] },
      { id: 'say', pic: 'say',
        en: ['“No,” said Alex. “That’s past the buoys.', 'Let’s ask the lifeguard first.”', 'Jamie frowned. “Fine.”'],
        es: ['“No”, dijo Alex. “Eso está más allá de las boyas.', 'Primero preguntemos al salvavidas.”', 'Jamie frunció el ceño. “Está bien.”'] },
      { id: 'ask', pic: 'ask',
        en: ['“Thanks for asking!” said the lifeguard.', '“The raft is for strong swimmers who pass the deep-water test. Out there the water is deep and cold.”', '“Okay,” said Jamie. “We’ll stay inside the buoys.”'],
        es: ['“¡Gracias por preguntar!”, dijo el salvavidas.', '“La plataforma es para quienes nadan muy bien y pasan la prueba de agua honda. Allá el agua es honda y fría.”', '“Bueno”, dijo Jamie. “Nos quedamos dentro de las boyas.”'] },
      { id: 'buddy', pic: 'buddy',
        en: ['Tweet! “Buddy check!” called the lifeguard.', 'Every pair of buddies grabbed hands and held them up.', 'The lifeguard counted everyone. All there!'],
        es: ['¡Pííí! “¡Revisión de compañeros!”, gritó el salvavidas.', 'Cada pareja de compañeros se tomó de la mano y la levantó.', 'El salvavidas contó a todos. ¡No faltaba nadie!'] },
      { id: 'thunder', pic: 'thunder',
        en: ['Later, dark clouds rolled in. Rumble! Thunder!', 'Tweet, tweet! “Everybody out of the water!” called the lifeguard.', '“When thunder roars, go indoors,” said Dad.'],
        es: ['Más tarde llegaron nubes oscuras. ¡Brrrum! ¡Truenos!', '¡Pííí, pííí! “¡Todos fuera del agua!”, gritó el salvavidas.', '“Si oyes truenos, ve adentro”, dijo papá.'] },
      { id: 'home', pic: 'home',
        en: ['At home, rain tapped on the window.', '“I’m glad we asked,” said Jamie.', 'Dad held up a flyer. “How about swim lessons? Then someday, the raft!”'],
        es: ['En casa, la lluvia golpeaba la ventana.', '“Qué bueno que preguntamos”, dijo Jamie.', 'Papá mostró un folleto. “¿Qué tal unas clases de natación? ¡Y algún día, la plataforma!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'rules', look: 'rules',
        q: { en: 'Where did Dad say to swim?', es: '¿Dónde dijo papá que nadaran?' },
        choices: [
          { ok: true, icon: '🔴', en: 'Inside the buoys', es: 'Dentro de las boyas' },
          { icon: '⛵', en: 'Out by the sailboat', es: 'Cerca del velero' },
          { icon: '🌊', en: 'Anywhere they want', es: 'Donde quieran' },
        ],
        hint: { en: 'Good try! Look at what Dad pointed at.', es: '¡Buen intento! Mira lo que señaló papá.' },
        why: { en: 'Yes! Inside the buoys, the lifeguard can see you.', es: '¡Sí! Dentro de las boyas, el salvavidas te puede ver.' } },
      { kind: 'infer', after: 'jackets', look: 'jackets',
        q: { en: 'Why did Dad lift the life jackets by the shoulders?', es: '¿Por qué papá levantó los chalecos por los hombros?' },
        choices: [
          { ok: true, icon: '🦺', en: 'To check that they fit snugly', es: 'Para ver si estaban bien ajustados' },
          { icon: '😂', en: 'To tickle them', es: 'Para hacerles cosquillas' },
          { icon: '☀️', en: 'To dry the jackets', es: 'Para secar los chalecos' },
        ],
        hint: { en: 'Good try! Look at what Dad said: “Snug and safe.”', es: '¡Buen intento! Mira lo que dijo papá: “Bien ajustados y seguros”.' },
        why: { en: 'Yes! A life jacket that fits stays put and keeps your head up.', es: '¡Sí! Un chaleco que queda bien no se mueve y te mantiene la cabeza arriba.' } },
      { kind: 'predict', after: 'raft', reveal: 'say',
        q: { en: 'Jamie wants to swim to the raft. What do you think Alex will do?', es: 'Jamie quiere nadar hasta la plataforma. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🙋', en: 'Say no and ask the lifeguard', es: 'Decir que no y preguntar al salvavidas' },
          { icon: '🏊', en: 'Swim out with Jamie', es: 'Nadar con Jamie hasta allá' },
          { icon: '👋', en: 'Let Jamie go alone', es: 'Dejar que Jamie vaya sin compañía' },
        ],
        clueWhy: { en: 'Good thinking! Alex remembered Dad’s rule about the buoys.', es: '¡Bien pensado! Alex recordó la regla de papá sobre las boyas.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'feeling', after: 'think', look: 'think',
        q: { en: 'How did Alex feel about the raft?', es: '¿Qué sintió Alex sobre la plataforma?' },
        choices: [
          { ok: true, icon: '😟', en: 'Worried', es: 'Preocupación' },
          { icon: '🤩', en: 'Excited', es: 'Emoción' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at Alex’s face and hand.', es: '¡Buen intento! Mira la cara y la mano de Alex.' },
        why: { en: 'Yes! Alex felt worried. That feeling can be a warning.', es: '¡Sí! Alex sintió preocupación. Ese sentimiento puede ser una alarma.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🫃', en: 'Alex’s tummy felt tight', es: 'Alex sintió la panza apretada' },
            { icon: '🏐', en: 'Alex was tossing the ball', es: 'Alex estaba pasando la pelota' },
            { icon: '🥱', en: 'Alex yawned', es: 'Alex bostezó' },
          ],
          hint: { en: 'Look at page {page:think}.', es: 'Mira la página {page:think}.' },
          why: { en: 'Yes! A tight tummy can mean “something isn’t safe.”', es: '¡Sí! Una panza apretada puede querer decir “algo no es seguro”.' } } },
      { kind: 'vocab', after: 'buddy', look: 'buddy',
        q: { en: 'What is a buddy check?', es: '¿Qué es una revisión de compañeros?' },
        choices: [
          { ok: true, icon: '🤝', en: 'Buddies hold hands up so everyone can be counted', es: 'Los compañeros levantan las manos para que cuenten a todos' },
          { icon: '🍉', en: 'Snack time', es: 'La hora de la merienda' },
          { icon: '🏁', en: 'A swimming race', es: 'Una carrera de natación' },
        ],
        hint: { en: 'Good try! Look at what the buddies did.', es: '¡Buen intento! Mira lo que hicieron los compañeros.' },
        why: { en: 'Yes! A buddy check helps the lifeguard know everyone is safe.', es: '¡Sí! La revisión de compañeros ayuda al salvavidas a saber que todos están bien.' } },
      { kind: 'cause', after: 'thunder', look: 'thunder',
        q: { en: 'Why did everyone get out of the water?', es: '¿Por qué todos salieron del agua?' },
        choices: [
          { ok: true, icon: '⚡', en: 'Thunder means lightning, and lightning is dangerous near water', es: 'Si hay truenos hay rayos, y los rayos son peligrosos cerca del agua' },
          { icon: '🍔', en: 'Everyone was hungry', es: 'Todos tenían hambre' },
          { icon: '🐟', en: 'The fish wanted a turn', es: 'Los peces querían su turno' },
        ],
        hint: { en: 'Good try! Look at the sky on page {page:thunder}.', es: '¡Buen intento! Mira el cielo en la página {page:thunder}.' },
        why: { en: 'Yes! When thunder roars, go indoors.', es: '¡Sí! Si oyes truenos, ve adentro.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'ask',
        q: { en: 'What did Alex and Jamie do instead of swimming to the raft?', es: '¿Qué hicieron Alex y Jamie en vez de nadar hasta la plataforma?' },
        choices: [
          { ok: true, icon: '🙋', en: 'Asked the lifeguard', es: 'Le preguntaron al salvavidas' },
          { icon: '🏠', en: 'Went straight home', es: 'Se fueron directo a casa' },
          { icon: '🏊', en: 'Swam past the buoys', es: 'Nadaron más allá de las boyas' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Asking a helper first is a smart choice.', es: '¡Sí! Preguntar primero a un ayudante es una buena decisión.' } },
      { kind: 'theme', look: 'rules',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🛟', en: 'Swim where the lifeguard can see you, with a buddy', es: 'Nada donde el salvavidas te vea, con un compañero' },
          { icon: '🏁', en: 'Always swim as fast as you can', es: 'Nada siempre lo más rápido que puedas' },
          { icon: '🙈', en: 'Rafts are boring', es: 'Las plataformas son aburridas' },
        ],
        hint: { en: 'Good try! Think about Dad’s rules.', es: '¡Buen intento! Piensa en las reglas de papá.' },
        why: { en: 'Yes! Inside the buoys, with a buddy, where the lifeguard can see.', es: '¡Sí! Dentro de las boyas, con un compañero, donde el salvavidas te vea.' } },
    ],
    learned: {
      en: ['Swim only where there is a lifeguard, inside the buoys.', 'Always swim with a buddy.', 'Wear a life jacket that fits snugly: it should not slide up over your chin.', 'A grown-up watches the water the whole time, with the phone put away.', 'If something feels unsafe, say no and ask a helper.', 'When thunder roars, go indoors.', 'Swim lessons help you get stronger in the water.'],
      es: ['Nada únicamente donde haya salvavidas, dentro de las boyas.', 'Nada siempre con un compañero.', 'Usa un chaleco salvavidas bien ajustado: no debe subirte hasta la barbilla.', 'Un adulto mira el agua todo el tiempo, sin el teléfono.', 'Si algo no te parece seguro, di que no y pregunta a un ayudante.', 'Si oyes truenos, ve adentro.', 'Las clases de natación te ayudan a nadar mejor.'],
    },
  };

  BOOK_STORIES['water-safety--inside-the-buoys'] = {
    topic: 'water-safety',
    title: { en: 'Inside the Buoys', es: 'Dentro de las boyas' },
    blurb: { en: 'A new story: a lake day, a raft past the buoys, and a buddy who asks first.', es: 'Un cuento nuevo: un día en el lago, una plataforma más allá de las boyas y alguien que pregunta primero.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
