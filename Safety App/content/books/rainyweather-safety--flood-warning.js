/* ==========================================================================
   Hero Stories: "Flood Warning" — an ORIGINAL picture book for the
   Rainy Weather lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   After two days of rain, Mom's phone shows a Flood Watch: flooding could
   happen, so Alex and Mom get ready (charge phones, check the go-bag, find
   the flashlight and radio, move boxes off the floor). Later a Flood
   Warning comes: flooding is happening or will happen soon, so they stay
   inside and listen for updates. Alex sees neighbors Leo and Riley at the
   edge of the floodwater and tells Mom; Mom and Alex call them back, and
   Mom explains why floodwater is not safe. A car drives toward the water;
   the driver turns around (12 inches of moving water can carry a car
   away). That night Mom goes over the plan (go upstairs if water comes in;
   leave right away if officials say so). In the morning the warning is
   over, but they wait until officials say it is safe (mud, broken things,
   fallen power lines). Then they check on their neighbor, Mr. Ruiz, and
   Alex tells Leo and Riley the rules.

   Guidance (National Weather Service flood safety, "Turn Around, Don't
   Drown"; Ready.gov floods; CDC floodwater safety): a watch means be
   prepared, a warning means take action; have a go-bag, charged phones,
   flashlight and radio; move things to higher places; never walk, swim, or
   play in floodwater (hidden holes, sharp debris, contamination, current —
   6 inches of moving water can knock you down, 12 inches can carry away a
   car); go to higher floors if water rises; evacuate when officials say;
   return only when officials say it is safe; stay away from downed power
   lines; check on neighbors.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/rainyweather-safety--flood-warning/, painted from the Hero
   Movie world by videos/books/rain-flood.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, rain falls outside the window. Mom (bunny in a teal dress) holds up her phone. A bubble above the phone shows a red warning triangle. Alex (lavender-white bunny, yellow hoodie) looks at the phone.',
      alt: { en: 'Mom’s phone shows a flood warning.', es: 'El teléfono de mamá muestra un aviso de inundación.' } },
    alert: { file: '01-alert.webp',
      shows: 'In the living room, rain falls outside the window. Mom holds up her phone and talks. A bubble above the phone shows a yellow warning triangle. Alex looks surprised.',
      alt: { en: 'A flood watch alert.', es: 'Una alerta de vigilancia de inundación.' } },
    ready: { file: '02-ready.webp',
      shows: 'In the living room, a phone charges on the side table. A red go-bag and a flashlight sit on the floor. Alex carries a cardboard box. Mom smiles and talks.',
      alt: { en: 'Alex and Mom get ready.', es: 'Alex y mamá se preparan.' } },
    warning: { file: '03-warning.webp',
      shows: 'Rain falls outside the window. Mom holds up her phone and looks worried. A bubble above the phone shows a red warning triangle. Alex looks worried.',
      alt: { en: 'A flood warning alert.', es: 'Una alerta de aviso de inundación.' } },
    see: { file: '04-see.webp',
      shows: 'Outside in the rain, brown floodwater covers the street. Leo (puppy, red shirt) and Riley (raccoon, green hoodie) stand at the edge of the water. Riley pokes the water with a stick. A stick floats in the water.',
      alt: { en: 'Leo and Riley are at the edge of the floodwater.', es: 'Leo y Riley están en la orilla del agua de la inundación.' } },
    callback: { file: '05-callback.webp',
      shows: 'In the rain, Mom and Alex stand on the sidewalk and wave and call out. Leo and Riley turn around, away from the floodwater.',
      alt: { en: 'Mom and Alex call Leo and Riley back.', es: 'Mamá y Alex llaman a Leo y a Riley.' } },
    why: { file: '06-why.webp',
      shows: 'On the sidewalk, Mom talks with an open hand. Alex, Leo, and Riley listen. A picture in a box shows what is under floodwater: a hole in the road, sharp pieces, and arrows for fast-moving water.',
      alt: { en: 'Mom explains what can hide under floodwater.', es: 'Mamá explica lo que se puede esconder bajo el agua de una inundación.' } },
    car: { file: '07-car.webp',
      shows: 'A red car drives along the road toward floodwater that covers the street ahead. Mom and Alex watch from the sidewalk. Alex looks worried.',
      alt: { en: 'A car drives toward the floodwater.', es: 'Un carro va hacia el agua de la inundación.' } },
    turn: { file: '08-turn.webp',
      shows: 'The red car now faces the other way, driving away from the floodwater. A curved arrow shows that it turned around. Mom talks with an open hand.',
      alt: { en: 'The driver turns around.', es: 'El conductor se da la vuelta.' } },
    night: { file: '09-night.webp',
      shows: 'At night in the living room, the window is dark with rain. A red radio sits on the side table. Alex holds a flashlight. Mom talks with an open hand.',
      alt: { en: 'Alex and Mom listen to the radio and go over the plan.', es: 'Alex y mamá escuchan el radio y repasan el plan.' } },
    lifted: { file: '10-lifted.webp',
      shows: 'The window shows a sunny sky, a muddy street, a broken branch, and a fallen power line. Mom holds up her phone; a bubble shows a green check mark. Alex points at the window. Mom holds up her other hand.',
      alt: { en: 'The warning is over, but they wait.', es: 'El aviso terminó, pero esperan.' } },
    neighbor: { file: '11-neighbor.webp',
      shows: 'On a sunny porch, Mr. Ruiz (a sloth in a striped sweater) stands by his door and smiles. Mom holds a jug of water. Alex waves.',
      alt: { en: 'Alex and Mom check on Mr. Ruiz.', es: 'Alex y mamá van a ver al señor Ruiz.' } },
    proud: { file: '12-proud.webp',
      shows: 'On a sunny day, Alex talks with an open hand. Leo and Riley listen. Mom laughs.',
      alt: { en: 'Alex tells Leo and Riley the flood rules.', es: 'Alex les cuenta a Leo y a Riley las reglas para las inundaciones.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'alert', pic: 'alert',
        en: ['It had rained for two days. Then Mom’s phone beeped with an alert: Flood Watch.', '“A flood watch means flooding could happen,” Mom said. “It is time to get ready, just in case.”'],
        es: ['Llevaba dos días lloviendo. Entonces el teléfono de mamá sonó con una alerta: Vigilancia de inundación.', '“Una vigilancia de inundación quiere decir que podría haber una inundación”, dijo mamá. “Es hora de prepararnos, por si acaso.”'] },
      { id: 'ready', pic: 'ready',
        en: ['Alex and Mom got ready.', 'They charged their phones and checked the go-bag. Mom found the flashlight and the radio.', 'Alex helped move boxes off the floor, in case water came inside.'],
        es: ['Alex y mamá se prepararon.', 'Cargaron los teléfonos y revisaron la mochila de emergencia. Mamá buscó la linterna y el radio.', 'Alex ayudó a subir las cajas del piso, por si entraba agua.'] },
      { id: 'warning', pic: 'warning',
        en: ['That afternoon, the phone beeped again. This time it said Flood Warning.', '“A warning means flooding is happening now, or will happen soon,” Mom said. “We stay inside, and we listen for updates.”'],
        es: ['Esa tarde, el teléfono volvió a sonar. Esta vez decía Aviso de inundación.', '“Un aviso quiere decir que ya hay una inundación, o que va a haber una muy pronto”, dijo mamá. “Nos quedamos adentro y escuchamos las noticias.”'] },
      { id: 'see', pic: 'see',
        en: ['Alex looked out the window. Brown water covered the street.', 'Leo and Riley from next door were at the edge of the water. Riley was poking it with a stick, and Leo was about to step in.'],
        es: ['Alex miró por la ventana. Agua café cubría la calle.', 'Leo y Riley, los vecinos, estaban en la orilla del agua. Riley la tocaba con un palo, y Leo estaba a punto de meterse.'] },
      { id: 'callback', pic: 'callback',
        en: ['“Mom! Leo and Riley are by the floodwater!” Alex said.', 'Mom and Alex hurried out to the sidewalk. “Leo! Riley! Come back from the water, please!” Mom called.', 'Alex waved, and Leo and Riley turned around.'],
        es: ['“¡Mamá! ¡Leo y Riley están junto al agua de la inundación!”, dijo Alex.', 'Mamá y Alex salieron rápido a la acera. “¡Leo! ¡Riley! ¡Aléjense del agua, por favor!”, les dijo mamá.', 'Alex les hizo señas, y Leo y Riley se dieron la vuelta.'] },
      { id: 'why', pic: 'why',
        en: ['“Floodwater is not safe to play in,” Mom said.', '“It can be deeper than it looks. It can hide holes and sharp things. It can be dirty and make you sick. And moving water can knock you down.”', '“We didn’t know that,” said Riley.'],
        es: ['“No es seguro jugar en el agua de una inundación”, dijo mamá.', '“Puede ser más profunda de lo que parece. Puede esconder hoyos y cosas filosas. Puede estar sucia y enfermarte. Y si corre, te puede tumbar.”', '“No lo sabíamos”, dijo Riley.'] },
      { id: 'car', pic: 'car',
        en: ['Just then, a car drove up the street toward the water.', 'Alex watched closely.'],
        es: ['En ese momento, un carro se acercó por la calle hacia el agua.', 'Alex miró con atención.'] },
      { id: 'turn', pic: 'turn',
        en: ['The driver stopped and turned around.', '“Good choice,” Mom said. “Just 12 inches of moving water can carry a car away. Turn around, don’t drown. That rule is for drivers, too.”'],
        es: ['El conductor se detuvo y se dio la vuelta.', '“Buena decisión”, dijo mamá. “Con solo 30 centímetros de agua que corre, un carro puede salir flotando. Date la vuelta, no te ahogues: esa regla también es para los conductores.”'] },
      { id: 'night', pic: 'night',
        en: ['That night, Alex and Mom listened to the radio for updates.', 'Mom went over the plan. “If water comes into the house, we go upstairs. If officials tell us to leave, we take the go-bag and leave right away.”', 'Alex kept the flashlight close.'],
        es: ['Esa noche, Alex y mamá escucharon el radio para saber las noticias.', 'Mamá repasó el plan. “Si entra agua a la casa, subimos al segundo piso. Si las autoridades nos dicen que salgamos, tomamos la mochila de emergencia y salimos enseguida.”', 'Alex tenía la linterna cerca.'] },
      { id: 'lifted', pic: 'lifted',
        en: ['In the morning, the rain had stopped. The phone said the warning was over.', '“Can we go outside and look?” Alex asked.', '“Not yet,” said Mom. “We wait until officials say it is safe. There can be mud, broken things, and fallen power lines. Never go near a fallen power line.”'],
        es: ['En la mañana, ya no llovía. El teléfono decía que el aviso había terminado.', '“¿Podemos salir a ver?”, preguntó Alex.', '“Todavía no”, dijo mamá. “Esperamos hasta que las autoridades digan que no hay peligro. Puede haber lodo, cosas rotas y cables eléctricos caídos. Nunca te acerques a un cable eléctrico caído.”'] },
      { id: 'neighbor', pic: 'neighbor',
        en: ['Later, officials said the street was safe again.', 'Alex and Mom checked on their neighbor, Mr. Ruiz. They brought him a jug of clean water.', '“Thank you for checking on me,” said Mr. Ruiz.'],
        es: ['Más tarde, las autoridades dijeron que la calle ya no tenía peligro.', 'Alex y mamá fueron a ver cómo estaba su vecino, el señor Ruiz. Le llevaron una jarra de agua limpia.', '“Gracias por venir a ver cómo estoy”, dijo el señor Ruiz.'] },
      { id: 'proud', pic: 'proud',
        en: ['That afternoon, Alex told Leo and Riley about floods.', '“A watch means get ready. A warning means flooding is happening. Stay out of floodwater. And turn around, don’t drown!”', 'Mom smiled. “You helped keep your friends safe today.”'],
        es: ['Esa tarde, Alex les contó a Leo y a Riley sobre las inundaciones.', '“Una vigilancia quiere decir: prepárate. Un aviso quiere decir que ya hay una inundación. No te metas en el agua de una inundación. ¡Y date la vuelta, no te ahogues!”', 'Mamá sonrió. “Hoy ayudaste a cuidar a tus amigos.”'] },
    ],
    questions: [
      { kind: 'recall', after: 'ready', look: 'ready',
        q: { en: 'What did Alex and Mom do to get ready?', es: '¿Qué hicieron Alex y mamá para prepararse?' },
        choices: [
          { icon: '🏖️', en: 'Packed for a trip to the beach', es: 'Empacaron para ir a la playa' },
          { ok: true, icon: '🎒', en: 'Charged phones, checked the go-bag, and moved boxes off the floor', es: 'Cargaron los teléfonos, revisaron la mochila de emergencia y subieron las cajas del piso' },
          { icon: '🚪', en: 'Opened all the doors and windows', es: 'Abrieron todas las puertas y ventanas' },
        ],
        hint: { en: 'Good try! Look at page {page:ready}.', es: '¡Buen intento! Mira la página {page:ready}.' },
        why: { en: 'Yes! Getting ready early means you are prepared if the water rises.', es: '¡Sí! Prepararse con tiempo ayuda si sube el agua.' } },
      { kind: 'vocab', after: 'warning', look: 'warning',
        q: { en: 'What is the difference between a flood watch and a flood warning?', es: '¿Cuál es la diferencia entre una vigilancia y un aviso de inundación?' },
        choices: [
          { icon: '🟰', en: 'They mean the same thing', es: 'Quieren decir lo mismo' },
          { icon: '👀', en: 'A watch means you go outside and watch the water', es: 'Una vigilancia quiere decir que sales a mirar el agua' },
          { ok: true, icon: '⚠️', en: 'A watch means flooding could happen; a warning means it is happening or will soon', es: 'Una vigilancia quiere decir que podría haber una inundación; un aviso quiere decir que ya hay una o que va a haber pronto' },
        ],
        hint: { en: 'Good try! Look at what Mom said on pages {page:alert} and {page:warning}.', es: '¡Buen intento! Mira lo que dijo mamá en las páginas {page:alert} y {page:warning}.' },
        why: { en: 'Yes! Watch: get ready. Warning: take action and stay safe.', es: '¡Sí! Vigilancia: prepárate. Aviso: actúa y cuídate.' } },
      { kind: 'cause', after: 'why', look: 'why',
        q: { en: 'Why is floodwater not safe to play in?', es: '¿Por qué no es seguro jugar en el agua de una inundación?' },
        choices: [
          { ok: true, icon: '🕳️', en: 'It can hide holes and sharp things, be dirty, and knock you down', es: 'Puede esconder hoyos y cosas filosas, estar sucia y tumbarte' },
          { icon: '🥶', en: 'It is too cold for swimming', es: 'Está muy fría para nadar' },
          { icon: '🌻', en: 'Grown-ups need the water for their gardens', es: 'Los adultos necesitan el agua para sus jardines' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:why}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:why}.' },
        why: { en: 'Yes! You cannot see what is under floodwater, and moving water is strong.', es: '¡Sí! No puedes ver lo que hay bajo el agua de una inundación, y el agua que corre es fuerte.' } },
      { kind: 'predict', after: 'car', reveal: 'turn',
        q: { en: 'A car is driving toward the floodwater. What do you think the driver will do?', es: 'Un carro va hacia el agua de la inundación. ¿Qué crees que hará el conductor?' },
        choices: [
          { icon: '💨', en: 'Drive fast through the water', es: 'Pasar rápido por el agua' },
          { clue: true, icon: '↩️', en: 'Stop and turn around', es: 'Detenerse y darse la vuelta' },
          { icon: '🅿️', en: 'Park in the middle of the water', es: 'Estacionarse en medio del agua' },
        ],
        clueWhy: { en: 'Good thinking! Turn around, don’t drown.', es: '¡Bien pensado! Date la vuelta, no te ahogues.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'lifted', look: 'lifted',
        q: { en: 'The warning was over. Why did Mom still say to wait?', es: 'El aviso había terminado. ¿Por qué mamá dijo que todavía había que esperar?' },
        choices: [
          { icon: '📖', en: 'Mom wanted to finish a book', es: 'Mamá quería terminar un libro' },
          { icon: '☀️', en: 'It was too sunny outside', es: 'Hacía mucho sol afuera' },
          { ok: true, icon: '⚡', en: 'There could still be mud, broken things, and fallen power lines', es: 'Todavía podía haber lodo, cosas rotas y cables eléctricos caídos' },
        ],
        hint: { en: 'Good try! Look at what Mom said on page {page:lifted}.', es: '¡Buen intento! Mira lo que dijo mamá en la página {page:lifted}.' },
        why: { en: 'Yes! After a flood, wait until officials say it is safe to go outside.', es: '¡Sí! Después de una inundación, espera hasta que las autoridades digan que no hay peligro.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'neighbor',
        q: { en: 'What did Alex and Mom do after officials said the street was safe?', es: '¿Qué hicieron Alex y mamá después de que las autoridades dijeron que la calle ya no tenía peligro?' },
        choices: [
          { ok: true, icon: '🏡', en: 'Checked on their neighbor, Mr. Ruiz', es: 'Fueron a ver a su vecino, el señor Ruiz' },
          { icon: '🌊', en: 'Went to play in the mud', es: 'Fueron a jugar en el lodo' },
          { icon: '⚡', en: 'Looked closely at the fallen power line', es: 'Fueron a mirar de cerca el cable caído' },
        ],
        hint: { en: 'Good try! Look at page {page:neighbor}.', es: '¡Buen intento! Mira la página {page:neighbor}.' },
        why: { en: 'Yes! After a flood, check on your neighbors, especially people who may need help.', es: '¡Sí! Después de una inundación, ve a ver cómo están tus vecinos, sobre todo quienes puedan necesitar ayuda.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙈', en: 'Floods are nothing to worry about', es: 'No hay que preocuparse por las inundaciones' },
          { ok: true, icon: '🌊', en: 'Get ready, stay out of floodwater, and wait until officials say it is safe', es: 'Prepárate, no te metas en el agua de una inundación y espera hasta que las autoridades digan que no hay peligro' },
          { icon: '🚗', en: 'Cars can drive through any water', es: 'Los carros pueden pasar por cualquier agua' },
        ],
        hint: { en: 'Good try! Look at what Alex said on the last page.', es: '¡Buen intento! Mira lo que dijo Alex en la última página.' },
        why: { en: 'Yes! Knowing the rules helped Alex keep friends safe.', es: '¡Sí! Saber las reglas le sirvió a Alex para cuidar a sus amigos.' } },
    ],
    learned: {
      en: ['A flood watch means flooding could happen: get ready. A flood warning means flooding is happening or will happen soon: stay inside and listen for updates.', 'Get ready: charge phones, check the go-bag, find a flashlight and radio, and move things off the floor.', 'Stay out of floodwater. It can be deeper than it looks, hide holes and sharp things, be dirty, and knock you down.', 'Turn around, don’t drown: just 12 inches of moving water can carry a car away.', 'After a flood, wait until officials say it is safe. Stay away from fallen power lines, and check on your neighbors.'],
      es: ['Una vigilancia de inundación quiere decir que podría haber una inundación: prepárate. Un aviso quiere decir que ya hay una inundación o que va a haber pronto: quédate adentro y escucha las noticias.', 'Prepárate: carga los teléfonos, revisa la mochila de emergencia, busca una linterna y un radio, y sube las cosas del piso.', 'No te metas en el agua de una inundación. Puede ser más profunda de lo que parece, esconder hoyos y cosas filosas, estar sucia y tumbarte.', 'Date la vuelta, no te ahogues: solo 30 centímetros de agua que corre pueden llevarse un carro.', 'Después de una inundación, espera hasta que las autoridades digan que no hay peligro. Aléjate de los cables eléctricos caídos y ve a ver cómo están tus vecinos.'],
    },
  };

  BOOK_STORIES['rainyweather-safety--flood-warning'] = {
    topic: 'rainyweather-safety',
    title: { en: 'Flood Warning', es: 'Aviso de inundación' },
    blurb: { en: 'A new story: Alex and Mom get ready for a flood, keep friends out of floodwater, and wait until it is safe.', es: 'Un cuento nuevo: Alex y mamá se preparan para una inundación, alejan a sus amigos del agua y esperan hasta que no haya peligro.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
