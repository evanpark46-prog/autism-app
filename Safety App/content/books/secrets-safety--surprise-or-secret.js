/* ==========================================================================
   Hero Stories: "Surprise or Secret?" — an ORIGINAL picture book for the
   Safe and Unsafe Secrets lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   At Grandma's house, Alex and Grandma bake a surprise cake for Dad's
   birthday: a happy secret that everyone will know tonight. Cousin Sam
   climbs onto the counter to reach the cookie jar, slips and hurts an arm,
   then says, "Don't tell Grandma! It's our secret. If you tell, I won't
   play with you." Alex's tummy feels yucky, so Alex tells Grandma. Grandma
   thanks Alex, puts ice on Sam's arm, and explains the rule: surprises are
   happy and get told soon; a secret that gives you a yucky feeling, or that
   comes with "or else," always gets told to a grown-up. Sam says sorry, and
   everyone surprises Dad with the cake.

   Guidance (common body-safety curricula for young children, e.g. "no
   secrets, only surprises"; tell a trusted adult when a secret feels bad
   or comes with a threat; telling to keep someone safe is not tattling).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/secrets-safety--surprise-or-secret/, painted from the Hero Movie
   world by videos/books/secr-surprise.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In Grandma’s kitchen, Alex (lavender-white bunny, yellow hoodie) holds a mixing bowl and grins. Grandma (an older bunny) smiles beside a pink birthday cake on the table.',
      alt: { en: 'Alex and Grandma with a birthday cake.', es: 'Alex y la abuela con un pastel de cumpleaños.' } },
    bake: { file: '01-bake.webp',
      shows: 'Grandma and Alex stand at the kitchen counter. Alex stirs batter in a big bowl. Grandma holds a measuring cup.',
      alt: { en: 'Alex and Grandma bake a cake.', es: 'Alex y la abuela hornean un pastel.' } },
    surprise: { file: '02-surprise.webp',
      shows: 'Grandma bends down and talks to Alex with a happy face. A thought bubble over Alex shows a pink birthday cake with candles.',
      alt: { en: 'The cake is a surprise for Dad.', es: 'El pastel es una sorpresa para papá.' } },
    cousin: { file: '03-cousin.webp',
      shows: 'Cousin Sam (a tan bunny with curly hair in a pink hoodie) points up at a cookie jar on a high shelf. Alex looks up too. Grandma is not in the kitchen.',
      alt: { en: 'Sam wants the cookies on the high shelf.', es: 'Sam quiere las galletas del estante alto.' } },
    climb: { file: '04-climb.webp',
      shows: 'Sam stands on a chair and reaches up toward the cookie jar on the shelf. Alex stands on the floor with an open hand out and a worried face.',
      alt: { en: 'Sam climbs up. Alex says it is not safe.', es: 'Sam se sube. Alex dice que no es seguro.' } },
    fall: { file: '05-fall.webp',
      shows: 'The chair has tipped over. Sam sits on the floor holding one arm and looks sad. Alex looks surprised.',
      alt: { en: 'Sam falls and hurts an arm.', es: 'Sam se cae y se lastima el brazo.' } },
    ourSecret: { file: '06-secret.webp',
      shows: 'Sam, still holding the arm, leans toward Alex and frowns. Alex looks worried with droopy ears.',
      alt: { en: 'Sam says, “Don’t tell!”', es: 'Sam dice: “¡No digas nada!”' } },
    tummy: { file: '07-tummy.webp',
      shows: 'Close-up: Alex holds a hand on the tummy. Alex’s ears droop. A small gray scribble cloud floats over Alex’s head.',
      alt: { en: 'Alex’s tummy feels yucky.', es: 'A Alex le duele la panza de preocupación.' } },
    tell: { file: '08-tell.webp',
      shows: 'In the living room, Alex talks to Grandma, who sits on the edge of the couch and listens closely.',
      alt: { en: 'Alex tells Grandma.', es: 'Alex se lo cuenta a la abuela.' } },
    ice: { file: '09-ice.webp',
      shows: 'In the kitchen, Grandma crouches by Sam with a hand on Sam’s shoulder. A blue ice pack is on Sam’s arm. Alex stands close by.',
      alt: { en: 'Grandma puts ice on Sam’s arm.', es: 'La abuela le pone hielo en el brazo a Sam.' } },
    rule: { file: '10-rule.webp',
      shows: 'Grandma bends down to Alex. Two bubbles float above: a happy one with a birthday cake and a gray scribble one with a sad face.',
      alt: { en: 'Grandma explains surprises and secrets.', es: 'La abuela explica las sorpresas y los secretos.' } },
    sorry: { file: '11-sorry.webp',
      shows: 'Sam and Alex stand together by the table, where the cake now has sprinkles. Both smile.',
      alt: { en: 'Sam says sorry, and they decorate the cake.', es: 'Sam pide perdón, y decoran el pastel.' } },
    party: { file: '12-party.webp',
      shows: 'Dad (a big bunny in a sun hat) laughs in the living room. Grandma holds the cake with candles. Alex and Sam cheer.',
      alt: { en: 'Surprise, Dad!', es: '¡Sorpresa, papá!' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'bake', pic: 'bake',
        en: ['Alex was at Grandma’s house. They were baking a cake.', 'Stir, stir, stir!'],
        es: ['Alex estaba en la casa de la abuela. Estaban horneando un pastel.', '¡A mezclar, mezclar, mezclar!'] },
      { id: 'surprise', pic: 'surprise',
        en: ['“Today is Dad’s birthday,” said Grandma. “This cake is a surprise!”', '“A surprise is a happy secret. Dad will find out tonight.”'],
        es: ['“Hoy es el cumpleaños de papá”, dijo la abuela. “¡Este pastel es una sorpresa!”', '“Una sorpresa es un secreto feliz. Papá lo va a saber esta noche.”'] },
      { id: 'cousin', pic: 'cousin',
        en: ['Grandma went to rest on the couch. Cousin Sam came into the kitchen.', '“Look! Cookies!” said Sam. The cookie jar was way up high.'],
        es: ['La abuela fue a descansar al sofá. Sam, el primo de Alex, entró a la cocina.', '“¡Mira! ¡Galletas!”, dijo Sam. El frasco de galletas estaba muy alto.'] },
      { id: 'climb', pic: 'climb',
        en: ['Sam climbed up on a chair.', '“No, Sam!” said Alex. “That is not safe. Let’s ask Grandma.”'],
        es: ['Sam se subió a una silla.', '“¡No, Sam!”, dijo Alex. “Eso no es seguro. Vamos a preguntarle a la abuela.”'] },
      { id: 'fall', pic: 'fall',
        en: ['The chair wobbled. Bump! Sam fell down.', '“Ow, my arm!” said Sam.'],
        es: ['La silla se tambaleó. ¡Pum! Sam se cayó.', '“¡Ay, mi brazo!”, dijo Sam.'] },
      { id: 'ourSecret', pic: 'ourSecret',
        en: ['“Don’t tell Grandma!” said Sam. “It’s our secret.”', '“If you tell, I won’t play with you.”'],
        es: ['“¡No le digas a la abuela!”, dijo Sam. “Es nuestro secreto.”', '“Si le dices, ya no voy a jugar contigo.”'] },
      { id: 'tummy', pic: 'tummy',
        en: ['Alex’s tummy felt yucky.', 'This secret did not feel happy. It felt bad.'],
        es: ['A Alex le dolía la panza de preocupación.', 'Este secreto no se sentía feliz. Se sentía feo.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex went to Grandma.', '“Grandma, Sam climbed up and fell. Sam’s arm hurts. Sam said to keep it a secret.”'],
        es: ['Alex fue con la abuela.', '“Abuela, Sam se subió y se cayó. A Sam le duele el brazo. Sam me dijo que lo guardara en secreto.”'] },
      { id: 'ice', pic: 'ice',
        en: ['Grandma hurried to Sam. She put cold ice on Sam’s arm.', '“Thank you for telling me, Alex,” said Grandma. “Now I can help.”'],
        es: ['La abuela fue rápido con Sam. Le puso hielo frío en el brazo.', '“Gracias por contarme, Alex”, dijo la abuela. “Ahora puedo ayudar.”'] },
      { id: 'rule', pic: 'rule',
        en: ['“A surprise is happy, and we tell it soon,” said Grandma.', '“If a secret makes your tummy feel yucky, always tell a grown-up.”'],
        es: ['“Una sorpresa es feliz, y se cuenta pronto”, dijo la abuela.', '“Si un secreto te hace sentir feo en la panza, siempre cuéntaselo a un adulto.”'] },
      { id: 'sorry', pic: 'sorry',
        en: ['Sam’s arm felt better. “Sorry I said I won’t play,” said Sam.', '“That’s okay,” said Alex. They put sprinkles on the cake together.'],
        es: ['El brazo de Sam ya estaba mejor. “Perdón por decir que no iba a jugar”, dijo Sam.', '“Está bien”, dijo Alex. Le pusieron chispitas al pastel juntos.'] },
      { id: 'party', pic: 'party',
        en: ['That night, Dad came in the door.', '“SURPRISE!” Dad laughed and laughed. Some secrets are fun surprises!'],
        es: ['Esa noche, papá entró por la puerta.', '“¡SORPRESA!” Papá se rio y se rio. ¡Algunos secretos son sorpresas divertidas!'] },
    ],
    questions: [
      { kind: 'feeling', after: 'surprise', look: 'surprise',
        q: { en: 'How does the cake surprise feel?', es: '¿Cómo se siente la sorpresa del pastel?' },
        choices: [
          { icon: '😨', en: 'Scary', es: 'Da miedo' },
          { ok: true, icon: '😄', en: 'Happy', es: 'Feliz' },
        ],
        hint: { en: 'Good try! Look at page {page:surprise}.', es: '¡Buen intento! Mira la página {page:surprise}.' },
        why: { en: 'Yes! A surprise is a happy secret. Dad will find out soon.', es: '¡Sí! Una sorpresa es un secreto feliz. Papá lo va a saber pronto.' } },
      { kind: 'recall', after: 'climb', look: 'climb',
        q: { en: 'Sam climbed on a chair. What did Alex say?', es: 'Sam se subió a una silla. ¿Qué dijo Alex?' },
        choices: [
          { ok: true, icon: '✋', en: '“That is not safe. Let’s ask Grandma.”', es: '“Eso no es seguro. Vamos a preguntarle a la abuela.”' },
          { icon: '🧗', en: '“Climb higher!”', es: '“¡Sube más alto!”' },
        ],
        hint: { en: 'Good try! Look at page {page:climb}.', es: '¡Buen intento! Mira la página {page:climb}.' },
        why: { en: 'Yes! Alex knew climbing up high was not safe.', es: '¡Sí! Alex sabía que subirse tan alto no era seguro.' } },
      { kind: 'predict', after: 'ourSecret', reveal: 'tell',
        q: { en: 'Sam said, “It’s our secret.” What do you think Alex will do?', es: 'Sam dijo: “Es nuestro secreto.” ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🤐', en: 'Keep the secret forever', es: 'Guardar el secreto para siempre' },
          { clue: true, icon: '🗣️', en: 'Tell Grandma', es: 'Contarle a la abuela' },
        ],
        clueWhy: { en: 'Good thinking! Sam is hurt, so a grown-up needs to know.', es: '¡Bien pensado! Sam se lastimó, así que un adulto tiene que saberlo.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'tummy', look: 'tummy',
        q: { en: 'How did Sam’s secret make Alex’s tummy feel?', es: '¿Cómo se sintió la panza de Alex con el secreto de Sam?' },
        choices: [
          { ok: true, icon: '😣', en: 'Yucky', es: 'Fea, con preocupación' },
          { icon: '😋', en: 'Yummy', es: 'Rica' },
        ],
        hint: { en: 'Good try! Look at Alex on page {page:tummy}.', es: '¡Buen intento! Mira a Alex en la página {page:tummy}.' },
        why: { en: 'Yes! A yucky feeling is a sign to tell a grown-up.', es: '¡Sí! Sentirse feo es una señal para contarle a un adulto.' } },
      { kind: 'recall', after: 'ice', look: 'ice',
        q: { en: 'What did Grandma say when Alex told her?', es: '¿Qué dijo la abuela cuando Alex le contó?' },
        choices: [
          { icon: '😠', en: '“Go away, I’m busy.”', es: '“Vete, estoy ocupada.”' },
          { ok: true, icon: '💛', en: '“Thank you for telling me.”', es: '“Gracias por contarme.”' },
        ],
        hint: { en: 'Good try! Look at page {page:ice}.', es: '¡Buen intento! Mira la página {page:ice}.' },
        why: { en: 'Yes! Grandma was glad Alex told, because now she could help Sam.', es: '¡Sí! La abuela se alegró de que Alex le contara, porque así pudo ayudar a Sam.' } },
    ],
    recap: [
      { kind: 'vocab', look: 'rule',
        q: { en: 'Which secret should you ALWAYS tell a grown-up?', es: '¿Qué secreto SIEMPRE debes contarle a un adulto?' },
        choices: [
          { ok: true, icon: '😣', en: 'A secret that makes your tummy feel yucky', es: 'Un secreto que te hace sentir feo en la panza' },
          { icon: '🎂', en: 'A surprise cake for Dad', es: 'Un pastel sorpresa para papá' },
        ],
        hint: { en: 'Good try! Look at what Grandma said on page {page:rule}.', es: '¡Buen intento! Mira lo que dijo la abuela en la página {page:rule}.' },
        why: { en: 'Yes! Yucky secrets always get told. Happy surprises get told soon.', es: '¡Sí! Los secretos que se sienten feos siempre se cuentan. Las sorpresas felices se cuentan pronto.' } },
      { kind: 'theme', look: 'party',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🤫', en: 'Never tell anyone anything', es: 'Nunca le cuentes nada a nadie' },
          { ok: true, icon: '🗣️', en: 'Surprises are happy, and yucky secrets get told', es: 'Las sorpresas son felices, y los secretos feos se cuentan' },
        ],
        hint: { en: 'Good try! Think about the cake and about Sam’s arm.', es: '¡Buen intento! Piensa en el pastel y en el brazo de Sam.' },
        why: { en: 'Yes! Telling a grown-up helped Sam get better.', es: '¡Sí! Contarle a un adulto ayudó a que Sam se sintiera mejor.' } },
    ],
    learned: {
      en: ['A surprise is a happy secret that everyone finds out soon.', 'If a secret makes your tummy feel yucky, tell a grown-up.', 'If someone says “Don’t tell, or else…,” tell a grown-up.', 'When someone is hurt, a grown-up needs to know.', 'Telling to get help is a brave thing to do.'],
      es: ['Una sorpresa es un secreto feliz que todos saben pronto.', 'Si un secreto te hace sentir feo en la panza, cuéntaselo a un adulto.', 'Si alguien te dice “No digas nada, o si no…”, cuéntaselo a un adulto.', 'Cuando alguien se lastima, un adulto tiene que saberlo.', 'Contar algo para pedir ayuda es algo valiente.'],
    },
  };

  BOOK_STORIES['secrets-safety--surprise-or-secret'] = {
    topic: 'secrets-safety',
    title: { en: 'Surprise or Secret?', es: '¿Sorpresa o secreto?' },
    blurb: { en: 'A new story: Alex learns that a surprise is happy, but a secret that feels yucky gets told to a grown-up.', es: 'Un cuento nuevo: Alex aprende que una sorpresa es feliz, pero un secreto que se siente feo se le cuenta a un adulto.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
