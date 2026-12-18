/* ==========================================================================
   Hero Stories: "Blow Out the Candle" — an ORIGINAL picture book for the
   Finding My Calm lesson (not the Hero Movie or lesson story).
   The K–1st grade story (band 0) of the lesson's three original stories.

   Alex builds a tall block tower. Jamie bumps it by accident and it falls.
   Alex feels mad: a hot face and tight fists. Mom names the feeling ("It's
   OK to feel mad") and breathes with Alex: smell the flower (in through the
   nose), blow out the candle (out through the mouth), five times. Calm
   again, Alex uses words: "I feel mad. Please be careful by my blocks."
   Jamie says sorry, and they build an even taller tower.

   Guidance (CASEL social-emotional learning; Zones of Regulation-style
   body clues; AAP on helping young children with big feelings): name the
   feeling and say it's OK to have it; notice body clues; use simple,
   concrete breathing (flower and candle); calm the body first, then use
   words to solve the problem.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/selfregulation-safety--blow-out-the-candle/, painted from the
   Hero Movie world by videos/books/selfreg-candles.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) holds a pink flower to the nose, eyes closed, breathing in. A tall tower of colorful blocks stands nearby. Jamie (a deer in a teal hoodie) smiles.',
      alt: { en: 'Alex smells a flower next to a tall block tower.', es: 'Alex huele una flor junto a una torre alta de bloques.' } },
    build: { file: '01-build.webp',
      shows: 'Alex grins and holds up a red block, about to put it on top of a tall tower. Jamie watches, smiling.',
      alt: { en: 'Alex builds a tall tower.', es: 'Alex hace una torre alta.' } },
    crash: { file: '02-crash.webp',
      shows: 'The tower is falling over, blocks flying. Jamie, mouth open, has just bumped it. Alex looks surprised.',
      alt: { en: 'The tower falls down.', es: 'La torre se cae.' } },
    mad: { file: '03-mad.webp',
      shows: 'Blocks lie scattered on the floor. Alex has angry eyebrows, red cheeks, red hot lines rising from the head, and tight fists. Jamie looks worried.',
      alt: { en: 'Alex feels mad.', es: 'Alex siente enojo.' } },
    mom: { file: '04-mom.webp',
      shows: 'Mom (bunny in a teal dotted dress) comes over, smiling gently, with an open hand. Alex still has angry eyebrows and hot lines.',
      alt: { en: 'Mom comes to help Alex.', es: 'Mamá viene a ayudar a Alex.' } },
    flower: { file: '05-flower.webp',
      shows: 'Alex and Mom each hold a pink flower to the nose, eyes closed, breathing in.',
      alt: { en: 'Alex and Mom smell the flower.', es: 'Alex y mamá huelen la flor.' } },
    candle: { file: '06-candle.webp',
      shows: 'Alex holds up one finger like a little candle with a flame and blows on it; soft blue breath lines go toward the flame. Mom holds up a finger too.',
      alt: { en: 'Alex blows out the candle.', es: 'Alex apaga la vela soplando.' } },
    calm: { file: '07-calm.webp',
      shows: 'Alex smiles softly next to Mom. Above them, five blue dots in a row show five breaths.',
      alt: { en: 'Alex feels calm after five breaths.', es: 'Alex siente calma después de cinco respiraciones.' } },
    words: { file: '08-words.webp',
      shows: 'Alex talks to Jamie with an open hand. A speech balloon shows a red mad face and two fallen blocks. Jamie listens.',
      alt: { en: 'Alex tells Jamie, “I feel mad.”', es: 'Alex le dice a Jamie: “Siento enojo”.' } },
    sorry: { file: '09-sorry.webp',
      shows: 'Jamie looks sorry, one hand up by the chin. Alex smiles. The fallen blocks are still on the floor.',
      alt: { en: 'Jamie says sorry.', es: 'Jamie pide perdón.' } },
    rebuild: { file: '10-rebuild.webp',
      shows: 'Alex puts a block on top of a new tower. Jamie holds the next block, grinning.',
      alt: { en: 'Alex and Jamie build a new tower.', es: 'Alex y Jamie hacen una torre nueva.' } },
    cheer: { file: '11-cheer.webp',
      shows: 'Alex and Jamie laugh and high-five. A very tall tower stands nearby. Mom cheers with a raised fist.',
      alt: { en: 'Alex and Jamie high-five.', es: 'Alex y Jamie chocan la mano.' } },
  };

  /* ---------------- K–1st grade ---------------- */
  const L1 = {
    pages: [
      { id: 'build', pic: 'build',
        en: ['Alex built a tall, tall tower.', 'One block, two blocks, six blocks!', 'Jamie watched. “Wow!”'],
        es: ['Alex hizo una torre muy, muy alta.', 'Un bloque, dos bloques, ¡seis bloques!', 'Jamie miraba. “¡Guau!”'] },
      { id: 'crash', pic: 'crash',
        en: ['Jamie came closer to see.', 'Oops! Jamie’s arm bumped the tower.', 'CRASH! The blocks fell down.'],
        es: ['Jamie se acercó para ver.', '¡Uy! El brazo de Jamie chocó con la torre.', '¡CATAPLÚN! Los bloques se cayeron.'] },
      { id: 'mad', pic: 'mad',
        en: ['Alex felt MAD.', 'Alex’s face felt hot. Alex’s hands made tight fists.', 'Alex wanted to yell and kick the blocks.'],
        es: ['Alex sintió mucho enojo.', 'Alex sentía la cara caliente. Sus manos hicieron puños apretados.', 'Alex quería gritar y patear los bloques.'] },
      { id: 'mom', pic: 'mom',
        en: ['Mom came over.', '“You feel mad,” Mom said. “It’s OK to feel mad.”', '“Let’s calm your body first. Do it with me.”'],
        es: ['Mamá se acercó.', '“Sientes enojo”, dijo mamá. “Está bien sentir enojo.”', '“Primero vamos a calmar tu cuerpo. Hazlo conmigo.”'] },
      { id: 'flower', pic: 'flower',
        en: ['“Smell the flower,” said Mom.', 'Alex breathed in slowly through the nose.', 'Sniff, sniff… ahhh.'],
        es: ['“Huele la flor”, dijo mamá.', 'Alex respiró despacio por la nariz.', 'Snif, snif… ahhh.'] },
      { id: 'candle', pic: 'candle',
        en: ['“Now blow out the candle,” said Mom.', 'Alex blew out slowly through the mouth.', 'Whooo.'],
        es: ['“Ahora apaga la vela soplando”, dijo mamá.', 'Alex sopló despacio por la boca.', 'Fuuuu.'] },
      { id: 'calm', pic: 'calm',
        en: ['Smell the flower. Blow out the candle.', 'Alex did it one, two, three, four, five times.', 'Alex’s hands opened. Alex’s face felt cool.'],
        es: ['Huele la flor. Apaga la vela.', 'Alex lo hizo una, dos, tres, cuatro, cinco veces.', 'Las manos de Alex se abrieron. Su cara se sentía fresca.'] },
      { id: 'words', pic: 'words',
        en: ['Now Alex could use words.', '“Jamie, I feel mad. My tower fell down.”', '“Please be careful by my blocks.”'],
        es: ['Ahora Alex podía usar palabras.', '“Jamie, siento enojo. Mi torre se cayó.”', '“Por favor, ten cuidado cerca de mis bloques.”'] },
      { id: 'sorry', pic: 'sorry',
        en: ['“I’m sorry,” said Jamie. “It was an accident.”', '“Can I help you build it again?”', 'Alex nodded. “OK!”'],
        es: ['“Perdón”, dijo Jamie. “Fue sin querer.”', '“¿Te ayudo a hacerla otra vez?”', 'Alex dijo que sí con la cabeza. “¡Bueno!”'] },
      { id: 'rebuild', pic: 'rebuild',
        en: ['Alex and Jamie built a new tower.', 'Alex put a block on top. Jamie held the next one.', 'Up, up, up it went!'],
        es: ['Alex y Jamie hicieron una torre nueva.', 'Alex puso un bloque arriba. Jamie tenía el siguiente.', '¡Arriba, arriba, arriba!'] },
      { id: 'cheer', pic: 'cheer',
        en: ['The new tower was even taller!', 'Alex and Jamie gave a high five.', '“You calmed your body, then used your words,” said Mom.'],
        es: ['¡La torre nueva era todavía más alta!', 'Alex y Jamie chocaron la mano.', '“Calmaste tu cuerpo y luego usaste tus palabras”, dijo mamá.'] },
    ],
    questions: [
      { kind: 'recall', after: 'crash', look: 'crash',
        q: { en: 'What made the tower fall?', es: '¿Por qué se cayó la torre?' },
        choices: [
          { ok: true, icon: '💥', en: 'Jamie’s arm bumped it', es: 'El brazo de Jamie chocó con ella' },
          { icon: '🐶', en: 'A dog jumped on it', es: 'Un perro se le subió' },
        ],
        hint: { en: 'Good try! Look at page {page:crash}.', es: '¡Buen intento! Mira la página {page:crash}.' },
        why: { en: 'Yes! Jamie bumped it by accident.', es: '¡Sí! Jamie chocó con ella sin querer.' } },
      { kind: 'feeling', after: 'mad', look: 'mad',
        q: { en: 'How did Alex feel when the tower fell?', es: '¿Qué sintió Alex cuando se cayó la torre?' },
        choices: [
          { ok: true, icon: '😠', en: 'Mad', es: 'Enojo' },
          { icon: '😄', en: 'Happy', es: 'Alegría' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt mad. That’s OK. Everyone feels mad sometimes.', es: '¡Sí! Alex sintió enojo. Está bien. Todos sentimos enojo a veces.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '✊', en: 'Alex’s face is hot and the hands are tight fists', es: 'Alex tiene la cara caliente y las manos en puños' },
            { icon: '😁', en: 'Alex is smiling', es: 'Alex está sonriendo' },
          ],
          hint: { en: 'Look at page {page:mad}.', es: 'Mira la página {page:mad}.' },
          why: { en: 'Yes! A hot face and tight fists are body clues for mad.', es: '¡Sí! La cara caliente y los puños apretados son pistas del cuerpo que muestran enojo.' } } },
      { kind: 'predict', after: 'mom', reveal: 'flower',
        q: { en: 'What do you think Mom and Alex will do?', es: '¿Qué crees que harán mamá y Alex?' },
        choices: [
          { clue: true, icon: '🌬️', en: 'Take slow breaths', es: 'Respirar despacio' },
          { icon: '📣', en: 'Yell together', es: 'Gritar' },
        ],
        clueWhy: { en: 'Good thinking! Mom said, “Let’s calm your body first.”', es: '¡Bien pensado! Mamá dijo: “Primero vamos a calmar tu cuerpo”.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'vocab', after: 'calm', look: 'calm',
        q: { en: 'Alex felt calm. What does “calm” mean?', es: 'Alex sintió calma. ¿Qué quiere decir “calma”?' },
        choices: [
          { ok: true, icon: '😌', en: 'Your body feels quiet and slow', es: 'Tu cuerpo se siente tranquilo y lento' },
          { icon: '🔥', en: 'Your body feels hot and fast', es: 'Tu cuerpo se siente caliente y rápido' },
        ],
        hint: { en: 'Good try! Look at Alex’s hands and face on page {page:calm}.', es: '¡Buen intento! Mira las manos y la cara de Alex en la página {page:calm}.' },
        why: { en: 'Yes! Calm means your body is quiet and slow again.', es: '¡Sí! Calma quiere decir que tu cuerpo está tranquilo y lento otra vez.' } },
      { kind: 'cause', after: 'words', look: 'calm',
        q: { en: 'Why could Alex talk to Jamie with calm words?', es: '¿Por qué Alex pudo hablar con Jamie con palabras tranquilas?' },
        choices: [
          { ok: true, icon: '🌸', en: 'Alex took slow breaths first', es: 'Alex respiró despacio primero' },
          { icon: '🍪', en: 'Alex ate a cookie', es: 'Alex se comió una galleta' },
        ],
        hint: { en: 'Good try! Look at page {page:calm}.', es: '¡Buen intento! Mira la página {page:calm}.' },
        why: { en: 'Yes! Calm your body first. Then words come easier.', es: '¡Sí! Primero calma tu cuerpo. Así es más fácil usar palabras.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'flower',
        q: { en: 'What did Alex do first to calm down?', es: '¿Qué hizo Alex primero para calmarse?' },
        choices: [
          { ok: true, icon: '🌸', en: 'Smell the flower (breathe in slowly)', es: 'Oler la flor (respirar despacio)' },
          { icon: '🧱', en: 'Build a new tower', es: 'Hacer una torre nueva' },
        ],
        hint: { en: 'Good try! Look at page {page:flower}.', es: '¡Buen intento! Mira la página {page:flower}.' },
        why: { en: 'Yes! First Alex calmed down. The new tower came later.', es: '¡Sí! Primero Alex se calmó. La torre nueva vino después.' } },
      { kind: 'theme', look: 'cheer',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🕯️', en: 'When you feel mad, breathe slowly, then use words', es: 'Cuando sientas enojo, respira despacio y luego usa palabras' },
          { icon: '🚫', en: 'Never build tall towers', es: 'Nunca hagas torres altas' },
        ],
        hint: { en: 'Good try! Look at what Mom said at the end.', es: '¡Buen intento! Mira lo que dijo mamá al final.' },
        why: { en: 'Yes! Calm your body, then use your words.', es: '¡Sí! Calma tu cuerpo y luego usa tus palabras.' } },
    ],
    learned: {
      en: ['It’s OK to feel mad.', 'Mad can feel like a hot face and tight fists.', 'Smell the flower: breathe in slowly through your nose.', 'Blow out the candle: breathe out slowly through your mouth.', 'Do it five times.', 'When your body is calm, use words to say how you feel.'],
      es: ['Está bien sentir enojo.', 'El enojo se puede sentir como la cara caliente y los puños apretados.', 'Huele la flor: respira despacio por la nariz.', 'Apaga la vela: saca el aire despacio por la boca.', 'Hazlo cinco veces.', 'Cuando tu cuerpo esté en calma, usa palabras para decir lo que sientes.'],
    },
  };

  BOOK_STORIES['selfregulation-safety--blow-out-the-candle'] = {
    topic: 'selfregulation-safety',
    title: { en: 'Blow Out the Candle', es: 'Apaga la vela' },
    blurb: { en: 'A new story: a tall block tower, a big CRASH, and a breathing trick that helps Alex feel calm again.', es: 'Un cuento nuevo: una torre alta de bloques, un gran ¡CATAPLÚN! y un truco para respirar que ayuda a Alex a sentir calma otra vez.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
