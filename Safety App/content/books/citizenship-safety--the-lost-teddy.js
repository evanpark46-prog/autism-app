/* ==========================================================================
   Hero Stories: "The Lost Teddy" — an ORIGINAL picture book for the
   Being a Good Bystander (citizenship) lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   At recess, Alex finds a teddy bear in the sand. Finn and Ruby run past
   ("Not mine!"). Then Alex hears crying by the swings: a little kid, Pip, is
   looking all around. Alex does not just watch: Alex walks over and asks,
   "Are you okay? Is this your teddy?" Pip hugs the teddy. Ms. Dot says,
   "You saw someone sad, and you helped."

   Guidance (bystander basics for young children: notice when someone is sad
   or hurt; don't just watch; ask "Are you okay?"; help or get a grown-up).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/citizenship-safety--the-lost-teddy/, painted from the Hero Movie
   world by videos/books/citi-teddy.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the playground, Alex (lavender-white bunny, yellow hoodie) smiles next to Pip (a little panda), who hugs a brown teddy bear.',
      alt: { en: 'Alex, Pip and the teddy bear.', es: 'Alex, Pip y el osito de peluche.' } },
    find: { file: '01-find.webp',
      shows: 'On the playground, Alex holds up a small brown teddy bear with sand on it and looks curious.',
      alt: { en: 'Alex finds a teddy bear.', es: 'Alex encuentra un osito de peluche.' } },
    pass: { file: '02-pass.webp',
      shows: 'Finn (a fox) and Ruby (a mouse) run past Alex, playing tag. Alex holds the teddy.',
      alt: { en: 'Finn and Ruby run by.', es: 'Finn y Ruby pasan corriendo.' } },
    cry: { file: '03-cry.webp',
      shows: 'By the swings, Pip, a little panda, cries and looks around. Tears roll down.',
      alt: { en: 'Pip is crying by the swings.', es: 'Pip llora junto a los columpios.' } },
    think: { file: '04-think.webp',
      shows: 'Alex looks from the teddy to Pip, thinking. A thought bubble shows the teddy next to Pip.',
      alt: { en: 'Alex thinks.', es: 'Alex piensa.' } },
    ask: { file: '05-ask.webp',
      shows: 'Alex walks up to Pip and holds out the teddy with a kind face.',
      alt: { en: '“Is this your teddy?”', es: '“¿Este osito es tuyo?”' } },
    hug: { file: '06-hug.webp',
      shows: 'Pip hugs the teddy tight with a big smile. Little hearts float up. Alex smiles.',
      alt: { en: 'Pip hugs the teddy.', es: 'Pip abraza el osito.' } },
    dot: { file: '07-dot.webp',
      shows: 'Ms. Dot (a duck in a green vest with a whistle) smiles and gives Alex a thumbs-up.',
      alt: { en: 'Ms. Dot is proud of Alex.', es: 'La señora Dot felicita a Alex.' } },
    wave: { file: '08-wave.webp',
      shows: 'Pip waves, holding the teddy. Alex waves back, smiling.',
      alt: { en: 'Pip and Alex wave.', es: 'Pip y Alex se despiden.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'find', pic: 'find',
        en: ['At recess, Alex found a teddy bear in the sand.', 'Whose teddy is this?'],
        es: ['En el recreo, Alex encontró un osito de peluche en la arena.', '¿De quién será este osito?'] },
      { id: 'pass', pic: 'pass',
        en: ['“Not mine!” said Finn, and ran by.', 'Ruby ran by too.'],
        es: ['“¡No es mío!”, dijo Finn, y pasó corriendo.', 'Ruby también pasó corriendo.'] },
      { id: 'cry', pic: 'cry',
        en: ['Then Alex heard crying by the swings.', 'A little kid named Pip was looking all around.'],
        es: ['Entonces Alex oyó un llanto junto a los columpios.', 'Una niña pequeña llamada Pip buscaba por todos lados.'] },
      { id: 'think', pic: 'think',
        en: ['Alex thought, “Maybe Pip lost this teddy.”', 'Alex did not just watch. Alex went to help.'],
        es: ['Alex pensó: “Tal vez Pip perdió este osito”.', 'Alex no se quedó mirando nada más. Alex fue a ayudar.'] },
      { id: 'ask', pic: 'ask',
        en: ['“Are you okay?” asked Alex.', '“Is this your teddy?”'],
        es: ['“¿Estás bien?”, preguntó Alex.', '“¿Este osito es tuyo?”'] },
      { id: 'hug', pic: 'hug',
        en: ['Pip hugged the teddy tight.', '“My teddy! Thank you!”'],
        es: ['Pip abrazó fuerte el osito.', '“¡Mi osito! ¡Gracias!”'] },
      { id: 'dot', pic: 'dot',
        en: ['Ms. Dot came over. “Alex, you saw someone sad, and you helped.', 'That is what a good helper does!”'],
        es: ['La señora Dot se acercó. “Alex, viste a alguien triste y le ayudaste.', '¡Eso es lo que hace una buena ayuda!”'] },
      { id: 'wave', pic: 'wave',
        en: ['Pip waved bye-bye, holding the teddy.', 'Alex waved back and felt warm inside.'],
        es: ['Pip dijo adiós con la mano, con su osito.', 'Alex le dijo adiós también y sintió calorcito por dentro.'] },
    ],
    questions: [
      { kind: 'recall', after: 'find', look: 'find',
        q: { en: 'What did Alex find in the sand?', es: '¿Qué encontró Alex en la arena?' },
        choices: [
          { ok: true, icon: '🧸', en: 'A teddy bear', es: 'Un osito de peluche' },
          { icon: '⚽', en: 'A ball', es: 'Una pelota' },
        ],
        hint: { en: 'Good try! Look at page {page:find}.', es: '¡Buen intento! Mira la página {page:find}.' },
        why: { en: 'Yes! Alex found a teddy bear.', es: '¡Sí! Alex encontró un osito de peluche.' } },
      { kind: 'recall', after: 'pass', look: 'pass',
        q: { en: 'What did Finn and Ruby do?', es: '¿Qué hicieron Finn y Ruby?' },
        choices: [
          { icon: '🤝', en: 'Helped find the owner', es: 'Ayudaron a buscar al dueño' },
          { ok: true, icon: '🏃', en: 'Ran by', es: 'Pasaron corriendo' },
        ],
        hint: { en: 'Good try! Look at page {page:pass}.', es: '¡Buen intento! Mira la página {page:pass}.' },
        why: { en: 'Yes! They just ran by.', es: '¡Sí! Solo pasaron corriendo.' } },
      { kind: 'feeling', after: 'cry', look: 'cry',
        q: { en: 'How did Pip feel?', es: '¿Cómo se sentía Pip?' },
        choices: [
          { ok: true, icon: '😢', en: 'Sad', es: 'Triste' },
          { icon: '🤪', en: 'Silly', es: 'Con ganas de jugar' },
        ],
        hint: { en: 'Good try! Look at Pip’s face on page {page:cry}.', es: '¡Buen intento! Mira la cara de Pip en la página {page:cry}.' },
        why: { en: 'Yes! Pip was crying. Pip was sad.', es: '¡Sí! Pip lloraba. Estaba triste.' } },
      { kind: 'predict', after: 'think', reveal: 'ask',
        q: { en: 'Alex went to help! What do you think Alex will do?', es: '¡Alex fue a ayudar! ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🧸', en: 'Ask Pip and give back the teddy', es: 'Preguntarle a Pip y devolverle el osito' },
          { icon: '🙈', en: 'Hide the teddy', es: 'Esconder el osito' },
        ],
        clueWhy: { en: 'Good thinking! Alex wants to help Pip.', es: '¡Bien pensado! Alex quiere ayudar a Pip.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'hug', look: 'hug',
        q: { en: 'How did Pip feel with the teddy back?', es: '¿Cómo se sintió Pip con su osito?' },
        choices: [
          { icon: '😠', en: 'Mad', es: 'Con enojo' },
          { ok: true, icon: '😊', en: 'Happy', es: 'Feliz' },
        ],
        hint: { en: 'Good try! Look at page {page:hug}.', es: '¡Buen intento! Mira la página {page:hug}.' },
        why: { en: 'Yes! Pip was happy again.', es: '¡Sí! Pip volvió a estar feliz.' } },
    ],
    recap: [
      { kind: 'cause', look: 'think',
        q: { en: 'Why did Alex go over to Pip?', es: '¿Por qué Alex fue con Pip?' },
        choices: [
          { ok: true, icon: '🧸', en: 'Pip was sad and maybe lost the teddy', es: 'Pip estaba triste y tal vez perdió el osito' },
          { icon: '🛝', en: 'Alex wanted a turn on the swing', es: 'Alex quería usar el columpio' },
        ],
        hint: { en: 'Good try! Look at what Alex thought on page {page:think}.', es: '¡Buen intento! Mira lo que pensó Alex en la página {page:think}.' },
        why: { en: 'Yes! Alex noticed Pip was sad and went to help.', es: '¡Sí! Alex notó que Pip estaba triste y fue a ayudar.' } },
      { kind: 'theme', look: 'dot',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '👀', en: 'Just watch when someone is sad', es: 'Solo mirar cuando alguien está triste' },
          { ok: true, icon: '💛', en: 'When someone is sad, check on them and help', es: 'Cuando alguien está triste, pregúntale cómo está y ayuda' },
        ],
        hint: { en: 'Good try! Think about what Alex did.', es: '¡Buen intento! Piensa en lo que hizo Alex.' },
        why: { en: 'Yes! Don’t just watch. Check and help.', es: '¡Sí! No te quedes mirando. Pregunta y ayuda.' } },
    ],
    learned: {
      en: ['Look around: is someone sad or hurt?', 'Don’t just watch. Go help.', 'Ask, “Are you okay?”', 'Get a grown-up if you need one.', 'Helping makes everyone feel good.'],
      es: ['Mira a tu alrededor: ¿alguien está triste o lastimado?', 'No te quedes mirando. Ve a ayudar.', 'Pregunta: “¿Estás bien?”', 'Busca a un adulto si lo necesitas.', 'Ayudar hace que todos se sientan bien.'],
    },
  };

  BOOK_STORIES['citizenship-safety--the-lost-teddy'] = {
    topic: 'citizenship-safety',
    title: { en: 'The Lost Teddy', es: 'El osito perdido' },
    blurb: { en: 'A new story: Alex finds a teddy bear at recess, and a little kid is crying. Alex doesn’t just watch: Alex goes to help.', es: 'Un cuento nuevo: Alex encuentra un osito en el recreo, y una niña pequeña está llorando. Alex no se queda mirando: va a ayudar.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
