/* ==========================================================================
   Hero Stories: "Lean Forward, Pinch" — an ORIGINAL picture book for the
   First Aid lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   In class, Jamie's nose starts to bleed. Alex stays calm, hands Jamie
   tissues without touching the blood, and tells Ms. Bell. Ms. Bell puts on
   gloves: sit up, lean forward a little, pinch the soft part of the nose,
   breathe through your mouth, for ten minutes. Jamie: "My grandpa says to
   tip your head back." Ms. Bell: leaning back can make blood run down
   your throat; lean forward. Alex keeps Jamie company. It stops; everyone
   washes hands. Ms. Bell: nosebleeds are common; get a grown-up if one
   won't stop or comes after a hard hit. At recess, Theo falls from the
   monkey bars and doesn't get up; Alex tells Theo to stay still and runs
   to Ms. Dot instead of trying to lift Theo. At dinner Alex tells Dad
   both lessons.

   Guidance (AAP / HealthyChildren.org nosebleeds; American Red Cross):
   lean forward (not back), pinch the soft part of the nose ~10 minutes,
   breathe through the mouth; don't touch other people's blood — gloves /
   tissues, wash hands; get help if bleeding lasts 20+ minutes or after a
   hard hit; don't move someone who may be badly hurt — get an adult.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/firstaid-safety--lean-forward-pinch/, painted from the Hero
   Movie world by videos/books/aid-nose.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Jamie (a deer in a teal hoodie) sits leaning forward, pinching the soft part of the nose. Alex (lavender-white bunny, yellow hoodie) sits beside Jamie and smiles kindly.',
      alt: { en: 'Jamie leans forward and pinches. Alex helps.', es: 'Jamie se inclina hacia adelante y aprieta. Alex ayuda.' } },
    reading: { file: '01-reading.webp',
      shows: 'In the classroom, Alex and Jamie stand together, reading a book and smiling.',
      alt: { en: 'Alex and Jamie read together.', es: 'Alex y Jamie leen juntos.' } },
    nose: { file: '02-nose.webp',
      shows: 'Jamie holds a hand under the nose with a scared face. A small red drop is under Jamie’s nose. Alex looks surprised.',
      alt: { en: 'Jamie’s nose starts to bleed.', es: 'A Jamie le empieza a sangrar la nariz.' } },
    tissues: { file: '03-tissues.webp',
      shows: 'Alex holds out a box of tissues to Jamie. Jamie takes one.',
      alt: { en: 'Alex hands Jamie tissues.', es: 'Alex le da pañuelos a Jamie.' } },
    tell: { file: '04-tell.webp',
      shows: 'Alex hurries to Ms. Bell (an elephant teacher in an orange cardigan) and points back toward Jamie.',
      alt: { en: 'Alex tells Ms. Bell.', es: 'Alex le avisa a la maestra Bell.' } },
    lean: { file: '05-lean.webp',
      shows: 'Ms. Bell, wearing blue gloves, shows Jamie how to lean forward. Jamie leans forward and pinches the nose.',
      alt: { en: 'Lean forward. Pinch the soft part.', es: 'Inclínate hacia adelante. Aprieta la parte blanda.' } },
    back: { file: '06-back.webp',
      shows: 'Jamie talks with a question on the face. Ms. Bell shakes a hand “no” kindly and explains.',
      alt: { en: 'Not back. Forward.', es: 'Hacia atrás no. Hacia adelante.' } },
    wait: { file: '07-wait.webp',
      shows: 'Jamie sits pinching the nose. Alex sits beside Jamie and points at the clock on the wall, smiling.',
      alt: { en: 'Ten minutes. Alex keeps Jamie company.', es: 'Diez minutos. Alex acompaña a Jamie.' } },
    wash: { file: '08-wash.webp',
      shows: 'Jamie smiles again. Alex and Jamie rub their hands together, with soap bubbles around them.',
      alt: { en: 'It stopped! Everyone washes hands.', es: '¡Ya paró! Todos se lavan las manos.' } },
    fall: { file: '09-fall.webp',
      shows: 'On the playground, Theo (a fox in a blue striped shirt) lies on the ground under the monkey bars, looking hurt. Alex stands nearby, surprised.',
      alt: { en: 'Theo falls and does not get up.', es: 'Theo se cae y no se levanta.' } },
    run: { file: '10-run.webp',
      shows: 'Alex runs toward Ms. Dot, the recess helper (a yellow duck in a bright green vest with a whistle).',
      alt: { en: 'Alex runs to get Ms. Dot.', es: 'Alex corre a buscar a la señora Dot.' } },
    help: { file: '11-help.webp',
      shows: 'Ms. Dot stands close to Theo and talks gently, one hand out. Alex stands back and watches.',
      alt: { en: 'Ms. Dot helps Theo.', es: 'La señora Dot ayuda a Theo.' } },
    dinner: { file: '12-dinner.webp',
      shows: 'At home in the kitchen, Alex talks to Dad (tall bunny in a straw hat and green vest), leaning forward and pinching the nose to show how. Dad smiles.',
      alt: { en: 'Alex shows Dad what to do.', es: 'Alex le muestra a papá qué hacer.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'reading', pic: 'reading',
        en: ['It was reading time in Ms. Bell’s class.', 'Alex and Jamie were reading a book about sharks.'],
        es: ['Era la hora de lectura en la clase de la maestra Bell.', 'Alex y Jamie leían un libro sobre tiburones.'] },
      { id: 'nose', pic: 'nose',
        en: ['Suddenly, Jamie’s nose started to bleed.', '“My nose!” said Jamie. Jamie was scared.', 'Alex took a deep breath and stayed calm.'],
        es: ['De repente, a Jamie le empezó a sangrar la nariz.', '“¡Mi nariz!”, dijo Jamie. Jamie tenía miedo.', 'Alex respiró hondo y mantuvo la calma.'] },
      { id: 'tissues', pic: 'tissues',
        en: ['Alex grabbed the tissue box.', '“Here. Hold a tissue on your nose,” said Alex.', 'Alex did not touch the blood.'],
        es: ['Alex agarró la caja de pañuelos.', '“Toma. Ponte un pañuelo en la nariz”, dijo Alex.', 'Alex no tocó la sangre.'] },
      { id: 'tell', pic: 'tell',
        en: ['Then Alex went straight to Ms. Bell.', '“Jamie has a nosebleed!”'],
        es: ['Luego Alex fue directo con la maestra Bell.', '“¡A Jamie le sangra la nariz!”'] },
      { id: 'lean', pic: 'lean',
        en: ['Ms. Bell put on gloves.', '“Sit up and lean forward a little,” she said. “Pinch the soft part of your nose, and breathe through your mouth.”'],
        es: ['La maestra Bell se puso guantes.', '“Siéntate derecho e inclínate un poco hacia adelante”, dijo. “Aprieta la parte blanda de la nariz, y respira por la boca”.'] },
      { id: 'back', pic: 'back',
        en: ['“My grandpa says to tip your head back,” said Jamie.', '“Lots of people think that,” said Ms. Bell. “But leaning back can make the blood run down your throat.', 'Lean forward instead.”'],
        es: ['“Mi abuelo dice que hay que echar la cabeza hacia atrás”, dijo Jamie.', '“Mucha gente piensa eso”, dijo la maestra Bell. “Pero echarte hacia atrás puede hacer que la sangre te baje por la garganta.', 'Mejor inclínate hacia adelante”.'] },
      { id: 'wait', pic: 'wait',
        en: ['“Keep pinching for ten minutes,” said Ms. Bell.', 'Alex sat with Jamie and watched the clock.', 'They talked about sharks to pass the time.'],
        es: ['“Sigue apretando por diez minutos”, dijo la maestra Bell.', 'Alex se sentó con Jamie y miró el reloj.', 'Hablaron de tiburones mientras pasaba el tiempo.'] },
      { id: 'wash', pic: 'wash',
        en: ['After ten minutes, the bleeding stopped.', 'Everyone washed their hands with soap and water.', '“Nosebleeds happen a lot,” said Ms. Bell. “Get a grown-up if one won’t stop, or if it happens after a hard hit.”'],
        es: ['Después de diez minutos, dejó de sangrar.', 'Todos se lavaron las manos con agua y jabón.', '“Sangrar por la nariz pasa mucho”, dijo la maestra Bell. “Busca a un adulto si no para, o si pasa después de un golpe fuerte”.'] },
      { id: 'fall', pic: 'fall',
        en: ['At recess, Theo fell from the monkey bars.', 'Theo lay on the ground and did not get up.', '“My arm hurts,” said Theo.'],
        es: ['En el recreo, Theo se cayó de las barras.', 'Theo se quedó en el suelo y no se levantó.', '“Me duele el brazo”, dijo Theo.'] },
      { id: 'run', pic: 'run',
        en: ['Alex wanted to help Theo get up.', 'But Alex remembered: if someone might be badly hurt, don’t move them. Get a grown-up.', '“Stay still, Theo. I’ll get Ms. Dot!” Alex ran to the recess helper.'],
        es: ['Alex quería ayudar a Theo a levantarse.', 'Pero Alex recordó: si alguien podría estar muy lastimado, no lo muevas. Busca a un adulto.', '“Quédate quieto, Theo. ¡Voy por la señora Dot!”. Alex corrió hacia la señora que cuidaba el recreo.'] },
      { id: 'help', pic: 'help',
        en: ['Ms. Dot came right away and knelt next to Theo.', 'She told Theo to stay still and called the school nurse on her radio.', '“Thank you for getting me fast, Alex,” said Ms. Dot.'],
        es: ['La señora Dot vino enseguida y se arrodilló junto a Theo.', 'Le dijo a Theo que se quedara quieto y llamó a la enfermera de la escuela por radio.', '“Gracias por avisarme tan rápido, Alex”, dijo la señora Dot.'] },
      { id: 'dinner', pic: 'dinner',
        en: ['At dinner, Alex told Dad about the day.', '“For a nosebleed: lean forward and pinch,” said Alex, showing how.', '“And if someone might be badly hurt, don’t move them. Get a grown-up.”'],
        es: ['En la cena, Alex le contó a papá cómo le fue.', '“Si sangra la nariz: inclínate hacia adelante y aprieta”, dijo Alex, mostrándole cómo.', '“Y si alguien podría estar muy lastimado, no lo muevas. Busca a un adulto”.'] },
    ],
    questions: [
      { kind: 'recall', after: 'tissues', look: 'tissues',
        q: { en: 'What did Alex give Jamie?', es: '¿Qué le dio Alex a Jamie?' },
        choices: [
          { ok: true, icon: '🧻', en: 'Tissues', es: 'Pañuelos' },
          { icon: '🍎', en: 'An apple', es: 'Una manzana' },
          { icon: '✏️', en: 'A pencil', es: 'Un lápiz' },
        ],
        hint: { en: 'Good try! Look at page {page:tissues}.', es: '¡Buen intento! Mira la página {page:tissues}.' },
        why: { en: 'Yes! And Alex did not touch the blood.', es: '¡Sí! Y Alex no tocó la sangre.' } },
      { kind: 'sequence', after: 'lean', look: 'lean',
        q: { en: 'What did Ms. Bell tell Jamie to do?', es: '¿Qué le dijo la maestra Bell a Jamie que hiciera?' },
        choices: [
          { icon: '🏃', en: 'Run to the bathroom', es: 'Correr al baño' },
          { ok: true, icon: '🤏', en: 'Lean forward and pinch the soft part of the nose', es: 'Inclinarse hacia adelante y apretar la parte blanda de la nariz' },
          { icon: '🙃', en: 'Lie down flat', es: 'Acostarse boca arriba' },
        ],
        hint: { en: 'Good try! Look at page {page:lean}.', es: '¡Buen intento! Mira la página {page:lean}.' },
        why: { en: 'Yes! Lean forward, pinch, and breathe through your mouth.', es: '¡Sí! Inclínate, aprieta y respira por la boca.' } },
      { kind: 'cause', after: 'back', look: 'back',
        q: { en: 'Why shouldn’t you tip your head back for a nosebleed?', es: '¿Por qué no debes echar la cabeza hacia atrás si te sangra la nariz?' },
        choices: [
          { icon: '😵', en: 'It makes you dizzy right away', es: 'Te mareas enseguida' },
          { icon: '👀', en: 'You can’t see the clock', es: 'No puedes ver el reloj' },
          { ok: true, icon: '🔽', en: 'Blood can run down your throat', es: 'La sangre te puede bajar por la garganta' },
        ],
        hint: { en: 'Good try! Look at what Ms. Bell said on page {page:back}.', es: '¡Buen intento! Mira lo que dijo la maestra Bell en la página {page:back}.' },
        why: { en: 'Yes! So lean forward instead.', es: '¡Sí! Por eso, mejor inclínate hacia adelante.' } },
      { kind: 'infer', after: 'wash', look: 'tissues',
        q: { en: 'Why did Alex use tissues and not touch the blood?', es: '¿Por qué Alex usó pañuelos y no tocó la sangre?' },
        choices: [
          { ok: true, icon: '🧤', en: 'It is safer not to touch another person’s blood', es: 'Es más seguro no tocar la sangre de otra persona' },
          { icon: '🦈', en: 'Alex was busy reading about sharks', es: 'Alex estaba ocupado leyendo sobre tiburones' },
          { icon: '😝', en: 'Alex did not like Jamie', es: 'A Alex no le caía bien Jamie' },
        ],
        hint: { en: 'Good try! Look at pages {page:tissues} and {page:wash}.', es: '¡Buen intento! Mira las páginas {page:tissues} y {page:wash}.' },
        why: { en: 'Yes! That’s also why Ms. Bell wore gloves and everyone washed their hands.', es: '¡Sí! Por eso la maestra Bell usó guantes y todos se lavaron las manos.' } },
      { kind: 'predict', after: 'fall', reveal: 'run',
        q: { en: 'Theo fell and did not get up. What do you think Alex will do?', es: 'Theo se cayó y no se levantó. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '💪', en: 'Pull Theo up fast', es: 'Levantar a Theo rápido' },
          { clue: true, icon: '🏃', en: 'Tell Theo to stay still and get a grown-up', es: 'Decirle a Theo que se quede quieto y buscar a un adulto' },
          { icon: '⚽', en: 'Keep playing', es: 'Seguir jugando' },
        ],
        clueWhy: { en: 'Good thinking! Don’t move someone who might be badly hurt.', es: '¡Bien pensado! No muevas a alguien que podría estar muy lastimado.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
    ],
    recap: [
      { kind: 'feeling', look: 'nose',
        q: { en: 'How did Jamie feel when the nosebleed started?', es: '¿Qué sintió Jamie cuando le empezó a sangrar la nariz?' },
        choices: [
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
          { ok: true, icon: '😨', en: 'Scared', es: 'Miedo' },
          { icon: '🤩', en: 'Excited', es: 'Emoción' },
        ],
        hint: { en: 'Good try! Look at page {page:nose}.', es: '¡Buen intento! Mira la página {page:nose}.' },
        why: { en: 'Yes! Alex stayed calm, and that helped Jamie.', es: '¡Sí! Alex mantuvo la calma, y eso ayudó a Jamie.' } },
      { kind: 'theme', look: 'dinner',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🤏', en: 'Stay calm, know simple first aid, and get a grown-up', es: 'Mantén la calma, conoce primeros auxilios sencillos y busca a un adulto' },
          { icon: '🙈', en: 'Look away when someone is hurt', es: 'No mires cuando alguien se lastima' },
          { icon: '🦈', en: 'Sharks are the best animals', es: 'Los tiburones son los mejores animales' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! Lean forward and pinch, and get a grown-up.', es: '¡Sí! Inclínate y aprieta, y busca a un adulto.' } },
    ],
    learned: {
      en: ['For a nosebleed: sit up, lean forward, and pinch the soft part of your nose for 10 minutes. Breathe through your mouth.', 'Don’t tip your head back.', 'Don’t touch another person’s blood. Use tissues, and wash your hands.', 'Get a grown-up if a nosebleed won’t stop, or comes after a hard hit.', 'If someone might be badly hurt, don’t move them. Tell them to stay still and get a grown-up.'],
      es: ['Si te sangra la nariz: siéntate derecho, inclínate hacia adelante y aprieta la parte blanda de la nariz por 10 minutos. Respira por la boca.', 'No eches la cabeza hacia atrás.', 'No toques la sangre de otra persona. Usa pañuelos, y lávate las manos.', 'Busca a un adulto si la nariz no deja de sangrar, o si pasa después de un golpe fuerte.', 'Si alguien podría estar muy lastimado, no lo muevas. Dile que se quede quieto y busca a un adulto.'],
    },
  };

  BOOK_STORIES['firstaid-safety--lean-forward-pinch'] = {
    topic: 'firstaid-safety',
    title: { en: 'Lean Forward, Pinch', es: 'Inclínate y aprieta' },
    blurb: { en: 'A new story: Jamie gets a nosebleed in class, and Alex knows how to help.', es: 'Un cuento nuevo: a Jamie le sangra la nariz en clase, y Alex sabe cómo ayudar.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
