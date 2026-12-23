/* ==========================================================================
   Hero Stories: "The Easy Job" — an ORIGINAL picture book for the
   Money & Scam Safety lesson (not the lesson story).
   The Teens story (band 2) of the lesson's three original stories.

   Alex is saving for a concert ticket and sees a post: "Secret shoppers
   wanted! $300 a week from home!" A reply comes in two minutes: hired, no
   interview. They'll mail a $500 check; deposit it, buy $450 in gift
   cards, send the codes, keep $50. Jamie thinks it's amazing, but Alex
   wonders why a real job would pay before any work. Another message
   pushes: "Do this today." Alex shows Dad every message. Dad explains the
   fake check scam: the bank lets you use the money at first, the check
   bounces days later, the bank takes the $500 back, and the gift card
   codes are gone. They list the red flags; Alex blocks and reports, warns
   Jamie (who almost answered), and starts a real job walking a
   neighbor's dog.

   Guidance (FTC fake check and job scams, teens: real jobs don't pay
   before you work; gift card codes = a red flag; deposited checks can
   bounce and you owe the money; urgency is pressure; show a trusted
   adult, block and report; warn friends).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/money-safety--the-easy-job/, painted from the Hero Movie world
   by videos/books/money-job.
   Never use he/she for Alex or Jamie (the learner's own name can replace
   "Alex"). Spanish stays gender-neutral for both.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the kitchen, Alex (lavender-white bunny, yellow hoodie) shows a phone to Dad (a tall bunny in a straw hat). A big phone screen shows a gift card with a red X.',
      alt: { en: 'Alex and Dad check a message.', es: 'Alex y papá revisan un mensaje.' } },
    save: { file: '01-save.webp',
      shows: 'In the bedroom, Alex sits looking at a phone. A jar with a few coins and a concert poster with a music note are nearby.',
      alt: { en: 'Alex sees a job post.', es: 'Alex ve una publicación de trabajo.' } },
    hired: { file: '02-hired.webp',
      shows: 'A big phone screen shows a message with a paper check for $500, an arrow, and gift cards.',
      alt: { en: '“You’re hired!”', es: '“¡Tienes el trabajo!”' } },
    jamie: { file: '03-jamie.webp',
      shows: 'In the school hallway, Jamie (a deer in a teal hoodie) looks at Alex’s phone with an excited face. Alex looks unsure.',
      alt: { en: 'Jamie thinks it’s amazing.', es: 'A Jamie le parece increíble.' } },
    rush: { file: '04-rush.webp',
      shows: 'Close-up of Alex looking worried at a buzzing phone.',
      alt: { en: '“Do this today.”', es: '“Hazlo hoy.”' } },
    dad: { file: '05-dad.webp',
      shows: 'In the kitchen, Alex holds out a phone to Dad, who looks at it carefully.',
      alt: { en: 'Alex shows Dad.', es: 'Alex le muestra a papá.' } },
    explain: { file: '06-explain.webp',
      shows: 'Dad holds up a paper check. A big red X is over it. Alex listens.',
      alt: { en: 'A fake check.', es: 'Un cheque falso.' } },
    report: { file: '07-report.webp',
      shows: 'Alex taps the phone with a determined face while Dad gives a thumbs-up. A big phone screen shows a red block sign.',
      alt: { en: 'Alex blocks and reports.', es: 'Alex bloquea y reporta.' } },
    real: { file: '08-real.webp',
      shows: 'On the sidewalk, Alex smiles and walks a small tan puppy on a red leash.',
      alt: { en: 'A real job.', es: 'Un trabajo de verdad.' } },
  };

  /* ---------------- Teens ---------------- */
  const L1 = {
    pages: [
      { id: 'save', pic: 'save',
        en: ['Alex was saving up for a concert ticket, but it cost $80 and Alex only had $25.', 'Scrolling one night, Alex saw a post: “Secret shoppers wanted! Earn $300 a week from home!”'],
        es: ['Alex estaba ahorrando para un boleto de concierto, pero costaba 80 dólares y Alex solo tenía 25.', 'Una noche, mirando el teléfono, Alex vio una publicación: “¡Se buscan personas para compras secretas! ¡Gana 300 dólares a la semana desde casa!”'] },
      { id: 'hired', pic: 'hired',
        en: ['Alex sent a message. Two minutes later: “You’re hired! No interview needed.”', '“We’ll mail you a check for $500. Deposit it, buy $450 in gift cards, and send us the codes. Keep $50 for yourself.”'],
        es: ['Alex mandó un mensaje. Dos minutos después llegó la respuesta: “¡Tienes el trabajo! No hace falta entrevista.”', '“Te enviaremos un cheque de 500 dólares. Deposítalo, compra 450 dólares en tarjetas de regalo y mándanos los códigos. Quédate con 50 dólares.”'] },
      { id: 'jamie', pic: 'jamie',
        en: ['At school, Alex showed Jamie. “Fifty dollars for one trip to the store? That’s amazing,” said Jamie.', 'But the more Alex read it, the stranger it felt. Why would a real job pay before any work was done?'],
        es: ['En la escuela, Alex le mostró el mensaje a Jamie. “¿Cincuenta dólares por ir una vez a la tienda? ¡Increíble!”, dijo Jamie.', 'Pero cuanto más lo leía Alex, más raro le parecía. ¿Por qué un trabajo de verdad pagaría antes de hacer nada?'] },
      { id: 'rush', pic: 'rush',
        en: ['Another message buzzed: “The check is on its way. Do this today, or we’ll give the job to someone else.”', 'Alex’s stomach tightened. All that hurry felt like pressure.'],
        es: ['Llegó otro mensaje: “El cheque va en camino. Hazlo hoy o le daremos el trabajo a otra persona.”', 'A Alex se le hizo un nudo en el estómago. Tanta prisa se sentía como presión.'] },
      { id: 'dad', pic: 'dad',
        en: ['That evening, Alex showed Dad every message.', '“Thanks for showing me before doing anything,” said Dad. “Let’s look at this together.”'],
        es: ['Esa noche, Alex le mostró a papá todos los mensajes.', '“Gracias por enseñármelo antes de hacer algo”, dijo papá. “Vamos a revisarlo en equipo.”'] },
      { id: 'explain', pic: 'explain',
        en: ['“This is a fake check scam,” Dad explained. “The bank lets you use the money at first. But days later, the check bounces. It turns out to be fake.”', '“Then the bank takes the whole $500 back from your account, and the gift card codes are gone forever.”'],
        es: ['“Esto es una estafa de cheque falso”, explicó papá. “Al principio, el banco te deja usar el dinero. Pero unos días después, el cheque rebota: resulta que es falso.”', '“Entonces el banco te quita los 500 dólares de tu cuenta, y los códigos de las tarjetas de regalo se pierden para siempre.”'] },
      { id: 'report', pic: 'report',
        en: ['They listed the red flags: hired with no interview, paid before working, gift cards, and a rush to act today.', 'Alex blocked the account and reported the post.'],
        es: ['Hicieron una lista de señales de alerta: te contratan sin entrevista, te pagan antes de trabajar, piden tarjetas de regalo y te apuran para que lo hagas hoy.', 'Alex bloqueó la cuenta y reportó la publicación.'] },
      { id: 'real', pic: 'real',
        en: ['Alex texted Jamie: “That job was a scam. Don’t answer it.” Jamie wrote back: “Whoa. I almost did.”', 'That weekend, Alex started walking a neighbor’s dog: a real job, for real money.'],
        es: ['Alex le escribió a Jamie: “Ese trabajo era una estafa. No contestes.” Jamie respondió: “¡Uf! Casi lo hago.”', 'Ese fin de semana, Alex empezó a pasear al perro de una vecina: un trabajo de verdad, por dinero de verdad.'] },
    ],
    questions: [
      { kind: 'recall', after: 'save', look: 'save',
        q: { en: 'What was Alex saving up for?', es: '¿Para qué estaba ahorrando Alex?' },
        choices: [
          { icon: '📱', en: 'A new phone', es: 'Un teléfono nuevo' },
          { ok: true, icon: '🎵', en: 'A concert ticket', es: 'Un boleto de concierto' },
          { icon: '🚲', en: 'A bike', es: 'Una bici' },
        ],
        hint: { en: 'Good try! Look at page {page:save}.', es: '¡Buen intento! Mira la página {page:save}.' },
        why: { en: 'Yes! The ticket cost $80, and Alex had $25.', es: '¡Sí! El boleto costaba 80 dólares, y Alex tenía 25.' } },
      { kind: 'feeling', after: 'hired', look: 'hired',
        q: { en: 'How do you think Alex felt when the message said “You’re hired!”?', es: '¿Cómo crees que se sintió Alex cuando el mensaje dijo “¡Tienes el trabajo!”?' },
        choices: [
          { ok: true, icon: '🤩', en: 'Excited', es: 'Con emoción' },
          { icon: '😠', en: 'Angry', es: 'Con enojo' },
          { icon: '😴', en: 'Sleepy', es: 'Con sueño' },
        ],
        hint: { en: 'Good try! Think about how much Alex wanted that ticket.', es: '¡Buen intento! Piensa en cuánto quería Alex ese boleto.' },
        why: { en: 'Yes! Easy money can feel exciting. That is what scams count on.', es: '¡Sí! El dinero fácil puede emocionar. Con eso cuentan las estafas.' } },
      { kind: 'infer', after: 'jamie', look: 'jamie',
        q: { en: 'Why did the job start to feel strange to Alex?', es: '¿Por qué el trabajo empezó a parecerle raro a Alex?' },
        choices: [
          { icon: '💵', en: 'The pay was too small', es: 'La paga era muy poca' },
          { ok: true, icon: '🤔', en: 'Real jobs don’t pay you before you do any work', es: 'Los trabajos de verdad no te pagan antes de que trabajes' },
          { icon: '🙅', en: 'Jamie didn’t like it', es: 'A Jamie no le gustó' },
        ],
        hint: { en: 'Good try! Look at the question Alex asked on page {page:jamie}.', es: '¡Buen intento! Mira la pregunta que se hizo Alex en la página {page:jamie}.' },
        why: { en: 'Yes! Getting paid before working is a red flag.', es: '¡Sí! Que te paguen antes de trabajar es una señal de alerta.' } },
      { kind: 'predict', after: 'rush', reveal: 'dad',
        q: { en: 'The message says, “Do this today.” What do you think Alex will do next?', es: 'El mensaje dice: “Hazlo hoy”. ¿Qué crees que hará Alex después?' },
        choices: [
          { icon: '🎁', en: 'Buy the gift cards quickly', es: 'Comprar las tarjetas de regalo rápido' },
          { icon: '🤐', en: 'Delete it and tell no one', es: 'Borrarlo y no decirle a nadie' },
          { clue: true, icon: '👨', en: 'Show the messages to Dad', es: 'Mostrarle los mensajes a papá' },
        ],
        clueWhy: { en: 'Good thinking! When something feels like pressure, show a trusted adult.', es: '¡Bien pensado! Cuando algo se siente como presión, muéstraselo a un adulto de confianza.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'explain', look: 'explain',
        q: { en: 'Dad said the check would bounce. What does that mean?', es: 'Papá dijo que el cheque iba a rebotar. ¿Qué quiere decir eso?' },
        choices: [
          { icon: '📬', en: 'The check gets lost in the mail', es: 'El cheque se pierde en el correo' },
          { ok: true, icon: '❌', en: 'The check turns out to be fake, and the bank takes the money back', es: 'El cheque resulta ser falso, y el banco te quita el dinero' },
          { icon: '🎉', en: 'The bank adds extra money', es: 'El banco te da dinero extra' },
        ],
        hint: { en: 'Good try! Look at what Dad explained on page {page:explain}.', es: '¡Buen intento! Mira lo que explicó papá en la página {page:explain}.' },
        why: { en: 'Yes! A bounced check means you owe the money back.', es: '¡Sí! Si el cheque rebota, tienes que devolver el dinero.' } },
    ],
    recap: [
      { kind: 'cause', look: 'report',
        q: { en: 'How could Alex and Dad tell the job was a scam?', es: '¿Cómo se dieron cuenta Alex y papá de que el trabajo era una estafa?' },
        choices: [
          { ok: true, icon: '🚩', en: 'No interview, paid before working, gift cards, and a rush', es: 'Sin entrevista, pago antes de trabajar, tarjetas de regalo y mucha prisa' },
          { icon: '🖼️', en: 'The post had no pictures', es: 'La publicación no tenía fotos' },
          { icon: '💲', en: '$300 a week was too little money', es: '300 dólares a la semana era muy poco dinero' },
        ],
        hint: { en: 'Good try! Look at the red flags on page {page:report}.', es: '¡Buen intento! Mira las señales de alerta en la página {page:report}.' },
        why: { en: 'Yes! Each of those is a red flag. Together, they spell scam.', es: '¡Sí! Cada una es una señal de alerta. Todas juntas gritan estafa.' } },
      { kind: 'theme', look: 'real',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '⚡', en: 'Take any job that pays fast', es: 'Acepta cualquier trabajo que pague rápido' },
          { icon: '🤫', en: 'Keep job offers secret from your family', es: 'No le cuentes a tu familia de las ofertas de trabajo' },
          { ok: true, icon: '✅', en: 'If a job pays first, wants gift cards, or rushes you, it’s a scam. Check with a trusted adult', es: 'Si un trabajo paga primero, pide tarjetas de regalo o te apura, es una estafa. Consulta con un adulto de confianza' },
        ],
        hint: { en: 'Good try! Think about what Alex did before buying anything.', es: '¡Buen intento! Piensa en lo que hizo Alex antes de comprar algo.' },
        why: { en: 'Yes! Alex checked first, kept the money, and warned a friend.', es: '¡Sí! Alex consultó primero, no perdió dinero y le avisó a Jamie.' } },
    ],
    learned: {
      en: ['Real jobs don’t pay you before you do any work.', 'Anyone who asks for gift card codes is a big red flag.', 'A check you deposit can bounce, and then you owe the money back.', '“Do it today!” is a pressure trick. Slow down.', 'Show a trusted adult, then block, report, and warn your friends.'],
      es: ['Los trabajos de verdad no te pagan antes de que trabajes.', 'Si alguien te pide códigos de tarjetas de regalo, es una gran señal de alerta.', 'Un cheque que depositas puede rebotar, y entonces tienes que devolver el dinero.', '“¡Hazlo hoy!” es un truco de presión. Tómate tu tiempo.', 'Muéstraselo a un adulto de confianza; luego bloquea, reporta y avisa a tus amistades.'],
    },
  };

  BOOK_STORIES['money-safety--the-easy-job'] = {
    topic: 'money-safety',
    title: { en: 'The Easy Job', es: 'El trabajo fácil' },
    blurb: { en: 'A new story: a “secret shopper” job offers easy money, if Alex deposits a check and buys gift cards. Alex shows Dad and learns about fake check scams.', es: 'Un cuento nuevo: un trabajo de “compras secretas” ofrece dinero fácil, si Alex deposita un cheque y compra tarjetas de regalo. Alex se lo muestra a papá y aprende sobre las estafas de cheques falsos.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
