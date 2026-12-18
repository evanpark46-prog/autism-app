/* ==========================================================================
   Hero Stories: "You Choose the Helper" — an ORIGINAL picture book for the
   Finding a Safe Helper lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Alex bikes to the park trail (helmet, stay on the trail, home by 4:00).
   The chain falls off and won't stay on; home is far and Alex has no phone.
   A friendly grown-up Alex doesn't know offers a car ride home. Alex says
   "No, thank you" and steps back. Then Alex chooses a helper: a mom with
   kids down the trail, or the ranger at the Ranger Station, a public place
   with a worker in uniform. Alex asks Ranger Kim to use the phone, calls Dad
   from memory and waits at the station. Dad fixes the chain on the spot.

   Guidance (NCMEC "KidSmartz" — "you choose the helper"; safe adults are
   people whose job is to help, at their job, or a parent with children;
   never go anywhere or get in a car with someone without your grown-up's
   OK; say no and move away; ask to use a phone; wait in a public place;
   know a family number by heart). The person offering the ride is ordinary
   and friendly: the unsafe thing is the situation.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/safehelper-safety--you-choose-the-helper/, painted from the Hero
   Movie world by videos/books/helper-choose.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On a park trail in front of a log cabin with a sign that says Ranger Station, Alex (lavender-white bunny, yellow hoodie) stands by a blue bike. Ranger Kim (a tiger in a tan ranger uniform, badge and ranger hat) waves.',
      alt: { en: 'Alex and Ranger Kim at the Ranger Station.', es: 'Alex y la guardabosques Kim en la estación de guardabosques.' } },
    ride: { file: '01-ride.webp',
      shows: 'At a wooden trail sign, Alex stands next to the blue bike, holding a red bike helmet, smiling.',
      alt: { en: 'Alex takes a break at the trail sign.', es: 'Alex descansa junto al letrero del sendero.' } },
    chain: { file: '02-chain.webp',
      shows: 'Alex bends down by the bike, looking worried. The bike chain hangs loose. The helmet is on the ground.',
      alt: { en: 'The bike chain falls off.', es: 'Se le sale la cadena a la bici.' } },
    far: { file: '03-far.webp',
      shows: 'Alex stands on the long trail next to the bike, looking back along the path, worried.',
      alt: { en: 'Home is far away.', es: 'La casa queda lejos.' } },
    offer: { file: '04-offer.webp',
      shows: 'A friendly-looking grown-up (a goat with round glasses and a blue cardigan) smiles at Alex and points away, off the trail. Alex looks surprised.',
      alt: { en: 'A grown-up offers Alex a ride.', es: 'Un adulto le ofrece a Alex llevarle en carro.' } },
    no: { file: '05-no.webp',
      shows: 'Alex holds up a hand, palm out, and talks calmly. The grown-up stands a little way off.',
      alt: { en: 'Alex says, “No, thank you.”', es: 'Alex dice: “No, gracias”.' } },
    choose: { file: '06-choose.webp',
      shows: 'Wide view of the trail. On the left, a mom (a koala in a pink hoodie, carrying a baby). In the middle, Alex thinks, hand at the chin. On the right, Ranger Kim stands by the Ranger Station.',
      alt: { en: 'Alex chooses a helper.', es: 'Alex escoge a un ayudante.' } },
    walk: { file: '07-walk.webp',
      shows: 'Alex walks the bike toward the Ranger Station. Ranger Kim stands by the door, smiling.',
      alt: { en: 'Alex walks to the Ranger Station.', es: 'Alex camina a la estación de guardabosques.' } },
    ask: { file: '08-ask.webp',
      shows: 'At the station, Alex talks to Ranger Kim with an open hand. Ranger Kim listens.',
      alt: { en: 'Alex asks to use the phone.', es: 'Alex pide usar el teléfono.' } },
    call: { file: '09-call.webp',
      shows: 'Alex holds a phone to one ear, smiling. A close-up bubble shows the phone screen calling. Ranger Kim waits nearby.',
      alt: { en: 'Alex calls Dad.', es: 'Alex llama a papá.' } },
    dad: { file: '10-dad.webp',
      shows: 'Dad (tall bunny in a straw hat) walks up waving. Alex laughs and waves back. Ranger Kim grins.',
      alt: { en: 'Dad arrives at the Ranger Station.', es: 'Papá llega a la estación de guardabosques.' } },
    home: { file: '11-home.webp',
      shows: 'On the trail, the bike is fixed. Alex and Dad laugh and high-five.',
      alt: { en: 'The bike is fixed. Alex and Dad high-five.', es: 'La bici quedó arreglada. Alex y papá chocan la mano.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'ride', pic: 'ride',
        en: ['On Saturday, Alex biked to the park trail with a helmet on, just like Dad said.', 'Dad’s rules: stay on the trail, and be home by 4:00.', 'At the trail sign, Alex stopped and took off the helmet for a quick break.'],
        es: ['El sábado, Alex fue en bici al sendero del parque, con casco, como dijo papá.', 'Las reglas de papá: quedarse en el sendero y volver a casa a las 4:00.', 'Junto al letrero del sendero, Alex se detuvo y se quitó el casco para descansar un poco.'] },
      { id: 'chain', pic: 'chain',
        en: ['Back on the bike, Alex pushed hard on the pedals. CLUNK!', 'The pedals spun, but the bike didn’t move. The chain had fallen off.', 'Alex tried to put it back, but it wouldn’t stay.'],
        es: ['Otra vez en la bici, Alex pedaleó fuerte. ¡CLONC!', 'Los pedales giraban, pero la bici no avanzaba. Se le había salido la cadena.', 'Alex intentó ponerla otra vez, pero no se quedaba.'] },
      { id: 'far', pic: 'far',
        en: ['Alex looked down the trail. Home was a long walk away.', 'Alex didn’t have a phone. How could Alex let Dad know?', 'Alex felt a knot of worry.'],
        es: ['Alex miró el sendero. La casa quedaba muy lejos.', 'Alex no tenía teléfono. ¿Cómo le iba a avisar a papá?', 'Alex sintió un nudo de preocupación.'] },
      { id: 'offer', pic: 'offer',
        en: ['A grown-up Alex didn’t know walked up, smiling.', '“Oh no, broken bike? My car is right over there. I can drive you home!”', 'He seemed friendly. But Alex hadn’t asked him for help.'],
        es: ['Un adulto que Alex no conocía se acercó sonriendo.', '“Uy, ¿se descompuso tu bici? Mi carro está ahí. ¡Te llevo a tu casa!”', 'Parecía amable. Pero Alex no le había pedido ayuda.'] },
      { id: 'no', pic: 'no',
        en: ['Alex remembered the rule: never get in a car or go anywhere with someone unless your grown-up says it’s OK.', '“No, thank you,” Alex said, stepping back.', 'The grown-up said, “OK,” and walked away.'],
        es: ['Alex se acordó de la regla: nunca te subas a un carro ni vayas a ningún lado con alguien, a menos que tu adulto diga que está bien.', '“No, gracias”, dijo Alex, y se hizo para atrás.', 'El adulto dijo: “Bueno”, y se fue.'] },
      { id: 'choose', pic: 'choose',
        en: ['Now Alex picked a helper.', 'Down the trail was a mom with her kids. Up ahead was the Ranger Station, with a ranger in a uniform and badge.', 'You choose the helper, Alex thought. A helper doesn’t choose you.'],
        es: ['Ahora Alex escogió a quién pedirle ayuda.', 'En el sendero había una mamá con sus hijos. Más adelante estaba la estación de guardabosques, con una guardabosques de uniforme y placa.', 'Tú escoges al ayudante, pensó Alex. El ayudante no te escoge a ti.'] },
      { id: 'walk', pic: 'walk',
        en: ['Alex walked the bike to the Ranger Station.', 'It was a public place, with a worker whose job was to help visitors.', 'Ranger Kim smiled. “Hi there. How can I help?”'],
        es: ['Alex llevó la bici caminando hasta la estación de guardabosques.', 'Era un lugar público, con alguien cuyo trabajo era ayudar a los visitantes.', 'La guardabosques Kim sonrió. “Hola. ¿En qué te puedo ayudar?”'] },
      { id: 'ask', pic: 'ask',
        en: ['“My bike chain came off, and I don’t have a phone,” said Alex.', '“Can I use your phone to call my dad?”', '“Of course,” said Ranger Kim. “You can wait right here at the station.”'],
        es: ['“Se le salió la cadena a mi bici y no tengo teléfono”, dijo Alex.', '“¿Puedo usar su teléfono para llamar a mi papá?”', '“Claro”, dijo la guardabosques Kim. “Puedes esperar aquí en la estación.”'] },
      { id: 'call', pic: 'call',
        en: ['Alex dialed Dad’s number from memory.', '“Dad, my chain fell off. I’m at the Ranger Station with Ranger Kim.”', '“Stay right there,” said Dad. “I’m coming.”'],
        es: ['Alex marcó de memoria el número de papá.', '“Papá, se me salió la cadena. Estoy en la estación de guardabosques con la guardabosques Kim.”', '“Quédate ahí”, dijo papá. “Ya voy.”'] },
      { id: 'dad', pic: 'dad',
        en: ['Soon Dad came walking up the trail.', 'Alex told him everything, even about the grown-up with the car.', '“You said no, and you chose a safe helper. I’m proud of you,” said Dad.'],
        es: ['Pronto llegó papá caminando por el sendero.', 'Alex le contó todo, hasta lo del adulto del carro.', '“Dijiste que no y escogiste a un ayudante seguro. Estoy muy orgulloso de ti”, dijo papá.'] },
      { id: 'home', pic: 'home',
        en: ['Right there on the trail, Dad put the chain back on, and Alex helped.', '“Next time, I’ll bring a phone too,” said Alex.', 'Dad gave Alex a high five. “Good plan.”'],
        es: ['Ahí mismo, en el sendero, papá volvió a poner la cadena, y Alex le ayudó.', '“La próxima vez, también llevo un teléfono”, dijo Alex.', 'Papá chocó la mano con Alex. “Buen plan.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'ride', look: 'ride',
        q: { en: 'What were Dad’s rules for the bike ride?', es: '¿Cuáles eran las reglas de papá para el paseo en bici?' },
        choices: [
          { ok: true, icon: '🚲', en: 'Wear a helmet, stay on the trail, and be home by 4:00', es: 'Usar casco, quedarse en el sendero y volver a las 4:00' },
          { icon: '💨', en: 'Ride as fast as you can', es: 'Ir lo más rápido posible' },
          { icon: '🗺️', en: 'Go anywhere you want', es: 'Ir a donde quieras' },
        ],
        hint: { en: 'Good try! Look at page {page:ride}.', es: '¡Buen intento! Mira la página {page:ride}.' },
        why: { en: 'Yes! Rules like these help your grown-up know where you are.', es: '¡Sí! Reglas así ayudan a que tu adulto sepa dónde estás.' } },
      { kind: 'predict', after: 'offer', reveal: 'no',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '✋', en: 'Say no and step back', es: 'Decir que no y hacerse para atrás' },
          { icon: '🚗', en: 'Get in the car', es: 'Subirse al carro' },
          { icon: '🔧', en: 'Ask the grown-up to fix the bike', es: 'Pedirle al adulto que arregle la bici' },
        ],
        clueWhy: { en: 'Good thinking! Going with someone without your grown-up’s OK isn’t safe.', es: '¡Bien pensado! No es seguro irte con alguien sin el permiso de tu adulto.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'choose', look: 'choose',
        q: { en: 'What did Alex mean by “You choose the helper. A helper doesn’t choose you”?', es: '¿Qué quiso decir Alex con “Tú escoges al ayudante. El ayudante no te escoge a ti”?' },
        choices: [
          { ok: true, icon: '🎯', en: 'It’s safer to pick a helper yourself, like a worker in uniform, than to go with someone who walks up to you', es: 'Es más seguro escoger tú al ayudante, como alguien de uniforme, que irte con alguien que se te acerca' },
          { icon: '🎟️', en: 'Rangers pick which kids they will help', es: 'Los guardabosques escogen a qué niños ayudar' },
          { icon: '🚫', en: 'You should never ask anyone for help', es: 'Nunca debes pedirle ayuda a nadie' },
        ],
        hint: { en: 'Good try! Think about what happened on pages {page:offer} and {page:choose}.', es: '¡Buen intento! Piensa en lo que pasó en las páginas {page:offer} y {page:choose}.' },
        why: { en: 'Yes! When you pick the helper, you decide who is safe to ask.', es: '¡Sí! Cuando tú escoges al ayudante, tú decides a quién es seguro pedirle ayuda.' } },
      { kind: 'vocab', after: 'walk', look: 'walk',
        q: { en: 'The Ranger Station was a “public place.” What is a public place?', es: 'La estación de guardabosques era un “lugar público”. ¿Qué es un lugar público?' },
        choices: [
          { ok: true, icon: '🏛️', en: 'A place open to everyone, where other people can see you', es: 'Un lugar abierto para todos, donde otras personas te pueden ver' },
          { icon: '🕵️', en: 'A secret hideout', es: 'Un escondite secreto' },
          { icon: '🚗', en: 'Someone’s car', es: 'El carro de alguien' },
        ],
        hint: { en: 'Good try! Look at page {page:walk}.', es: '¡Buen intento! Mira la página {page:walk}.' },
        why: { en: 'Yes! Waiting in a public place, near a worker, is a safe choice.', es: '¡Sí! Esperar en un lugar público, cerca de alguien que trabaja ahí, es una opción segura.' } },
      { kind: 'cause', after: 'dad', look: 'call',
        q: { en: 'How did Dad know where to find Alex?', es: '¿Cómo supo papá dónde encontrar a Alex?' },
        choices: [
          { ok: true, icon: '📞', en: 'Alex called and said, “I’m at the Ranger Station”', es: 'Alex llamó y dijo: “Estoy en la estación de guardabosques”' },
          { icon: '🐐', en: 'The grown-up with the car told Dad', es: 'El adulto del carro le avisó' },
          { icon: '🎲', en: 'Dad guessed', es: 'Papá adivinó' },
        ],
        hint: { en: 'Good try! Look at page {page:call}.', es: '¡Buen intento! Mira la página {page:call}.' },
        why: { en: 'Yes! Alex knew Dad’s number by heart and said exactly where to come.', es: '¡Sí! Alex se sabía el número de papá y le dijo exactamente a dónde ir.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'ask',
        q: { en: 'What did Alex do right after reaching the Ranger Station?', es: '¿Qué hizo Alex justo después de llegar a la estación de guardabosques?' },
        choices: [
          { ok: true, icon: '☎️', en: 'Asked to use the phone to call Dad', es: 'Pidió usar el teléfono para llamar a papá' },
          { icon: '🚲', en: 'Rode home', es: 'Se fue a casa en la bici' },
          { icon: '🚗', en: 'Got in a car', es: 'Se subió a un carro' },
        ],
        hint: { en: 'Good try! Look at page {page:ask}.', es: '¡Buen intento! Mira la página {page:ask}.' },
        why: { en: 'Yes! Asking to use a phone is a great way to get help.', es: '¡Sí! Pedir prestado un teléfono es una gran forma de conseguir ayuda.' } },
      { kind: 'theme', look: 'dad',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🦺', en: 'When you need help, you choose a safe helper; don’t go with someone who offers you a ride', es: 'Cuando necesites ayuda, tú escoges a un ayudante seguro; no te vayas con alguien que te ofrece llevarte' },
          { icon: '🔧', en: 'Bikes always break', es: 'Las bicis siempre se descomponen' },
          { icon: '🚫', en: 'Never ride a bike', es: 'Nunca andes en bici' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:dad}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:dad}.' },
        why: { en: 'Yes! Say no, then pick a safe helper yourself.', es: '¡Sí! Di que no y luego escoge tú a un ayudante seguro.' } },
    ],
    learned: {
      en: ['You choose the helper. A helper doesn’t choose you.', 'Safe helpers are people whose job is to help, at their job, like a ranger, a store worker or a police officer, or a parent with kids.', 'Never get in a car or go anywhere with someone unless your grown-up says it’s OK.', 'It’s OK to say “No, thank you” and step away, even if the person seems friendly.', 'Wait in a public place, near a worker.', 'Ask to use a phone, and know a family number by heart.', 'Tell your grown-up everything that happened.'],
      es: ['Tú escoges al ayudante. El ayudante no te escoge a ti.', 'Los ayudantes seguros son personas cuyo trabajo es ayudar, en su trabajo, como un guardabosques, alguien que trabaja en una tienda o un policía, o una mamá o un papá con sus hijos.', 'Nunca te subas a un carro ni vayas a ningún lado con alguien, a menos que tu adulto diga que está bien.', 'Está bien decir “No, gracias” y alejarte, aunque la persona parezca amable.', 'Espera en un lugar público, cerca de alguien que trabaje ahí.', 'Pide prestado un teléfono y apréndete de memoria un número de tu familia.', 'Cuéntale a tu adulto todo lo que pasó.'],
    },
  };

  BOOK_STORIES['safehelper-safety--you-choose-the-helper'] = {
    topic: 'safehelper-safety',
    title: { en: 'You Choose the Helper', es: 'Tú escoges al ayudante' },
    blurb: { en: 'A new story: a bike ride on the park trail, a broken chain, a friendly offer of a ride, and a smart choice.', es: 'Un cuento nuevo: un paseo en bici por el sendero, una cadena rota, una oferta amable para llevarte y una decisión inteligente.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
