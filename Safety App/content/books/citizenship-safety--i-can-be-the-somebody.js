/* ==========================================================================
   Hero Stories: "I Can Be the Somebody" — an ORIGINAL picture book for the
   Being a Good Bystander (citizenship) lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   At the market, Alex hears a little kid in a red raincoat crying alone by
   the bananas: "Mama?" Shoppers glance and keep walking. Alex thinks,
   "Somebody should help," then: "I can be the somebody." Alex does not go
   off alone with the child; Alex gets Dad first. Together they ask kindly
   ("Are you lost?"), Dad tells a store worker, and the speaker calls Toby's
   grown-up to the help desk. Toby's mom rushes over: "So many people walked
   right by. Thank you for stopping."

   Guidance (bystander effect, upper elementary: when many people see a
   problem, each may wait for someone else; you can be the one who acts;
   act safely: bring in your trusted adult, don't go off alone with someone;
   store workers can help a lost child find their family).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/citizenship-safety--i-can-be-the-somebody/, painted from the
   Hero Movie world by videos/books/citi-somebody.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the market, Alex (lavender-white bunny, yellow hoodie) and Dad (a tall bunny in a straw hat) smile at Toby (a little bear cub in a red raincoat) and Toby’s mom.',
      alt: { en: 'Alex, Dad, Toby and Toby’s mom.', es: 'Alex, papá, Toby y su mamá.' } },
    store: { file: '01-store.webp',
      shows: 'In the market’s fruit section, Dad picks out apples from a crate. Alex stands nearby.',
      alt: { en: 'Alex and Dad at the market.', es: 'Alex y papá en el mercado.' } },
    cry: { file: '02-cry.webp',
      shows: 'Toby, a little bear cub in a red raincoat, stands alone and cries. Tears roll down.',
      alt: { en: 'A little kid is crying alone.', es: 'Un niño pequeño llora solo.' } },
    walk: { file: '03-walk.webp',
      shows: 'Two grown-up shoppers walk past Toby. One looks away; the other glances and keeps going.',
      alt: { en: 'Shoppers walk by.', es: 'La gente pasa de largo.' } },
    somebody: { file: '04-somebody.webp',
      shows: 'Close-up of Alex thinking, with a glowing lightbulb above, deciding to help.',
      alt: { en: '“I can be the somebody.”', es: '“Puedo ser ese alguien.”' } },
    dad: { file: '05-dad.webp',
      shows: 'Alex talks to Dad with an open hand. Far behind them, Toby is still crying.',
      alt: { en: 'Alex tells Dad.', es: 'Alex le avisa a papá.' } },
    ask: { file: '06-ask.webp',
      shows: 'Alex and Dad stand near Toby. Alex smiles kindly and talks to Toby.',
      alt: { en: '“Are you lost?”', es: '“¿Te perdiste?”' } },
    worker: { file: '07-worker.webp',
      shows: 'At the help desk, Dad talks to a store worker in a green apron, who holds a microphone. Alex stands with Toby.',
      alt: { en: 'A store worker helps.', es: 'Una empleada de la tienda ayuda.' } },
    mom: { file: '08-mom.webp',
      shows: 'Toby’s mom (a grown-up bear in a purple cardigan) hugs Toby and smiles at Alex. Dad smiles too.',
      alt: { en: 'Toby’s mom finds Toby.', es: 'La mamá de Toby lo encuentra.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'store', pic: 'store',
        en: ['On Saturday, Alex and Dad went to the market.', 'Dad picked out apples while Alex looked at the oranges nearby.'],
        es: ['El sábado, Alex y papá fueron al mercado.', 'Papá escogía manzanas mientras Alex miraba las naranjas cerca de él.'] },
      { id: 'cry', pic: 'cry',
        en: ['Then Alex heard crying.', 'A little kid in a red raincoat stood alone by the bananas. “Mama? Mama!”'],
        es: ['Entonces Alex oyó un llanto.', 'Un niño pequeño con impermeable rojo estaba solo junto a los plátanos. “¿Mamá? ¡Mamá!”'] },
      { id: 'walk', pic: 'walk',
        en: ['A shopper glanced over and kept walking.', 'Another person looked, then looked away.'],
        es: ['Una persona que compraba miró de reojo y siguió caminando.', 'Otra persona lo vio y luego miró para otro lado.'] },
      { id: 'somebody', pic: 'somebody',
        en: ['Alex thought, “Somebody should help.”', 'Then Alex had a new thought: “I can be the somebody.”'],
        es: ['Alex pensó: “Alguien debería ayudar”.', 'Luego Alex tuvo otra idea: “Puedo ser ese alguien”.'] },
      { id: 'dad', pic: 'dad',
        en: ['Alex did not go off alone with the little kid.', 'Alex went to Dad first. “Dad, that kid looks lost.”'],
        es: ['Alex no se fue a solas con el niño.', 'Primero fue con papá. “Papá, ese niño parece perdido.”'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex and Dad walked over together.', '“Hi, I’m Alex. Are you lost?” The little kid, Toby, nodded and sniffled.'],
        es: ['Alex y papá se acercaron en equipo.', '“Hola, soy Alex. ¿Te perdiste?” El niño, Toby, dijo que sí con la cabeza y sorbió por la nariz.'] },
      { id: 'worker', pic: 'worker',
        en: ['Dad told a store worker at the help desk.', 'Soon the speaker called: “Will Toby’s grown-up please come to the help desk?”'],
        es: ['Papá le avisó a una empleada en el mostrador de ayuda.', 'Pronto se oyó por el altavoz: “¿El adulto que viene con Toby puede pasar al mostrador de ayuda, por favor?”'] },
      { id: 'mom', pic: 'mom',
        en: ['Toby’s mom rushed over and hugged Toby tight.', '“So many people walked right by,” she told Alex. “Thank you for stopping.”'],
        es: ['La mamá de Toby llegó corriendo y lo abrazó fuerte.', '“Mucha gente pasó de largo”, le dijo a Alex. “Gracias por detenerte.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'cry', look: 'cry',
        q: { en: 'Who did Alex hear crying?', es: '¿A quién oyó llorar Alex?' },
        choices: [
          { icon: '👨', en: 'Dad', es: 'A papá' },
          { ok: true, icon: '🧒', en: 'A little kid alone by the bananas', es: 'A un niño pequeño solo junto a los plátanos' },
          { icon: '👶', en: 'A baby in a stroller', es: 'A un bebé en una carriola' },
        ],
        hint: { en: 'Good try! Look at page {page:cry}.', es: '¡Buen intento! Mira la página {page:cry}.' },
        why: { en: 'Yes! A little kid was alone and crying.', es: '¡Sí! Un niño pequeño estaba solo y lloraba.' } },
      { kind: 'infer', after: 'walk', look: 'walk',
        q: { en: 'Why do you think the shoppers walked by?', es: '¿Por qué crees que la gente pasó de largo?' },
        choices: [
          { ok: true, icon: '🤷', en: 'Each one thought someone else would help', es: 'Cada quien pensó que otra persona ayudaría' },
          { icon: '🛒', en: 'They were the kid’s family', es: 'Eran la familia del niño' },
          { icon: '🎵', en: 'They were listening to music', es: 'Estaban escuchando música' },
        ],
        hint: { en: 'Good try! Think about what Alex thought on page {page:somebody}.', es: '¡Buen intento! Piensa en lo que pensó Alex en la página {page:somebody}.' },
        why: { en: 'Yes! When many people see a problem, each may wait for someone else.', es: '¡Sí! Cuando mucha gente ve un problema, cada quien puede esperar a que otro actúe.' } },
      { kind: 'vocab', after: 'somebody', look: 'somebody',
        q: { en: 'When lots of people see a problem but each one waits for somebody else to help, what is that called?', es: 'Cuando mucha gente ve un problema, pero cada quien espera a que otro ayude, ¿cómo se llama eso?' },
        choices: [
          { icon: '🤝', en: 'Teamwork', es: 'Trabajo en equipo' },
          { icon: '🚒', en: 'A fire drill', es: 'Un simulacro de incendio' },
          { ok: true, icon: '👥', en: 'The bystander effect', es: 'El efecto espectador' },
        ],
        hint: { en: 'Good try! A bystander is someone who sees something happen.', es: '¡Buen intento! Un testigo es alguien que ve algo que pasa.' },
        why: { en: 'Yes! Alex broke the bystander effect by deciding to help.', es: '¡Sí! Alex rompió el efecto espectador al decidir ayudar.' } },
      { kind: 'predict', after: 'dad', reveal: 'ask',
        q: { en: 'Alex told Dad. What do you think they will do next?', es: 'Alex le avisó a papá. ¿Qué crees que harán después?' },
        choices: [
          { icon: '🚪', en: 'Leave the store', es: 'Salir de la tienda' },
          { clue: true, icon: '💬', en: 'Walk over together and kindly ask if the kid is lost', es: 'Acercarse en equipo y preguntar con amabilidad si el niño está perdido' },
          { icon: '📢', en: 'Tell the kid to stop crying', es: 'Decirle al niño que deje de llorar' },
        ],
        clueWhy: { en: 'Good thinking! Going together is the safe way to help.', es: '¡Bien pensado! Ir con tu adulto es la forma segura de ayudar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'mom', look: 'mom',
        q: { en: 'How do you think Toby’s mom felt?', es: '¿Cómo crees que se sintió la mamá de Toby?' },
        choices: [
          { ok: true, icon: '😌', en: 'Relieved and thankful', es: 'Con alivio y agradecimiento' },
          { icon: '😠', en: 'Angry at Alex', es: 'Con enojo con Alex' },
          { icon: '🥱', en: 'Bored', es: 'Con aburrimiento' },
        ],
        hint: { en: 'Good try! Look at what she said on page {page:mom}.', es: '¡Buen intento! Mira lo que dijo en la página {page:mom}.' },
        why: { en: 'Yes! She was so glad to find Toby, and thankful Alex stopped.', es: '¡Sí! Estaba feliz de encontrar a Toby y agradecida porque Alex se detuvo.' } },
    ],
    recap: [
      { kind: 'cause', look: 'dad',
        q: { en: 'Why did Alex go to Dad first instead of taking Toby somewhere alone?', es: '¿Por qué Alex fue primero con papá en vez de llevarse a Toby a solas?' },
        choices: [
          { icon: '🍎', en: 'Alex wanted an apple', es: 'Alex quería una manzana' },
          { ok: true, icon: '🛡️', en: 'A grown-up and store workers can help safely', es: 'Un adulto y la gente de la tienda pueden ayudar de forma segura' },
          { icon: '🗺️', en: 'Dad was lost too', es: 'Papá también estaba perdido' },
        ],
        hint: { en: 'Good try! Look at page {page:dad}.', es: '¡Buen intento! Mira la página {page:dad}.' },
        why: { en: 'Yes! Helping safely means bringing in a trusted grown-up.', es: '¡Sí! Ayudar de forma segura es avisarle a un adulto de confianza.' } },
      { kind: 'theme', look: 'somebody',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🚶', en: 'If others walk by, it is fine to walk by too', es: 'Si otros pasan de largo, está bien pasar de largo también' },
          { icon: '🙅', en: 'Only grown-ups can notice problems', es: 'Solo los adultos pueden notar problemas' },
          { ok: true, icon: '🙋', en: 'Don’t wait for somebody else. You can be the one who helps, safely, with a grown-up', es: 'No esperes a que otro ayude. Tú puedes ser quien ayuda, de forma segura y con un adulto' },
        ],
        hint: { en: 'Good try! Think about Alex’s new thought.', es: '¡Buen intento! Piensa en la nueva idea de Alex.' },
        why: { en: 'Yes! Alex chose to be the somebody.', es: '¡Sí! Alex decidió ser ese alguien.' } },
    ],
    learned: {
      en: ['When many people see a problem, each may wait for someone else.', 'You can be the one who helps.', 'Bring in your grown-up. Don’t go off alone with someone.', 'Store workers can help a lost child find their family.', 'Asking “Are you okay?” can make a big difference.'],
      es: ['Cuando mucha gente ve un problema, cada quien puede esperar a que otro actúe.', 'Tú puedes ser quien ayuda.', 'Avísale a tu adulto. No te vayas a solas con nadie.', 'La gente que trabaja en la tienda puede ayudar a un niño perdido a encontrar a su familia.', 'Preguntar “¿Estás bien?” puede hacer una gran diferencia.'],
    },
  };

  BOOK_STORIES['citizenship-safety--i-can-be-the-somebody'] = {
    topic: 'citizenship-safety',
    title: { en: 'I Can Be the Somebody', es: 'Puedo ser ese alguien' },
    blurb: { en: 'A new story: at the market, a little kid is lost and crying, and shoppers walk right by. Alex decides to be the one who helps, the safe way.', es: 'Un cuento nuevo: en el mercado, un niño pequeño está perdido y llora, y la gente pasa de largo. Alex decide ser quien ayuda, de forma segura.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
