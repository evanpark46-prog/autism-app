/* ==========================================================================
   Hero Stories: "I Spy at the Store" — an ORIGINAL picture book for the
   Paying Attention to My Surroundings lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   At the grocery store, Alex stops to stare at bright cereal boxes and
   looks up to find Dad a few steps away. Dad turns noticing into a game,
   "I Spy, Stay Safe": Alex spots a yellow wet-floor sign and walks around
   it, hears squeaky wheels and steps aside for a fast cart, finds a worker
   with a name tag (someone who can help), and spots the EXIT sign. At
   checkout, the cashier gives Alex a "Super Noticer" sticker.

   Guidance (simple awareness habits for young children: eyes up, ears on,
   stay close to your grown-up; notice signs; know who can help).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/awareness-safety--i-spy-at-the-store/, painted from the Hero
   Movie world by videos/books/aware-store.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the grocery store, Alex (lavender-white bunny, yellow hoodie) holds the shopping cart next to Dad and looks around with bright eyes.',
      alt: { en: 'Alex and Dad at the store.', es: 'Alex y papá en la tienda.' } },
    cart: { file: '01-cart.webp',
      shows: 'Alex walks next to the shopping cart with one hand on it. Dad pushes the cart and smiles.',
      alt: { en: 'Alex holds the cart.', es: 'Alex se agarra del carrito.' } },
    cereal: { file: '02-cereal.webp',
      shows: 'Alex stops and stares at a shelf of bright cereal boxes. Dad and the cart are a few steps ahead.',
      alt: { en: 'Alex stares at the cereal.', es: 'Alex mira el cereal.' } },
    where: { file: '03-where.webp',
      shows: 'Dad has turned around and calls Alex. Alex looks up, surprised.',
      alt: { en: 'Dad calls Alex.', es: 'Papá llama a Alex.' } },
    back: { file: '04-back.webp',
      shows: 'Alex is back with one hand on the cart. Dad smiles down at Alex.',
      alt: { en: 'Alex is back by Dad.', es: 'Alex está de nuevo con papá.' } },
    sign: { file: '05-sign.webp',
      shows: 'A yellow WET FLOOR sign stands on a shiny puddle. Alex points at it.',
      alt: { en: 'Alex spies a wet floor sign.', es: 'Alex ve un letrero de piso mojado.' } },
    squeak: { file: '06-squeak.webp',
      shows: 'A grown-up pushes a big cart quickly around the corner. Alex steps to the side, close to Dad.',
      alt: { en: 'Alex steps aside for a cart.', es: 'Alex se hace a un lado para dejar pasar un carrito.' } },
    worker: { file: '07-worker.webp',
      shows: 'A store worker (a pig in a green apron with a name tag) stacks apples. Alex points at the worker and smiles.',
      alt: { en: 'Alex spies a store worker.', es: 'Alex ve a una trabajadora de la tienda.' } },
    exit: { file: '08-exit.webp',
      shows: 'At the checkout, Alex points up at a red EXIT sign over the door.',
      alt: { en: 'Alex spies the exit.', es: 'Alex ve la salida.' } },
    sticker: { file: '09-sticker.webp',
      shows: 'The cashier hands Alex a gold star sticker. Alex grins. Dad smiles.',
      alt: { en: 'Alex gets a sticker.', es: 'Alex recibe una calcomanía.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'cart', pic: 'cart',
        en: ['Alex and Dad went to the store.', '“Keep one hand on the cart,” said Dad. “Then we stay close.”'],
        es: ['Alex y papá fueron a la tienda.', '“Mantén una mano en el carrito”, dijo papá. “Así nos quedamos juntos.”'] },
      { id: 'cereal', pic: 'cereal',
        en: ['Ooh! Bright cereal boxes! Alex stopped to look.', 'Alex looked and looked. The cart kept rolling.'],
        es: ['¡Uy! ¡Cajas de cereal de colores! Alex se detuvo a mirar.', 'Alex miraba y miraba. El carrito siguió avanzando.'] },
      { id: 'where', pic: 'where',
        en: ['“Alex?” called Dad.', 'Alex looked up. Dad was a few steps away!'],
        es: ['“¿Alex?”, llamó papá.', 'Alex levantó la mirada. ¡Papá estaba a unos pasos!'] },
      { id: 'back', pic: 'back',
        en: ['Alex hurried back and held the cart.', '“Eyes up, ears on, stay close,” said Dad. “Let’s play I Spy, Stay Safe!”'],
        es: ['Alex volvió rápido y se agarró del carrito.', '“Ojos arriba, oídos atentos, quédate cerca”, dijo papá. “¡Juguemos a Veo, veo, me cuido!”'] },
      { id: 'sign', pic: 'sign',
        en: ['“I spy something yellow,” said Dad.', '“A wet floor sign!” said Alex. “It’s slippery. Let’s walk around it.”'],
        es: ['“Veo, veo algo amarillo”, dijo papá.', '“¡Un letrero de piso mojado!”, dijo Alex. “Está resbaloso. Vamos a rodearlo.”'] },
      { id: 'squeak', pic: 'squeak',
        en: ['Squeak, squeak! Alex heard wheels coming fast.', 'Alex stepped to the side, close to Dad. A big cart zoomed by.'],
        es: ['¡Rechín, rechín! Alex oyó unas ruedas que venían rápido.', 'Alex se hizo a un lado, cerca de papá. Un carrito grande pasó volando.'] },
      { id: 'worker', pic: 'worker',
        en: ['“I spy someone who can help,” said Dad.', '“A worker with a name tag!” said Alex. “I can ask a worker for help.”'],
        es: ['“Veo, veo a alguien que puede ayudar”, dijo papá.', '“¡Una trabajadora con gafete!”, dijo Alex. “Le puedo pedir ayuda a alguien que trabaja aquí.”'] },
      { id: 'exit', pic: 'exit',
        en: ['At the checkout, Alex looked around.', '“I spy the way out!” said Alex. “EXIT!”'],
        es: ['En la caja, Alex miró a su alrededor.', '“¡Veo, veo la salida!”, dijo Alex. “¡SALIDA!”'] },
      { id: 'sticker', pic: 'sticker',
        en: ['The cashier gave Alex a gold star sticker.', '“For a super noticer!” she said. Alex grinned all the way home.'],
        es: ['La cajera le dio a Alex una calcomanía de estrella dorada.', '“¡Para alguien que se fija en todo!”, dijo. Alex sonrió todo el camino a casa.'] },
    ],
    questions: [
      { kind: 'recall', after: 'cart', look: 'cart',
        q: { en: 'How did Alex stay close to Dad?', es: '¿Cómo se quedó Alex cerca de papá?' },
        choices: [
          { ok: true, icon: '🛒', en: 'Kept a hand on the cart', es: 'Mantuvo una mano en el carrito' },
          { icon: '🏃', en: 'Ran ahead', es: 'Corrió adelante' },
        ],
        hint: { en: 'Good try! Look at page {page:cart}.', es: '¡Buen intento! Mira la página {page:cart}.' },
        why: { en: 'Yes! A hand on the cart keeps you close.', es: '¡Sí! Una mano en el carrito te mantiene cerca.' } },
      { kind: 'feeling', after: 'where', look: 'where',
        q: { en: 'How did Alex feel when Dad was a few steps away?', es: '¿Qué sintió Alex cuando papá estaba a unos pasos?' },
        choices: [
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { ok: true, icon: '😮', en: 'Surprised', es: 'Sorpresa' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:where}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:where}.' },
        why: { en: 'Yes! Alex didn’t notice the cart moving.', es: '¡Sí! Alex no se dio cuenta de que el carrito se movía.' } },
      { kind: 'predict', after: 'sign', reveal: 'squeak',
        q: { en: 'Alex hears wheels coming fast. What will Alex do?', es: 'Alex oye unas ruedas que vienen rápido. ¿Qué hará Alex?' },
        choices: [
          { clue: true, icon: '↔️', en: 'Step to the side', es: 'Hacerse a un lado' },
          { icon: '🙈', en: 'Close both eyes', es: 'Cerrar los ojos' },
        ],
        clueWhy: { en: 'Good thinking! Ears help you notice things, too.', es: '¡Bien pensado! Los oídos también te ayudan a darte cuenta.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'worker', look: 'worker',
        q: { en: 'Who did Alex spy that can help?', es: '¿A quién vio Alex que puede ayudar?' },
        choices: [
          { icon: '🥣', en: 'A cereal box', es: 'Una caja de cereal' },
          { ok: true, icon: '📛', en: 'A worker with a name tag', es: 'Una trabajadora con gafete' },
        ],
        hint: { en: 'Good try! Look at page {page:worker}.', es: '¡Buen intento! Mira la página {page:worker}.' },
        why: { en: 'Yes! Store workers can help you.', es: '¡Sí! Las personas que trabajan en la tienda te pueden ayudar.' } },
      { kind: 'recall', after: 'exit', look: 'exit',
        q: { en: 'What did Alex spy at the checkout?', es: '¿Qué vio Alex en la caja?' },
        choices: [
          { ok: true, icon: '🚪', en: 'The EXIT sign', es: 'El letrero de SALIDA' },
          { icon: '🎈', en: 'A balloon', es: 'Un globo' },
        ],
        hint: { en: 'Good try! Look at page {page:exit}.', es: '¡Buen intento! Mira la página {page:exit}.' },
        why: { en: 'Yes! Knowing the way out helps you stay safe.', es: '¡Sí! Saber dónde está la salida te ayuda a estar a salvo.' } },
    ],
    recap: [
      { kind: 'cause', look: 'sign',
        q: { en: 'Why did Alex walk around the wet floor sign?', es: '¿Por qué Alex rodeó el letrero de piso mojado?' },
        choices: [
          { icon: '🎨', en: 'It was a pretty color', es: 'Era de un color bonito' },
          { ok: true, icon: '💧', en: 'The floor was slippery', es: 'El piso estaba resbaloso' },
        ],
        hint: { en: 'Good try! Look at page {page:sign}.', es: '¡Buen intento! Mira la página {page:sign}.' },
        why: { en: 'Yes! Signs tell us how to stay safe.', es: '¡Sí! Los letreros nos dicen cómo cuidarnos.' } },
      { kind: 'theme', look: 'back',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '👀', en: 'Eyes up, ears on, stay close', es: 'Ojos arriba, oídos atentos, quédate cerca' },
          { icon: '🥣', en: 'Always buy cereal', es: 'Compra siempre cereal' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:back}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:back}.' },
        why: { en: 'Yes! Noticing things helps you stay safe.', es: '¡Sí! Fijarte en las cosas te ayuda a estar a salvo.' } },
    ],
    learned: {
      en: ['Eyes up, ears on, stay close to your grown-up.', 'Keep a hand on the cart in a store.', 'Signs, like a wet floor sign, help you stay safe.', 'Listen for things coming, like fast carts.', 'Workers with name tags can help you.'],
      es: ['Ojos arriba, oídos atentos, quédate cerca de tu adulto.', 'En la tienda, mantén una mano en el carrito.', 'Los letreros, como el de piso mojado, te ayudan a cuidarte.', 'Escucha si algo viene, como un carrito rápido.', 'Las personas que trabajan en la tienda y llevan gafete te pueden ayudar.'],
    },
  };

  BOOK_STORIES['awareness-safety--i-spy-at-the-store'] = {
    topic: 'awareness-safety',
    title: { en: 'I Spy at the Store', es: 'Veo, veo en la tienda' },
    blurb: { en: 'A new story: at the store, Alex and Dad play I Spy, Stay Safe, and Alex notices signs, carts, helpers and the way out.', es: 'Un cuento nuevo: en la tienda, Alex y papá juegan a Veo, veo, me cuido, y Alex se fija en letreros, carritos, ayudantes y la salida.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
