/* ==========================================================================
   Hero Stories: "Alex Stops and Stays" — an ORIGINAL picture book for the
   If I Get Separated lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex and Dad build a sandcastle at the lake beach. Dad's rule: if you
   can't see me, stop and stay, and call my name. Alex chases a beach ball
   and can't see Dad. Alex stops, breathes, stays out of the water, calls
   "Dad!" and goes to the lifeguard, a helper. Alex tells the lifeguard what
   Dad looks like (a big straw hat). The lifeguard blows the whistle and
   waves; Dad comes. Together they pick the lifeguard chair as the meeting
   spot.

   Safety guidance (National Center for Missing & Exploited Children,
   KidSmartz): if you are lost, stop and stay where you are (don't wander
   off to look); call your grown-up's name; ask a helper such as a worker or
   lifeguard, or a mom with kids. Stay away from the water without your
   grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/lost-safety--stop-and-stay/, painted from the Hero Movie world by
   videos/books/lost-stop-and-stay (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) and Dad (tall grey-lilac bunny, straw sun hat, green striped polo) smile by a sandcastle at the lake beach.',
      alt: { en: 'Alex and Dad smile by a sandcastle at the beach.', es: 'Alex y papá sonríen junto a un castillo de arena en la playa.' } },
    castle: { file: '01-castle.webp',
      shows: 'Alex and Dad build a sandcastle on the sand. A beach umbrella stands behind them.',
      alt: { en: 'Alex and Dad build a sandcastle.', es: 'Alex y papá hacen un castillo de arena.' } },
    rule: { file: '02-rule.webp',
      shows: 'Dad kneels and holds up one hand like a stop sign, talking to Alex. Alex listens.',
      alt: { en: 'Dad tells Alex the rule.', es: 'Papá le dice la regla a Alex.' } },
    ball: { file: '03-ball.webp',
      shows: 'A striped beach ball rolls away across the sand. Alex runs after it.',
      alt: { en: 'Alex runs after a beach ball.', es: 'Alex corre detrás de una pelota de playa.' } },
    lost: { file: '04-lost.webp',
      shows: 'Alex stands alone on the sand among beach umbrellas, holding the ball, looking around with a worried face. Dad is not in sight.',
      alt: { en: 'Alex looks around. Dad is not there.', es: 'Alex mira alrededor. Papá no está.' } },
    stop: { file: '05-stop.webp',
      shows: 'Alex stands still, both feet planted, eyes closed, taking a big breath (breath lines).',
      alt: { en: 'Alex stands still and takes a big breath.', es: 'Alex se queda en su lugar y respira hondo.' } },
    call: { file: '06-call.webp',
      shows: 'Alex cups both hands around the mouth and calls out in a big voice (sound lines).',
      alt: { en: 'Alex calls, “Dad!”', es: 'Alex grita: “¡Papá!”' } },
    helper: { file: '07-helper.webp',
      shows: 'Alex walks over to the lifeguard (a bear in a red shirt with a whistle) standing by the tall lifeguard chair.',
      alt: { en: 'Alex walks to the lifeguard.', es: 'Alex camina hacia el salvavidas.' } },
    ask: { file: '08-ask.webp',
      shows: 'The lifeguard kneels down to talk to Alex. Alex holds a hand up high over the head to show a big hat.',
      alt: { en: 'Alex tells the lifeguard about Dad’s big hat.', es: 'Alex le cuenta al salvavidas sobre el sombrero grande de papá.' } },
    whistle: { file: '09-whistle.webp',
      shows: 'The lifeguard blows the whistle and waves one arm high. Alex stands beside the lifeguard.',
      alt: { en: 'The lifeguard blows the whistle and waves.', es: 'El salvavidas toca el silbato y saluda con la mano.' } },
    hug: { file: '10-hug.webp',
      shows: 'Dad kneels and hugs Alex. The lifeguard smiles nearby.',
      alt: { en: 'Dad hugs Alex.', es: 'Papá abraza a Alex.' } },
    spot: { file: '11-spot.webp',
      shows: 'Alex and Dad stand by the tall lifeguard chair. Alex points up at it: their meeting spot.',
      alt: { en: 'Alex points to the lifeguard chair. It is their meeting spot.', es: 'Alex señala la silla del salvavidas. Es su lugar de encuentro.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'castle', pic: 'castle',
        en: ['Alex and Dad went to the beach.', 'They made a big sandcastle.'],
        es: ['Alex y papá fueron a la playa.', 'Hicieron un castillo de arena grande.'] },
      { id: 'rule', pic: 'rule',
        en: ['Dad said, “If you can’t see me, stop and stay.', 'Then call my name.”', '“Stop and stay,” said Alex.'],
        es: ['Papá dijo: “Si no me ves, detente y espera ahí.', 'Luego di mi nombre en voz alta.”', '“Me detengo y espero”, dijo Alex.'] },
      { id: 'ball', pic: 'ball',
        en: ['Whoosh! The wind blew the beach ball.', 'Alex ran after it.'],
        es: ['¡Fiu! El viento se llevó la pelota.', 'Alex corrió detrás de ella.'] },
      { id: 'lost', pic: 'lost',
        en: ['Alex got the ball.', 'Then Alex looked around.', 'Where was Dad? Alex felt scared.'],
        es: ['Alex agarró la pelota.', 'Luego Alex miró alrededor.', '¿Dónde estaba papá? Alex sintió miedo.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex remembered: stop and stay.', 'Alex stood still.', 'Alex took a big breath.'],
        es: ['Alex recordó: me detengo y espero.', 'Alex no se movió.', 'Alex respiró hondo.'] },
      { id: 'call', pic: 'call',
        en: ['“Dad! Dad!” Alex called in a big voice.', 'Alex did not go near the water.'],
        es: ['“¡Papá! ¡Papá!”, gritó Alex con voz fuerte.', 'Alex no se acercó al agua.'] },
      { id: 'helper', pic: 'helper',
        en: ['Alex saw the lifeguard in a red shirt.', 'A lifeguard is a helper.', 'The lifeguard was close by.'],
        es: ['Alex vio al salvavidas con camisa roja.', 'Un salvavidas es un ayudante.', 'El salvavidas estaba cerca.'] },
      { id: 'ask', pic: 'ask',
        en: ['“I can’t find my dad,” said Alex.', '“What does your dad look like?” asked the lifeguard.', '“He has a big straw hat!”'],
        es: ['“No encuentro a mi papá”, dijo Alex.', '“¿Cómo es tu papá?”, preguntó el salvavidas.', '“¡Tiene un sombrero de paja grande!”'] },
      { id: 'whistle', pic: 'whistle',
        en: ['The lifeguard blew the whistle. Tweet!', 'The lifeguard waved and waved.'],
        es: ['El salvavidas tocó el silbato. ¡Pííí!', 'El salvavidas saludó y saludó con la mano.'] },
      { id: 'hug', pic: 'hug',
        en: ['Here came Dad in his big straw hat!', 'Dad gave Alex a big hug.', '“You stopped and stayed. And you found a helper!”'],
        es: ['¡Ahí venía papá con su sombrero de paja grande!', 'Papá le dio un abrazo grande a Alex.', '“Te detuviste y esperaste. ¡Y buscaste a un ayudante!”'] },
      { id: 'spot', pic: 'spot',
        en: ['Dad pointed to the tall lifeguard chair.', '“This is our meeting spot,” said Dad.', '“Stop, stay, and find a helper!” said Alex.'],
        es: ['Papá señaló la silla alta del salvavidas.', '“Este es nuestro lugar de encuentro”, dijo papá.', '“¡Me detengo, espero y busco a un ayudante!”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'recall', after: 'rule', look: 'rule',
        q: { en: 'What is Dad’s rule?', es: '¿Cuál es la regla de papá?' },
        choices: [
          { ok: true, icon: '✋', en: 'Stop and stay', es: 'Detente y espera' },
          { icon: '🏃', en: 'Run and look', es: 'Corre y busca' },
        ],
        hint: { en: 'Good try! Look at what Dad said.', es: '¡Buen intento! Mira lo que dijo papá.' },
        why: { en: 'Yes! If you can’t see your grown-up, stop and stay.', es: '¡Sí! Si no ves a tu adulto, detente y espera.' } },
      { kind: 'predict', after: 'lost', reveal: 'stop',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '✋', en: 'Stop and stay', es: 'Detenerse y esperar' },
          { icon: '🏃', en: 'Run all over the beach', es: 'Correr por toda la playa' },
        ],
        clueWhy: { en: 'Good thinking! Alex remembered Dad’s rule.', es: '¡Bien pensado! Alex recordó la regla de papá.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'feeling', after: 'lost', look: 'lost',
        q: { en: 'How did Alex feel?', es: '¿Qué sintió Alex?' },
        choices: [
          { ok: true, icon: '😟', en: 'Scared', es: 'Miedo' },
          { icon: '😄', en: 'Silly', es: 'Risa' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt scared. A big breath can help.', es: '¡Sí! Alex sintió miedo. Respirar hondo puede ayudar.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '👀', en: 'Alex could not see Dad', es: 'Alex no podía ver a papá' },
            { icon: '🏰', en: 'Alex made a sandcastle', es: 'Alex hizo un castillo de arena' },
          ],
          hint: { en: 'Look at page {page:lost}.', es: 'Mira la página {page:lost}.' },
          why: { en: 'Yes! Alex could not see Dad.', es: '¡Sí! Alex no podía ver a papá.' } } },
      { kind: 'vocab', after: 'helper', look: 'helper',
        q: { en: 'Who is a helper at the beach?', es: '¿Quién es un ayudante en la playa?' },
        choices: [
          { ok: true, icon: '🛟', en: 'The lifeguard', es: 'El salvavidas' },
          { icon: '🦀', en: 'A crab', es: 'Un cangrejo' },
        ],
        hint: { en: 'Good try! Look at who wears a red shirt.', es: '¡Buen intento! Mira quién tiene camisa roja.' },
        why: { en: 'Yes! Lifeguards help people at the beach.', es: '¡Sí! Los salvavidas ayudan a la gente en la playa.' } },
      { kind: 'cause', after: 'whistle', look: 'whistle',
        q: { en: 'Why did the lifeguard blow the whistle?', es: '¿Por qué el salvavidas tocó el silbato?' },
        choices: [
          { ok: true, icon: '👋', en: 'So Dad could find Alex', es: 'Para que papá encontrara a Alex' },
          { icon: '🎵', en: 'To play a song', es: 'Para tocar una canción' },
        ],
        hint: { en: 'Good try! Look at what happened next.', es: '¡Buen intento! Mira lo que pasó después.' },
        why: { en: 'Yes! The whistle and the waving helped Dad find Alex.', es: '¡Sí! El silbato y el saludo ayudaron a papá a encontrar a Alex.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'ball',
        q: { en: 'What happened first?', es: '¿Qué pasó primero?' },
        choices: [
          { ok: true, icon: '🏐', en: 'Alex ran after the ball', es: 'Alex corrió detrás de la pelota' },
          { icon: '🤗', en: 'Dad hugged Alex', es: 'Papá abrazó a Alex' },
        ],
        hint: { en: 'Good try! The hug came later.', es: '¡Buen intento! El abrazo fue después.' },
        why: { en: 'Yes! First the ball. The hug came later.', es: '¡Sí! Primero la pelota. El abrazo fue después.' } },
      { kind: 'recall', look: 'ask',
        q: { en: 'What does Dad wear on his head?', es: '¿Qué usa papá en la cabeza?' },
        choices: [
          { ok: true, icon: '👒', en: 'A big straw hat', es: 'Un sombrero de paja grande' },
          { icon: '⛑️', en: 'A helmet', es: 'Un casco' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Telling a helper what your grown-up looks like helps them find you.', es: '¡Sí! Decirle a un ayudante cómo es tu adulto ayuda a que te encuentren.' } },
    ],
    learned: {
      en: ['If you can’t see your grown-up, stop and stay.', 'Take a big breath.', 'Call your grown-up’s name in a big voice.', 'Stay away from the water.', 'Find a helper, like a lifeguard or a worker.', 'Tell the helper what your grown-up looks like.', 'Pick a meeting spot with your grown-up.'],
      es: ['Si no ves a tu adulto, detente y espera.', 'Respira hondo.', 'Di el nombre de tu adulto con voz fuerte.', 'Aléjate del agua.', 'Busca a un ayudante, como un salvavidas o un trabajador.', 'Dile al ayudante cómo es tu adulto.', 'Escoge un lugar de encuentro con tu adulto.'],
    },
  };

  BOOK_STORIES['lost-safety--stop-and-stay'] = {
    topic: 'lost-safety',
    title: { en: 'Alex Stops and Stays', es: 'Alex se detiene y espera' },
    blurb: { en: 'A new story: a windy beach, a runaway ball, and a lifeguard who helps.', es: 'Un cuento nuevo: una playa con viento, una pelota que se escapa y un salvavidas que ayuda.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
