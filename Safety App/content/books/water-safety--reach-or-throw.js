/* ==========================================================================
   Hero Stories: "Reach or Throw, Don't Go" — an ORIGINAL picture book for
   the Water Safety lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   A picnic at the lake after the lifeguard has gone home. The grown-ups are
   talking; each thinks someone else is watching the water. Alex notices
   little Leo has gone quiet past the drop-off: head tipped back, mouth at
   the water, not waving or yelling. Alex remembers that drowning is quiet,
   shouts for the grown-ups, stops Jamie from jumping in ("Reach or throw,
   don't go"), throws the rescue ring past Leo and pulls it to him, and the
   friends pull him toward shore on the rope until Dad wades in. Leo is
   checked by a doctor. The grown-ups start a Water Watcher tag; Leo gets a
   life jacket. Alex teaches the class.

   Safety guidance (American Red Cross "Reach or Throw, Don't Go"; American
   Academy of Pediatrics; CDC): drowning is usually quiet and fast, and a
   person in trouble often can't wave or call out; shout for an adult and
   call 911; help from land by reaching with a pole or throwing something
   that floats, aiming past the person and pulling it to them; don't go in
   after someone, because a panicked swimmer can pull a rescuer under; swim
   when a lifeguard is on duty; assign a designated adult "water watcher"
   with no distractions, taking turns; anyone pulled from the water should
   be checked by a doctor.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/water-safety--reach-or-throw/, painted from the Hero Movie world
   by videos/books/water-reach-throw (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds an orange rescue ring with a rope at a lake beach. Jamie (a deer) stands beside Alex.',
      alt: { en: 'Alex holds a rescue ring at the lake. Jamie is next to Alex.', es: 'Alex sostiene un aro salvavidas en el lago, junto a Jamie.' } },
    picnic: { file: '01-picnic.webp',
      shows: 'A lake beach in the late afternoon. Dad and Leo’s mom (a dog) laugh and talk by a picnic table. Alex and Jamie play on the sand. Little Leo (a puppy) wades in the water. A yellow sign says NO LIFEGUARD ON DUTY.',
      alt: { en: 'The grown-ups talk at the picnic table while Leo wades in the lake.', es: 'Los adultos platican en la mesa mientras Leo está en el agua del lago.' } },
    quiet: { file: '02-quiet.webp',
      shows: 'Leo is farther out in the water, only his head showing, tipped back with his mouth at the water. He is not waving. Alex stares at him from the sand.',
      alt: { en: 'Leo’s head is tipped back in the water. Alex notices.', es: 'Leo tiene la cabeza echada hacia atrás en el agua. Alex se da cuenta.' } },
    know: { file: '03-know.webp',
      shows: 'Close-up: Alex, hand on chin, looks out at the water with a serious, thinking face.',
      alt: { en: 'Alex remembers what drowning looks like.', es: 'Alex recuerda cómo se ve alguien que se está ahogando.' } },
    shout: { file: '04-shout.webp',
      shows: 'Alex cups both hands around the mouth and shouts (sound lines). Dad runs from the picnic table.',
      alt: { en: 'Alex shouts for help. Dad runs.', es: 'Alex grita pidiendo ayuda. Papá corre.' } },
    jump: { file: '05-jump.webp',
      shows: 'Jamie starts to run toward the water. Alex holds up a hand like a stop sign and calls out.',
      alt: { en: 'Alex tells Jamie not to go in.', es: 'Alex le dice a Jamie que no se meta.' } },
    throw: { file: '06-throw.webp',
      shows: 'Alex throws an orange rescue ring high over the water. Its rope trails back to Alex’s hand. The ring flies past Leo. An empty RESCUE post stands on the sand.',
      alt: { en: 'Alex throws the rescue ring past Leo.', es: 'Alex lanza el aro salvavidas más allá de Leo.' } },
    pull: { file: '07-pull.webp',
      shows: 'Leo holds on to the ring in the water. On the sand, Jamie and Alex lean back and pull the rope hand over hand.',
      alt: { en: 'Leo holds the ring. Alex and Jamie pull the rope.', es: 'Leo se agarra del aro. Alex y Jamie jalan la cuerda.' } },
    safe: { file: '08-safe.webp',
      shows: 'On the sand, Leo is wrapped in a blue towel. His mom kneels and hugs him. Dad stands nearby.',
      alt: { en: 'Leo is safe in a towel. His mom hugs him.', es: 'Leo está a salvo con una toalla. Su mamá lo abraza.' } },
    talk: { file: '09-talk.webp',
      shows: 'Dad kneels and talks seriously but kindly with Jamie and Alex on the sand.',
      alt: { en: 'Dad talks with Alex and Jamie.', es: 'Papá habla con Alex y Jamie.' } },
    watcher: { file: '10-watcher.webp',
      shows: 'Dad hands a WATER WATCHER card on a blue lanyard to Leo’s mom. Leo, now in an orange life jacket, gives a thumbs-up.',
      alt: { en: 'Dad hands Leo’s mom the Water Watcher tag. Leo wears a life jacket.', es: 'Papá le da la tarjeta de Vigilante del agua a la mamá de Leo. Leo tiene chaleco salvavidas.' } },
    teach: { file: '11-teach.webp',
      shows: 'In the classroom, a poster taped on the board shows a rescue ring and the words “REACH or THROW, DON’T GO!” Alex presents it. Ms. Bell (an elephant in an orange cardigan) listens.',
      alt: { en: 'Alex teaches the class with a poster: Reach or throw, don’t go!', es: 'Alex le enseña a la clase con un cartel: ¡Alcanza o lanza, pero no te metas!' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'picnic', pic: 'picnic',
        en: ['The picnic at Cedar Lake went late. The lifeguard had gone home at five, and a sign said NO LIFEGUARD ON DUTY.', 'Dad and Leo’s mom were laughing at the picnic table. Jamie’s little cousin Leo was wading by the shore.', 'Every grown-up thought someone else was watching the water.'],
        es: ['El pícnic en el lago Cedar se alargó. El salvavidas se había ido a las cinco, y un letrero decía NO HAY SALVAVIDAS.', 'Papá y la mamá de Leo se reían en la mesa. Leo, el primito de Jamie, estaba en el agua cerca de la orilla.', 'Cada adulto pensaba que otra persona estaba vigilando el agua.'] },
      { id: 'quiet', pic: 'quiet',
        en: ['Alex looked up from the sand. Leo had gotten very quiet.', 'He had drifted out to where the bottom drops away. His head was tipped back, his mouth right at the water.', 'He wasn’t waving. He wasn’t yelling.'],
        es: ['Alex levantó la vista de la arena. Leo se había quedado muy callado.', 'Se había alejado hasta donde el fondo se hunde. Tenía la cabeza echada hacia atrás y la boca a ras del agua.', 'No hacía señas. No gritaba.'] },
      { id: 'know', pic: 'know',
        en: ['Alex remembered swim class.', '“Drowning doesn’t look like the movies,” the teacher had said. “It’s quiet. A person in trouble can’t wave or call for help.”', 'Leo was in trouble.'],
        es: ['Alex recordó la clase de natación.', '“Ahogarse no se parece a las películas”, había dicho el maestro. “Es silencioso. Alguien en peligro no puede hacer señas ni pedir ayuda.”', 'Leo estaba en peligro.'] },
      { id: 'shout', pic: 'shout',
        en: ['“HELP! Leo’s in trouble in the water!” Alex shouted toward the table as loud as possible.', 'Dad jumped up and ran.', 'Leo’s mom grabbed her phone to call 911.'],
        es: ['“¡AYUDA! ¡Leo está en peligro en el agua!”, gritó Alex hacia la mesa lo más fuerte que pudo.', 'Papá se levantó de un salto y corrió.', 'La mamá de Leo tomó su teléfono para llamar al 911.'] },
      { id: 'jump', pic: 'jump',
        en: ['Jamie started running for the water. “I’m going in!”', '“No!” said Alex. “Reach or throw, don’t go!', 'A scared swimmer can grab you and pull you under.”'],
        es: ['Jamie empezó a correr hacia el agua. “¡Voy a meterme!”', '“¡No!”, dijo Alex. “¡Alcanza o lanza, pero no te metas!', 'Alguien con miedo en el agua te puede agarrar y hundirte.”'] },
      { id: 'throw', pic: 'throw',
        en: ['An orange rescue ring hung on a post by the shore. Alex grabbed it and held the end of the rope.', 'Alex threw the ring past Leo, so it wouldn’t hit him.', 'Then Alex pulled the rope until the ring slid right up to Leo.'],
        es: ['En un poste junto a la orilla colgaba un aro salvavidas anaranjado. Alex lo agarró y sujetó la punta de la cuerda.', 'Alex lanzó el aro más allá de Leo, para no golpearlo.', 'Luego jaló la cuerda hasta que el aro llegó justo hasta Leo.'] },
      { id: 'pull', pic: 'pull',
        en: ['Leo grabbed the ring and held on tight.', '“Hold on, Leo! Kick!” called Jamie.', 'Alex and Jamie planted their feet on the sand and pulled the rope, hand over hand.'],
        es: ['Leo se agarró del aro con fuerza.', '“¡Agárrate, Leo! ¡Patalea!”, gritó Jamie.', 'Alex y Jamie plantaron los pies en la arena y jalaron la cuerda, mano sobre mano.'] },
      { id: 'safe', pic: 'safe',
        en: ['Dad waded in and carried Leo to the sand. Leo coughed and cried.', 'His mom wrapped him in a towel and hugged him tight.', 'An ambulance crew checked Leo, and his mom took him to the doctor, just to be safe. He was okay.'],
        es: ['Papá entró al agua y llevó a Leo a la arena. Leo tosía y lloraba.', 'Su mamá lo envolvió en una toalla y lo abrazó fuerte.', 'Los paramédicos revisaron a Leo, y su mamá lo llevó al médico para estar seguros. Estaba bien.'] },
      { id: 'talk', pic: 'talk',
        en: ['Later, Dad knelt down with Alex and Jamie.', '“You shouted for help, you threw something that floats, and you stayed out of the water,” he said.', '“Even strong swimmers can get pulled under trying to grab someone. You did it exactly right.”'],
        es: ['Más tarde, papá se arrodilló para hablar con Alex y Jamie.', '“Gritaron pidiendo ayuda, lanzaron algo que flota y no se metieron al agua”, dijo.', '“Hasta quien nada muy bien puede hundirse por agarrar a alguien. Lo hicieron perfecto.”'] },
      { id: 'watcher', pic: 'watcher',
        en: ['“We all thought someone else was watching,” said Leo’s mom.', 'So the grown-ups made a Water Watcher tag. Whoever wears it watches the water: no phone, no chatting. Every 15 minutes, they pass it on.', 'And Leo got a life jacket that fit.'],
        es: ['“Todos pensamos que otra persona estaba vigilando”, dijo la mamá de Leo.', 'Así que los adultos hicieron una tarjeta de Vigilante del agua. Quien la lleva vigila el agua: sin teléfono y sin platicar. Cada 15 minutos se la pasa a otra persona.', 'Y Leo recibió un chaleco salvavidas de su talla.'] },
      { id: 'teach', pic: 'teach',
        en: ['On Monday, Alex made a poster for the class.', '“Drowning is quiet. Swim when a lifeguard is on duty.', 'If someone is in trouble, shout for help. Then reach or throw, don’t go!”'],
        es: ['El lunes, Alex hizo un cartel para la clase.', '“Ahogarse es silencioso. Nada cuando haya un salvavidas.', 'Si alguien está en peligro, grita pidiendo ayuda. ¡Luego alcanza o lanza, pero no te metas!”'] },
    ],
    questions: [
      { kind: 'infer', after: 'picnic', look: 'picnic',
        q: { en: 'Why was nobody watching Leo?', es: '¿Por qué nadie estaba vigilando a Leo?' },
        choices: [
          { ok: true, icon: '🤷', en: 'Each grown-up thought someone else was watching', es: 'Cada adulto pensaba que otra persona estaba vigilando' },
          { icon: '🛟', en: 'The lifeguard told them not to', es: 'El salvavidas les dijo que no lo hicieran' },
          { icon: '🌧️', en: 'It was raining', es: 'Estaba lloviendo' },
        ],
        hint: { en: 'Good try! Look at the last line of page {page:picnic}.', es: '¡Buen intento! Mira la última línea de la página {page:picnic}.' },
        why: { en: 'Yes! When nobody is the water watcher, everyone may think someone else is.', es: '¡Sí! Cuando nadie tiene el trabajo de vigilar, todos pueden pensar que otra persona lo hace.' } },
      { kind: 'recall', after: 'know', look: 'know',
        q: { en: 'What does drowning often look like?', es: '¿Cómo se ve muchas veces alguien que se está ahogando?' },
        choices: [
          { ok: true, icon: '🤫', en: 'Quiet, with the head tipped back and no waving', es: 'Callado, con la cabeza hacia atrás y sin hacer señas' },
          { icon: '📣', en: 'Loud splashing and yelling', es: 'Mucho chapoteo y gritos' },
          { icon: '😄', en: 'Laughing and playing', es: 'Riendo y jugando' },
        ],
        hint: { en: 'Good try! Look at what the swim teacher said.', es: '¡Buen intento! Mira lo que dijo el maestro de natación.' },
        why: { en: 'Yes! Drowning is usually quiet. That is why someone has to keep watching.', es: '¡Sí! Ahogarse suele ser silencioso. Por eso alguien tiene que vigilar siempre.' } },
      { kind: 'predict', after: 'jump', reveal: 'throw',
        q: { en: 'Alex told Jamie not to go in. What do you think Alex will do to help Leo?', es: 'Alex le dijo a Jamie que no se metiera. ¿Qué crees que hará Alex para ayudar a Leo?' },
        choices: [
          { clue: true, icon: '🛟', en: 'Throw something that floats', es: 'Lanzar algo que flota' },
          { icon: '🏊', en: 'Swim out to Leo', es: 'Nadar hasta Leo' },
          { icon: '🙈', en: 'Wait and do nothing', es: 'Esperar sin hacer nada' },
        ],
        clueWhy: { en: 'Good thinking! “Reach or throw” means helping from land.', es: '¡Bien pensado! “Alcanza o lanza” quiere decir ayudar desde la orilla.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'cause', after: 'throw', look: 'throw',
        q: { en: 'Why did Alex throw the ring past Leo instead of right at him?', es: '¿Por qué Alex lanzó el aro más allá de Leo y no directo hacia él?' },
        choices: [
          { ok: true, icon: '🎯', en: 'So it wouldn’t hit him, and the rope could pull it to him', es: 'Para no golpearlo, y luego acercárselo con la cuerda' },
          { icon: '💪', en: 'To show how far Alex can throw', es: 'Para mostrar qué tan lejos lanza Alex' },
          { icon: '🎲', en: 'It was an accident', es: 'Fue un accidente' },
        ],
        hint: { en: 'Good try! Look at what Alex did with the rope.', es: '¡Buen intento! Mira lo que hizo Alex con la cuerda.' },
        why: { en: 'Yes! Throw past, then pull the ring right to the person.', es: '¡Sí! Lanza más allá y luego acerca el aro a la persona.' } },
      { kind: 'infer', after: 'talk', look: 'talk',
        q: { en: 'Why is it dangerous to swim out and grab someone who is drowning?', es: '¿Por qué es peligroso nadar hasta alguien que se ahoga y agarrarlo?' },
        choices: [
          { ok: true, icon: '⚠️', en: 'They can panic and pull you under too', es: 'Puede asustarse y hundirte a ti también' },
          { icon: '🥶', en: 'The water might be a little cold', es: 'El agua puede estar un poco fría' },
          { icon: '👟', en: 'Your shoes would get wet', es: 'Se te mojarían los zapatos' },
        ],
        hint: { en: 'Good try! Look at what Dad said.', es: '¡Buen intento! Mira lo que dijo papá.' },
        why: { en: 'Yes! A scared swimmer grabs anything, even a rescuer. Help from land.', es: '¡Sí! Alguien con miedo se agarra de lo que sea, incluso de quien lo rescata. Ayuda desde la orilla.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'shout',
        q: { en: 'What did Alex do first when Leo was in trouble?', es: '¿Qué hizo Alex primero cuando Leo estaba en peligro?' },
        choices: [
          { ok: true, icon: '📣', en: 'Shouted for the grown-ups', es: 'Les gritó a los adultos' },
          { icon: '🛟', en: 'Made a poster', es: 'Hizo un cartel' },
          { icon: '🏃', en: 'Ran into the water', es: 'Se metió corriendo al agua' },
        ],
        hint: { en: 'Good try! Look at page {page:shout}.', es: '¡Buen intento! Mira la página {page:shout}.' },
        why: { en: 'Yes! First get grown-ups to help. Then reach or throw.', es: '¡Sí! Primero pide ayuda a los adultos. Luego alcanza o lanza.' } },
      { kind: 'theme', look: 'watcher',
        q: { en: 'Which change would most likely have stopped this from happening?', es: '¿Qué cambio habría evitado, lo más seguro, que esto pasara?' },
        choices: [
          { ok: true, icon: '🏷️', en: 'One grown-up wearing the Water Watcher tag, plus a life jacket for Leo', es: 'Un adulto con la tarjeta de Vigilante del agua, y un chaleco para Leo' },
          { icon: '🍉', en: 'Bringing more snacks', es: 'Traer más comida' },
          { icon: '🕔', en: 'Staying even later', es: 'Quedarse todavía más tarde' },
        ],
        hint: { en: 'Good try! Think about what the grown-ups changed.', es: '¡Buen intento! Piensa en lo que cambiaron los adultos.' },
        why: { en: 'Yes! A water watcher with no distractions, and life jackets, keep kids safe.', es: '¡Sí! Un vigilante del agua sin distracciones, y los chalecos salvavidas, protegen a los niños.' } },
    ],
    learned: {
      en: ['Drowning is usually quiet: no waving, no yelling.', 'Swim when a lifeguard is on duty.', 'One grown-up is the water watcher: no phone, no chatting. Take turns.', 'If someone is in trouble, shout for a grown-up and call 911.', 'Reach or throw, don’t go: help from land with a pole or something that floats.', 'Throw past the person, then pull the float to them.', 'Anyone pulled from the water should see a doctor.'],
      es: ['Ahogarse suele ser silencioso: sin señas y sin gritos.', 'Nada cuando haya un salvavidas.', 'Un adulto es el vigilante del agua: sin teléfono y sin platicar. Se turnan.', 'Si alguien está en peligro, grita para llamar a un adulto y marca al 911.', 'Alcanza o lanza, pero no te metas: ayuda desde la orilla con un palo o algo que flote.', 'Lanza más allá de la persona y luego acércale el flotador.', 'Cualquier persona que saquen del agua debe ver a un médico.'],
    },
  };

  BOOK_STORIES['water-safety--reach-or-throw'] = {
    topic: 'water-safety',
    title: { en: 'Reach or Throw, Don’t Go', es: 'Alcanza o lanza, pero no te metas' },
    blurb: { en: 'A new story: a lake picnic, a quiet swimmer in trouble, and a rescue ring.', es: 'Un cuento nuevo: un pícnic en el lago, alguien en peligro que no hace ruido y un aro salvavidas.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
