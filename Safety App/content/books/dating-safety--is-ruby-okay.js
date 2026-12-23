/* ==========================================================================
   Hero Stories: "Is Ruby Okay?" — an ORIGINAL picture book for the Healthy
   Relationships & Dating Safety lesson (not the lesson story).
   The Teens, trickier story (band 2) of the lesson's three original
   stories.

   Ruby, Alex's friend since fourth grade, quits art club and stops
   sitting with friends. Her phone buzzes all day with messages from her
   partner Drew: "Where are you? Who are you with? Send a pic." Alex sees
   Drew grab Ruby's phone and snap at her. Alex wants to yell at Drew but
   knows it could make things worse for Ruby, so Alex waits to talk to
   Ruby alone, listens without judging, names the signs gently (checking
   your phone, controlling who you see, snapping at you are not caring),
   and offers to walk Ruby to the school counselor. The counselor helps
   Ruby make a safety plan and talk to her family. Weeks later Ruby is
   back at art club.

   Guidance (teen dating violence prevention / supporting a friend: notice
   changes; controlling behaviour and monitoring are warning signs; talk
   privately, listen without judging; don't confront the partner; connect
   the friend with a trusted adult such as a school counselor).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/dating-safety--is-ruby-okay/, painted from the Hero Movie world
   by videos/books/date-ruby.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Spanish stays gender-neutral for Alex; "pareja" for Drew.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom at art club, Alex (lavender-white bunny, yellow hoodie) and Ruby (a mouse) smile next to an easel with a painting.',
      alt: { en: 'Alex and Ruby at art club.', es: 'Alex y Ruby en el club de arte.' } },
    change: { file: '01-change.webp',
      shows: 'In the school hallway, Ruby stands alone by the lockers looking at a phone. Alex watches from nearby with a worried face.',
      alt: { en: 'Ruby seems different.', es: 'Ruby parece diferente.' } },
    phone: { file: '02-phone.webp',
      shows: 'A big phone screen shows many messages from the same contact: a question mark, a map pin and a camera.',
      alt: { en: 'Messages from Drew.', es: 'Mensajes de Drew.' } },
    yell: { file: '03-yell.webp',
      shows: 'In the hallway, Drew (a tiger in a black hoodie) holds Ruby’s phone and frowns. Ruby looks down. Alex watches from behind.',
      alt: { en: 'Drew takes Ruby’s phone.', es: 'Drew le quita el teléfono a Ruby.' } },
    think: { file: '04-think.webp',
      shows: 'Close-up of Alex thinking hard, one hand on the chin.',
      alt: { en: 'Alex thinks first.', es: 'Alex piensa primero.' } },
    talk: { file: '05-talk.webp',
      shows: 'In the library, Alex stands close to Ruby. Ruby has teary eyes.',
      alt: { en: 'Alex talks with Ruby.', es: 'Alex habla con Ruby.' } },
    signs: { file: '06-signs.webp',
      shows: 'Alex speaks gently with an open hand. Ruby listens.',
      alt: { en: '“You deserve to feel free.”', es: '“Mereces sentirte libre.”' } },
    counselor: { file: '07-counselor.webp',
      shows: 'In the library, the school counselor (a sheep in a green cardigan with a lanyard) talks kindly with Ruby. Alex stands beside Ruby.',
      alt: { en: 'Talking to the counselor.', es: 'Hablando con orientación.' } },
    better: { file: '08-better.webp',
      shows: 'Back at art club, Ruby paints at an easel and smiles. Alex smiles too.',
      alt: { en: 'Ruby is back at art club.', es: 'Ruby volvió al club de arte.' } },
  };

  /* ---------------- Teens (trickier) ---------------- */
  const L1 = {
    pages: [
      { id: 'change', pic: 'change',
        en: ['Alex and Ruby had been friends since fourth grade. But lately, Ruby seemed different.', 'Ruby skipped art club and stopped sitting with friends at lunch.'],
        es: ['Alex y Ruby tenían una amistad desde cuarto grado. Pero últimamente Ruby parecía diferente.', 'Ruby faltaba al club de arte y ya no se sentaba con sus amistades en el almuerzo.'] },
      { id: 'phone', pic: 'phone',
        en: ['Ruby’s phone buzzed all day. Every message was from Drew, Ruby’s partner: “Where are you? Who are you with? Send a pic.”', 'Ruby always answered right away, looking worried.'],
        es: ['El teléfono de Ruby vibraba todo el día. Todos los mensajes eran de Drew, su pareja: “¿Dónde estás? ¿Con quién estás? Manda una foto.”', 'Ruby siempre contestaba enseguida, con cara de preocupación.'] },
      { id: 'yell', pic: 'yell',
        en: ['After school, Alex saw Drew grab Ruby’s phone and read her messages.', '“Why are you texting Alex?” Drew snapped. Ruby looked down at the floor.'],
        es: ['Después de clase, Alex vio a Drew quitarle el teléfono a Ruby y leer sus mensajes.', '“¿Por qué le escribes a Alex?”, dijo Drew de mal modo. Ruby bajó la mirada.'] },
      { id: 'think', pic: 'think',
        en: ['Alex wanted to yell at Drew. But Alex knew that could make things worse for Ruby.', 'Instead, Alex waited for a quiet moment to talk to Ruby alone.'],
        es: ['Alex quería gritarle a Drew. Pero Alex sabía que eso podía empeorar las cosas para Ruby.', 'En cambio, Alex esperó un momento tranquilo para hablar con Ruby a solas.'] },
      { id: 'talk', pic: 'talk',
        en: ['The next day, Alex sat with Ruby in the library. “You seem really stressed lately. I’m here for you, no matter what.”', 'Ruby’s eyes filled with tears. “Drew says checking my phone means Drew cares about me.”'],
        es: ['Al día siguiente, Alex se sentó con Ruby en la biblioteca. “Te noto con mucho estrés últimamente. Cuenta conmigo, pase lo que pase.”', 'A Ruby se le llenaron los ojos de lágrimas. “Drew dice que revisar mi teléfono es porque le importo.”'] },
      { id: 'signs', pic: 'signs',
        en: ['Alex listened without judging. Then Alex said gently, “Caring doesn’t look like checking your phone, controlling who you see, or snapping at you.”', '“You deserve a relationship where you feel free and safe.”'],
        es: ['Alex escuchó sin juzgar. Luego le dijo con calma: “Que alguien te quiera no es que te revise el teléfono, controle con quién te ves ni te hable de mal modo.”', '“Mereces una relación en la que te sientas libre y en paz.”'] },
      { id: 'counselor', pic: 'counselor',
        en: ['“Want to talk to the school counselor? I’ll walk there with you,” said Alex.', 'Ruby took a deep breath and nodded.'],
        es: ['“¿Quieres hablar con alguien de orientación de la escuela? Te acompaño”, dijo Alex.', 'Ruby respiró hondo y asintió.'] },
      { id: 'better', pic: 'better',
        en: ['The counselor helped Ruby make a safety plan and talk to her family. A few weeks later, Ruby was back at art club.', '“Thanks for noticing,” Ruby said. “And for not giving up on me.”'],
        es: ['La persona de orientación ayudó a Ruby a hacer un plan de seguridad y a hablar con su familia. Unas semanas después, Ruby volvió al club de arte.', '“Gracias por darte cuenta”, dijo Ruby. “Y por no rendirte conmigo.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'change', look: 'change',
        q: { en: 'What changes did Alex notice in Ruby?', es: '¿Qué cambios notó Alex en Ruby?' },
        choices: [
          { icon: '💇', en: 'Ruby got a new haircut', es: 'Ruby se cortó el pelo' },
          { ok: true, icon: '🎨', en: 'Ruby skipped art club and stopped sitting with friends', es: 'Ruby faltaba al club de arte y ya no se sentaba con sus amistades' },
          { icon: '⚽', en: 'Ruby joined a sports team', es: 'Ruby entró a un equipo deportivo' },
        ],
        hint: { en: 'Good try! Look at page {page:change}.', es: '¡Buen intento! Mira la página {page:change}.' },
        why: { en: 'Yes! Pulling away from things you love can be a sign something is wrong.', es: '¡Sí! Alejarse de lo que te gusta puede ser una señal de que algo anda mal.' } },
      { kind: 'infer', after: 'phone', look: 'phone',
        q: { en: 'What do Drew’s messages show?', es: '¿Qué muestran los mensajes de Drew?' },
        choices: [
          { icon: '🎉', en: 'Drew is planning a party', es: 'Drew está planeando una fiesta' },
          { icon: '📚', en: 'Drew needs homework help', es: 'Drew necesita ayuda con la tarea' },
          { ok: true, icon: '📍', en: 'Drew wants to know where Ruby is all the time, which is controlling', es: 'Drew quiere saber dónde está Ruby todo el tiempo, y eso es controlar' },
        ],
        hint: { en: 'Good try! Read Drew’s messages on page {page:phone}.', es: '¡Buen intento! Lee los mensajes de Drew en la página {page:phone}.' },
        why: { en: 'Yes! Constant checking is a controlling pattern.', es: '¡Sí! Revisar todo el tiempo es un patrón de control.' } },
      { kind: 'predict', after: 'yell', reveal: 'think',
        q: { en: 'Drew snapped at Ruby. What do you think Alex will do?', es: 'Drew le habló de mal modo a Ruby. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '😠', en: 'Yell at Drew in the hallway', es: 'Gritarle a Drew en el pasillo' },
          { icon: '📱', en: 'Post about it online', es: 'Publicarlo en internet' },
          { clue: true, icon: '🤫', en: 'Wait and talk to Ruby alone', es: 'Esperar y hablar con Ruby a solas' },
        ],
        clueWhy: { en: 'Good thinking! A private, calm talk is safer for Ruby.', es: '¡Bien pensado! Una charla tranquila y en privado es más segura para Ruby.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'feeling', after: 'talk', look: 'talk',
        q: { en: 'How was Ruby feeling?', es: '¿Cómo se sentía Ruby?' },
        choices: [
          { ok: true, icon: '😢', en: 'Stressed and sad', es: 'Con estrés y tristeza' },
          { icon: '🤩', en: 'Excited', es: 'Con emoción' },
          { icon: '🥱', en: 'Bored', es: 'Con aburrimiento' },
        ],
        hint: { en: 'Good try! Look at Ruby’s eyes on page {page:talk}.', es: '¡Buen intento! Mira los ojos de Ruby en la página {page:talk}.' },
        why: { en: 'Yes! Ruby had been carrying a lot of stress.', es: '¡Sí! Ruby cargaba con mucho estrés.' } },
      { kind: 'vocab', after: 'signs', look: 'signs',
        q: { en: 'Drew was controlling. What does controlling mean?', es: 'Drew controlaba a Ruby. ¿Qué quiere decir controlar a alguien?' },
        choices: [
          { icon: '🔄', en: 'Taking turns fairly', es: 'Turnarse de forma justa' },
          { ok: true, icon: '🕹️', en: 'Trying to decide what someone does, sees, or who they talk to', es: 'Querer decidir lo que alguien hace, ve o con quién habla' },
          { icon: '🎮', en: 'Being in charge of a game', es: 'Dirigir un juego' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:signs}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:signs}.' },
        why: { en: 'Yes! In a healthy relationship, each person stays free to make their own choices.', es: '¡Sí! En una relación sana, cada persona tiene libertad para decidir.' } },
    ],
    recap: [
      { kind: 'cause', look: 'think',
        q: { en: 'Why didn’t Alex yell at Drew?', es: '¿Por qué Alex no le gritó a Drew?' },
        choices: [
          { ok: true, icon: '🛡️', en: 'It could make things worse for Ruby', es: 'Podía empeorar las cosas para Ruby' },
          { icon: '🤷', en: 'Alex didn’t care what happened', es: 'A Alex no le importaba lo que pasara' },
          { icon: '🏃', en: 'Alex was late for the bus', es: 'Alex iba tarde al autobús' },
        ],
        hint: { en: 'Good try! Look at page {page:think}.', es: '¡Buen intento! Mira la página {page:think}.' },
        why: { en: 'Yes! Confronting a controlling partner can put the friend at more risk.', es: '¡Sí! Enfrentar a una pareja controladora puede poner en más riesgo a la persona.' } },
      { kind: 'theme', look: 'better',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙈', en: 'Stay out of a friend’s relationship', es: 'No te metas en la relación de alguien' },
          { icon: '📢', en: 'Tell everyone at school what is happening', es: 'Cuéntale a toda la escuela lo que pasa' },
          { ok: true, icon: '🤝', en: 'If a friend’s relationship seems controlling, listen without judging and help them reach a trusted adult', es: 'Si la relación de alguien cercano parece controladora, escucha sin juzgar y ayúdale a hablar con un adulto de confianza' },
        ],
        hint: { en: 'Good try! Think about each step Alex took.', es: '¡Buen intento! Piensa en cada paso que dio Alex.' },
        why: { en: 'Yes! Alex noticed, listened, and helped Ruby get support.', es: '¡Sí! Alex se dio cuenta, escuchó y ayudó a Ruby a conseguir apoyo.' } },
    ],
    learned: {
      en: ['Checking a partner’s phone and controlling who they see are warning signs, not love.', 'Notice changes in a friend, like quitting things they love.', 'Talk in private, and listen without judging.', 'Don’t confront the partner. It can make things worse.', 'Help your friend reach a trusted adult, like a school counselor.'],
      es: ['Revisar el teléfono de la pareja y controlar con quién se ve son señales de alerta, no amor.', 'Fíjate en los cambios de alguien cercano, como dejar lo que le gusta.', 'Habla en privado y escucha sin juzgar.', 'No enfrentes a la pareja. Puede empeorar las cosas.', 'Ayuda a esa persona a hablar con un adulto de confianza, como alguien de orientación escolar.'],
    },
  };

  BOOK_STORIES['dating-safety--is-ruby-okay'] = {
    topic: 'dating-safety',
    title: { en: 'Is Ruby Okay?', es: '¿Ruby está bien?' },
    blurb: { en: 'A new story: Alex notices that Ruby’s partner checks her phone and controls who she sees. Alex listens and helps Ruby reach the school counselor.', es: 'Un cuento nuevo: Alex nota que la pareja de Ruby le revisa el teléfono y controla con quién se ve. Alex escucha y ayuda a Ruby a hablar con orientación escolar.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
