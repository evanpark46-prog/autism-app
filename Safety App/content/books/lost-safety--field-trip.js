/* ==========================================================================
   Hero Stories: "Three Whistles on the Trail" — an ORIGINAL picture book for
   the If I Get Separated lesson (not the Hero Movie or lesson story).
   The 4th–6th grade story (band 2) of the lesson's three original stories.

   Alex's class takes a field trip to Pine Hill Nature Center. Ms. Bell gives
   everyone a buddy and a whistle: if you're separated, stay where you are
   and blow three times. Alex stops to sketch a red bird without telling
   Jamie (the buddy), and the class moves on. At a fork in the trail Alex
   wants to run to catch up but stays put by a big pine, on the trail, and
   blows the whistle three times, again and again (Alex's phone is dead).
   At the Ranger Station Ms. Bell counts and finds one missing; Jamie
   speaks up; Ms. Bell radios the ranger on the trail. Ranger Lopez (uniform, badge) hears the whistle,
   and Alex checks by talking to Ms. Bell on the ranger's radio before
   walking back. Afterward the class lists what worked.

   Safety guidance ("Hug-a-Tree and Survive", NCMEC / KidSmartz, National
   Park Service): use the buddy system and tell your buddy before you stop;
   if separated, stay where you are (wandering makes you harder to find);
   stay on the trail and in the open; three whistle blasts mean "help";
   rescuers and staff in uniform are there to help; check with your teacher
   or grown-up when you can.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/lost-safety--field-trip/, painted from the Hero Movie world by
   videos/books/lost-field-trip (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie, a whistle on a cord) stands on a forest trail by a big pine tree, blowing a whistle. A wooden trail sign points two ways.',
      alt: { en: 'Alex blows a whistle on a forest trail.', es: 'Alex toca un silbato en un sendero del bosque.' } },
    trip: { file: '01-trip.webp',
      shows: 'At the start of the trail, Ms. Bell (an elephant teacher in an orange cardigan) holds up a whistle on a cord. Alex, Jamie (a deer kid in a teal hoodie) and classmates listen.',
      alt: { en: 'Ms. Bell holds up a whistle for the class.', es: 'La maestra Bell le muestra un silbato a la clase.' } },
    bird: { file: '02-bird.webp',
      shows: 'Alex stops on the trail and sketches a red bird sitting on a branch. Jamie walks ahead, out of the picture edge.',
      alt: { en: 'Alex stops to draw a red bird.', es: 'Alex se detiene a dibujar un pájaro rojo.' } },
    fork: { file: '03-fork.webp',
      shows: 'Alex stands alone where the trail splits, beside a wooden sign with two arrows. No one else is in sight.',
      alt: { en: 'Alex is alone where the trail splits.', es: 'Alex está a solas donde el sendero se divide.' } },
    stay: { file: '04-stay.webp',
      shows: 'Alex stands right next to a big pine tree on the trail, one hand on the trunk, calm and still.',
      alt: { en: 'Alex stays next to a big pine tree on the trail.', es: 'Alex se queda junto a un pino grande en el sendero.' } },
    whistle: { file: '05-whistle.webp',
      shows: 'Alex blows the whistle hard (three sound bursts). A phone with a dark, empty-battery screen is in Alex’s other hand.',
      alt: { en: 'Alex blows the whistle three times. The phone is dead.', es: 'Alex toca el silbato tres veces. El teléfono no tiene batería.' } },
    count: { file: '06-count.webp',
      shows: 'By the Ranger Station, Ms. Bell counts the class with a clipboard. Jamie raises a hand, looking worried.',
      alt: { en: 'Ms. Bell counts the class. Jamie raises a hand.', es: 'La maestra Bell cuenta a la clase. Jamie levanta la mano.' } },
    ranger: { file: '07-ranger.webp',
      shows: 'Ranger Lopez (a tiger in a tan ranger uniform, hat and gold badge) walks up the trail toward Alex, holding a radio.',
      alt: { en: 'Ranger Lopez walks up the trail with a radio.', es: 'La guardabosques López sube por el sendero con un radio.' } },
    radio: { file: '08-radio.webp',
      shows: 'Ranger Lopez holds out the radio and Alex speaks into it, smiling with relief. Speech lines come from the radio.',
      alt: { en: 'Alex talks to Ms. Bell on the ranger’s radio.', es: 'Alex habla con la maestra Bell por el radio de la guardabosques.' } },
    back: { file: '09-back.webp',
      shows: 'Back at the Ranger Station, Ms. Bell and Jamie hurry to meet Alex. Ranger Lopez walks beside Alex.',
      alt: { en: 'Ms. Bell and Jamie hurry to meet Alex.', es: 'La maestra Bell y Jamie corren a recibir a Alex.' } },
    sorry: { file: '10-sorry.webp',
      shows: 'Jamie and Alex face each other. Jamie looks sorry; Alex smiles and holds out an open hand.',
      alt: { en: 'Jamie and Alex talk.', es: 'Jamie y Alex platican.' } },
    list: { file: '11-list.webp',
      shows: 'Outside the Ranger Station, Ms. Bell holds up a big paper with four check marks. Alex and Jamie stand side by side.',
      alt: { en: 'Ms. Bell shows a list with four check marks.', es: 'La maestra Bell muestra una lista con cuatro palomitas.' } },
  };

  /* ---------------- 4th–6th grade ---------------- */
  const L3 = {
    pages: [
      { id: 'trip', pic: 'trip',
        en: ['Alex’s class took a field trip to Pine Hill Nature Center.', 'Ms. Bell gave everyone a buddy and a whistle on a cord. Alex’s buddy was Jamie.', '“If you’re ever separated, stay where you are and blow three times,” she said. “Three blasts means help.”'],
        es: ['La clase de Alex fue de excursión al Centro Natural Pine Hill.', 'La maestra Bell le dio a cada quien un compañero y un silbato con cordón. A Alex le tocó Jamie.', '“Si alguna vez se separan, quédense donde están y toquen el silbato tres veces”, dijo. “Tres silbidos quieren decir: ayuda.”'] },
      { id: 'bird', pic: 'bird',
        en: ['Halfway up the trail, Alex spotted a bright red bird on a branch.', 'Alex stopped to sketch it, and didn’t tell Jamie.', 'Jamie kept walking, thinking Alex was right behind.'],
        es: ['A mitad del sendero, Alex vio un pájaro rojo brillante en una rama.', 'Alex se detuvo a dibujarlo y no le avisó a Jamie.', 'Jamie siguió caminando, creyendo que Alex venía justo detrás.'] },
      { id: 'fork', pic: 'fork',
        en: ['When Alex looked up, the class was gone.', 'A little farther on, the trail split in two directions.', 'Which way did they go?'],
        es: ['Cuando Alex levantó la vista, la clase ya no estaba.', 'Un poco más adelante, el sendero se dividía en dos.', '¿Por dónde se fueron?'] },
      { id: 'stay', pic: 'stay',
        en: ['Alex’s first thought was to run and catch up. But if Alex picked the wrong trail, it could lead even farther away.', 'Alex remembered what Ms. Bell said: stay where you are.', 'Alex stood next to a big pine tree, right on the trail, where people would come looking.'],
        es: ['Lo primero que pensó Alex fue correr para alcanzarlos. Pero si Alex escogía el sendero equivocado, podía alejarse todavía más.', 'Alex recordó lo que dijo la maestra Bell: quédate donde estás.', 'Alex se paró junto a un pino grande, en el mismo sendero, por donde la gente vendría a buscar.'] },
      { id: 'whistle', pic: 'whistle',
        en: ['Alex reached for the phone. The screen stayed dark. The battery had died from playing games on the bus.', 'So Alex blew the whistle. TWEET! TWEET! TWEET!', 'Alex waited a minute, then blew three more times. And again.'],
        es: ['Alex sacó el teléfono. La pantalla se quedó negra. La batería se había acabado por jugar en el autobús.', 'Así que Alex tocó el silbato. ¡PÍÍÍ! ¡PÍÍÍ! ¡PÍÍÍ!', 'Alex esperó un minuto y volvió a tocar tres veces. Y otra vez.'] },
      { id: 'count', pic: 'count',
        en: ['At the Ranger Station, Ms. Bell counted heads. “Nineteen. We should have twenty.”', 'Jamie’s hand shot up. “Alex was right behind me!”', 'Ms. Bell stayed calm and radioed Ranger Lopez, who was out on the trail.'],
        es: ['En la estación de guardabosques, la maestra Bell contó a todos. “Diecinueve. Deberíamos ser veinte.”', 'Jamie levantó la mano de inmediato. “¡Alex venía justo detrás de mí!”', 'La maestra Bell se mantuvo tranquila y llamó por radio a la guardabosques López, que estaba en el sendero.'] },
      { id: 'ranger', pic: 'ranger',
        en: ['A few minutes later, Alex heard footsteps.', 'A ranger in a tan uniform and a gold badge came up the trail. “I heard your whistle! Are you Alex?”', '“I’m Ranger Lopez. Your teacher, Ms. Bell, is looking for you.”'],
        es: ['Unos minutos después, Alex escuchó pasos.', 'Una guardabosques con uniforme café claro y una placa dorada subió por el sendero. “¡Escuché tu silbato! ¿Eres Alex?”', '“Soy la guardabosques López. Tu maestra, la señora Bell, te está buscando.”'] },
      { id: 'radio', pic: 'radio',
        en: ['Alex was relieved, but still careful. “Can I talk to Ms. Bell?”', '“Good thinking,” said Ranger Lopez, and held out the radio.', '“Alex? It’s Ms. Bell. Ranger Lopez will walk you back. We’re at the station.”'],
        es: ['Alex sintió alivio, pero siguió con cuidado. “¿Puedo hablar con la maestra Bell?”', '“Bien pensado”, dijo la guardabosques López, y le pasó el radio.', '“¿Alex? Soy la maestra Bell. La guardabosques López te va a acompañar. Estamos en la estación.”'] },
      { id: 'back', pic: 'back',
        en: ['They walked back down the trail together.', 'At the Ranger Station, Ms. Bell and Jamie hurried over.', '“You did exactly the right things,” said Ms. Bell.'],
        es: ['Alex y la guardabosques bajaron por el sendero.', 'En la estación de guardabosques, la maestra Bell y Jamie llegaron corriendo.', '“Hiciste exactamente lo correcto”, dijo la maestra Bell.'] },
      { id: 'sorry', pic: 'sorry',
        en: ['“I’m sorry I didn’t look back,” said Jamie.', '“I’m sorry I didn’t tell you I was stopping,” said Alex.', '“Buddies tell buddies,” they said at the same time, and laughed.'],
        es: ['“Perdón por no voltear a ver”, dijo Jamie.', '“Perdón por no avisarte que me iba a detener”, dijo Alex.', '“Los compañeros se avisan”, dijeron al mismo tiempo, y se rieron.'] },
      { id: 'list', pic: 'list',
        en: ['Before lunch, the class made a list of what worked.', 'Tell your buddy before you stop. Stay where you are. Three whistles means help. Check with your grown-up.', 'And Alex added one more: charge your phone before a trip!'],
        es: ['Antes del almuerzo, la clase hizo una lista de lo que funcionó.', 'Avísale a tu compañero antes de detenerte. Quédate donde estás. Tres silbidos quieren decir: ayuda. Confirma con tu adulto.', 'Y Alex agregó una más: ¡carga tu teléfono antes de una excursión!'] },
    ],
    questions: [
      { kind: 'cause', after: 'bird', look: 'bird',
        q: { en: 'Why did Alex and Jamie get separated?', es: '¿Por qué Alex y Jamie se separaron?' },
        choices: [
          { ok: true, icon: '🐦', en: 'Alex stopped without telling Jamie', es: 'Alex se detuvo sin avisarle a Jamie' },
          { icon: '🏃', en: 'Jamie ran away on purpose', es: 'Jamie se fue corriendo a propósito' },
          { icon: '🌧️', en: 'It started to rain', es: 'Empezó a llover' },
        ],
        hint: { en: 'Good try! Look at what Alex did.', es: '¡Buen intento! Mira lo que hizo Alex.' },
        why: { en: 'Yes! Telling your buddy before you stop keeps you together.', es: '¡Sí! Avisarle a tu compañero antes de detenerte los mantiene juntos.' } },
      { kind: 'predict', after: 'fork', reveal: 'stay',
        q: { en: 'The trail splits. What do you think Alex will do?', es: 'El sendero se divide. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🌲', en: 'Stay right there on the trail', es: 'Quedarse ahí mismo en el sendero' },
          { icon: '🏃', en: 'Run down one path to catch up', es: 'Correr por un camino para alcanzarlos' },
          { icon: '🌳', en: 'Go off the trail to look', es: 'Salirse del sendero a buscar' },
        ],
        clueWhy: { en: 'Good thinking! Ms. Bell said to stay where you are.', es: '¡Bien pensado! La maestra Bell dijo que se quedaran donde estaban.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'stay', look: 'stay',
        q: { en: 'Why is staying in one place better than looking around?', es: '¿Por qué es mejor quedarse en un lugar que ponerse a buscar?' },
        choices: [
          { ok: true, icon: '📍', en: 'It’s easier for searchers to find someone who stays put', es: 'Es más fácil encontrar a alguien que no se mueve' },
          { icon: '😴', en: 'Alex wanted to rest', es: 'Alex quería descansar' },
          { icon: '🐦', en: 'To keep drawing the bird', es: 'Para seguir dibujando el pájaro' },
        ],
        hint: { en: 'Good try! Think about what could happen on the wrong trail.', es: '¡Buen intento! Piensa en qué podría pasar en el sendero equivocado.' },
        why: { en: 'Yes! If you keep moving, the people looking for you have to chase you.', es: '¡Sí! Si te sigues moviendo, quienes te buscan tienen que perseguirte.' } },
      { kind: 'recall', after: 'whistle', look: 'whistle',
        q: { en: 'What do three whistle blasts mean?', es: '¿Qué quieren decir tres silbidos?' },
        choices: [
          { ok: true, icon: '🆘', en: 'Help', es: 'Ayuda' },
          { icon: '🍎', en: 'Time for lunch', es: 'Hora de almorzar' },
          { icon: '🎵', en: 'A song', es: 'Una canción' },
        ],
        hint: { en: 'Good try! Look at what Ms. Bell said on page {page:trip}.', es: '¡Buen intento! Mira lo que dijo la maestra Bell en la página {page:trip}.' },
        why: { en: 'Yes! Three blasts is a signal for help, and whistles carry farther than voices.', es: '¡Sí! Tres silbidos son una señal de ayuda, y un silbato se oye más lejos que la voz.' } },
      { kind: 'infer', after: 'radio', look: 'radio',
        q: { en: 'Why did Alex ask to talk to Ms. Bell?', es: '¿Por qué Alex pidió hablar con la maestra Bell?' },
        choices: [
          { ok: true, icon: '✅', en: 'To check with a grown-up Alex trusts', es: 'Para confirmar con un adulto de confianza' },
          { icon: '📻', en: 'To play with the radio', es: 'Para jugar con el radio' },
          { icon: '🙅', en: 'To be rude to the ranger', es: 'Para molestar a la guardabosques' },
        ],
        hint: { en: 'Good try! Look at what the ranger said: “Good thinking.”', es: '¡Buen intento! Mira lo que dijo la guardabosques: “Bien pensado”.' },
        why: { en: 'Yes! Checking with your trusted grown-up is always okay, and real helpers are glad you did.', es: '¡Sí! Siempre está bien confirmar con tu adulto de confianza, y a los ayudantes de verdad les da gusto.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'count',
        q: { en: 'How did Ms. Bell know someone was missing?', es: '¿Cómo supo la maestra Bell que faltaba alguien?' },
        choices: [
          { ok: true, icon: '🔢', en: 'She counted and got nineteen, not twenty', es: 'Contó y le salieron diecinueve, no veinte' },
          { icon: '📱', en: 'Alex sent a text', es: 'Alex le mandó un mensaje' },
          { icon: '🐦', en: 'A bird told her', es: 'Un pájaro le dijo' },
        ],
        hint: { en: 'Good try! Look at page {page:count}.', es: '¡Buen intento! Mira la página {page:count}.' },
        why: { en: 'Yes! Head counts help grown-ups notice fast.', es: '¡Sí! Contar a todos ayuda a los adultos a darse cuenta rápido.' } },
      { kind: 'theme', look: 'list',
        q: { en: 'Which tip would have kept Alex and Jamie together from the start?', es: '¿Qué consejo habría evitado que Alex y Jamie se separaran?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'Tell your buddy before you stop', es: 'Avísale a tu compañero antes de detenerte' },
          { icon: '🔋', en: 'Charge your phone', es: 'Carga tu teléfono' },
          { icon: '📻', en: 'Ask for the radio', es: 'Pide el radio' },
        ],
        hint: { en: 'Good try! Think about how they got separated.', es: '¡Buen intento! Piensa en cómo se separaron.' },
        why: { en: 'Yes! Buddies tell buddies.', es: '¡Sí! Los compañeros se avisan.' } },
    ],
    learned: {
      en: ['Use the buddy system, and tell your buddy before you stop.', 'If you get separated, stay where you are, on the trail and out in the open.', 'Moving around makes you harder to find.', 'Three whistle blasts means “help.” A whistle carries farther than your voice.', 'Charge your phone before a trip, but have a plan that works without it.', 'Rangers and staff in uniform are there to help.', 'It’s always okay to check with your teacher or grown-up first.'],
      es: ['Usa el sistema de compañeros y avísale a tu compañero antes de detenerte.', 'Si te separas, quédate donde estás, en el sendero y a la vista.', 'Si te mueves, es más difícil encontrarte.', 'Tres silbidos quieren decir “ayuda”. Un silbato se oye más lejos que tu voz.', 'Carga tu teléfono antes de una excursión, pero ten un plan que funcione sin él.', 'Los guardabosques y el personal con uniforme están ahí para ayudar.', 'Siempre está bien confirmar primero con tu maestra, maestro o adulto.'],
    },
  };

  BOOK_STORIES['lost-safety--field-trip'] = {
    topic: 'lost-safety',
    title: { en: 'Three Whistles on the Trail', es: 'Tres silbidos en el sendero' },
    blurb: { en: 'A new story: a field trip, a fork in the trail, and a plan to stay put.', es: 'Un cuento nuevo: una excursión, un sendero que se divide y un plan para no moverse.' },
    scenes: S, cover: 'cover', band: 2, levels: [L3],
  };
})();
