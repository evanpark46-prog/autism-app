/* ==========================================================================
   Hero Stories: "Telling, Not Tattling" — an ORIGINAL picture book for the
   Safe and Unsafe Secrets lesson (not the Hero Movie or lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   At recess, the ball flies over the playground fence. The rule is to ask
   a grown-up, but Jamie climbs over anyway, drops down hard and hurts a
   wrist. Jamie begs, "Don't tell! Promise? Real friends keep secrets."
   Alex remembers what Mom said: tattling is telling to get someone in
   trouble; telling is to get someone help or keep someone safe. Alex tells
   the recess aide, Ms. Dot, who takes Jamie to the nurse. Jamie is upset at
   first ("You told!"), and Alex explains why. The next day Jamie, wrist
   wrapped, says thanks. Then the class keeps a SAFE secret: a surprise
   birthday card for Ms. Bell, which they give her on Friday.

   Guidance (common school counseling / body-safety guidance: "telling vs.
   tattling"; unsafe secrets involve someone getting hurt, being in danger,
   or being told to never tell; surprises are fun, short and end with
   everyone knowing; telling a trusted adult is never breaking a promise
   when someone could get hurt).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/secrets-safety--telling-not-tattling/, painted from the Hero
   Movie world by videos/books/secr-telling.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the school playground, Alex (lavender-white bunny, yellow hoodie) and Jamie (a deer in a teal hoodie) smile. Ms. Dot (a duck recess aide in a bright safety vest) stands behind them.',
      alt: { en: 'Alex, Jamie and Ms. Dot on the playground.', es: 'Alex, Jamie y la señora Dot en el patio de recreo.' } },
    ball: { file: '01-ball.webp',
      shows: 'Alex and Jamie play catch on the playground. A red ball flies high toward the tall fence.',
      alt: { en: 'The ball flies over the fence.', es: 'La pelota vuela por encima de la cerca.' } },
    fence: { file: '02-fence.webp',
      shows: 'Jamie is up on the tall chain-link fence, hands near the top. Alex holds up an open hand and looks worried.',
      alt: { en: 'Jamie starts to climb the fence.', es: 'Jamie empieza a trepar la cerca.' } },
    fall: { file: '03-fall.webp',
      shows: 'Jamie sits on the ground by the fence, holding one wrist, with a hurting face. Alex rushes over.',
      alt: { en: 'Jamie falls and hurts a wrist.', es: 'Jamie se cae y se lastima la muñeca.' } },
    promise: { file: '04-promise.webp',
      shows: 'Close-up: Jamie, still holding the wrist, leans toward Alex with a pleading face. Alex looks unsure.',
      alt: { en: 'Jamie says, “Don’t tell!”', es: 'Jamie dice: “¡No digas nada!”' } },
    think: { file: '05-think.webp',
      shows: 'Alex thinks hard. A thought bubble shows Mom (a bunny) talking, next to a big green check mark.',
      alt: { en: 'Alex remembers what Mom said.', es: 'Alex recuerda lo que dijo mamá.' } },
    tell: { file: '06-tell.webp',
      shows: 'Alex talks to Ms. Dot, the recess aide in a bright vest, and points back toward Jamie by the fence.',
      alt: { en: 'Alex tells Ms. Dot.', es: 'Alex le avisa a la señora Dot.' } },
    help: { file: '07-help.webp',
      shows: 'Ms. Dot crouches by Jamie and gently looks at the hurt wrist. Alex stands close by.',
      alt: { en: 'Ms. Dot helps Jamie.', es: 'La señora Dot ayuda a Jamie.' } },
    upset: { file: '08-upset.webp',
      shows: 'In the school hallway, Jamie holds a blue ice pack on the wrist and frowns at Alex. Alex talks calmly with an open hand.',
      alt: { en: 'Jamie is upset with Alex.', es: 'Jamie se enoja con Alex.' } },
    thanks: { file: '09-thanks.webp',
      shows: 'The next day in the classroom, Jamie has a white wrap on the wrist and smiles at Alex. Alex smiles back.',
      alt: { en: 'Jamie says thank you.', es: 'Jamie le da las gracias.' } },
    card: { file: '10-card.webp',
      shows: 'In the classroom, Jamie, Mia (a mouse) and Alex gather around a desk with a big folded card with a heart and stars on it.',
      alt: { en: 'The class makes a surprise card.', es: 'La clase hace una tarjeta sorpresa.' } },
    friday: { file: '11-friday.webp',
      shows: 'Ms. Bell (an elephant teacher) holds the big card and laughs. Alex, Jamie and Mia cheer.',
      alt: { en: 'Surprise, Ms. Bell!', es: '¡Sorpresa, señora Bell!' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'ball', pic: 'ball',
        en: ['At recess, Alex and Jamie played catch.', 'Jamie threw the ball high. Too high! It flew right over the playground fence.'],
        es: ['En el recreo, Alex y Jamie jugaban a la pelota.', 'Jamie lanzó la pelota alto. ¡Demasiado alto! Voló por encima de la cerca del patio.'] },
      { id: 'fence', pic: 'fence',
        en: ['“I’ll climb over and get it,” said Jamie.', '“Wait!” said Alex. “The rule is to ask a grown-up when a ball goes over the fence.” But Jamie started to climb.'],
        es: ['“Me subo y la traigo”, dijo Jamie.', '“¡Espera!”, dijo Alex. “La regla es pedirle ayuda a un adulto cuando una pelota se va por encima de la cerca.” Pero Jamie empezó a trepar.'] },
      { id: 'fall', pic: 'fall',
        en: ['Jamie got the ball and climbed back. At the top, Jamie slipped and landed hard.', '“Ow! My wrist!” Jamie held it close. It was starting to puff up.'],
        es: ['Jamie agarró la pelota y volvió a trepar. Arriba, Jamie se resbaló y cayó fuerte.', '“¡Ay! ¡Mi muñeca!” Jamie la sostenía con cuidado. Se estaba empezando a hinchar.'] },
      { id: 'promise', pic: 'promise',
        en: ['“Don’t tell anyone!” said Jamie. “I’ll get in trouble for climbing.”', '“Promise you won’t tell? Real friends keep secrets.”'],
        es: ['“¡No le digas a nadie!”, dijo Jamie. “Me van a regañar por trepar.”', '“¿Prometes que no vas a decir nada? Los amigos de verdad guardan secretos.”'] },
      { id: 'think', pic: 'think',
        en: ['Alex did not want Jamie to be mad. But Alex remembered what Mom said:', '“Tattling is telling to get someone in trouble. Telling is to get someone help or keep someone safe.”'],
        es: ['Alex no quería que Jamie se enojara. Pero Alex recordó lo que dijo mamá:', '“Acusar es contar algo para meter a alguien en problemas. Avisar es contar algo para que alguien reciba ayuda o esté a salvo.”'] },
      { id: 'tell', pic: 'tell',
        en: ['Jamie was hurt. This was a secret Alex should not keep.', 'Alex ran to Ms. Dot. “Jamie climbed the fence and fell. Jamie’s wrist is hurt. Jamie needs help.”'],
        es: ['Jamie se había lastimado. Este era un secreto que Alex no debía guardar.', 'Alex corrió con la señora Dot. “Jamie trepó la cerca y se cayó. Le duele la muñeca. Jamie necesita ayuda.”'] },
      { id: 'help', pic: 'help',
        en: ['Ms. Dot knelt down and looked at Jamie’s wrist. “It’s swollen. Let’s go see the nurse.”', '“Thank you for telling me, Alex,” said Ms. Dot. “That was the right thing to do.”'],
        es: ['La señora Dot se agachó y miró la muñeca de Jamie. “Está hinchada. Vamos con la enfermera.”', '“Gracias por avisarme, Alex”, dijo la señora Dot. “Hiciste lo correcto.”'] },
      { id: 'upset', pic: 'upset',
        en: ['Later, Jamie frowned at Alex. “You told!”', '“I told because you were hurt,” said Alex. “I wanted you to get help. That’s not tattling.”'],
        es: ['Más tarde, Jamie miró a Alex con el ceño fruncido. “¡Le dijiste!”', '“Le avisé porque te lastimaste”, dijo Alex. “Quería que te ayudaran. Eso no es acusar.”'] },
      { id: 'thanks', pic: 'thanks',
        en: ['The next day, Jamie came to school with a wrap on the wrist.', '“The nurse said it was sprained,” said Jamie. “It feels better with the wrap. Thanks for getting help.”'],
        es: ['Al día siguiente, Jamie llegó a la escuela con la muñeca vendada.', '“La enfermera dijo que era un esguince”, dijo Jamie. “Con la venda se siente mejor. Gracias por buscar ayuda.”'] },
      { id: 'card', pic: 'card',
        en: ['At lunch, Mia whispered, “Friday is Ms. Bell’s birthday! We’re making her a card. Shh, it’s a surprise!”', '“That’s a safe secret,” said Alex. “It’s happy, and Ms. Bell will find out on Friday.”'],
        es: ['En el almuerzo, Mia susurró: “¡El viernes es el cumpleaños de la señora Bell! Le estamos haciendo una tarjeta. Shh, ¡es una sorpresa!”', '“Ese es un secreto seguro”, dijo Alex. “Es feliz, y la señora Bell lo va a saber el viernes.”'] },
      { id: 'friday', pic: 'friday',
        en: ['On Friday, the class gave Ms. Bell the card. “SURPRISE!”', 'Ms. Bell laughed. Jamie signed the card with a big, wobbly name, wrap and all.'],
        es: ['El viernes, la clase le dio la tarjeta a la señora Bell. “¡SORPRESA!”', 'La señora Bell se rio. Jamie firmó la tarjeta con letras grandes y chuecas, con todo y venda.'] },
    ],
    questions: [
      { kind: 'recall', after: 'fence', look: 'fence',
        q: { en: 'What is the rule when a ball goes over the fence?', es: '¿Cuál es la regla cuando una pelota se va por encima de la cerca?' },
        choices: [
          { icon: '🧗', en: 'Climb over and get it fast', es: 'Trepar y traerla rápido' },
          { ok: true, icon: '🙋', en: 'Ask a grown-up for help', es: 'Pedirle ayuda a un adulto' },
          { icon: '🚶', en: 'Leave school to find it', es: 'Salir de la escuela a buscarla' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:fence}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:fence}.' },
        why: { en: 'Yes! A grown-up can get the ball safely.', es: '¡Sí! Un adulto puede traer la pelota de forma segura.' } },
      { kind: 'predict', after: 'promise', reveal: 'tell',
        q: { en: 'Jamie says, “Promise you won’t tell?” What do you think Alex will do?', es: 'Jamie dice: “¿Prometes que no vas a decir nada?” ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🤐', en: 'Keep the secret so Jamie is not mad', es: 'Guardar el secreto para que Jamie no se enoje' },
          { icon: '🏃', en: 'Run away and keep playing', es: 'Irse corriendo y seguir jugando' },
          { clue: true, icon: '🗣️', en: 'Tell a grown-up, because Jamie is hurt', es: 'Avisarle a un adulto, porque Jamie se lastimó' },
        ],
        clueWhy: { en: 'Good thinking! When someone is hurt, a grown-up needs to know.', es: '¡Bien pensado! Cuando alguien se lastima, un adulto tiene que saberlo.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'think', look: 'think',
        q: { en: 'What is the difference between tattling and telling?', es: '¿Cuál es la diferencia entre acusar y avisar?' },
        choices: [
          { ok: true, icon: '🛟', en: 'Telling is to get help or keep someone safe', es: 'Avisar es para buscar ayuda o para que alguien esté a salvo' },
          { icon: '🔊', en: 'Telling is louder than tattling', es: 'Avisar es más fuerte que acusar' },
          { icon: '🤷', en: 'There is no difference', es: 'No hay ninguna diferencia' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:think}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:think}.' },
        why: { en: 'Yes! Tattling tries to get someone in trouble. Telling gets someone help.', es: '¡Sí! Acusar busca meter a alguien en problemas. Avisar busca ayuda para alguien.' } },
      { kind: 'feeling', after: 'upset', look: 'upset',
        q: { en: 'How did Jamie feel when Jamie found out Alex told?', es: '¿Qué sintió Jamie cuando supo que Alex había avisado?' },
        choices: [
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { ok: true, icon: '😠', en: 'Upset', es: 'Enojo' },
          { icon: '🥳', en: 'Excited', es: 'Emoción' },
        ],
        hint: { en: 'Good try! Look at Jamie’s face on page {page:upset}.', es: '¡Buen intento! Mira la cara de Jamie en la página {page:upset}.' },
        why: { en: 'Yes! Jamie was upset at first. Alex stayed calm and explained why.', es: '¡Sí! Al principio Jamie se enojó. Alex mantuvo la calma y le explicó por qué.' } },
      { kind: 'infer', after: 'card', look: 'card',
        q: { en: 'Why is the birthday card a safe secret to keep?', es: '¿Por qué la tarjeta de cumpleaños es un secreto seguro?' },
        choices: [
          { icon: '🙅', en: 'Because a grown-up said never to tell', es: 'Porque un adulto dijo que nunca lo contaran' },
          { icon: '🤕', en: 'Because someone got hurt', es: 'Porque alguien se lastimó' },
          { ok: true, icon: '🎉', en: 'It is happy, and Ms. Bell will find out on Friday', es: 'Es feliz, y la señora Bell lo va a saber el viernes' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:card}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:card}.' },
        why: { en: 'Yes! A surprise is a happy secret that ends soon.', es: '¡Sí! Una sorpresa es un secreto feliz que termina pronto.' } },
    ],
    recap: [
      { kind: 'cause', look: 'help',
        q: { en: 'Why did Ms. Dot take Jamie to the nurse?', es: '¿Por qué la señora Dot llevó a Jamie con la enfermera?' },
        choices: [
          { ok: true, icon: '🤕', en: 'Jamie’s wrist was hurt and swollen', es: 'A Jamie le dolía la muñeca y estaba hinchada' },
          { icon: '😡', en: 'Jamie was in big trouble', es: 'Jamie estaba en muchos problemas' },
          { icon: '🍎', en: 'It was time for a snack', es: 'Era la hora de la merienda' },
        ],
        hint: { en: 'Good try! Look at page {page:help}.', es: '¡Buen intento! Mira la página {page:help}.' },
        why: { en: 'Yes! Telling Ms. Dot got Jamie the help Jamie needed.', es: '¡Sí! Avisarle a la señora Dot hizo que Jamie recibiera la ayuda que necesitaba.' } },
      { kind: 'theme', look: 'tell',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🤐', en: 'Friends always keep every secret', es: 'Los amigos siempre guardan todos los secretos' },
          { ok: true, icon: '🛟', en: 'If someone is hurt or in danger, tell a grown-up, even if you promised', es: 'Si alguien está lastimado o en peligro, avísale a un adulto, aunque lo hayas prometido' },
          { icon: '⚽', en: 'Never play catch at recess', es: 'Nunca jueguen a la pelota en el recreo' },
        ],
        hint: { en: 'Good try! Think about why Alex told Ms. Dot.', es: '¡Buen intento! Piensa en por qué Alex le avisó a la señora Dot.' },
        why: { en: 'Yes! A real friend gets help, even when it is hard.', es: '¡Sí! Un amigo de verdad busca ayuda, aunque sea difícil.' } },
    ],
    learned: {
      en: ['Tattling is telling to get someone in trouble.', 'Telling is to get someone help or keep someone safe.', 'If someone is hurt or in danger, tell a grown-up, even if you promised not to.', 'A friend may be upset at first. You can calmly say why you told.', 'A surprise, like a birthday card, is a safe secret. It is happy and ends soon.'],
      es: ['Acusar es contar algo para meter a alguien en problemas.', 'Avisar es contar algo para que alguien reciba ayuda o esté a salvo.', 'Si alguien está lastimado o en peligro, avísale a un adulto, aunque hayas prometido no decir nada.', 'Al principio un amigo se puede enojar. Puedes explicarle con calma por qué avisaste.', 'Una sorpresa, como una tarjeta de cumpleaños, es un secreto seguro. Es feliz y termina pronto.'],
    },
  };

  BOOK_STORIES['secrets-safety--telling-not-tattling'] = {
    topic: 'secrets-safety',
    title: { en: 'Telling, Not Tattling', es: 'Avisar no es acusar' },
    blurb: { en: 'A new story: Jamie gets hurt and asks Alex to keep it a secret, and Alex learns the difference between tattling and telling.', es: 'Un cuento nuevo: Jamie se lastima y le pide a Alex que lo guarde en secreto, y Alex aprende la diferencia entre acusar y avisar.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
