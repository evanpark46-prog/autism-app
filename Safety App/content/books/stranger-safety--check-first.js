/* ==========================================================================
   Hero Stories: "Alex Checks First" — an ORIGINAL picture book for the
   Someone I Don't Know lesson (not the Hero Movie story).

   Alex and Grandma go to the neighborhood playground. A grown-up Alex
   doesn't know asks Alex to help look for lost keys by the trees. Alex
   remembers that grown-ups ask other grown-ups for help, steps back, says
   "I have to check with my grandma first," and goes straight to Grandma.
   Grandma gets the park ranger to help. Later, a mom on the next bench offers
   orange slices, and Alex checks first for that too (and Grandma says yes):
   checking first is a habit for every offer, not a way of deciding who is
   "bad". At home, the family makes a check-first plan.

   One of the lesson's three original stories, one per grade band (BOOK_EXTRA
   in js/page-storybook.js): this one is the 1st–3rd grade story, so it has a
   single book (band: 1, levels: [one book]).

   Safety guidance: "Check First" (National Center for Missing & Exploited
   Children, KidSmartz): check with your grown-up before you go anywhere, help
   anyone, accept anything or get into a car. Grown-ups who need help ask other
   grown-ups. Most people are kind; the rule is the same for everyone.

   Format: same as content/books/stranger-safety.js (see the header there).
   Registered as BOOK_STORIES['stranger-safety--check-first']; listed for the
   lesson in BOOK_EXTRA (js/page-storybook.js). Pictures: img/book/
   stranger-safety--check-first/, painted from the Hero Movie world by
   videos/books/stranger-check-first (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie) waves happily by the playground slide. Grandma (white bunny, glasses, lilac cardigan) waves back from beside the green bench.',
      alt: { en: 'Alex waves at the playground while Grandma waves back from a green bench.', es: 'Alex saluda en el parque infantil mientras la abuela le devuelve el saludo desde una banca verde.' } },
    arrive: { file: '01-arrive.webp',
      shows: 'Grandma and Alex walk into the playground holding hands. Grandma points at the green bench.',
      alt: { en: 'Grandma and Alex walk into the playground. Grandma points to a green bench.', es: 'La abuela y Alex entran al parque infantil. La abuela señala una banca verde.' } },
    slide: { file: '02-slide.webp',
      shows: 'Alex zooms down the big slide, ears flying, laughing. Jamie the deer waves from the swings. Grandma on the bench in the distance.',
      alt: { en: 'Alex zooms down the slide, laughing. Jamie waves from the swings.', es: 'Alex baja rápido por el tobogán, riendo. Jamie saluda desde los columpios.' } },
    keys: { file: '03-keys.webp',
      shows: 'A grown-up Alex does not know (a fox in a blue cap and green jacket) stands near the slide, a few steps away, palms up, asking. Alex at the bottom of the slide looks up, unsure.',
      alt: { en: 'A grown-up in a blue cap and green jacket asks Alex for help.', es: 'Un adulto con gorra azul y chaqueta verde le pide ayuda a Alex.' } },
    think: { file: '04-think.webp',
      shows: 'Close on Alex, finger on chin, thinking. A thought bubble shows Grandma on the green bench.',
      alt: { en: 'Alex stops and thinks about Grandma.', es: 'Alex se detiene y piensa en la abuela.' } },
    stepBack: { file: '05-step-back.webp',
      shows: 'Alex takes big steps back from the grown-up, one hand up like a stop sign, standing tall.',
      alt: { en: 'Alex steps back from the grown-up and holds up a hand.', es: 'Alex se aleja del adulto y levanta una mano.' } },
    toGrandma: { file: '06-to-grandma.webp',
      shows: 'Alex walks fast across the playground toward Grandma on the green bench. Grandma is already watching.',
      alt: { en: 'Alex walks fast to Grandma on the green bench.', es: 'Alex camina rápido hacia la abuela, que está en la banca verde.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex tells Grandma what happened. Grandma leans down and listens with a warm, proud face.',
      alt: { en: 'Alex tells Grandma what happened. Grandma listens.', es: 'Alex le cuenta a la abuela lo que pasó. La abuela escucha.' } },
    ranger: { file: '08-ranger.webp',
      shows: 'Grandma and Alex talk to the park ranger (a tiger in a ranger uniform and hat). The ranger nods and raises a friendly open hand.',
      alt: { en: 'Grandma and Alex talk to the park ranger.', es: 'La abuela y Alex hablan con el guardaparques.' } },
    oranges: { file: '09-oranges.webp',
      shows: 'A mom (koala in a pink hoodie) on the next bench holds out a container of orange slices. Alex looks back at Grandma before taking one.',
      alt: { en: 'A mom offers orange slices. Alex looks at Grandma first.', es: 'Una mamá ofrece gajos de naranja. Alex primero mira a la abuela.' } },
    yes: { file: '10-yes.webp',
      shows: 'Grandma nods yes with an open hand. Alex happily holds an orange slice.',
      alt: { en: 'Grandma nods yes. Alex holds an orange slice.', es: 'La abuela dice que sí. Alex tiene un gajo de naranja.' } },
    saying: { file: '11-saying.webp',
      shows: 'Grandma and Alex side by side by the bench, each with a hand raised high, saying the check-first saying together.',
      alt: { en: 'Grandma and Alex say the check-first saying together.', es: 'La abuela y Alex dicen al mismo tiempo el dicho de preguntar primero.' } },
    porch: { file: '12-porch.webp',
      shows: 'At home on the front porch, Mom hugs Alex. Grandma smiles beside them.',
      alt: { en: 'Mom hugs Alex on the front porch. Grandma smiles.', es: 'Mamá abraza a Alex en el porche. La abuela sonríe.' } },
    plan: { file: '13-plan.webp',
      shows: 'In the kitchen, Mom, Grandma and Alex make a check-first plan on a big paper: little faces of the grown-ups who may pick Alex up.',
      alt: { en: 'Mom, Grandma and Alex make a check-first plan in the kitchen.', es: 'Mamá, la abuela y Alex hacen un plan de preguntar primero en la cocina.' } },
  };

  /* ---------------- Grades 1–3 ---------------- */
  const L2 = {
    pages: [
      { id: 'arrive', pic: 'arrive',
        en: ['On Saturday, Grandma took Alex to the playground on Elm Street.', '“I’ll sit on the green bench,” Grandma said. “Play where you can see me, and I can see you.”'],
        es: ['El sábado, la abuela llevó a Alex al parque infantil de la calle Olmo.', '“Me voy a sentar en la banca verde”, dijo la abuela. “Juega donde me puedas ver y yo te pueda ver.”'] },
      { id: 'slide', pic: 'slide',
        en: ['Alex raced up the ladder and zoomed down the big slide.', 'Jamie was on the swings. “Alex! Push me next!”', '“After one more slide!” Alex called.'],
        es: ['Alex subió corriendo la escalera y bajó volando por el tobogán grande.', 'Jamie estaba en los columpios. “¡Alex! ¡Después empújame a mí!”', '“¡Después de un tobogán más!”, gritó Alex.'] },
      { id: 'keys', pic: 'keys',
        en: ['A grown-up in a blue cap and a green jacket walked up to the slide.', 'Alex had never seen this grown-up before.', '“Excuse me,” said the grown-up. “I dropped my keys over by the trees. Can you help me look? You have sharp eyes.”'],
        es: ['Un adulto con gorra azul y chaqueta verde se acercó al tobogán.', 'Alex nunca había visto a este adulto.', '“Disculpa”, dijo el adulto. “Se me cayeron las llaves allá por los árboles. ¿Me ayudas a buscarlas? Tienes muy buena vista.”'] },
      { id: 'think', pic: 'think',
        en: ['Alex liked helping. But Alex’s tummy felt a little funny.', 'The trees were far from the green bench.', 'Then Alex remembered: grown-ups ask other grown-ups for help, not kids. “I check first!”'],
        es: ['A Alex le gustaba ayudar. Pero sintió algo raro en la pancita.', 'Los árboles estaban lejos de la banca verde.', 'Entonces Alex recordó: los adultos les piden ayuda a otros adultos, no a los niños. “¡Primero pregunto!”'] },
      { id: 'step-back', pic: 'stepBack',
        en: ['Alex took two big steps back.', 'Then Alex stood tall and used a loud, clear voice: “I have to check with my grandma first!”'],
        es: ['Alex dio dos pasos grandes hacia atrás.', 'Luego se paró derecho y habló con voz fuerte y clara: “¡Primero tengo que preguntarle a mi abuela!”'] },
      { id: 'to-grandma', pic: 'toGrandma',
        en: ['Alex didn’t wait for an answer.', 'Alex walked fast, straight to the green bench.', 'Grandma was already standing up. She had been watching.'],
        es: ['Alex no esperó una respuesta.', 'Caminó rápido, directo a la banca verde.', 'La abuela ya se estaba levantando. Había estado mirando.'] },
      { id: 'tell', pic: 'tell',
        en: ['“Grandma, a grown-up I don’t know asked me to help find keys by the trees,” Alex said.', 'Grandma hugged Alex tight.', '“You did exactly the right thing. You stepped back, you checked first, and you told me.”'],
        es: ['“Abuela, un adulto que no conozco me pidió ayuda para buscar unas llaves junto a los árboles”, dijo Alex.', 'La abuela abrazó fuerte a Alex.', '“Hiciste exactamente lo correcto. Te alejaste, preguntaste primero y me contaste.”'] },
      { id: 'ranger', pic: 'ranger',
        en: ['Grandma and Alex walked over to the park ranger in the tan uniform.', '“Thanks for letting me know,” said the ranger. “I’ll go help with those keys.”', '“See?” said Grandma. “When a grown-up needs help, other grown-ups can help.”'],
        es: ['La abuela y Alex fueron con el guardaparques del uniforme café claro.', '“Gracias por avisarme”, dijo el guardaparques. “Voy a ayudar con esas llaves.”', '“¿Ves?”, dijo la abuela. “Cuando un adulto necesita ayuda, otros adultos pueden ayudar.”'] },
      { id: 'oranges', pic: 'oranges',
        en: ['Later, Alex pushed Jamie on the swings. Then they rested by the benches.', 'Jamie’s mom held out a box. “Would you like an orange slice, Alex?”', 'Alex really wanted one. But first, Alex looked at Grandma. “May I?”'],
        es: ['Más tarde, Alex empujó a Jamie en los columpios. Luego descansaron junto a las bancas.', 'La mamá de Jamie ofreció una caja. “¿Quieres un gajo de naranja, Alex?”', 'Alex tenía muchas ganas. Pero primero miró a la abuela. “¿Puedo?”'] },
      { id: 'yes', pic: 'yes',
        en: ['“Yes, you may,” said Grandma. “Thank you for checking.”', '“Thank you!” Alex said to Jamie’s mom. The orange was sweet and juicy.'],
        es: ['“Sí, puedes”, dijo la abuela. “Gracias por preguntar.”', '“¡Gracias!”, le dijo Alex a la mamá de Jamie. La naranja estaba dulce y jugosa.'] },
      { id: 'why-check', pic: 'saying',
        en: ['“Grandma, Jamie’s mom is nice. Why did I still check?”', '“Checking first isn’t about nice or mean,” said Grandma. “It’s a habit, like buckling your seat belt. You do it every time.”'],
        es: ['“Abuela, la mamá de Jamie es buena. ¿Por qué igual pregunté?”', '“Preguntar primero no tiene que ver con si alguien es bueno o malo”, dijo la abuela. “Es una costumbre, como ponerte el cinturón. Lo haces siempre.”'] },
      { id: 'saying', pic: 'saying',
        en: ['Then Grandma taught Alex a saying. They said it together, hands up high:', '“Before I go, before I take, before I help: I check first!”'],
        es: ['Luego la abuela le enseñó a Alex un dicho. Lo dijeron al mismo tiempo, con la mano en alto:', '“Antes de ir, antes de tomar, antes de ayudar: ¡primero pregunto!”'] },
      { id: 'porch', pic: 'porch',
        en: ['At home, Mom was on the porch.', 'Alex told her the whole story: the keys, the steps back, the ranger, and the oranges.', 'Mom gave Alex a big hug. “I’m so proud of you. You kept yourself safe.”'],
        es: ['En casa, mamá estaba en el porche.', 'Alex le contó toda la historia: las llaves, los pasos hacia atrás, el guardaparques y las naranjas.', 'Mamá le dio un gran abrazo a Alex. “Estoy muy orgullosa de ti. Te cuidaste muy bien.”'] },
      { id: 'plan', pic: 'plan',
        en: ['After dinner, the family made a check-first plan.', 'They drew the grown-ups who may pick Alex up: Mom, Dad and Grandma.', '“If anyone else says they’re here for you,” said Mom, “you check first.”'],
        es: ['Después de cenar, la familia hizo un plan de preguntar primero.', 'Dibujaron a los adultos que pueden recoger a Alex: mamá, papá y la abuela.', '“Si alguien más dice que viene por ti”, dijo mamá, “primero preguntas.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'slide', look: 'arrive',
        q: { en: 'What did Grandma ask Alex to do?', es: '¿Qué le pidió la abuela a Alex?' },
        choices: [
          { ok: true, icon: '👀', en: 'Play where they can see each other', es: 'Jugar donde se puedan ver' },
          { icon: '🏃', en: 'Play anywhere in the park', es: 'Jugar en cualquier parte del parque' },
          { icon: '🪑', en: 'Sit on the bench all day', es: 'Sentarse en la banca todo el día' },
        ],
        hint: { en: 'Good try! Look at what Grandma said on page {page:arrive}.', es: '¡Buen intento! Mira lo que dijo la abuela en la página {page:arrive}.' },
        why: { en: 'Yes! Grandma wanted to see Alex, and Alex to see her.', es: '¡Sí! La abuela quería ver a Alex, y que Alex la viera a ella.' } },
      { kind: 'predict', after: 'keys', reveal: 'think',
        q: { en: 'Alex likes helping. What do you think Alex will do?', es: 'A Alex le gusta ayudar. ¿Qué crees que hará?' },
        choices: [
          { clue: true, icon: '✋', en: 'Stop and check with Grandma first', es: 'Detenerse y preguntarle primero a la abuela' },
          { icon: '🔑', en: 'Go help look by the trees', es: 'Ir a buscar junto a los árboles' },
          { icon: '🛝', en: 'Go down the slide again', es: 'Volver a bajar por el tobogán' },
        ],
        clueWhy: { en: 'Good thinking! Alex had never seen this grown-up, and the trees were far away.', es: '¡Bien pensado! Alex nunca había visto a este adulto, y los árboles estaban lejos.' },
        guessWhy: { en: 'That could happen! Let’s find out.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'feeling', after: 'think', look: 'think',
        q: { en: 'Alex’s tummy felt a little funny. What was that feeling telling Alex?', es: 'Alex sintió algo raro en la pancita. ¿Qué le decía ese sentimiento?' },
        choices: [
          { ok: true, icon: '⚠️', en: 'Something might not be safe. Check first.', es: 'Algo podría no ser seguro. Pregunta primero.' },
          { icon: '🍕', en: 'It’s time for lunch.', es: 'Ya es hora de comer.' },
          { icon: '😴', en: 'Alex is sleepy.', es: 'Alex tiene sueño.' },
        ],
        hint: { en: 'Good try! Think about what Alex did next.', es: '¡Buen intento! Piensa en lo que hizo Alex después.' },
        why: { en: 'Yes! That uh-oh feeling is a signal to stop and check with your grown-up.', es: '¡Sí! Esa sensación de “ay, ay” es una señal para detenerte y preguntarle a tu adulto.' } },
      { kind: 'cause', after: 'ranger', look: 'ranger',
        q: { en: 'Why did Grandma go to the park ranger?', es: '¿Por qué la abuela fue con el guardaparques?' },
        choices: [
          { ok: true, icon: '🐯', en: 'So a grown-up could help with the keys', es: 'Para que un adulto ayudara con las llaves' },
          { icon: '🍦', en: 'To buy ice cream', es: 'Para comprar helado' },
          { icon: '🗺️', en: 'Because they were lost', es: 'Porque estaban perdidas' },
        ],
        hint: { en: 'Good try! Look at what the ranger said.', es: '¡Buen intento! Mira lo que dijo el guardaparques.' },
        why: { en: 'Yes! When a grown-up needs help, other grown-ups can help.', es: '¡Sí! Cuando un adulto necesita ayuda, otros adultos pueden ayudar.' } },
      { kind: 'infer', after: 'why-check', look: 'why-check',
        q: { en: 'Grandma said checking first is like buckling a seat belt. What did she mean?', es: 'La abuela dijo que preguntar primero es como ponerse el cinturón. ¿Qué quiso decir?' },
        choices: [
          { ok: true, icon: '🔁', en: 'You do it every time, not only when something seems scary', es: 'Lo haces siempre, no solo cuando algo da miedo' },
          { icon: '🚗', en: 'You only check first in a car', es: 'Solo preguntas primero en el carro' },
          { icon: '🙅', en: 'Nice people are never okay', es: 'La gente amable nunca está bien' },
        ],
        hint: { en: 'Good try! Read what Grandma said again.', es: '¡Buen intento! Vuelve a leer lo que dijo la abuela.' },
        why: { en: 'Yes! Checking first is a habit for every time.', es: '¡Sí! Preguntar primero es una costumbre para siempre.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'step-back',
        q: { en: 'What did Alex do after the grown-up asked for help?', es: '¿Qué hizo Alex después de que el adulto pidió ayuda?' },
        choices: [
          { ok: true, en: 'Stepped back, said “I have to check first,” and went to Grandma', es: 'Se alejó, dijo “Primero tengo que preguntar” y fue con la abuela' },
          { en: 'Went to the trees, then told Grandma', es: 'Fue a los árboles y luego le contó a la abuela' },
          { en: 'Said nothing and kept playing', es: 'No dijo nada y siguió jugando' },
        ],
        hint: { en: 'Good try! Look back at page {page:step-back}.', es: '¡Buen intento! Vuelve a mirar la página {page:step-back}.' },
        why: { en: 'Yes! Step back, check first, go to your grown-up.', es: '¡Sí! Aléjate, pregunta primero, ve con tu adulto.' } },
      { kind: 'recall', look: 'plan',
        q: { en: 'Who may pick Alex up, on the family’s plan?', es: 'En el plan de la familia, ¿quién puede recoger a Alex?' },
        choices: [
          { ok: true, en: 'Mom, Dad and Grandma', es: 'Mamá, papá y la abuela' },
          { en: 'Anyone who knows Alex’s name', es: 'Cualquiera que sepa el nombre de Alex' },
          { en: 'The grown-up in the blue cap', es: 'El adulto de la gorra azul' },
        ],
        hint: { en: 'Good try! Look at the family’s plan.', es: '¡Buen intento! Mira el plan de la familia.' },
        why: { en: 'Yes! Anyone else, Alex checks first.', es: '¡Sí! Con cualquier otra persona, Alex pregunta primero.' } },
    ],
    learned: {
      en: ['Before you go anywhere, help anyone, or take anything, check with your grown-up first.', 'Grown-ups who need help should ask other grown-ups.', 'An uh-oh feeling is a signal to stop and check.', 'Step back, use a loud, clear voice, and go to your grown-up.', 'Checking first is a habit for everyone, even nice people.', 'Know which grown-ups may pick you up.'],
      es: ['Antes de ir a algún lugar, ayudar a alguien o tomar algo, pregúntale primero a tu adulto.', 'Los adultos que necesitan ayuda deben pedírsela a otros adultos.', 'Una sensación de “ay, ay” es una señal para detenerte y preguntar.', 'Aléjate, habla con voz fuerte y clara, y ve con tu adulto.', 'Preguntar primero es una costumbre con todos, hasta con la gente amable.', 'Debes saber qué adultos te pueden recoger.'],
    },
  };

  BOOK_STORIES['stranger-safety--check-first'] = {
    topic: 'stranger-safety',
    title: { en: 'Alex Checks First', es: 'Alex pregunta primero' },
    blurb: { en: 'A new story: a playground, lost keys, and a check-first habit.', es: 'Un cuento nuevo: un parque, unas llaves perdidas y la costumbre de preguntar primero.' },
    scenes: S, cover: 'cover', band: 1, levels: [L2],
  };
})();
