/* ==========================================================================
   Hero Stories: "Check the Background" — an ORIGINAL picture book for the
   Privacy lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   Alex and Jamie make up a dance and film it in front of Alex's house for
   Jamie's video page. On the replay Alex spots what's in the background:
   the house number by the door, the MAPLE ST sign on the corner, the OAK
   HILL SCHOOL name on Jamie's shirt, and a location tag the app added. Put
   together, a stranger could work out where Alex lives and where they both
   go to school. Jamie thinks nobody looks at backgrounds. They ask Mom,
   who helps them set three rules: film somewhere plain, turn location
   off, and share only with people you know. They film again in the living
   room, Jamie zips a hoodie over the school name, and Jamie asks, "Can I
   post this one of you?" Alex says yes.

   Guidance (personal information in photos and videos for 4th–6th graders:
   backgrounds, uniforms, signs and location tags can give away where you
   live or go to school; public posts can be saved and shared; ask before
   posting someone else; ask a grown-up when unsure).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/privacy-safety--check-the-background/, painted from the Hero
   Movie world by videos/books/priv-background.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Spanish stays gender-neutral for Alex and Jamie.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the sidewalk in front of a white house, Alex (lavender-white bunny, yellow hoodie) and Jamie (a deer) look closely at a phone together.',
      alt: { en: 'Alex and Jamie check a video.', es: 'Alex y Jamie revisan un video.' } },
    dance: { file: '01-dance.webp',
      shows: 'In front of Alex’s white house, Alex and Jamie dance with their arms up. A phone on a little stand films them. A number plate by the door says 214, and a street sign on the corner says MAPLE ST.',
      alt: { en: 'Alex and Jamie film a dance.', es: 'Alex y Jamie graban un baile.' } },
    replay: { file: '02-replay.webp',
      shows: 'Alex and Jamie stand close together on the sidewalk, watching the video on Jamie’s phone. Jamie laughs.',
      alt: { en: 'They watch the video.', es: 'Ven el video.' } },
    clues: { file: '03-clues.webp',
      shows: 'The paused video fills the page, framed like a phone screen. Red circles mark the house number 214, the MAPLE ST sign, the school name on Jamie’s shirt, and a map-pin location tag at the top.',
      alt: { en: 'Clues in the background.', es: 'Pistas en el fondo.' } },
    worry: { file: '04-worry.webp',
      shows: 'Alex points at the phone with a worried face. Jamie listens.',
      alt: { en: 'Alex is worried.', es: 'Alex se preocupa.' } },
    shrug: { file: '05-shrug.webp',
      shows: 'Jamie shrugs with a grumpy face. Alex explains, holding out one open hand.',
      alt: { en: 'Jamie doesn’t agree.', es: 'Jamie no está de acuerdo.' } },
    mom: { file: '06-mom.webp',
      shows: 'On the front porch, Mom (a grown-up bunny) kneels to talk with Alex and Jamie, counting on her fingers.',
      alt: { en: 'Mom helps them decide.', es: 'Mamá les ayuda a decidir.' } },
    redo: { file: '07-redo.webp',
      shows: 'In the living room, in front of the blue couch, Alex and Jamie dance again. Jamie now wears a zipped-up hoodie. The phone stand is on the rug.',
      alt: { en: 'They film it again inside.', es: 'Lo graban otra vez adentro.' } },
    post: { file: '08-post.webp',
      shows: 'Close-up of Jamie’s phone: a lock for “friends only,” a map pin crossed out, and a green check mark.',
      alt: { en: 'Friends only, location off.', es: 'Solo amistades, ubicación apagada.' } },
    yes: { file: '09-yes.webp',
      shows: 'Alex and Jamie laugh and give each other a high five on the couch. Little hearts float above them.',
      alt: { en: 'Alex and Jamie high-five.', es: 'Alex y Jamie chocan las manos.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'dance', pic: 'dance',
        en: ['On Saturday, Alex and Jamie made up a dance in front of Alex’s house.', 'Jamie set a phone on a little stand and pressed record. “This is going on my video page!”'],
        es: ['El sábado, Alex y Jamie inventaron un baile frente a la casa de Alex.', 'Jamie puso un teléfono en un soporte y empezó a grabar. “¡Esto va a ir en mi página de videos!”'] },
      { id: 'replay', pic: 'replay',
        en: ['They watched the replay. Jamie cracked up at the spin. Alex did too.', 'Then Alex looked past the dancing, at the background.'],
        es: ['Vieron la grabación. A Jamie le dio mucha risa la vuelta. A Alex también.', 'Luego Alex miró más allá del baile, al fondo.'] },
      { id: 'clues', pic: 'clues',
        en: ['There was the house number, 214, right by the door.', 'There was the MAPLE ST sign on the corner. There was OAK HILL SCHOOL across Jamie’s shirt.', 'And at the top, the app had added a little map pin: the location.'],
        es: ['Ahí estaba el número de la casa, 214, junto a la puerta.', 'Ahí estaba el letrero de la calle MAPLE en la esquina. Y decía ESCUELA OAK HILL en la camiseta de Jamie.', 'Y arriba, la aplicación había agregado un pequeño marcador del mapa: la ubicación.'] },
      { id: 'worry', pic: 'worry',
        en: ['“Wait,” said Alex. “Your page is public. Anyone can see this.”', '“Put those clues together, and a stranger could figure out where I live and where we go to school.”'],
        es: ['“Espera”, dijo Alex. “Tu página es pública. Cualquiera puede ver esto.”', '“Si juntas esas pistas, una persona desconocida podría averiguar dónde vivo y a qué escuela vamos.”'] },
      { id: 'shrug', pic: 'shrug',
        en: ['Jamie shrugged. “It’s just a dance. Nobody looks at the background.”', '“Strangers might,” said Alex. “And once it’s posted, people can save it and share it. We can’t take that back.”'],
        es: ['Jamie se encogió de hombros. “Es solo un baile. Nadie se fija en el fondo.”', '“Puede que alguien desconocido sí”, dijo Alex. “Y una vez que se publica, la gente lo puede guardar y compartir. Eso ya no se puede deshacer.”'] },
      { id: 'mom', pic: 'mom',
        en: ['They decided to ask Alex’s mom.', '“Good catch,” said Mom. “Here are three rules. Film somewhere plain. Turn location off. And share only with people you know.”', '“One more,” said Mom. “Always ask before you post someone else.”'],
        es: ['Decidieron preguntarle a la mamá de Alex.', '“Bien visto”, dijo mamá. “Aquí van tres reglas. Graben en un lugar sencillo. Apaguen la ubicación. Y compartan solo con gente que conocen.”', '“Una más”, dijo mamá. “Siempre pregunten antes de publicar a otra persona.”'] },
      { id: 'redo', pic: 'redo',
        en: ['So they danced again, inside, in the living room. Nothing there showed where Alex lived.', 'Jamie zipped up a hoodie over the school name. The spin was even better this time.'],
        es: ['Así que bailaron otra vez, adentro, en la sala. Ahí nada mostraba dónde vivía Alex.', 'Jamie se subió el cierre de una sudadera para tapar el nombre de la escuela. Esta vez la vuelta salió todavía mejor.'] },
      { id: 'post', pic: 'post',
        en: ['Jamie turned location off and picked “friends only.”', 'Then Jamie held up the phone. “Can I post this one of you?”'],
        es: ['Jamie apagó la ubicación y eligió “solo amistades”.', 'Luego Jamie levantó el teléfono. “¿Puedo publicar este video donde sales?”'] },
      { id: 'yes', pic: 'yes',
        en: ['“Yes!” said Alex. “Thanks for asking.”', 'By dinner, their friends had sent a pile of hearts. And nobody could tell where the dance was filmed.'],
        es: ['“¡Sí!”, dijo Alex. “Gracias por preguntar.”', 'Para la hora de la cena, sus amistades les habían mandado un montón de corazones. Y nadie podía saber dónde se había grabado el baile.'] },
    ],
    questions: [
      { kind: 'recall', after: 'clues', look: 'clues',
        q: { en: 'Which clue showed up in the background of the first video?', es: '¿Qué pista apareció en el fondo del primer video?' },
        choices: [
          { icon: '🐶', en: 'A dog’s name tag', es: 'La placa de un perro' },
          { ok: true, icon: '🪧', en: 'The MAPLE ST sign', es: 'El letrero de la calle MAPLE' },
          { icon: '🎂', en: 'A birthday cake', es: 'Un pastel de cumpleaños' },
        ],
        hint: { en: 'Good try! Look at page {page:clues}.', es: '¡Buen intento! Mira la página {page:clues}.' },
        why: { en: 'Yes! Street signs, house numbers and school names are all clues.', es: '¡Sí! Los letreros de calles, los números de casas y los nombres de escuelas son pistas.' } },
      { kind: 'infer', after: 'worry', look: 'worry',
        q: { en: 'Why was Alex worried about a video of a dance?', es: '¿Por qué a Alex le preocupaba un video de un baile?' },
        choices: [
          { icon: '💃', en: 'The dance moves were bad', es: 'Los pasos de baile estaban mal' },
          { icon: '📱', en: 'The phone battery was low', es: 'El teléfono tenía poca batería' },
          { ok: true, icon: '🧩', en: 'Small clues could add up to where Alex lives', es: 'Las pequeñas pistas juntas podían mostrar dónde vive Alex' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:worry}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:worry}.' },
        why: { en: 'Yes! One clue may seem small, but clues add up.', es: '¡Sí! Una pista puede parecer pequeña, pero las pistas se suman.' } },
      { kind: 'feeling', after: 'shrug', look: 'shrug',
        q: { en: 'How did Jamie feel when Alex wanted to change the video?', es: '¿Qué sintió Jamie cuando Alex quiso cambiar el video?' },
        choices: [
          { ok: true, icon: '😒', en: 'Annoyed', es: 'Fastidio' },
          { icon: '😱', en: 'Terrified', es: 'Terror' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at Jamie’s face on page {page:shrug}.', es: '¡Buen intento! Mira la cara de Jamie en la página {page:shrug}.' },
        why: { en: 'Yes! It’s normal for a friend to be annoyed at first.', es: '¡Sí! Es normal que alguien se moleste al principio.' } },
      { kind: 'predict', after: 'shrug', reveal: 'mom',
        q: { en: 'Alex and Jamie don’t agree. What do you think they will do?', es: 'Alex y Jamie no están de acuerdo. ¿Qué crees que harán?' },
        choices: [
          { icon: '📤', en: 'Post it anyway', es: 'Publicarlo de todos modos' },
          { clue: true, icon: '🙋', en: 'Ask a grown-up to help decide', es: 'Pedirle a un adulto que les ayude a decidir' },
          { icon: '😤', en: 'Stop being friends', es: 'Dejar de ser amistades' },
        ],
        clueWhy: { en: 'Good thinking! When you’re not sure, a grown-up can help.', es: '¡Bien pensado! Cuando no sabes qué hacer, un adulto puede ayudar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'post', look: 'post',
        q: { en: 'Jamie’s page was public. What does a public post mean?', es: 'La página de Jamie era pública. ¿Qué quiere decir que una publicación sea pública?' },
        choices: [
          { ok: true, icon: '🌎', en: 'Anyone can see it', es: 'Cualquiera la puede ver' },
          { icon: '👪', en: 'Only your family can see it', es: 'Solo tu familia la puede ver' },
          { icon: '🙈', en: 'Nobody can see it', es: 'Nadie la puede ver' },
        ],
        hint: { en: 'Good try! Look at page {page:worry}.', es: '¡Buen intento! Mira la página {page:worry}.' },
        why: { en: 'Yes! That’s why “friends only” is safer.', es: '¡Sí! Por eso “solo amistades” es más seguro.' } },
    ],
    recap: [
      { kind: 'cause', look: 'redo',
        q: { en: 'Why did they film the second video in the living room?', es: '¿Por qué grabaron el segundo video en la sala?' },
        choices: [
          { icon: '☀️', en: 'It was too sunny outside', es: 'Afuera hacía demasiado sol' },
          { ok: true, icon: '🧱', en: 'Nothing there shows where you live', es: 'Ahí nada muestra dónde vives' },
          { icon: '🎵', en: 'The music sounded better', es: 'La música se oía mejor' },
        ],
        hint: { en: 'Good try! Look at Mom’s rules on page {page:mom}.', es: '¡Buen intento! Mira las reglas de mamá en la página {page:mom}.' },
        why: { en: 'Yes! A plain background keeps your location private.', es: '¡Sí! Un fondo sencillo mantiene tu ubicación en privado.' } },
      { kind: 'theme', look: 'clues',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🚫', en: 'Never make videos', es: 'Nunca hagas videos' },
          { icon: '📣', en: 'Post fast before anyone stops you', es: 'Publica rápido antes de que alguien te detenga' },
          { ok: true, icon: '🔍', en: 'Check the background, and ask before you post', es: 'Revisa el fondo y pregunta antes de publicar' },
        ],
        hint: { en: 'Good try! Think about what Alex noticed.', es: '¡Buen intento! Piensa en lo que notó Alex.' },
        why: { en: 'Yes! You can still have fun and keep private info private.', es: '¡Sí! Puedes divertirte y aun así cuidar tu información privada.' } },
    ],
    learned: {
      en: ['Before you post, check the background: house numbers, street signs, school names and uniforms.', 'Turn off location tags.', 'Public means anyone can see it. Share only with people you know.', 'Once something is posted, people can save it and share it.', 'Always ask before you post someone else, and ask a grown-up when you’re not sure.'],
      es: ['Antes de publicar, revisa el fondo: números de casas, letreros de calles, nombres de escuelas y uniformes.', 'Apaga las etiquetas de ubicación.', 'Público quiere decir que cualquiera lo puede ver. Comparte solo con gente que conoces.', 'Una vez que algo se publica, la gente lo puede guardar y compartir.', 'Siempre pregunta antes de publicar a otra persona, y pregúntale a un adulto si no sabes qué hacer.'],
    },
  };

  BOOK_STORIES['privacy-safety--check-the-background'] = {
    topic: 'privacy-safety',
    title: { en: 'Check the Background', es: 'Revisa el fondo' },
    blurb: { en: 'A new story: Alex spots a house number, a street sign, a school name and a location tag behind a dance video, and Alex and Jamie fix it before posting.', es: 'Un cuento nuevo: Alex descubre un número de casa, un letrero, el nombre de una escuela y una etiqueta de ubicación detrás de un video de baile, y Alex y Jamie lo arreglan antes de publicar.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
