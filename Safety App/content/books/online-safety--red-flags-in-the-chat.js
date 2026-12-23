/* ==========================================================================
   Hero Stories: "Red Flags in the Chat" — an ORIGINAL picture book for the
   Online Safety lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   After Alex wins a race in an online racing game, a player called
   ProCaptain says Alex is amazing and invites Alex to try out for a "pro
   team." Compliments come every day, then a gift card offer. Then the asks
   change: move to a different app, keep it secret from parents, send a
   face picture "for the roster," and say what town Alex lives in so they
   could meet at a tournament. Alex stops and counts the red flags. Jamie
   says it's probably fine, but Alex knows real coaches don't ask kids to
   keep secrets from parents. Alex takes screenshots without replying and
   shows Mom, who says, "You're not in trouble." They report and block the
   account. Days later the game removes it, and Alex and Jamie join the
   school game club, with a real coach Mom has met in person.

   Guidance (online grooming warning signs for 4th–6th graders, kept age-
   appropriate: flattery, gifts, secrecy from parents, moving to private
   apps, requests for photos or location; don't reply, save proof, tell a
   trusted adult, block and report; you are not in trouble).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/online-safety--red-flags-in-the-chat/, painted from the Hero
   Movie world by videos/books/online-flags.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Spanish stays gender-neutral for Alex and Jamie.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds a tablet with a serious face. Little red flags float around the screen.',
      alt: { en: 'Alex spots red flags.', es: 'Alex detecta señales de alerta.' } },
    race: { file: '01-race.webp',
      shows: 'Close-up of the tablet: a space racing game with a finish flag and a trophy. A chat bubble from a player with a star picture shows a thumbs-up and a trophy.',
      alt: { en: 'ProCaptain sends a message.', es: 'ProCaptain manda un mensaje.' } },
    nice: { file: '02-nice.webp',
      shows: 'On the couch, Alex smiles at the tablet. Little hearts, stars and a gift card float above it.',
      alt: { en: 'Compliments and a gift card.', es: 'Halagos y una tarjeta de regalo.' } },
    move: { file: '03-move.webp',
      shows: 'Close-up of the tablet: a chat bubble shows a finger over lips for “shh,” an arrow from one app to another, and a grown-up face with a line through it.',
      alt: { en: 'Move to another app, and keep it secret.', es: 'Cambiar de aplicación y guardar el secreto.' } },
    ask: { file: '04-ask.webp',
      shows: 'Close-up of the tablet: a chat bubble shows a camera, a map pin and a question mark.',
      alt: { en: 'A picture and a location.', es: 'Una foto y una ubicación.' } },
    flags: { file: '05-flags.webp',
      shows: 'Alex sits very still on the couch, holding the tablet. A thought bubble shows four little red flags.',
      alt: { en: 'Alex counts the red flags.', es: 'Alex cuenta las señales de alerta.' } },
    jamie: { file: '06-jamie.webp',
      shows: 'In the school hallway, Jamie (a deer) shrugs with a relaxed face. Alex explains with a serious face.',
      alt: { en: 'Jamie isn’t worried.', es: 'Jamie no se preocupa.' } },
    proof: { file: '07-proof.webp',
      shows: 'Close-up of the tablet: the chat shrinks into three little screenshot cards, with a camera-click flash.',
      alt: { en: 'Alex saves the messages.', es: 'Alex guarda los mensajes.' } },
    mom: { file: '08-mom.webp',
      shows: 'In the kitchen, Mom (a grown-up bunny) leans in to look at the tablet with Alex, one hand on Alex’s shoulder.',
      alt: { en: 'Alex shows Mom.', es: 'Alex le enseña a mamá.' } },
    club: { file: '09-club.webp',
      shows: 'In a classroom after school, Alex and Jamie cheer at a game on a laptop. A teacher (a frog with a lanyard) smiles beside them.',
      alt: { en: 'The school game club.', es: 'El club de videojuegos de la escuela.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'race', pic: 'race',
        en: ['Alex had just won a race in Galaxy Racers, a space racing game.', 'A message popped up from a player called ProCaptain: “WOW. You’re amazing. I captain a pro team. Want to try out?”'],
        es: ['Alex acababa de ganar una carrera en Galaxy Racers, un juego de carreras espaciales.', 'Apareció un mensaje de un jugador llamado ProCaptain: “¡GUAU! Juegas increíble. Soy capitán de un equipo profesional. ¿Quieres hacer una prueba?”'] },
      { id: 'nice', pic: 'nice',
        en: ['All week, ProCaptain sent compliments. “You’re the best racer I’ve seen.”', 'Then: “Join my team and I’ll send you a $25 gift card.” Alex felt special.'],
        es: ['Toda la semana, ProCaptain mandó halagos. “Eres quien mejor corre de todos los que he visto.”', 'Luego: “Únete a mi equipo y te mando una tarjeta de regalo de 25 dólares.” Alex se sintió especial.'] },
      { id: 'move', pic: 'move',
        en: ['Then the messages changed.', '“Let’s talk on a different app. Team stuff is secret. Don’t tell your parents. They won’t get it.”'],
        es: ['Luego los mensajes cambiaron.', '“Hablemos en otra aplicación. Lo del equipo es secreto. No les digas a tus papás. No lo van a entender.”'] },
      { id: 'ask', pic: 'ask',
        en: ['“Send me a picture of your face for the team roster.”', '“And what town do you live in? Maybe we can meet at a tournament.”'],
        es: ['“Mándame una foto de tu cara para la lista del equipo.”', '“¿Y en qué ciudad vives? A lo mejor nos podemos ver en un torneo.”'] },
      { id: 'flags', pic: 'flags',
        en: ['Alex’s stomach felt tight. Alex stopped and counted.', 'Gifts from a stranger. A secret from parents. A different app. A face picture and a location. Four red flags.'],
        es: ['Alex sintió el estómago apretado. Se detuvo y contó.', 'Regalos de alguien desconocido. Un secreto para los papás. Otra aplicación. Una foto de la cara y una ubicación. Cuatro señales de alerta.'] },
      { id: 'jamie', pic: 'jamie',
        en: ['At school, Alex told Jamie.', '“Maybe it’s a real pro team,” said Jamie. “Lots of kids send pictures.”', '“Real coaches don’t ask kids to keep secrets from their parents,” said Alex.'],
        es: ['En la escuela, Alex le contó a Jamie.', '“A lo mejor sí es un equipo profesional”, dijo Jamie. “Muchos niños mandan fotos.”', '“Los entrenadores de verdad no les piden a los niños que les guarden secretos a sus papás”, dijo Alex.'] },
      { id: 'proof', pic: 'proof',
        en: ['That afternoon, Alex didn’t reply to ProCaptain.', 'Instead, Alex took screenshots of every message, to save the proof.'],
        es: ['Esa tarde, Alex no le contestó a ProCaptain.', 'En cambio, Alex tomó capturas de pantalla de todos los mensajes, para guardar la prueba.'] },
      { id: 'mom', pic: 'mom',
        en: ['Then Alex showed Mom.', '“Thank you for telling me,” said Mom. “You’re not in trouble. This person was trying to trick you.”', 'Together they reported the account in the game and blocked it.'],
        es: ['Luego Alex le enseñó todo a mamá.', '“Gracias por contarme”, dijo mamá. “No estás en problemas. Esta persona te quería engañar.”', 'Mamá y Alex reportaron la cuenta en el juego y la bloquearon.'] },
      { id: 'club', pic: 'club',
        en: ['A few days later, the game sent a note: that account had been removed.', 'And Alex and Jamie joined the after-school game club, with a real coach Mom had met in person.', 'Their first race? Alex won.'],
        es: ['Unos días después, el juego mandó un aviso: esa cuenta ya no existía.', 'Y Alex y Jamie se unieron al club de videojuegos después de clases, con una entrenadora de verdad a la que mamá conoció en persona.', '¿Su primera carrera? La ganó Alex.'] },
    ],
    questions: [
      { kind: 'recall', after: 'nice', look: 'nice',
        q: { en: 'What did ProCaptain offer Alex for joining the team?', es: '¿Qué le ofreció ProCaptain a Alex por unirse al equipo?' },
        choices: [
          { ok: true, icon: '🎁', en: 'A gift card', es: 'Una tarjeta de regalo' },
          { icon: '🐶', en: 'A puppy', es: 'Un perrito' },
          { icon: '📚', en: 'Homework help', es: 'Ayuda con la tarea' },
        ],
        hint: { en: 'Good try! Look at page {page:nice}.', es: '¡Buen intento! Mira la página {page:nice}.' },
        why: { en: 'Yes! Gifts from strangers online can be a trick.', es: '¡Sí! Los regalos de desconocidos en internet pueden ser un truco.' } },
      { kind: 'infer', after: 'move', look: 'move',
        q: { en: 'Why did ProCaptain want to keep the chat secret from Alex’s parents?', es: '¿Por qué ProCaptain quería que el chat fuera un secreto para los papás de Alex?' },
        choices: [
          { icon: '🎮', en: 'Parents don’t like games', es: 'A los papás no les gustan los juegos' },
          { ok: true, icon: '🚩', en: 'Parents would see that it wasn’t safe', es: 'Los papás se darían cuenta de que no era seguro' },
          { icon: '⏰', en: 'Parents are too busy', es: 'Los papás están muy ocupados' },
        ],
        hint: { en: 'Good try! Think about who keeps kids safe.', es: '¡Buen intento! Piensa en quién cuida a los niños.' },
        why: { en: 'Yes! People who mean well don’t ask kids to hide things from their grown-ups.', es: '¡Sí! La gente con buenas intenciones no les pide a los niños que les escondan cosas a sus adultos.' } },
      { kind: 'vocab', after: 'flags', look: 'flags',
        q: { en: 'Alex counted four “red flags.” What is a red flag?', es: 'Alex contó cuatro “señales de alerta”. ¿Qué es una señal de alerta?' },
        choices: [
          { icon: '🏁', en: 'The flag at the end of a race', es: 'La bandera del final de una carrera' },
          { ok: true, icon: '⚠️', en: 'A warning sign that something is wrong', es: 'Una señal de que algo anda mal' },
          { icon: '🎉', en: 'A party decoration', es: 'Un adorno de fiesta' },
        ],
        hint: { en: 'Good try! Look at page {page:flags}.', es: '¡Buen intento! Mira la página {page:flags}.' },
        why: { en: 'Yes! Red flags tell you to stop and get help.', es: '¡Sí! Las señales de alerta te dicen que te detengas y pidas ayuda.' } },
      { kind: 'predict', after: 'jamie', reveal: 'proof',
        q: { en: 'Jamie thinks it’s probably fine. What do you think Alex will do?', es: 'Jamie cree que seguro no pasa nada. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '📸', en: 'Send the face picture', es: 'Mandar la foto de su cara' },
          { clue: true, icon: '💾', en: 'Save the messages and tell a grown-up', es: 'Guardar los mensajes y decirle a un adulto' },
          { icon: '🤐', en: 'Delete everything and tell no one', es: 'Borrar todo y no decirle a nadie' },
        ],
        clueWhy: { en: 'Good thinking! Save the proof and tell a trusted grown-up, even if a friend says it’s fine.', es: '¡Bien pensado! Guarda la prueba y dile a un adulto de confianza, aunque alguien te diga que no pasa nada.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'mom', look: 'mom',
        q: { en: 'How do you think Alex felt when Mom said, “You’re not in trouble”?', es: '¿Qué crees que sintió Alex cuando mamá dijo: “No estás en problemas”?' },
        choices: [
          { icon: '😠', en: 'Angry', es: 'Enojo' },
          { ok: true, icon: '😌', en: 'Relieved', es: 'Alivio' },
          { icon: '😕', en: 'Confused', es: 'Confusión' },
        ],
        hint: { en: 'Good try! Look at page {page:mom}.', es: '¡Buen intento! Mira la página {page:mom}.' },
        why: { en: 'Yes! Telling a grown-up can feel like a weight lifting off.', es: '¡Sí! Contarle a un adulto puede sentirse como quitarse un peso de encima.' } },
    ],
    recap: [
      { kind: 'cause', look: 'proof',
        q: { en: 'Why did Alex take screenshots before blocking ProCaptain?', es: '¿Por qué Alex tomó capturas de pantalla antes de bloquear a ProCaptain?' },
        choices: [
          { icon: '🖼️', en: 'To make wallpaper', es: 'Para hacer un fondo de pantalla' },
          { icon: '😂', en: 'To share them for laughs', es: 'Para compartirlas y reírse' },
          { ok: true, icon: '🧾', en: 'To have proof to show and report', es: 'Para tener pruebas que enseñar y reportar' },
        ],
        hint: { en: 'Good try! Look at page {page:proof}.', es: '¡Buen intento! Mira la página {page:proof}.' },
        why: { en: 'Yes! Saved messages help grown-ups and games take action.', es: '¡Sí! Los mensajes guardados ayudan a los adultos y a los juegos a actuar.' } },
      { kind: 'theme', look: 'flags',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🚩', en: 'Watch for red flags online and tell a trusted grown-up', es: 'Fíjate en las señales de alerta en internet y dile a un adulto de confianza' },
          { icon: '🎁', en: 'Online gifts are always real', es: 'Los regalos en internet siempre son de verdad' },
          { icon: '🙊', en: 'Keep online friends a secret', es: 'Guarda en secreto a tus amistades de internet' },
        ],
        hint: { en: 'Good try! Think about what Alex noticed and who Alex told.', es: '¡Buen intento! Piensa en lo que notó Alex y a quién se lo contó.' },
        why: { en: 'Yes! You can always tell, and you won’t be in trouble.', es: '¡Sí! Siempre puedes contarlo, y no vas a estar en problemas.' } },
    ],
    learned: {
      en: ['Red flags online: gifts from strangers, secrets from parents, moving to another app, and asking for pictures or where you live.', 'Don’t reply. Take screenshots to save the proof.', 'Tell a trusted grown-up, even if a friend says it’s fine.', 'You are not in trouble for telling.', 'Block and report the account.'],
      es: ['Señales de alerta en internet: regalos de desconocidos, secretos para tus papás, cambiar de aplicación, y pedir fotos o dónde vives.', 'No contestes. Toma capturas de pantalla para guardar la prueba.', 'Dile a un adulto de confianza, aunque alguien te diga que no pasa nada.', 'Contarlo no te mete en problemas.', 'Bloquea y reporta la cuenta.'],
    },
  };

  BOOK_STORIES['online-safety--red-flags-in-the-chat'] = {
    topic: 'online-safety',
    title: { en: 'Red Flags in the Chat', es: 'Señales de alerta en el chat' },
    blurb: { en: 'A new story: a “pro team captain” sends Alex compliments, a gift card offer and a secret-app invite. Alex spots the red flags, saves the proof and tells Mom.', es: 'Un cuento nuevo: un supuesto “capitán de un equipo profesional” le manda a Alex halagos, una tarjeta de regalo y una invitación a una aplicación secreta. Alex detecta las señales de alerta, guarda la prueba y le cuenta a mamá.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
