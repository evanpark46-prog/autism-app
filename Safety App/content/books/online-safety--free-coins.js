/* ==========================================================================
   Hero Stories: "Free Coins?" — an ORIGINAL picture book for the Online
   Safety lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Alex plays a building game on the tablet at the kitchen table while Dad
   cooks. A player called CoinKing writes: "Want 1,000 free coins? Just tell
   me your password!" Alex really wants a dragon hat for the game bunny, but
   remembers: passwords are only for you and your grown-ups, and "free"
   things for a password are a trick. Alex shows Dad; together they block
   and report CoinKing. Next day Finn says CoinKing offered him coins too,
   and he was going to send his password that night. Alex warns Finn, who
   tells his mom. That weekend the two friends earn coins the real way,
   building a castle together.

   Guidance (online safety for 1st–3rd graders: never share passwords, even
   for prizes; offers of free stuff can be scams; tell a grown-up; block and
   report; help friends stay safe too).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/online-safety--free-coins/, painted from the Hero Movie world
   by videos/books/online-coins.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds a tablet and looks at a floating stack of gold coins with a big question mark.',
      alt: { en: 'Free coins?', es: '¿Monedas gratis?' } },
    play: { file: '01-play.webp',
      shows: 'In the kitchen, Alex plays a game on a tablet. Dad (a grown-up bunny) stirs a pot of soup at the stove.',
      alt: { en: 'Alex plays a game in the kitchen.', es: 'Alex juega en la cocina.' } },
    msg: { file: '02-msg.webp',
      shows: 'Close-up of the tablet: a block-building game. A chat bubble from a player with a crown picture shows a stack of gold coins, a key and a question mark.',
      alt: { en: 'CoinKing sends a message.', es: 'CoinKing manda un mensaje.' } },
    want: { file: '03-want.webp',
      shows: 'Alex imagines the game bunny wearing a green dragon hat, shown in a thought bubble.',
      alt: { en: 'Alex wants a dragon hat.', es: 'Alex quiere un gorro de dragón.' } },
    remember: { file: '04-remember.webp',
      shows: 'Alex stops and thinks. A thought bubble shows a key with Alex and Dad next to it.',
      alt: { en: 'Alex remembers the password rule.', es: 'Alex recuerda la regla de las contraseñas.' } },
    tell: { file: '05-tell.webp',
      shows: 'Alex holds up the tablet to show Dad, who bends down to look.',
      alt: { en: 'Alex shows Dad.', es: 'Alex le enseña a papá.' } },
    block: { file: '06-block.webp',
      shows: 'Close-up of the tablet: the crown picture has a red circle with a line through it, and a little red flag sits beside it.',
      alt: { en: 'Blocked and reported.', es: 'Bloqueado y reportado.' } },
    finn: { file: '07-finn.webp',
      shows: 'On the playground, Finn (a fox) talks excitedly to Alex, reaching out one hand. Alex looks serious.',
      alt: { en: 'Finn tells Alex about the coins.', es: 'Finn le cuenta a Alex de las monedas.' } },
    warn: { file: '08-warn.webp',
      shows: 'Alex explains with a calm, open hand. Finn’s eyes are wide.',
      alt: { en: 'Alex warns Finn.', es: 'Alex le avisa a Finn.' } },
    castle: { file: '09-castle.webp',
      shows: 'On the couch at home, Alex and Finn laugh, each holding a tablet. Little gold coins float above them.',
      alt: { en: 'Alex and Finn play together.', es: 'Alex y Finn juegan en equipo.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'play', pic: 'play',
        en: ['After school, Alex played a building game on the tablet.', 'Dad was cooking soup at the stove.'],
        es: ['Después de la escuela, Alex jugaba un juego de construir en la tableta.', 'Papá estaba haciendo sopa en la estufa.'] },
      { id: 'msg', pic: 'msg',
        en: ['A message popped up from a player called CoinKing.', '“Want 1,000 free coins? Just tell me your password!”'],
        es: ['Apareció un mensaje de un jugador llamado CoinKing.', '“¿Quieres 1,000 monedas gratis? ¡Solo dime tu contraseña!”'] },
      { id: 'want', pic: 'want',
        en: ['Alex really wanted coins.', 'With 1,000 coins, the game bunny could get a dragon hat!'],
        es: ['Alex de verdad quería monedas.', '¡Con 1,000 monedas, el conejito del juego podría tener un gorro de dragón!'] },
      { id: 'remember', pic: 'remember',
        en: ['But then Alex remembered the rule: passwords are only for you and your grown-ups.', 'Nobody gives away free stuff for a password. It’s a trick to take your account.'],
        es: ['Pero entonces Alex se acordó de la regla: las contraseñas son solo para ti y tus adultos.', 'Nadie regala cosas a cambio de una contraseña. Es un truco para quedarse con tu cuenta.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex took the tablet to Dad.', '“Someone wants my password. They say they’ll give me coins.”'],
        es: ['Alex le llevó la tableta a papá.', '“Alguien quiere mi contraseña. Dice que me va a dar monedas.”'] },
      { id: 'block', pic: 'block',
        en: ['“I’m so glad you told me,” said Dad. “That’s a scam.”', 'Together, they blocked CoinKing and reported the account, so it couldn’t trick other kids.'],
        es: ['“Qué bueno que me dijiste”, dijo papá. “Eso es una estafa.”', 'Papá y Alex bloquearon a CoinKing y reportaron la cuenta, para que no pudiera engañar a otros niños.'] },
      { id: 'finn', pic: 'finn',
        en: ['The next day at school, Finn ran up to Alex.', '“CoinKing offered me a MILLION free coins! I’m sending my password tonight!”'],
        es: ['Al día siguiente en la escuela, Finn llegó corriendo hasta Alex.', '“¡CoinKing me ofreció UN MILLÓN de monedas gratis! ¡Esta noche le mando mi contraseña!”'] },
      { id: 'warn', pic: 'warn',
        en: ['“Don’t!” said Alex. “It’s a trick to take your account. My dad and I blocked and reported it.”', '“Tell your mom. She can help you block it too.” Finn nodded. “Whoa. Thanks, Alex.”'],
        es: ['“¡No lo hagas!”, dijo Alex. “Es un truco para quedarse con tu cuenta. Mi papá y yo lo bloqueamos y lo reportamos.”', '“Dile a tu mamá. Ella te puede ayudar a bloquearlo también.” Finn asintió. “¡Uy! Gracias, Alex.”'] },
      { id: 'castle', pic: 'castle',
        en: ['That weekend, Alex and Finn played together and built a giant castle.', 'They earned coins the real way. No password needed!'],
        es: ['Ese fin de semana, Alex y Finn jugaron y construyeron un castillo gigante.', 'Ganaron monedas de la forma correcta. ¡Sin dar ninguna contraseña!'] },
    ],
    questions: [
      { kind: 'recall', after: 'msg', look: 'msg',
        q: { en: 'What did CoinKing want from Alex?', es: '¿Qué quería CoinKing de Alex?' },
        choices: [
          { icon: '🍕', en: 'A slice of pizza', es: 'Una rebanada de pizza' },
          { ok: true, icon: '🔑', en: 'Alex’s password', es: 'La contraseña de Alex' },
          { icon: '🎨', en: 'A drawing', es: 'Un dibujo' },
        ],
        hint: { en: 'Good try! Look at page {page:msg}.', es: '¡Buen intento! Mira la página {page:msg}.' },
        why: { en: 'Yes! CoinKing wanted Alex’s password.', es: '¡Sí! CoinKing quería la contraseña de Alex.' } },
      { kind: 'predict', after: 'remember', reveal: 'tell',
        q: { en: 'Alex remembered the password rule. What do you think Alex will do next?', es: 'Alex se acordó de la regla de las contraseñas. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '⌨️', en: 'Send the password fast', es: 'Mandar la contraseña rápido' },
          { clue: true, icon: '👨', en: 'Show Dad the message', es: 'Enseñarle el mensaje a papá' },
          { icon: '🙈', en: 'Hide the tablet and say nothing', es: 'Esconder la tableta y no decir nada' },
        ],
        clueWhy: { en: 'Good thinking! Tell a grown-up when someone asks for your password.', es: '¡Bien pensado! Dile a un adulto cuando alguien te pida tu contraseña.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'block', look: 'block',
        q: { en: 'Dad said, “That’s a scam.” What is a scam?', es: 'Papá dijo: “Eso es una estafa.” ¿Qué es una estafa?' },
        choices: [
          { ok: true, icon: '🪤', en: 'A trick to take something from you', es: 'Un truco para quitarte algo' },
          { icon: '🎁', en: 'A real present', es: 'Un regalo de verdad' },
          { icon: '🎮', en: 'A new game level', es: 'Un nivel nuevo del juego' },
        ],
        hint: { en: 'Good try! Look at page {page:remember}.', es: '¡Buen intento! Mira la página {page:remember}.' },
        why: { en: 'Yes! A scam is a trick.', es: '¡Sí! Una estafa es un truco.' } },
      { kind: 'infer', after: 'finn', look: 'finn',
        q: { en: 'Why was Finn going to send his password?', es: '¿Por qué Finn iba a mandar su contraseña?' },
        choices: [
          { icon: '😠', en: 'Finn was mad at Alex', es: 'Finn estaba enojado con Alex' },
          { ok: true, icon: '🪙', en: 'Finn thought the coins were really free', es: 'Finn creía que las monedas de verdad eran gratis' },
          { icon: '📚', en: 'It was homework', es: 'Era tarea' },
        ],
        hint: { en: 'Good try! Look at what Finn said on page {page:finn}.', es: '¡Buen intento! Mira lo que dijo Finn en la página {page:finn}.' },
        why: { en: 'Yes! Scams make “free” sound real.', es: '¡Sí! Las estafas hacen que lo “gratis” parezca real.' } },
      { kind: 'feeling', after: 'warn', look: 'warn',
        q: { en: 'How did Finn feel after Alex explained?', es: '¿Qué sintió Finn después de que Alex le explicó?' },
        choices: [
          { icon: '😡', en: 'Angry', es: 'Enojo' },
          { icon: '😴', en: 'Bored', es: 'Aburrimiento' },
          { ok: true, icon: '😮‍💨', en: 'Surprised and thankful', es: 'Sorpresa y agradecimiento' },
        ],
        hint: { en: 'Good try! Look at what Finn said on page {page:warn}.', es: '¡Buen intento! Mira lo que dijo Finn en la página {page:warn}.' },
        why: { en: 'Yes! Alex helped a friend stay safe.', es: '¡Sí! Alex ayudó a un amigo a estar a salvo.' } },
    ],
    recap: [
      { kind: 'cause', look: 'block',
        q: { en: 'Why did Dad and Alex report CoinKing?', es: '¿Por qué papá y Alex reportaron a CoinKing?' },
        choices: [
          { ok: true, icon: '🚩', en: 'So it couldn’t trick other kids', es: 'Para que no pudiera engañar a otros niños' },
          { icon: '🏆', en: 'To win a prize', es: 'Para ganar un premio' },
          { icon: '🎮', en: 'To get more coins', es: 'Para conseguir más monedas' },
        ],
        hint: { en: 'Good try! Look at page {page:block}.', es: '¡Buen intento! Mira la página {page:block}.' },
        why: { en: 'Yes! Reporting helps keep everyone safe.', es: '¡Sí! Reportar ayuda a que todos estén a salvo.' } },
      { kind: 'theme', look: 'remember',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🔓', en: 'Share your password to get prizes', es: 'Comparte tu contraseña para ganar premios' },
          { ok: true, icon: '🔑', en: 'Never share your password, and tell a grown-up', es: 'Nunca compartas tu contraseña, y dile a un adulto' },
          { icon: '🚫', en: 'Never play games', es: 'Nunca juegues videojuegos' },
        ],
        hint: { en: 'Good try! Think about the rule Alex remembered.', es: '¡Buen intento! Piensa en la regla que recordó Alex.' },
        why: { en: 'Yes! Your password is only for you and your grown-ups.', es: '¡Sí! Tu contraseña es solo para ti y tus adultos.' } },
    ],
    learned: {
      en: ['Your password is only for you and your grown-ups.', 'Free coins, prizes or gifts for a password are a trick.', 'Show a grown-up when someone online asks for private info.', 'Block and report accounts that try to trick kids.', 'Help your friends stay safe too.'],
      es: ['Tu contraseña es solo para ti y tus adultos.', 'Las monedas, premios o regalos gratis a cambio de una contraseña son un truco.', 'Enséñale a un adulto cuando alguien en internet te pida información privada.', 'Bloquea y reporta las cuentas que intentan engañar a los niños.', 'Ayuda también a tus amistades a estar a salvo.'],
    },
  };

  BOOK_STORIES['online-safety--free-coins'] = {
    topic: 'online-safety',
    title: { en: 'Free Coins?', es: '¿Monedas gratis?' },
    blurb: { en: 'A new story: a player offers Alex 1,000 free coins for a password. Alex tells Dad, blocks and reports the scam, and warns Finn.', es: 'Un cuento nuevo: un jugador le ofrece a Alex 1,000 monedas gratis a cambio de su contraseña. Alex le dice a papá, bloquea y reporta la estafa, y le avisa a Finn.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
