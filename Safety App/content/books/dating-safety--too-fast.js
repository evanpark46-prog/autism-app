/* ==========================================================================
   Hero Stories: "Too Fast" — an ORIGINAL picture book for the Healthy
   Relationships & Dating Safety lesson (not the lesson story).
   The Teens story (band 1) of the lesson's three original stories.

   Alex chats every night with Sky, a player in an online building game
   who says they're 14. After one week Sky says "I think I love you," then
   asks Alex to keep it secret from parents, to send a private photo, and
   to meet alone at the mall. Alex sees the red flags, sends nothing,
   doesn't reply, and shows Mom the whole chat. Mom: you're not in
   trouble; people online aren't always who they say; someone who really
   cares won't rush you, ask for secrets or private photos. They save
   screenshots, block and report; the game company closes the account.
   Alex keeps playing with new rules.

   Guidance (online relationship safety / grooming warning signs, teens:
   moving very fast, secrecy from parents, requests for private photos,
   requests to meet alone; it's never the young person's fault; save,
   block, report; tell a trusted adult).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/dating-safety--too-fast/, painted from the Hero Movie world by
   videos/books/date-fast.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Spanish stays gender-neutral for Alex.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the living-room couch, Alex (lavender-white bunny, yellow hoodie) shows a tablet to Mom (a grown-up bunny). A big phone screen shows a red block sign.',
      alt: { en: 'Alex and Mom.', es: 'Alex y mamá.' } },
    game: { file: '01-game.webp',
      shows: 'In the bedroom, Alex sits holding a tablet and smiles, playing a game.',
      alt: { en: 'Alex plays an online game.', es: 'Alex juega en línea.' } },
    love: { file: '02-love.webp',
      shows: 'A big phone screen shows a chat with a grey, faceless picture. The messages are full of hearts.',
      alt: { en: '“I think I love you.”', es: '“Creo que te quiero.”' } },
    secret: { file: '03-secret.webp',
      shows: 'A big phone screen shows a finger over lips (shh) and a camera with a question mark.',
      alt: { en: 'Sky asks for secrets.', es: 'Sky pide secretos.' } },
    meet: { file: '04-meet.webp',
      shows: 'Close-up of Alex holding the tablet with a worried face. Three little red flags float above.',
      alt: { en: 'Red flags.', es: 'Señales de alerta.' } },
    tell: { file: '05-tell.webp',
      shows: 'On the couch, Alex holds out the tablet to Mom, who looks at it with a calm face.',
      alt: { en: 'Alex tells Mom.', es: 'Alex le cuenta a mamá.' } },
    why: { file: '06-why.webp',
      shows: 'Mom talks to Alex with a kind, serious face. Alex listens.',
      alt: { en: 'Mom explains.', es: 'Mamá explica.' } },
    report: { file: '07-report.webp',
      shows: 'A big phone screen shows a red block sign.',
      alt: { en: 'Block and report.', es: 'Bloquear y reportar.' } },
    safe: { file: '08-safe.webp',
      shows: 'Alex sits on the couch playing on the tablet with a smile. Mom sits nearby and smiles.',
      alt: { en: 'Alex plays safely.', es: 'Alex juega con seguridad.' } },
  };

  /* ---------------- Teens ---------------- */
  const L1 = {
    pages: [
      { id: 'game', pic: 'game',
        en: ['Alex loved an online building game. A player named Sky started chatting with Alex every night.', 'Sky said they were 14, liked the same music, and always said nice things.'],
        es: ['A Alex le encantaba un juego en línea de construir. Alguien llamado Sky empezó a chatear con Alex todas las noches.', 'Sky decía tener 14 años, le gustaba la misma música y siempre decía cosas bonitas.'] },
      { id: 'love', pic: 'love',
        en: ['After one week, Sky wrote: “I think I love you. You’re the only one who gets me.”', 'Alex felt happy, but also a little strange. It was all so fast.'],
        es: ['Después de una semana, Sky escribió: “Creo que te quiero. Eres la única persona que me entiende.”', 'Alex sintió alegría, pero también algo raro. Todo iba muy rápido.'] },
      { id: 'secret', pic: 'secret',
        en: ['Then Sky wrote: “Don’t tell your parents about us. They won’t understand.”', 'Sky asked Alex to send a private photo, “just for me.”'],
        es: ['Luego Sky escribió: “No les cuentes a tus papás de lo nuestro. No lo van a entender.”', 'Sky le pidió a Alex que mandara una foto privada, “solo para mí”.'] },
      { id: 'meet', pic: 'meet',
        en: ['Next, Sky asked to meet at the mall on Saturday. “Come alone. It’ll be our secret.”', 'Alex’s stomach dropped. Secrets, a private photo, meeting alone: these were red flags.'],
        es: ['Después, Sky le pidió verse en el centro comercial el sábado. “Ven sin nadie. Será nuestro secreto.”', 'A Alex se le encogió el estómago. Secretos, una foto privada, verse a solas: eran señales de alerta.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex did not send a photo and did not reply. Alex showed Mom the whole chat.', '“I’m so glad you told me,” said Mom. “You are not in trouble.”'],
        es: ['Alex no mandó ninguna foto ni contestó. Alex le mostró a mamá todo el chat.', '“Qué bueno que me lo contaste”, dijo mamá. “No te vas a meter en problemas.”'] },
      { id: 'why', pic: 'why',
        en: ['“People online are not always who they say,” Mom explained. “Someone who really cares won’t rush you, ask for secrets, or ask for private photos.”', '“A healthy relationship goes at a pace that feels okay for both people.”'],
        es: ['“En internet, la gente no siempre es quien dice ser”, explicó mamá. “Alguien que de verdad te quiere no te apura, ni te pide secretos, ni fotos privadas.”', '“Una relación sana va a un ritmo cómodo para las dos personas.”'] },
      { id: 'report', pic: 'report',
        en: ['They saved screenshots of the chat, then blocked and reported Sky’s account.', 'Later, the game company closed the account. Sky was not who they said they were.'],
        es: ['Guardaron capturas de pantalla del chat y luego bloquearon y reportaron la cuenta de Sky.', 'Más tarde, la empresa del juego cerró la cuenta. Sky no era quien decía ser.'] },
      { id: 'safe', pic: 'safe',
        en: ['Alex still plays the game, with new rules: no private chats with strangers, and tell a grown-up if anything feels off.', '“Trusting my gut was the right call,” said Alex.'],
        es: ['Alex sigue jugando, con reglas nuevas: nada de chats privados con desconocidos, y avisar a un adulto si algo se siente raro.', '“Hice bien en hacerle caso a mi instinto”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'recall', after: 'game', look: 'game',
        q: { en: 'Where did Alex meet Sky?', es: '¿Dónde conoció Alex a Sky?' },
        choices: [
          { icon: '🏫', en: 'At school', es: 'En la escuela' },
          { ok: true, icon: '🎮', en: 'In an online game', es: 'En un juego en línea' },
          { icon: '🛝', en: 'At the park', es: 'En el parque' },
        ],
        hint: { en: 'Good try! Look at page {page:game}.', es: '¡Buen intento! Mira la página {page:game}.' },
        why: { en: 'Yes! Alex only knew Sky from chatting in a game.', es: '¡Sí! Alex solo conocía a Sky por chatear en un juego.' } },
      { kind: 'feeling', after: 'love', look: 'love',
        q: { en: 'How did Alex feel when Sky said “I love you” after one week?', es: '¿Cómo se sintió Alex cuando Sky dijo “te quiero” después de una semana?' },
        choices: [
          { icon: '😡', en: 'Angry', es: 'Con enojo' },
          { icon: '😴', en: 'Sleepy', es: 'Con sueño' },
          { ok: true, icon: '😕', en: 'Happy, but a little strange', es: 'Con alegría, pero algo raro' },
        ],
        hint: { en: 'Good try! Look at page {page:love}.', es: '¡Buen intento! Mira la página {page:love}.' },
        why: { en: 'Yes! Part of Alex noticed it was moving too fast.', es: '¡Sí! Una parte de Alex notó que todo iba demasiado rápido.' } },
      { kind: 'infer', after: 'secret', look: 'secret',
        q: { en: 'Why did Sky want Alex to keep it secret from Alex’s parents?', es: '¿Por qué Sky quería que Alex lo guardara en secreto de sus papás?' },
        choices: [
          { ok: true, icon: '🙈', en: 'So no grown-up would notice and stop it', es: 'Para que ningún adulto se diera cuenta y lo detuviera' },
          { icon: '🎉', en: 'To plan a surprise party', es: 'Para planear una fiesta sorpresa' },
          { icon: '⏰', en: 'Because Alex’s parents were busy', es: 'Porque los papás de Alex tenían mucho trabajo' },
        ],
        hint: { en: 'Good try! Think about who keeps Alex safe.', es: '¡Buen intento! Piensa en quién cuida a Alex.' },
        why: { en: 'Yes! Asking for secrets from parents is a big warning sign.', es: '¡Sí! Pedir secretos con los papás es una gran señal de alerta.' } },
      { kind: 'predict', after: 'meet', reveal: 'tell',
        q: { en: 'Alex sees the red flags. What do you think Alex will do?', es: 'Alex ve las señales de alerta. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🛍️', en: 'Go to the mall alone', es: 'Ir sin nadie al centro comercial' },
          { clue: true, icon: '👩', en: 'Show Mom the chat', es: 'Mostrarle el chat a mamá' },
          { icon: '📷', en: 'Send the photo', es: 'Mandar la foto' },
        ],
        clueWhy: { en: 'Good thinking! When something feels off, tell a trusted adult.', es: '¡Bien pensado! Cuando algo se siente raro, cuéntaselo a un adulto de confianza.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'tell', look: 'meet',
        q: { en: 'Alex noticed red flags. What is a red flag?', es: 'Alex notó señales de alerta. ¿Qué es una señal de alerta?' },
        choices: [
          { icon: '🏁', en: 'A flag used in a race', es: 'Una bandera de carreras' },
          { icon: '🏆', en: 'A prize in the game', es: 'Un premio del juego' },
          { ok: true, icon: '🚩', en: 'A warning sign that something is wrong', es: 'Una señal de que algo anda mal' },
        ],
        hint: { en: 'Good try! Look at the three things on page {page:meet}.', es: '¡Buen intento! Mira las tres cosas de la página {page:meet}.' },
        why: { en: 'Yes! Red flags warn you to slow down and get help.', es: '¡Sí! Las señales de alerta te avisan que pares y busques ayuda.' } },
    ],
    recap: [
      { kind: 'cause', look: 'why',
        q: { en: 'Why was it smart for Alex to be careful with Sky?', es: '¿Por qué fue inteligente que Alex tuviera cuidado con Sky?' },
        choices: [
          { icon: '🎵', en: 'Sky liked different music', es: 'A Sky le gustaba otra música' },
          { ok: true, icon: '🎭', en: 'People online are not always who they say, and Sky was rushing and asking for secrets', es: 'En internet la gente no siempre es quien dice ser, y Sky apuraba y pedía secretos' },
          { icon: '🧱', en: 'Sky was bad at the building game', es: 'Sky jugaba mal al juego de construir' },
        ],
        hint: { en: 'Good try! Look at what Mom explained on page {page:why}.', es: '¡Buen intento! Mira lo que explicó mamá en la página {page:why}.' },
        why: { en: 'Yes! Sky turned out not to be who they said.', es: '¡Sí! Resultó que Sky no era quien decía ser.' } },
      { kind: 'theme', look: 'safe',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '✅', en: 'Healthy relationships don’t rush you or ask for secrets or private photos. Tell a trusted adult', es: 'Las relaciones sanas no te apuran ni te piden secretos o fotos privadas. Cuéntaselo a un adulto de confianza' },
          { icon: '🤫', en: 'Keep online friends secret so no one worries', es: 'No le cuentes a nadie de tus amistades en línea para que nadie se preocupe' },
          { icon: '📤', en: 'Send what people ask so they stay happy', es: 'Manda lo que te pidan para que sigan contentos' },
        ],
        hint: { en: 'Good try! Think about what Alex did when things felt off.', es: '¡Buen intento! Piensa en lo que hizo Alex cuando algo se sintió raro.' },
        why: { en: 'Yes! Alex trusted that feeling and told Mom.', es: '¡Sí! Alex le hizo caso a ese sentimiento y se lo contó a mamá.' } },
    ],
    learned: {
      en: ['People online are not always who they say they are.', 'Moving very fast, like “I love you” after a week, is a red flag.', 'Never keep a relationship secret from the adults who keep you safe.', 'Never send private photos. If someone asks, tell a trusted adult. It is not your fault.', 'Never meet an online friend alone. Save the chat, block, and report.'],
      es: ['En internet, la gente no siempre es quien dice ser.', 'Ir muy rápido, como decir “te quiero” después de una semana, es una señal de alerta.', 'Nunca guardes en secreto una relación de los adultos que te cuidan.', 'Nunca mandes fotos privadas. Si alguien te las pide, cuéntaselo a un adulto de confianza. No es tu culpa.', 'Nunca te veas a solas con alguien que conociste en línea. Guarda el chat, bloquea y reporta.'],
    },
  };

  BOOK_STORIES['dating-safety--too-fast'] = {
    topic: 'dating-safety',
    title: { en: 'Too Fast', es: 'Demasiado rápido' },
    blurb: { en: 'A new story: someone from an online game says “I love you” after a week, then asks for secrets, a private photo and a meeting alone. Alex spots the red flags and tells Mom.', es: 'Un cuento nuevo: alguien de un juego en línea dice “te quiero” después de una semana, y luego pide secretos, una foto privada y verse a solas. Alex ve las señales de alerta y se lo cuenta a mamá.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
