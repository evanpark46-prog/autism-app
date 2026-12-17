/* ==========================================================================
   Hero Stories: "Be the One Who Calls" — an ORIGINAL picture book for the
   Calling for Help in an Emergency lesson (not the Hero Movie or lesson
   story). The 4th–5th grade story (band 2) of the lesson's three original
   stories.

   Walking home, Alex and Jamie see Nico, an older kid with no helmet, crash
   his bike. He stays down, his arm looks hurt and his head is bleeding.
   Rex starts filming; adults stand and stare. Alex realizes that when
   everyone is watching, everyone thinks someone else will call, so Alex
   calls 911 and gives the location from the street sign (Oak Street and
   Third Avenue, by the red mailbox). Alex answers the dispatcher's
   questions; the dispatcher says not to move Nico and to press a clean
   cloth on the cut, which Jamie does. Alex points to one specific adult, a
   delivery worker, and asks him to wave the ambulance in. Alex asks Rex to
   stop filming and help instead. The ambulance comes; Alex hangs up only
   when the dispatcher says so. A week later Nico, with a cast and a new
   helmet, says thanks.

   Safety guidance (911.gov / NENA; American Red Cross; research on the
   bystander effect): in a crowd, don't assume someone else has called; give
   the exact location (cross streets, landmarks, house numbers); answer
   questions and follow directions; don't move someone who may have a head
   or neck injury; press a clean cloth on bleeding; give one specific person
   a specific job; stay on the line until told to hang up; respect privacy
   (don't film or post someone who is hurt); wear a helmet.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/emergency-safety--be-the-one-who-calls/, painted from the Hero
   Movie world by videos/books/emergency-crash.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On a neighborhood sidewalk, Alex (lavender-white bunny, yellow hoodie) talks on a phone, calm and focused, next to a green street sign that says OAK ST and 3RD AVE. Jamie (a deer) stands nearby.',
      alt: { en: 'Alex calls for help by the street sign. Jamie is nearby.', es: 'Alex pide ayuda por teléfono junto al letrero de la calle, cerca de Jamie.' } },
    ride: { file: '01-ride.webp',
      shows: 'Alex and Jamie walk on the sidewalk. Nico (an older meerkat kid in a navy hoodie, no helmet) zooms past on a blue bike.',
      alt: { en: 'Nico zooms by on his bike with no helmet.', es: 'Nico pasa rápido en su bici, sin casco.' } },
    crash: { file: '02-crash.webp',
      shows: 'Nico lies on the sidewalk with his eyes closed after a crash. His bike lies tipped nearby. Alex looks shocked.',
      alt: { en: 'Nico crashed. He is lying on the sidewalk.', es: 'Nico se cayó. Está tirado en la banqueta.' } },
    film: { file: '03-film.webp',
      shows: 'Rex (a raccoon kid) laughs and holds up a phone that says REC, filming Nico on the ground. Two grown-ups stand by the fence and stare.',
      alt: { en: 'Rex films Nico. Grown-ups stare.', es: 'Rex graba a Nico. Unos adultos se quedan mirando.' } },
    freeze: { file: '04-freeze.webp',
      shows: 'Close-up: Alex, hand on chin, thinks hard with a serious face.',
      alt: { en: 'Alex thinks: someone has to call.', es: 'Alex piensa: alguien tiene que llamar.' } },
    call: { file: '05-call.webp',
      shows: 'Alex talks on the phone and looks up at the green street sign. Big letters float: “Oak St & 3rd Ave.”',
      alt: { en: 'Alex reads the street sign to the dispatcher.', es: 'Alex le lee el letrero de la calle a la operadora.' } },
    questions: { file: '06-questions.webp',
      shows: 'Alex stands near Nico on the sidewalk with the phone to the ear, describing what happened. Nico is awake now.',
      alt: { en: 'Alex answers the dispatcher’s questions.', es: 'Alex contesta las preguntas de la operadora.' } },
    still: { file: '07-still.webp',
      shows: 'Jamie kneels by Nico’s head and gently holds a clean white cloth on his cut. Nico lies still.',
      alt: { en: 'Jamie presses a clean cloth on the cut. Nico stays still.', es: 'Jamie pone un trapo limpio sobre la herida. Nico no se mueve.' } },
    point: { file: '08-point.webp',
      shows: 'Alex points straight at a delivery worker (a squirrel in a green cap) while holding the phone. The worker looks up.',
      alt: { en: 'Alex points at the delivery worker and asks for help.', es: 'Alex señala al repartidor y le pide ayuda.' } },
    rex: { file: '09-rex.webp',
      shows: 'Rex lowers his phone and looks sorry. Alex talks to him with an open hand.',
      alt: { en: 'Alex asks Rex to stop filming.', es: 'Alex le pide a Rex que deje de grabar.' } },
    ambulance: { file: '10-ambulance.webp',
      shows: 'An ambulance stops on the street. A firefighter-paramedic (a lion in a red helmet) kneels by Nico. Alex watches from the sidewalk.',
      alt: { en: 'The ambulance comes. A paramedic helps Nico.', es: 'Llega la ambulancia. Un paramédico ayuda a Nico.' } },
    after: { file: '11-after.webp',
      shows: 'A week later on the sidewalk, Nico smiles with a white cast on one arm and a red helmet in his hand. Alex and Jamie smile back.',
      alt: { en: 'Nico has a cast and a new helmet. He thanks Alex.', es: 'Nico tiene un yeso y un casco nuevo. Le da las gracias a Alex.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'ride', pic: 'ride',
        en: ['Alex and Jamie were walking home on Oak Street.', 'Nico, an older kid from their school, zoomed past on his bike. No helmet.', '“Whoa, he’s fast,” said Jamie.'],
        es: ['Alex y Jamie caminaban a casa por la calle Oak.', 'Nico, un chico mayor de su escuela, pasó volando en su bici. Sin casco.', '“¡Uy, qué rápido va!”, dijo Jamie.'] },
      { id: 'crash', pic: 'crash',
        en: ['His front wheel hit a crack. CRASH!', 'Nico flew off and landed hard on the sidewalk.', 'He didn’t get up. His arm looked hurt, and his head was bleeding.'],
        es: ['Su llanta de adelante pegó en una grieta. ¡PUM!', 'Nico salió volando y cayó fuerte en la banqueta.', 'No se levantó. Su brazo se veía lastimado y le sangraba la cabeza.'] },
      { id: 'film', pic: 'film',
        en: ['Rex, a boy from their class, pulled out his phone. “No way! I’m posting this!”', 'Two grown-ups stopped by the fence and stared.', 'Nobody did anything.'],
        es: ['Rex, un niño de su clase, sacó su teléfono. “¡No puede ser! ¡Voy a subir esto!”', 'Dos adultos se detuvieron junto a la cerca y se quedaron mirando.', 'Nadie hizo nada.'] },
      { id: 'freeze', pic: 'freeze',
        en: ['Alex remembered something from health class.', 'When lots of people are watching, everyone thinks someone else will call. Sometimes nobody does.', '“Not this time,” Alex thought.'],
        es: ['Alex recordó algo de la clase de salud.', 'Cuando mucha gente está mirando, todos piensan que otra persona va a llamar. A veces nadie llama.', '“Esta vez no”, pensó Alex.'] },
      { id: 'call', pic: 'call',
        en: ['Alex called 911.', '“911. What is the location of your emergency?”', 'Alex read the street sign. “Oak Street and Third Avenue, in front of the red mailbox.”'],
        es: ['Alex llamó al 911.', '“911. ¿Dónde es la emergencia?”', 'Alex leyó el letrero. “En la calle Oak y la Tercera Avenida, enfrente del buzón rojo.”'] },
      { id: 'questions', pic: 'questions',
        en: ['“Tell me what happened. Is he awake? Is he breathing?”', '“A kid crashed his bike. He’s awake and breathing,” said Alex.', '“His head is bleeding and his arm looks hurt.”'],
        es: ['“Dime qué pasó. ¿Está despierto? ¿Respira?”', '“Un chico se cayó de la bici. Está despierto y respira”, dijo Alex.', '“Le sangra la cabeza y su brazo se ve lastimado.”'] },
      { id: 'still', pic: 'still',
        en: ['“Don’t move him,” said the dispatcher. “He could have a neck injury. Tell him to stay still.”', '“Press something clean on the cut, gently.”', 'Jamie found a clean T-shirt in a gym bag and pressed it on the cut. “Stay still, Nico. Help is coming.”'],
        es: ['“No lo muevan”, dijo la operadora. “Podría tener una lesión en el cuello. Díganle que no se mueva.”', '“Pongan algo limpio sobre la herida, con cuidado.”', 'Jamie sacó una camiseta limpia de su mochila de deportes y la puso sobre la herida. “No te muevas, Nico. Ya viene la ayuda.”'] },
      { id: 'point', pic: 'point',
        en: ['Alex didn’t just shout “Somebody help!”', 'Alex pointed at one person. “You, in the green cap! Please go to the corner and wave the ambulance down.”', 'The delivery worker nodded and ran.'],
        es: ['Alex no gritó solo “¡Que alguien ayude!”', 'Alex señaló a una persona. “¡Usted, el de la gorra verde! Por favor vaya a la esquina y hágale señas a la ambulancia.”', 'El repartidor asintió y corrió.'] },
      { id: 'rex', pic: 'rex',
        en: ['Rex was still filming.', '“Rex, that video could really hurt Nico,” said Alex. “Can you help keep people back instead?”', 'Rex lowered the phone and deleted the video. “Yeah. Sorry.”'],
        es: ['Rex seguía grabando.', '“Rex, ese video le podría hacer mucho daño a Nico”, dijo Alex. “¿Mejor ayudas a que la gente no se acerque?”', 'Rex bajó el teléfono y borró el video. “Sí. Perdón.”'] },
      { id: 'ambulance', pic: 'ambulance',
        en: ['Sirens! The ambulance pulled up right where the worker was waving.', 'Paramedics put a collar on Nico’s neck and lifted him carefully.', '“They’re with him now. You can hang up,” said the dispatcher. Then Alex hung up.'],
        es: ['¡Sirenas! La ambulancia se detuvo justo donde el repartidor hacía señas.', 'Los paramédicos le pusieron un collarín a Nico y lo levantaron con cuidado.', '“Ya están con él. Puedes colgar”, dijo la operadora. Entonces Alex colgó.'] },
      { id: 'after', pic: 'after',
        en: ['A week later, Nico came by with a cast on his arm and a brand-new helmet.', '“Thanks for calling,” he said. “The doctor said keeping me still was smart.”', '“Somebody has to be the one who calls,” said Alex.'],
        es: ['Una semana después, Nico pasó con un yeso en el brazo y un casco nuevecito.', '“Gracias por llamar”, dijo. “El médico dijo que fue buena idea no moverme.”', '“Alguien tiene que ser quien llama”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'infer', after: 'film', look: 'film',
        q: { en: 'Why do you think nobody helped at first?', es: '¿Por qué crees que nadie ayudó al principio?' },
        choices: [
          { ok: true, icon: '👀', en: 'Everyone thought someone else would do it', es: 'Todos pensaban que otra persona lo haría' },
          { icon: '😴', en: 'Everyone was too tired', es: 'Todos estaban muy cansados' },
          { icon: '🎬', en: 'It was a movie', es: 'Era una película' },
        ],
        hint: { en: 'Good try! Look at what Alex remembered on page {page:freeze}.', es: '¡Buen intento! Mira lo que recordó Alex en la página {page:freeze}.' },
        why: { en: 'Yes! In a crowd, people often wait for someone else. Be the one who acts.', es: '¡Sí! En un grupo, la gente muchas veces espera a que otro actúe. Sé tú quien actúa.' } },
      { kind: 'recall', after: 'call', look: 'call',
        q: { en: 'How did Alex tell the dispatcher where they were?', es: '¿Cómo le dijo Alex a la operadora dónde estaban?' },
        choices: [
          { ok: true, icon: '🪧', en: 'Read the street sign and named a landmark', es: 'Leyó el letrero de la calle y nombró algo cercano' },
          { icon: '🤷', en: 'Said “somewhere near school”', es: 'Dijo “por ahí cerca de la escuela”' },
          { icon: '📸', en: 'Sent a selfie', es: 'Mandó una selfi' },
        ],
        hint: { en: 'Good try! Look at page {page:call}.', es: '¡Buen intento! Mira la página {page:call}.' },
        why: { en: 'Yes! Cross streets and landmarks help the ambulance find you fast.', es: '¡Sí! Las calles que se cruzan y los lugares cercanos ayudan a que la ambulancia llegue rápido.' } },
      { kind: 'cause', after: 'still', look: 'still',
        q: { en: 'Why did the dispatcher say not to move Nico?', es: '¿Por qué la operadora dijo que no movieran a Nico?' },
        choices: [
          { ok: true, icon: '🦴', en: 'He could have a neck injury', es: 'Podría tener una lesión en el cuello' },
          { icon: '🧹', en: 'The sidewalk was clean', es: 'La banqueta estaba limpia' },
          { icon: '🚲', en: 'To keep the bike safe', es: 'Para cuidar la bici' },
        ],
        hint: { en: 'Good try! Look at what the dispatcher said.', es: '¡Buen intento! Mira lo que dijo la operadora.' },
        why: { en: 'Yes! Moving someone with a neck injury can make it worse.', es: '¡Sí! Mover a alguien con una lesión en el cuello puede empeorarla.' } },
      { kind: 'infer', after: 'point', look: 'point',
        q: { en: 'Why did Alex point at one person instead of yelling “Somebody help”?', es: '¿Por qué Alex señaló a una persona en vez de gritar “Que alguien ayude”?' },
        choices: [
          { ok: true, icon: '👉', en: 'A specific job for a specific person gets done', es: 'Si le das un trabajo a una persona, lo hace' },
          { icon: '🙊', en: 'Yelling is against the rules', es: 'Gritar está prohibido' },
          { icon: '🧢', en: 'Alex liked the green cap', es: 'A Alex le gustó la gorra verde' },
        ],
        hint: { en: 'Good try! Think about what happened when nobody had a job.', es: '¡Buen intento! Piensa en lo que pasó cuando nadie tenía un trabajo.' },
        why: { en: 'Yes! When you name one person and one job, they know it’s up to them.', es: '¡Sí! Cuando nombras a una persona y un trabajo, sabe que le toca.' } },
      { kind: 'feeling', after: 'rex', look: 'rex',
        q: { en: 'How did Rex probably feel after Alex talked to him?', es: '¿Cómo se sintió Rex, seguramente, después de que Alex habló con él?' },
        choices: [
          { ok: true, icon: '😔', en: 'Sorry', es: 'Arrepentido' },
          { icon: '😂', en: 'Proud of his video', es: 'Orgulloso de su video' },
          { icon: '😡', en: 'Furious', es: 'Furioso' },
        ],
        hint: { en: 'Good try! Look at what Rex said and did.', es: '¡Buen intento! Mira lo que Rex dijo e hizo.' },
        why: { en: 'Yes! Rex said sorry, deleted the video, and helped.', es: '¡Sí! Rex pidió perdón, borró el video y ayudó.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '🗑️', en: 'He deleted the video and said “Sorry”', es: 'Borró el video y dijo “Perdón”' },
            { icon: '📤', en: 'He posted it right away', es: 'Lo subió enseguida' },
            { icon: '🏃', en: 'He ran home', es: 'Se fue corriendo a su casa' },
          ],
          hint: { en: 'Look at page {page:rex}.', es: 'Mira la página {page:rex}.' },
          why: { en: 'Yes! Deleting it and saying sorry shows he understood.', es: '¡Sí! Borrarlo y pedir perdón muestra que entendió.' } } },
    ],
    recap: [
      { kind: 'sequence', look: 'ambulance',
        q: { en: 'When did Alex hang up the phone?', es: '¿Cuándo colgó Alex el teléfono?' },
        choices: [
          { ok: true, icon: '📞', en: 'When the dispatcher said it was okay', es: 'Cuando la operadora dijo que podía' },
          { icon: '⏱️', en: 'Right after giving the address', es: 'Justo después de dar la dirección' },
          { icon: '🔊', en: 'When the siren got loud', es: 'Cuando la sirena sonó fuerte' },
        ],
        hint: { en: 'Good try! Look at page {page:ambulance}.', es: '¡Buen intento! Mira la página {page:ambulance}.' },
        why: { en: 'Yes! Stay on the line until the dispatcher says you can hang up.', es: '¡Sí! Sigue en la línea hasta que la operadora diga que puedes colgar.' } },
      { kind: 'theme', look: 'after',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🦸', en: 'Don’t wait for someone else: be the one who calls', es: 'No esperes a otra persona: sé quien llama' },
          { icon: '📱', en: 'Film everything you see', es: 'Graba todo lo que veas' },
          { icon: '🚲', en: 'Never ride a bike', es: 'Nunca andes en bici' },
        ],
        hint: { en: 'Good try! Look at what Alex said at the end.', es: '¡Buen intento! Mira lo que dijo Alex al final.' },
        why: { en: 'Yes! Anyone can be the one who calls, and it can make all the difference.', es: '¡Sí! Cualquiera puede ser quien llama, y eso puede cambiarlo todo.' } },
    ],
    learned: {
      en: ['In a crowd, don’t assume someone else called. Be the one who calls 911.', 'Give the exact location: cross streets, a house number or a landmark.', 'Answer the dispatcher’s questions and do what they say.', 'Don’t move someone who may have hurt their head or neck.', 'Press a clean cloth on bleeding.', 'Give one person one job: “You, in the green cap, please…”', 'Don’t film or post someone who is hurt. Help instead.', 'Stay on the line until the dispatcher says you can hang up. And wear a helmet!'],
      es: ['En un grupo, no supongas que alguien más llamó. Sé quien llama al 911.', 'Da el lugar exacto: las calles que se cruzan, el número de casa o algo cercano.', 'Contesta las preguntas de la operadora y haz lo que te diga.', 'No muevas a alguien que pudo lastimarse la cabeza o el cuello.', 'Pon un trapo limpio sobre la herida que sangra.', 'Dale a una persona un trabajo: “Usted, el de la gorra verde, por favor…”', 'No grabes ni subas videos de alguien que está lastimado. Mejor ayuda.', 'Sigue en la línea hasta que la operadora diga que puedes colgar. ¡Y usa casco!'],
    },
  };

  BOOK_STORIES['emergency-safety--be-the-one-who-calls'] = {
    topic: 'emergency-safety',
    title: { en: 'Be the One Who Calls', es: 'Sé quien llama' },
    blurb: { en: 'A new story: a bike crash, a crowd that just watches, and one kid who calls.', es: 'Un cuento nuevo: un choque de bici, gente que solo mira y alguien que llama.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
