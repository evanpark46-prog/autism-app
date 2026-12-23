/* ==========================================================================
   Hero Stories: "One-Dollar Headphones" — an ORIGINAL picture book for the
   Money & Scam Safety lesson (not the lesson story).
   The 4th–6th story (band 1) of the lesson's three original stories.

   An ad pops up on the family tablet: wireless headphones for $1, a red
   countdown timer and "Only 2 left!" It just needs a card number. Alex
   really wants them, but remembers the family rule and asks Mom. They
   look for clues: the same headphones cost $80 at the store, the timer
   is there to rush you, the website name is misspelled. Mom: "This is a
   scam." They close the ad without tapping inside it and report it. Alex
   saves allowance for real headphones from a real store.

   Guidance (FTC online shopping scams, upper elementary: ask before
   buying online; prices far below normal are a red flag; countdown
   timers and "only 2 left" create false urgency; never type a card
   number or password because an ad asks; close and report).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/money-safety--one-dollar-headphones/, painted from the Hero
   Movie world by videos/books/money-ad.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the living-room couch, Alex (lavender-white bunny, yellow hoodie) and Mom (a grown-up bunny) look at a tablet together.',
      alt: { en: 'Alex and Mom look at the tablet.', es: 'Alex y mamá miran la tableta.' } },
    ad: { file: '01-ad.webp',
      shows: 'Alex sits on the couch holding a tablet and looks surprised and excited.',
      alt: { en: 'An ad pops up.', es: 'Aparece un anuncio.' } },
    timer: { file: '02-timer.webp',
      shows: 'A big tablet screen shows blue headphones, a big “$1”, a red countdown clock and a red “2” tag.',
      alt: { en: 'The ad has a timer.', es: 'El anuncio tiene un reloj.' } },
    want: { file: '03-want.webp',
      shows: 'Alex holds the tablet and looks at Mom’s purse on the side table with a thinking face.',
      alt: { en: 'Alex wants the headphones.', es: 'Alex quiere los audífonos.' } },
    ask: { file: '04-ask.webp',
      shows: 'Alex holds the tablet out to Mom, who walks over.',
      alt: { en: 'Alex asks Mom.', es: 'Alex le pregunta a mamá.' } },
    clues: { file: '05-clues.webp',
      shows: 'Alex and Mom sit on the couch. Mom points at the tablet. A thought bubble shows a store price tag of $80.',
      alt: { en: 'They look for clues.', es: 'Buscan pistas.' } },
    scam: { file: '06-scam.webp',
      shows: 'Mom talks to Alex with a calm, serious face. Alex listens.',
      alt: { en: '“This is a scam.”', es: '“Esto es una estafa.”' } },
    close: { file: '07-close.webp',
      shows: 'Close-up of the tablet: a finger taps a small X in the corner to close the ad.',
      alt: { en: 'They close the ad.', es: 'Cierran el anuncio.' } },
    save: { file: '08-save.webp',
      shows: 'Alex drops a coin into a pink piggy bank and smiles. Mom smiles.',
      alt: { en: 'Alex saves up.', es: 'Alex ahorra.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'ad', pic: 'ad',
        en: ['Alex was watching videos on the family tablet when an ad popped up.', 'Wireless headphones, just like the ones Alex wanted, for only one dollar!'],
        es: ['Alex estaba viendo videos en la tableta de la familia cuando apareció un anuncio.', '¡Audífonos inalámbricos, iguales a los que Alex quería, por solo un dólar!'] },
      { id: 'timer', pic: 'timer',
        en: ['A red timer counted down: 4:59, 4:58… “Only 2 left! Buy now!”', 'To buy them, Alex just had to type in a credit card number.'],
        es: ['Un reloj rojo contaba hacia atrás: 4:59, 4:58… “¡Solo quedan 2! ¡Compra ya!”', 'Para comprarlos, Alex solo tenía que escribir el número de una tarjeta de crédito.'] },
      { id: 'want', pic: 'want',
        en: ['Alex really wanted those headphones. Mom’s purse was right there.', 'But Alex remembered the family rule: no buying anything online without asking.'],
        es: ['Alex tenía muchas ganas de esos audífonos. La bolsa de mamá estaba ahí mismo.', 'Pero Alex recordó la regla de la familia: no se compra nada en internet sin preguntar.'] },
      { id: 'ask', pic: 'ask',
        en: ['“Mom, can you look at this? It seems almost too good,” said Alex.', 'Mom sat down next to Alex.'],
        es: ['“Mamá, ¿puedes ver esto? Parece casi demasiado bueno”, dijo Alex.', 'Mamá se sentó junto a Alex.'] },
      { id: 'clues', pic: 'clues',
        en: ['They looked for clues. The price was way too low: the same headphones cost $80 at the store.', 'The timer was there to rush them, and the website name was spelled wrong.'],
        es: ['Buscaron pistas. El precio era demasiado bajo: los mismos audífonos cuestan 80 dólares en la tienda.', 'El reloj servía para meter prisa, y el nombre de la página tenía errores.'] },
      { id: 'scam', pic: 'scam',
        en: ['“This is a scam,” said Mom. “A scam is a trick to get your money or your card number.”', '“If we typed in my card number, they could take money again and again.”'],
        es: ['“Esto es una estafa”, dijo mamá. “Una estafa es un engaño para quedarse con tu dinero o el número de tu tarjeta.”', '“Si escribiéramos el número de mi tarjeta, podrían sacar dinero una y otra vez.”'] },
      { id: 'close', pic: 'close',
        en: ['Mom showed Alex how to close the ad without tapping anything inside it.', 'Then they reported the ad.'],
        es: ['Mamá le enseñó a Alex a cerrar el anuncio sin tocar nada adentro.', 'Después reportaron el anuncio.'] },
      { id: 'save', pic: 'save',
        en: ['Alex decided to save allowance for real headphones from a real store.', '“Asking first saved us a lot of trouble,” said Mom. “Good thinking.”'],
        es: ['Alex decidió ahorrar su mesada para comprar audífonos de verdad en una tienda de verdad.', '“Preguntar primero nos ahorró muchos problemas”, dijo mamá. “Bien pensado.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'ad', look: 'ad',
        q: { en: 'What did the ad say?', es: '¿Qué decía el anuncio?' },
        choices: [
          { icon: '🎮', en: 'Get a free game', es: 'Consigue un juego gratis' },
          { ok: true, icon: '🎧', en: 'Headphones for only one dollar', es: 'Audífonos por solo un dólar' },
          { icon: '🚲', en: 'Win a new bike', es: 'Gana una bici nueva' },
        ],
        hint: { en: 'Good try! Look at page {page:ad}.', es: '¡Buen intento! Mira la página {page:ad}.' },
        why: { en: 'Yes! The ad said headphones for one dollar.', es: '¡Sí! El anuncio decía audífonos por un dólar.' } },
      { kind: 'infer', after: 'timer', look: 'timer',
        q: { en: 'Why did the ad have a countdown timer?', es: '¿Por qué el anuncio tenía un reloj que contaba hacia atrás?' },
        choices: [
          { icon: '🕒', en: 'To show the time of day', es: 'Para mostrar la hora' },
          { icon: '😴', en: 'To remind Alex to go to bed', es: 'Para recordarle a Alex que se fuera a dormir' },
          { ok: true, icon: '⏰', en: 'To rush Alex into buying before thinking', es: 'Para que Alex comprara deprisa, sin pensar' },
        ],
        hint: { en: 'Good try! Think about what “Buy now!” makes you want to do.', es: '¡Buen intento! Piensa en lo que te hace querer hacer “¡Compra ya!”.' },
        why: { en: 'Yes! Timers and “only 2 left” are there to rush you.', es: '¡Sí! Los relojes y el “solo quedan 2” están para apurarte.' } },
      { kind: 'feeling', after: 'want', look: 'want',
        q: { en: 'How did Alex feel about the headphones?', es: '¿Qué sentía Alex por los audífonos?' },
        choices: [
          { ok: true, icon: '🤩', en: 'Eager to get them', es: 'Muchas ganas de tenerlos' },
          { icon: '🥱', en: 'Bored by them', es: 'Aburrimiento' },
          { icon: '😠', en: 'Angry at them', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at page {page:want}.', es: '¡Buen intento! Mira la página {page:want}.' },
        why: { en: 'Yes! Alex really wanted them, but still followed the rule.', es: '¡Sí! Alex tenía muchas ganas, pero aun así siguió la regla.' } },
      { kind: 'predict', after: 'want', reveal: 'ask',
        q: { en: 'Alex remembers the family rule. What do you think Alex will do?', es: 'Alex recuerda la regla de la familia. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '👛', en: 'Take the card from Mom’s purse', es: 'Sacar la tarjeta de la bolsa de mamá' },
          { clue: true, icon: '🙋', en: 'Ask Mom first', es: 'Preguntarle primero a mamá' },
          { icon: '🎧', en: 'Buy two pairs', es: 'Comprar dos pares' },
        ],
        clueWhy: { en: 'Good thinking! The rule is no buying online without asking.', es: '¡Bien pensado! La regla es no comprar en internet sin preguntar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'scam', look: 'scam',
        q: { en: 'Mom said the ad was a scam. What is a scam?', es: 'Mamá dijo que el anuncio era una estafa. ¿Qué es una estafa?' },
        choices: [
          { icon: '🏷️', en: 'A big sale at a store', es: 'Una gran venta en una tienda' },
          { ok: true, icon: '🎭', en: 'A trick to get your money or card number', es: 'Un engaño para quedarse con tu dinero o el número de tu tarjeta' },
          { icon: '🎧', en: 'A kind of headphones', es: 'Un tipo de audífonos' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:scam}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:scam}.' },
        why: { en: 'Yes! A scam tries to trick you out of money.', es: '¡Sí! Una estafa trata de engañarte para quitarte dinero.' } },
    ],
    recap: [
      { kind: 'cause', look: 'clues',
        q: { en: 'How did Alex and Mom know the ad was a scam?', es: '¿Cómo supieron Alex y mamá que el anuncio era una estafa?' },
        choices: [
          { icon: '🎨', en: 'The headphones were the wrong color', es: 'Los audífonos eran del color equivocado' },
          { icon: '🔋', en: 'The tablet battery was low', es: 'A la tableta le quedaba poca batería' },
          { ok: true, icon: '🔍', en: 'The price was way too low, a timer rushed them, and the name was misspelled', es: 'El precio era demasiado bajo, un reloj les metía prisa y el nombre tenía errores' },
        ],
        hint: { en: 'Good try! Look at the clues on page {page:clues}.', es: '¡Buen intento! Mira las pistas en la página {page:clues}.' },
        why: { en: 'Yes! Those clues are red flags for a scam.', es: '¡Sí! Esas pistas son señales de alerta de una estafa.' } },
      { kind: 'theme', look: 'save',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '✅', en: 'Ask a grown-up before buying online. A deal that seems too good is probably a scam', es: 'Pregúntale a un adulto antes de comprar en internet. Una oferta que parece demasiado buena seguro es una estafa' },
          { icon: '⏰', en: 'Buy fast before the timer runs out', es: 'Compra rápido antes de que se acabe el tiempo' },
          { icon: '📢', en: 'Ads always tell the truth', es: 'Los anuncios siempre dicen la verdad' },
        ],
        hint: { en: 'Good try! Think about what Alex did before buying.', es: '¡Buen intento! Piensa en lo que hizo Alex antes de comprar.' },
        why: { en: 'Yes! Asking first kept the card number safe.', es: '¡Sí! Preguntar primero protegió el número de la tarjeta.' } },
    ],
    learned: {
      en: ['Ask a grown-up before you buy anything online.', 'A price that is way too low is a warning sign.', 'Timers and “only 2 left!” are there to rush you.', 'Never type in a card number or password because an ad asks.', 'Close the ad without tapping inside it, and tell a grown-up.'],
      es: ['Pregúntale a un adulto antes de comprar algo en internet.', 'Un precio demasiado bajo es una señal de alerta.', 'Los relojes y el “¡solo quedan 2!” están para apurarte.', 'Nunca escribas el número de una tarjeta o una contraseña porque un anuncio lo pide.', 'Cierra el anuncio sin tocar nada adentro y avísale a un adulto.'],
    },
  };

  BOOK_STORIES['money-safety--one-dollar-headphones'] = {
    topic: 'money-safety',
    title: { en: 'One-Dollar Headphones', es: 'Audífonos de un dólar' },
    blurb: { en: 'A new story: an ad offers headphones for one dollar, with a timer ticking down. Alex asks Mom, and they find the clues that it is a scam.', es: 'Un cuento nuevo: un anuncio ofrece audífonos por un dólar, con un reloj que corre. Alex le pregunta a mamá y encuentran las pistas de que es una estafa.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
