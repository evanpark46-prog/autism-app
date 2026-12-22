/* ==========================================================================
   Hero Stories: "The Dentist Plan" — an ORIGINAL picture book for the Going
   to the Doctor or Dentist lesson (not the Hero Movie or lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   Alex remembers that the dentist's bright light and buzzing sound were hard
   last time, so Alex and Mom make a plan card: headphones for the noisy
   waiting room, sunglasses for the bright light, and a raised hand for "I
   need to stop." Dr. Mo uses "tell, show, do," gives Alex sunglasses, and
   practices the stop signal first. When the polisher buzzes too loud, Alex
   raises a hand and Dr. Mo stops right away. Alex takes slow breaths and
   chooses to try again. Alex rinses, gets a new toothbrush, and tells Mom
   the plan worked.

   Guidance (American Academy of Pediatric Dentistry, behavior guidance:
   "tell-show-do" and an agreed stop signal; sensory-adapted dental care for
   neurodivergent children: sunglasses for the overhead light, headphones
   for noise, previewing each step): make a plan before the visit; the
   dentist explains, shows, then does; a raised hand means stop.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/medical-safety--the-dentist-plan/, painted from the Hero Movie
   world by videos/books/med-dentist.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In a dentist’s office, Alex (lavender-white bunny, yellow hoodie) leans back in a green dentist chair, wearing red headphones and dark sunglasses, and grins. Dr. Mo (a monkey in a white coat) holds a tiny mirror on a stick. Mom (bunny in a green dress) smiles.',
      alt: { en: 'Alex at the dentist with Dr. Mo and Mom.', es: 'Alex en el dentista con el doctor Mo y mamá.' } },
    worry: { file: '01-worry.webp',
      shows: 'In the living room, Alex stands with ears down and looks worried. Mom talks with an open hand.',
      alt: { en: 'Alex feels worried about the dentist.', es: 'Alex se preocupa por la visita al dentista.' } },
    plan: { file: '02-plan.webp',
      shows: 'Mom holds a small card with three pictures: headphones, sunglasses and a raised hand. Alex points at the card and smiles.',
      alt: { en: 'Mom and Alex make a plan card.', es: 'Mamá y Alex hacen una tarjeta con un plan.' } },
    waiting: { file: '03-waiting.webp',
      shows: 'In the waiting room, Alex sits on a chair wearing red headphones and looks calm. Mom sits on the next chair and smiles.',
      alt: { en: 'Alex wears headphones in the waiting room.', es: 'Alex usa audífonos en la sala de espera.' } },
    hello: { file: '04-hello.webp',
      shows: 'Alex sits up in the green dentist chair. Dr. Mo talks with an open hand. Mom stands nearby and smiles. A tooth poster is on the wall.',
      alt: { en: 'Dr. Mo says hello.', es: 'El doctor Mo saluda.' } },
    light: { file: '05-light.webp',
      shows: 'The chair is tipped back. A bright lamp shines down on Alex, who squints up at it and looks worried. Dr. Mo holds out a pair of dark sunglasses.',
      alt: { en: 'Dr. Mo offers sunglasses for the bright light.', es: 'El doctor Mo le ofrece lentes de sol para la luz fuerte.' } },
    signal: { file: '06-signal.webp',
      shows: 'Alex leans back in the chair wearing sunglasses and raises one hand. Dr. Mo laughs and holds out an open hand.',
      alt: { en: 'Alex practices the stop signal.', es: 'Alex practica la señal para parar.' } },
    mirror: { file: '07-mirror.webp',
      shows: 'Alex leans back with mouth open, wearing sunglasses. Dr. Mo holds a tiny round mirror on a long stick at Alex’s mouth.',
      alt: { en: 'Dr. Mo looks with a tiny mirror.', es: 'El doctor Mo mira con un espejito.' } },
    buzz: { file: '08-buzz.webp',
      shows: 'Alex leans back with mouth open and looks worried. Dr. Mo holds a white tool with a pink tip at Alex’s mouth. Small lines show a buzzing sound.',
      alt: { en: 'The polisher buzzes.', es: 'El pulidor zumba.' } },
    stop: { file: '09-stop.webp',
      shows: 'Alex raises one hand and looks calm. Dr. Mo has stepped back, holds the buzzing tool away, and holds out an open hand.',
      alt: { en: 'Alex raises a hand, and Dr. Mo stops.', es: 'Alex levanta la mano y el doctor Mo para.' } },
    rinse: { file: '10-rinse.webp',
      shows: 'Alex leans back and smiles. Dr. Mo holds a thin white straw at Alex’s mouth.',
      alt: { en: 'A little straw slurps up the water.', es: 'Un popote chiquito sorbe el agua.' } },
    brush: { file: '11-brush.webp',
      shows: 'Alex sits up in the chair and grins. Dr. Mo laughs and holds up a new blue toothbrush. Mom smiles.',
      alt: { en: 'Dr. Mo gives Alex a new toothbrush.', es: 'El doctor Mo le da a Alex un cepillo de dientes nuevo.' } },
    proud: { file: '12-proud.webp',
      shows: 'In the waiting room, Alex holds the blue toothbrush and laughs. Mom laughs too.',
      alt: { en: 'Alex tells Mom the plan worked.', es: 'Alex le dice a mamá que el plan funcionó.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'worry', pic: 'worry',
        en: ['Alex had a dentist visit on Tuesday.', 'Last time, the light was too bright and the buzzing was too loud. “My eyes and ears did not like it,” said Alex.'],
        es: ['Alex tenía cita con el dentista el martes.', 'La última vez, la luz era demasiado fuerte y el zumbido era demasiado ruidoso. “A mis ojos y a mis orejas no les gustó”, dijo Alex.'] },
      { id: 'plan', pic: 'plan',
        en: ['“Let’s make a plan,” said Mom. They drew three pictures on a card.', 'Headphones for the noisy waiting room. Sunglasses for the bright light. A raised hand that means, “I need to stop.”'],
        es: ['“Hagamos un plan”, dijo mamá. Dibujaron tres cosas en una tarjeta.', 'Audífonos para la sala de espera ruidosa. Lentes de sol para la luz fuerte. Una mano levantada que quiere decir: “Necesito parar.”'] },
      { id: 'waiting', pic: 'waiting',
        en: ['On Tuesday, Alex wore the headphones in the waiting room.', 'Phones rang and a machine buzzed down the hall. With the headphones on, it all sounded soft and far away.'],
        es: ['El martes, Alex usó los audífonos en la sala de espera.', 'Sonaban teléfonos y una máquina zumbaba al fondo del pasillo. Con los audífonos, todo se oía bajito y lejos.'] },
      { id: 'hello', pic: 'hello',
        en: ['“Hi, Alex. I am Dr. Mo,” said the dentist. Mom told Dr. Mo about the plan.', '“Great plan,” said Dr. Mo. “I will tell you what I will do, show you, and then do it. That is called tell, show, do.”'],
        es: ['“Hola, Alex. Soy el doctor Mo”, dijo el dentista. Mamá le contó al doctor Mo sobre el plan.', '“Muy buen plan”, dijo el doctor Mo. “Te voy a decir lo que voy a hacer, te lo voy a enseñar y luego lo voy a hacer. Eso se llama decir, enseñar y hacer.”'] },
      { id: 'light', pic: 'light',
        en: ['The chair tipped back slowly. Click! A bright lamp turned on.', 'Alex squinted. “These are for you,” said Dr. Mo, and held out a pair of sunglasses.'],
        es: ['La silla se inclinó despacio hacia atrás. ¡Clic! Se prendió una lámpara muy brillante.', 'Alex entrecerró los ojos. “Estos son para ti”, dijo el doctor Mo, y le dio unos lentes de sol.'] },
      { id: 'signal', pic: 'signal',
        en: ['“Before we start, let’s practice your stop signal,” said Dr. Mo.', 'Alex raised a hand. Dr. Mo stopped and froze like a statue. Alex laughed. “If you raise your hand, I will stop right away,” said Dr. Mo.'],
        es: ['“Antes de empezar, practiquemos tu señal para parar”, dijo el doctor Mo.', 'Alex levantó la mano. El doctor Mo paró y se quedó quieto como una estatua. Alex se rio. “Si levantas la mano, paro enseguida”, dijo el doctor Mo.'] },
      { id: 'mirror', pic: 'mirror',
        en: ['“This is a tiny mirror. It helps me see all your teeth,” said Dr. Mo, and showed it to Alex.', 'Alex opened wide. Dr. Mo counted: “One, two, three…” all the way to twenty.'],
        es: ['“Este es un espejito. Me ayuda a ver todos tus dientes”, dijo el doctor Mo, y se lo enseñó a Alex.', 'Alex abrió bien la boca. El doctor Mo contó: “Uno, dos, tres…”, hasta veinte.'] },
      { id: 'buzz', pic: 'buzz',
        en: ['“This little brush spins to polish your teeth. It buzzes and tickles,” said Dr. Mo.', 'Bzzzz! The buzz was loud inside Alex’s mouth. Alex’s ears did not like it.'],
        es: ['“Este cepillito da vueltas para pulir tus dientes. Zumba y hace cosquillas”, dijo el doctor Mo.', '¡Bzzzz! El zumbido se oía muy fuerte dentro de la boca de Alex. A las orejas de Alex no les gustó.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex raised a hand. Dr. Mo stopped right away. “Thank you for telling me,” said Dr. Mo.', 'Alex took three slow breaths. “Okay. I can try again,” said Alex. This time, the buzzing was over fast.'],
        es: ['Alex levantó la mano. El doctor Mo paró enseguida. “Gracias por avisarme”, dijo el doctor Mo.', 'Alex respiró despacio tres veces. “Ya. Puedo intentarlo otra vez”, dijo Alex. Esta vez, el zumbido terminó rápido.'] },
      { id: 'rinse', pic: 'rinse',
        en: ['“Now a little water to rinse,” said Dr. Mo. A thin straw slurped the water away.', 'Slurrrp! It sounded so funny that Alex smiled.'],
        es: ['“Ahora un poco de agua para enjuagar”, dijo el doctor Mo. Un popote delgadito sorbió el agua.', '¡Slurrrp! Sonaba tan chistoso que Alex sonrió.'] },
      { id: 'brush', pic: 'brush',
        en: ['The chair came back up. “All done!” said Dr. Mo, and gave Alex a new blue toothbrush.', '“You used your plan, and you told me when you needed to stop. That was brave,” said Dr. Mo.'],
        es: ['La silla volvió a subir. “¡Terminamos!”, dijo el doctor Mo, y le dio a Alex un cepillo de dientes azul nuevo.', '“Usaste tu plan y me avisaste cuando necesitabas parar. Eso fue muy valiente”, dijo el doctor Mo.'] },
      { id: 'proud', pic: 'proud',
        en: ['“The plan worked!” Alex told Mom.', '“The sunglasses helped. And I knew I could stop if I needed to.”'],
        es: ['“¡El plan funcionó!”, le dijo Alex a mamá.', '“Los lentes de sol me ayudaron. Y sabía que podía parar si lo necesitaba.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'plan', look: 'plan',
        q: { en: 'What three pictures were on Alex’s plan card?', es: '¿Qué tres dibujos había en la tarjeta del plan de Alex?' },
        choices: [
          { icon: '🍭', en: 'Candy, a toy car and a ball', es: 'Dulces, un carrito y una pelota' },
          { ok: true, icon: '🎧', en: 'Headphones, sunglasses and a raised hand', es: 'Audífonos, lentes de sol y una mano levantada' },
          { icon: '📚', en: 'A book, a hat and a cookie', es: 'Un libro, un sombrero y una galleta' },
        ],
        hint: { en: 'Good try! Look at page {page:plan}.', es: '¡Buen intento! Mira la página {page:plan}.' },
        why: { en: 'Yes! Each picture helped with one hard part of the visit.', es: '¡Sí! Cada dibujo ayudaba con una parte difícil de la visita.' } },
      { kind: 'vocab', after: 'hello', look: 'hello',
        q: { en: 'What does “tell, show, do” mean?', es: '¿Qué quiere decir “decir, enseñar y hacer”?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'The dentist tells you, shows you, and then does it', es: 'El dentista te dice, te enseña y luego lo hace' },
          { icon: '🤫', en: 'The dentist works fast without talking', es: 'El dentista trabaja rápido sin hablar' },
          { icon: '🦷', en: 'You do the dentist’s job', es: 'Tú haces el trabajo del dentista' },
        ],
        hint: { en: 'Good try! Look at what Dr. Mo said on page {page:hello}.', es: '¡Buen intento! Mira lo que dijo el doctor Mo en la página {page:hello}.' },
        why: { en: 'Yes! When you know what is coming, there are no surprises.', es: '¡Sí! Cuando sabes lo que viene, no hay sorpresas.' } },
      { kind: 'cause', after: 'light', look: 'light',
        q: { en: 'Why did Dr. Mo give Alex sunglasses?', es: '¿Por qué el doctor Mo le dio lentes de sol a Alex?' },
        choices: [
          { icon: '☀️', en: 'Because it was sunny outside', es: 'Porque hacía sol afuera' },
          { icon: '😎', en: 'So Alex would look cool', es: 'Para que Alex se viera genial' },
          { ok: true, icon: '💡', en: 'Because the lamp was very bright', es: 'Porque la lámpara era muy brillante' },
        ],
        hint: { en: 'Good try! Look at page {page:light}.', es: '¡Buen intento! Mira la página {page:light}.' },
        why: { en: 'Yes! The sunglasses made the bright light easier for Alex’s eyes.', es: '¡Sí! Los lentes de sol hicieron que la luz fuerte fuera más fácil para los ojos de Alex.' } },
      { kind: 'predict', after: 'buzz', reveal: 'stop',
        q: { en: 'The buzz is too loud for Alex. What do you think Alex will do?', es: 'El zumbido es demasiado fuerte para Alex. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🏃', en: 'Jump out of the chair', es: 'Saltar de la silla' },
          { clue: true, icon: '✋', en: 'Raise a hand, the stop signal', es: 'Levantar la mano, la señal para parar' },
          { icon: '😣', en: 'Keep quiet until it is over', es: 'Quedarse sin decir nada hasta que termine' },
        ],
        clueWhy: { en: 'Good thinking! Alex practiced the stop signal with Dr. Mo.', es: '¡Bien pensado! Alex practicó la señal para parar con el doctor Mo.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'stop', look: 'stop',
        q: { en: 'Dr. Mo stopped right away when Alex raised a hand. What does that tell you about Dr. Mo?', es: 'El doctor Mo paró enseguida cuando Alex levantó la mano. ¿Qué te dice eso del doctor Mo?' },
        choices: [
          { icon: '⏰', en: 'Dr. Mo was in a hurry to go home', es: 'El doctor Mo tenía prisa por irse a casa' },
          { icon: '🙉', en: 'Dr. Mo did not see Alex', es: 'El doctor Mo no vio a Alex' },
          { ok: true, icon: '🤝', en: 'Dr. Mo listens and keeps promises', es: 'El doctor Mo escucha y cumple lo que promete' },
        ],
        hint: { en: 'Good try! Look at what Dr. Mo promised on page {page:signal}.', es: '¡Buen intento! Mira lo que prometió el doctor Mo en la página {page:signal}.' },
        why: { en: 'Yes! Dr. Mo promised to stop, and Dr. Mo did.', es: '¡Sí! El doctor Mo prometió parar, y paró.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'stop',
        q: { en: 'What did Alex do after Dr. Mo stopped?', es: '¿Qué hizo Alex después de que el doctor Mo paró?' },
        choices: [
          { ok: true, icon: '🌬️', en: 'Took three slow breaths and tried again', es: 'Respiró despacio tres veces y lo intentó otra vez' },
          { icon: '🚪', en: 'Went home right away', es: 'Se fue a casa enseguida' },
          { icon: '📺', en: 'Watched a movie', es: 'Vio una película' },
        ],
        hint: { en: 'Good try! Look at page {page:stop}.', es: '¡Buen intento! Mira la página {page:stop}.' },
        why: { en: 'Yes! A short break and slow breaths helped Alex feel ready again.', es: '¡Sí! Un descanso corto y respirar despacio le ayudaron a Alex a seguir.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙈', en: 'Close your eyes and wait for it to end', es: 'Cierra los ojos y espera a que termine' },
          { ok: true, icon: '📋', en: 'A plan and a stop signal can make the dentist easier', es: 'Un plan y una señal para parar pueden hacer más fácil la visita al dentista' },
          { icon: '🦷', en: 'Never go to the dentist', es: 'Nunca vayas al dentista' },
        ],
        hint: { en: 'Good try! Look at what Alex told Mom.', es: '¡Buen intento! Mira lo que Alex le dijo a mamá.' },
        why: { en: 'Yes! Planning ahead helped Alex with the light and the noise.', es: '¡Sí! Planear antes le ayudó a Alex con la luz y el ruido.' } },
    ],
    learned: {
      en: ['Before a visit, make a plan for the hard parts, like bright lights or loud sounds.', 'You can bring headphones or sunglasses, or ask if the dentist has some.', 'Dentists often use “tell, show, do”: they tell you, show you, and then do it.', 'Agree on a stop signal, like raising your hand, before the dentist starts.', 'After a break, you can take slow breaths and try again.'],
      es: ['Antes de la visita, haz un plan para las partes difíciles, como las luces fuertes o los ruidos.', 'Puedes llevar audífonos o lentes de sol, o preguntar si el dentista tiene.', 'Los dentistas muchas veces usan “decir, enseñar y hacer”: te dicen, te enseñan y luego lo hacen.', 'Antes de empezar, pónganse de acuerdo en una señal para parar, como levantar la mano.', 'Después de un descanso, puedes respirar despacio e intentarlo otra vez.'],
    },
  };

  BOOK_STORIES['medical-safety--the-dentist-plan'] = {
    topic: 'medical-safety',
    title: { en: 'The Dentist Plan', es: 'El plan para el dentista' },
    blurb: { en: 'A new story: Alex makes a plan for the bright light and loud sounds at the dentist, and uses a stop signal.', es: 'Un cuento nuevo: Alex hace un plan para la luz fuerte y los ruidos del dentista, y usa una señal para parar.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
