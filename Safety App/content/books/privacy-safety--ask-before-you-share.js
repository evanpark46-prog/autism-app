/* ==========================================================================
   Hero Stories: "Ask Before You Share" — an ORIGINAL picture book for the
   Privacy lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   At the library, the librarian asks for Alex's address for a new library
   card. Alex looks at Dad first; Dad nods, because Dad is right there and
   the library keeps it safe. On the way out Dad names Alex's private info:
   full name, address, phone number, school, birthday and passwords. At the
   store a "WIN A BIKE!" box asks for a name, address and phone number. Alex
   wants that bike, but stops and asks Dad; they skip it, because nobody
   knows who reads those slips. At school Finn asks for Alex's address to
   send a party invitation. Alex says, "I'll ask my dad to call your mom."
   The grown-ups talk, and the invitation arrives in the mailbox.

   Guidance (personal information for 1st–3rd graders: know what counts as
   private; share it only when your grown-up says it's okay; friends can get
   it from your grown-up).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/privacy-safety--ask-before-you-share/, painted from the Hero
   Movie world by videos/books/priv-share.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the grocery store, Alex (lavender-white bunny, yellow hoodie) stands by a “WIN A BIKE!” box with a pencil, and looks up at Dad (a grown-up bunny) to ask.',
      alt: { en: 'Alex asks Dad before sharing.', es: 'Alex le pregunta a papá antes de compartir.' } },
    library: { file: '01-library.webp',
      shows: 'At the library desk, the librarian (a koala with glasses) holds a library card form. Alex looks up at Dad, who nods.',
      alt: { en: 'Alex looks at Dad first.', es: 'Alex mira primero a papá.' } },
    private: { file: '02-private.webp',
      shows: 'Outside the library, Alex holds a new library card. Dad counts on his fingers, and little pictures float by: a house, a phone, a school, a birthday cake and a lock.',
      alt: { en: 'Dad names the private info.', es: 'Papá nombra la información privada.' } },
    contest: { file: '03-contest.webp',
      shows: 'In the grocery store, a shiny red bike stands next to a box with a sign: WIN A BIKE! A stack of paper slips and a pencil sit on top. Alex stares at the bike.',
      alt: { en: 'A box says WIN A BIKE!', es: 'Una caja dice ¡GANA UNA BICI!' } },
    ask: { file: '04-ask.webp',
      shows: 'Alex holds up a paper slip and asks Dad. Dad kneels down and shakes his head kindly.',
      alt: { en: 'Alex asks Dad about the slip.', es: 'Alex le pregunta a papá por la hoja.' } },
    party: { file: '05-party.webp',
      shows: 'On the playground, Finn (a fox) bounces with excitement and talks to Alex. Alex smiles.',
      alt: { en: 'Finn asks for Alex’s address.', es: 'Finn le pide su dirección a Alex.' } },
    call: { file: '06-call.webp',
      shows: 'In the kitchen at home, Dad talks on the phone and smiles. Alex stands beside Dad, listening.',
      alt: { en: 'Dad calls Finn’s mom.', es: 'Papá llama a la mamá de Finn.' } },
    invite: { file: '07-invite.webp',
      shows: 'Outside the house, Alex opens a bright envelope from the mailbox and grins. Dad stands nearby.',
      alt: { en: 'The invitation comes!', es: '¡Llega la invitación!' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'library', pic: 'library',
        en: ['Alex was getting a first library card!', '“What is your address?” asked the librarian.', 'Alex looked up at Dad. Dad nodded. “It’s okay to tell her. I’m right here.”'],
        es: ['¡Alex iba a sacar su primera credencial de la biblioteca!', '“¿Cuál es tu dirección?”, preguntó la bibliotecaria.', 'Alex miró a papá. Papá asintió. “Está bien que se la digas. Yo estoy aquí contigo.”'] },
      { id: 'private', pic: 'private',
        en: ['Outside, Dad said, “You did the right thing. You checked with me first.”', '“Some facts about you are private info: your full name, your address, your phone number, your school, your birthday, and your passwords.”', '“Share them only when your grown-up says it’s okay.”'],
        es: ['Afuera, papá dijo: “Hiciste lo correcto. Primero me preguntaste.”', '“Algunos datos sobre ti son información privada: tu nombre completo, tu dirección, tu número de teléfono, tu escuela, tu cumpleaños y tus contraseñas.”', '“Compártelos solo cuando tu adulto diga que está bien.”'] },
      { id: 'contest', pic: 'contest',
        en: ['At the store, Alex saw a shiny red bike.', 'A sign said WIN A BIKE! Write your name, address and phone number.', 'Alex grabbed the pencil. “I want that bike!”'],
        es: ['En la tienda, Alex vio una bici roja y brillante.', 'Un letrero decía: ¡GANA UNA BICI! Escribe tu nombre, dirección y teléfono.', 'Alex tomó el lápiz. “¡Quiero esa bici!”'] },
      { id: 'ask', pic: 'ask',
        en: ['Then Alex stopped. Name, address, phone. That was private info!', '“Dad, can I fill this out?”', 'Dad shook his head kindly. “We don’t know who reads these slips. Let’s skip it. Thanks for asking first.”'],
        es: ['Entonces Alex se detuvo. Nombre, dirección, teléfono. ¡Eso era información privada!', '“Papá, ¿puedo llenar esto?”', 'Papá negó con la cabeza con cariño. “No sabemos quién lee estas hojas. Mejor no. Gracias por preguntar primero.”'] },
      { id: 'party', pic: 'party',
        en: ['At school, Finn bounced up to Alex.', '“I’m having a birthday party! What’s your address? I’ll send you an invitation!”', 'Alex smiled. “I’ll ask my dad to call your mom. They can share it.”'],
        es: ['En la escuela, Finn llegó saltando hasta Alex.', '“¡Voy a hacer una fiesta de cumpleaños! ¿Cuál es tu dirección? ¡Te mando una invitación!”', 'Alex sonrió. “Le voy a pedir a mi papá que llame a tu mamá. Ellos se la pueden pasar.”'] },
      { id: 'call', pic: 'call',
        en: ['That night, Dad called Finn’s mom.', 'The two grown-ups talked, and Dad gave her the address.', '“Finn is a good friend,” said Dad. “And you made a smart choice.”'],
        es: ['Esa noche, papá llamó a la mamá de Finn.', 'Los dos adultos hablaron, y papá le dio la dirección.', '“Finn es buen amigo”, dijo papá. “Y tú tomaste una decisión inteligente.”'] },
      { id: 'invite', pic: 'invite',
        en: ['A few days later, there was a bright envelope in the mailbox.', 'It was Finn’s party invitation!', '“Asking first works,” said Alex with a grin.'],
        es: ['Unos días después, había un sobre de colores en el buzón.', '¡Era la invitación a la fiesta de Finn!', '“Preguntar primero funciona”, dijo Alex con una sonrisa.'] },
    ],
    questions: [
      { kind: 'recall', after: 'library', look: 'library',
        q: { en: 'What did Alex do before telling the librarian the address?', es: '¿Qué hizo Alex antes de decirle su dirección a la bibliotecaria?' },
        choices: [
          { icon: '🏃', en: 'Ran out of the library', es: 'Salió corriendo de la biblioteca' },
          { ok: true, icon: '👀', en: 'Looked at Dad to check', es: 'Miró a papá para preguntarle' },
          { icon: '📖', en: 'Read a book', es: 'Leyó un libro' },
        ],
        hint: { en: 'Good try! Look at page {page:library}.', es: '¡Buen intento! Mira la página {page:library}.' },
        why: { en: 'Yes! Alex checked with Dad first.', es: '¡Sí! Alex le preguntó primero a papá.' } },
      { kind: 'vocab', after: 'private', look: 'private',
        q: { en: 'Which one is private info?', es: '¿Cuál es información privada?' },
        choices: [
          { icon: '🎨', en: 'Your favorite color', es: 'Tu color favorito' },
          { icon: '🐶', en: 'That you like dogs', es: 'Que te gustan los perros' },
          { ok: true, icon: '🏠', en: 'Your home address', es: 'La dirección de tu casa' },
        ],
        hint: { en: 'Good try! Look at Dad’s list on page {page:private}.', es: '¡Buen intento! Mira la lista de papá en la página {page:private}.' },
        why: { en: 'Yes! Your address is private info.', es: '¡Sí! Tu dirección es información privada.' } },
      { kind: 'predict', after: 'contest', reveal: 'ask',
        q: { en: 'Alex really wants that bike. What do you think Alex will do next?', es: 'Alex de verdad quiere esa bici. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '✍️', en: 'Write everything down fast', es: 'Escribir todo rápido' },
          { clue: true, icon: '🙋', en: 'Stop and ask Dad first', es: 'Detenerse y preguntarle primero a papá' },
          { icon: '🚲', en: 'Ride the bike away', es: 'Irse en la bici' },
        ],
        clueWhy: { en: 'Good thinking! Alex remembered what Dad said about private info.', es: '¡Bien pensado! Alex se acordó de lo que dijo papá sobre la información privada.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'party', look: 'party',
        q: { en: 'Why did Alex want Dad to call Finn’s mom?', es: '¿Por qué Alex quería que papá llamara a la mamá de Finn?' },
        choices: [
          { icon: '😠', en: 'Alex didn’t like Finn', es: 'A Alex no le caía bien Finn' },
          { ok: true, icon: '👨', en: 'Grown-ups decide when to share private info', es: 'Los adultos deciden cuándo compartir la información privada' },
          { icon: '❓', en: 'Alex forgot the address', es: 'A Alex se le olvidó la dirección' },
        ],
        hint: { en: 'Good try! Think about what Dad said on page {page:private}.', es: '¡Buen intento! Piensa en lo que dijo papá en la página {page:private}.' },
        why: { en: 'Yes! Even with friends, your grown-up shares your address.', es: '¡Sí! Aun con amigos, tu adulto es quien comparte tu dirección.' } },
      { kind: 'feeling', after: 'invite', look: 'invite',
        q: { en: 'How did Alex feel when the invitation came?', es: '¿Qué sintió Alex cuando llegó la invitación?' },
        choices: [
          { ok: true, icon: '😄', en: 'Happy and excited', es: 'Alegría y emoción' },
          { icon: '😨', en: 'Scared', es: 'Miedo' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:invite}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:invite}.' },
        why: { en: 'Yes! Asking first didn’t stop the fun.', es: '¡Sí! Preguntar primero no le quitó lo divertido.' } },
    ],
    recap: [
      { kind: 'cause', look: 'ask',
        q: { en: 'Why did Dad say to skip the bike contest?', es: '¿Por qué papá dijo que mejor no participaran en el concurso de la bici?' },
        choices: [
          { icon: '🚲', en: 'Bikes are not safe', es: 'Las bicis no son seguras' },
          { icon: '✏️', en: 'The pencil was broken', es: 'El lápiz estaba roto' },
          { ok: true, icon: '🔒', en: 'They didn’t know who would read the private info', es: 'No sabían quién iba a leer la información privada' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:ask}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:ask}.' },
        why: { en: 'Yes! Keep private info away from people you don’t know.', es: '¡Sí! No le des información privada a gente que no conoces.' } },
      { kind: 'theme', look: 'private',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '📣', en: 'Tell everyone your address', es: 'Dile tu dirección a todo el mundo' },
          { ok: true, icon: '🙋', en: 'Ask your grown-up before you share private info', es: 'Pregúntale a tu adulto antes de compartir información privada' },
          { icon: '🤐', en: 'Never talk to anyone', es: 'Nunca hables con nadie' },
        ],
        hint: { en: 'Good try! Think about what Alex did each time.', es: '¡Buen intento! Piensa en lo que hizo Alex cada vez.' },
        why: { en: 'Yes! Ask before you share.', es: '¡Sí! Pregunta antes de compartir.' } },
    ],
    learned: {
      en: ['Private info means your full name, address, phone number, school, birthday and passwords.', 'Share private info only when your grown-up says it’s okay.', 'Forms, contests and sign-ups can ask for private info. Ask first.', 'If a friend needs your address, let your grown-ups share it.'],
      es: ['La información privada es tu nombre completo, tu dirección, tu teléfono, tu escuela, tu cumpleaños y tus contraseñas.', 'Comparte información privada solo cuando tu adulto diga que está bien.', 'Los formularios, concursos e inscripciones pueden pedir información privada. Pregunta primero.', 'Si un amigo necesita tu dirección, deja que tus adultos se la pasen.'],
    },
  };

  BOOK_STORIES['privacy-safety--ask-before-you-share'] = {
    topic: 'privacy-safety',
    title: { en: 'Ask Before You Share', es: 'Pregunta antes de compartir' },
    blurb: { en: 'A new story: a library card, a WIN A BIKE! box and a party invitation. Each time, Alex asks Dad before sharing private info.', es: 'Un cuento nuevo: una credencial de la biblioteca, una caja de ¡GANA UNA BICI! y una invitación a una fiesta. Cada vez, Alex le pregunta a papá antes de compartir información privada.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
