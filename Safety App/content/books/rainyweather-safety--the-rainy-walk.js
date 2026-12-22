/* ==========================================================================
   Hero Stories: "The Rainy Walk" — an ORIGINAL picture book for the
   Rainy Weather lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Alex and Dad walk to the library on a rainy Saturday. Dad gives Alex a
   bright raincoat so drivers can see Alex. The sidewalk is slippery, so they
   walk. A car splashes through a puddle; they are standing back from the
   curb, and Dad explains that wet roads make it harder for cars to stop.
   Muddy water runs across the sidewalk; Alex wants to jump in, but Dad says
   "Turn around, don't drown!" and they take another street. Near the
   library, thunder rumbles; Alex says the rule and they go inside. Ms. Rosa
   the librarian has them wait away from the big window. The rain stops but
   they wait 30 minutes after the last thunder. On the way home Alex walks
   around puddles and stays back from the curb.

   Guidance (National Weather Service "Turn Around, Don't Drown" and "When
   Thunder Roars, Go Indoors"; Ready.gov floods and thunderstorms; NHTSA
   pedestrian safety): wear bright colors in rain; walk on wet ground; stay
   back from the curb (cars splash and need longer to stop on wet roads);
   never walk or play in moving water — even shallow moving water can knock
   you down — turn around and find another way; go inside when you hear
   thunder, away from windows; wait 30 minutes after the last thunder.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/rainyweather-safety--the-rainy-walk/, painted from the Hero
   Movie world by videos/books/rain-walk.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On a rainy street, Alex (lavender-white bunny, yellow raincoat) holds a red umbrella and grins. Dad (bunny in a green sweater and straw hat) holds a blue umbrella and smiles.',
      alt: { en: 'Alex and Dad walk in the rain with umbrellas.', es: 'Alex y papá caminan bajo la lluvia con paraguas.' } },
    coat: { file: '01-coat.webp',
      shows: 'Inside by the front door, Dad holds out a bright yellow raincoat to Alex. Alex grins and reaches for it.',
      alt: { en: 'Dad gives Alex a bright yellow raincoat.', es: 'Papá le da a Alex un impermeable amarillo.' } },
    walk: { file: '02-walk.webp',
      shows: 'On the wet sidewalk in the rain, Alex runs ahead with a red umbrella. Dad walks behind with a blue umbrella and talks.',
      alt: { en: 'Alex starts to run on the wet sidewalk.', es: 'Alex empieza a correr en la acera mojada.' } },
    splash: { file: '03-splash.webp',
      shows: 'In the rain, a green car drives through a puddle in the road and water splashes up. Alex and Dad stand far back on the sidewalk, away from the curb.',
      alt: { en: 'A car splashes through a puddle. Alex and Dad stay back.', es: 'Un carro salpica al pasar por un charco. Alex y papá se quedan lejos.' } },
    water: { file: '04-water.webp',
      shows: 'In the rain, muddy water runs across the sidewalk and spills over the curb into the road. Alex grins at the water. Dad looks worried.',
      alt: { en: 'Muddy water runs across the sidewalk.', es: 'Agua con lodo corre por la acera.' } },
    around: { file: '05-around.webp',
      shows: 'Alex and Dad turn and walk the other way, away from the running water. Dad talks.',
      alt: { en: 'Alex and Dad turn around and go another way.', es: 'Alex y papá se dan la vuelta y van por otro camino.' } },
    rumble: { file: '06-rumble.webp',
      shows: 'Dark storm clouds fill the sky, and jagged lines show the sound of thunder. Alex looks up and talks. Dad walks quickly.',
      alt: { en: 'Thunder rumbles.', es: 'Retumba un trueno.' } },
    library: { file: '07-library.webp',
      shows: 'Inside the library, the round window shows rain. Ms. Rosa (a hawk in a purple cardigan) smiles and holds out an open hand. Alex and Dad smile.',
      alt: { en: 'Ms. Rosa welcomes Alex and Dad into the library.', es: 'La señora Rosa recibe a Alex y a papá en la biblioteca.' } },
    read: { file: '08-read.webp',
      shows: 'In the library by the bookshelves, Alex and Dad each hold a blue book and read. Through the round window, lightning flashes.',
      alt: { en: 'Alex and Dad read while the storm goes by.', es: 'Alex y papá leen mientras pasa la tormenta.' } },
    stopped: { file: '09-stopped.webp',
      shows: 'The round window shows a gray sky with no rain. Jagged lines by the window show thunder. Alex points at the window and talks. Dad talks.',
      alt: { en: 'The rain stopped, but there is still thunder.', es: 'Dejó de llover, pero todavía truena.' } },
    safe: { file: '10-safe.webp',
      shows: 'The round window shows a sunny sky. A clock on the wall shows half past three. Dad points up at the clock. Alex grins.',
      alt: { en: 'Thirty minutes with no thunder. Now it is safe.', es: 'Treinta minutos sin truenos. Ahora no hay peligro.' } },
    home: { file: '11-home.webp',
      shows: 'The sun is out. Alex and Dad walk home on the wet sidewalk. There are puddles on the sidewalk.',
      alt: { en: 'Alex and Dad walk home in the sunshine.', es: 'Alex y papá caminan a casa con sol.' } },
    proud: { file: '12-proud.webp',
      shows: 'At home by the front door, the yellow raincoat hangs on a hook. Alex laughs and talks with an open hand. Dad laughs.',
      alt: { en: 'Alex says the rainy day rules.', es: 'Alex dice las reglas para los días de lluvia.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'coat', pic: 'coat',
        en: ['It was a rainy Saturday. Alex and Dad were going to walk to the library.', 'Dad gave Alex a bright yellow raincoat. “Bright colors help drivers see you in the rain,” Dad said.'],
        es: ['Era un sábado de lluvia. Alex y papá iban a caminar a la biblioteca.', 'Papá le dio a Alex un impermeable amarillo y brillante. “Los colores brillantes ayudan a que los conductores te vean cuando llueve”, dijo papá.'] },
      { id: 'walk', pic: 'walk',
        en: ['The sidewalk was wet and slippery.', 'Alex started to run. “Walk, please,” said Dad. “Wet ground is slippery. You could slip and fall.”'],
        es: ['La acera estaba mojada y resbalosa.', 'Alex empezó a correr. “Camina, por favor”, dijo papá. “El suelo mojado resbala. Te puedes resbalar y caer.”'] },
      { id: 'splash', pic: 'splash',
        en: ['A car drove through a big puddle in the road. SPLASH!', 'Alex and Dad were standing far back from the curb, so the water did not reach them.', '“Wet roads make it harder for cars to stop,” Dad said. “That is why we stay back from the curb.”'],
        es: ['Un carro pasó por un charco grande en la calle. ¡SPLASH!', 'Alex y papá estaban lejos del borde de la acera, así que el agua no les llegó.', '“Con la calle mojada, a los carros les cuesta más frenar”, dijo papá. “Por eso nos quedamos lejos del borde.”'] },
      { id: 'water', pic: 'water',
        en: ['Up ahead, muddy water was running across the sidewalk.', '“Look!” said Alex. “Can I jump in it?”'],
        es: ['Más adelante, agua con lodo corría por la acera.', '“¡Mira!”, dijo Alex. “¿Puedo saltar ahí?”'] },
      { id: 'around', pic: 'around',
        en: ['Dad stopped. “Turn around, don’t drown!” Dad said.', '“Moving water is stronger than it looks. It can knock you down. Let’s go a different way.”', 'So they turned around and took another street.'],
        es: ['Papá se detuvo. “¡Date la vuelta, no te ahogues!”, dijo papá.', '“El agua que corre es más fuerte de lo que parece. Te puede tumbar. Vamos por otro camino.”', 'Así que se dieron la vuelta y tomaron otra calle.'] },
      { id: 'rumble', pic: 'rumble',
        en: ['They were almost at the library. Then Alex heard a rumble.', '“Thunder!” said Alex. “When thunder roars, go indoors!”', 'They walked quickly to the library doors.'],
        es: ['Ya casi llegaban a la biblioteca. Entonces Alex oyó un retumbo.', '“¡Un trueno!”, dijo Alex. “¡Cuando truena, hay que entrar!”', 'Caminaron rápido hasta la puerta de la biblioteca.'] },
      { id: 'library', pic: 'library',
        en: ['Inside, Ms. Rosa the librarian smiled.', '“Come in! You can wait here,” she said. “Let’s stay away from the big window while the storm goes by.”'],
        es: ['Adentro, la bibliotecaria, la señora Rosa, sonrió.', '“¡Pasen! Pueden esperar aquí”, dijo. “Vamos a alejarnos de la ventana grande mientras pasa la tormenta.”'] },
      { id: 'read', pic: 'read',
        en: ['Alex and Dad picked books and read.', 'Outside, lightning flashed and thunder boomed. But inside, they were safe.'],
        es: ['Alex y papá escogieron libros y leyeron.', 'Afuera, los relámpagos brillaban y los truenos retumbaban. Pero adentro no había peligro.'] },
      { id: 'stopped', pic: 'stopped',
        en: ['Soon the rain stopped. “Can we go now?” Alex asked.', '“Not yet,” said Dad. “We just heard thunder. We wait 30 minutes after the last thunder.”'],
        es: ['Pronto dejó de llover. “¿Ya nos podemos ir?”, preguntó Alex.', '“Todavía no”, dijo papá. “Acabamos de oír un trueno. Esperamos 30 minutos después del último trueno.”'] },
      { id: 'safe', pic: 'safe',
        en: ['Dad watched the clock. Thirty minutes went by with no thunder.', '“Now it is safe to go,” Dad said.'],
        es: ['Papá miró el reloj. Pasaron treinta minutos sin truenos.', '“Ahora sí nos podemos ir sin peligro”, dijo papá.'] },
      { id: 'home', pic: 'home',
        en: ['On the way home, the sun came out.', 'Alex walked carefully around the puddles and stayed back from the curb.'],
        es: ['De regreso a casa, salió el sol.', 'Alex caminó con cuidado alrededor de los charcos y se quedó lejos del borde de la acera.'] },
      { id: 'proud', pic: 'proud',
        en: ['At home, Alex hung up the raincoat.', '“I know the rainy day rules!” Alex said. “Walk. Stay back from the curb. Turn around at moving water. And when thunder roars, go indoors!”', '“You know them all!” said Dad.'],
        es: ['En casa, Alex colgó el impermeable.', '“¡Ya sé las reglas para los días de lluvia!”, dijo Alex. “Caminar. Quedarse lejos del borde de la acera. Darse la vuelta si el agua corre. ¡Y cuando truena, hay que entrar!”', '“¡Te las sabes todas!”, dijo papá.'] },
    ],
    questions: [
      { kind: 'recall', after: 'coat', look: 'coat',
        q: { en: 'Why did Dad give Alex a bright yellow raincoat?', es: '¿Por qué papá le dio a Alex un impermeable amarillo y brillante?' },
        choices: [
          { icon: '🎂', en: 'It was Alex’s birthday', es: 'Era el cumpleaños de Alex' },
          { ok: true, icon: '🚗', en: 'So drivers can see Alex in the rain', es: 'Para que los conductores vean a Alex cuando llueve' },
          { icon: '👕', en: 'To match Dad’s sweater', es: 'Para combinar con el suéter de papá' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:coat}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:coat}.' },
        why: { en: 'Yes! Bright colors help drivers see you on a dark, rainy day.', es: '¡Sí! Los colores brillantes ayudan a que los conductores te vean en un día oscuro y lluvioso.' } },
      { kind: 'vocab', after: 'walk', look: 'walk',
        q: { en: 'What does “slippery” mean?', es: '¿Qué quiere decir “resbaloso”?' },
        choices: [
          { icon: '🏜️', en: 'Very dry', es: 'Muy seco' },
          { icon: '🔥', en: 'Very hot', es: 'Muy caliente' },
          { ok: true, icon: '⛸️', en: 'Easy to slide and fall on', es: 'Que te puedes deslizar y caer' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:walk}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:walk}.' },
        why: { en: 'Yes! Wet ground is slippery, so walk. Don’t run.', es: '¡Sí! El suelo mojado resbala, así que camina. No corras.' } },
      { kind: 'cause', after: 'splash', look: 'splash',
        q: { en: 'Why did Alex and Dad stay back from the curb?', es: '¿Por qué Alex y papá se quedaron lejos del borde de la acera?' },
        choices: [
          { ok: true, icon: '🚗', en: 'Cars splash, and wet roads make it harder for cars to stop', es: 'Los carros salpican, y con la calle mojada les cuesta más frenar' },
          { icon: '🐦', en: 'To look at the birds', es: 'Para ver los pájaros' },
          { icon: '🧹', en: 'The curb was dirty', es: 'El borde estaba sucio' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:splash}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:splash}.' },
        why: { en: 'Yes! Stay back from the curb on rainy days. Cars need more room to stop.', es: '¡Sí! Quédate lejos del borde de la acera cuando llueve. Los carros necesitan más espacio para frenar.' } },
      { kind: 'predict', after: 'water', reveal: 'around',
        q: { en: 'Water is running across the sidewalk. What do you think Dad will do?', es: 'El agua corre por la acera. ¿Qué crees que hará papá?' },
        choices: [
          { icon: '🦘', en: 'Let Alex jump in the water', es: 'Dejar que Alex salte en el agua' },
          { icon: '🥾', en: 'Walk right through the water', es: 'Caminar por el agua' },
          { clue: true, icon: '↩️', en: 'Turn around and go a different way', es: 'Darse la vuelta e ir por otro camino' },
        ],
        clueWhy: { en: 'Good thinking! Moving water can knock you down.', es: '¡Bien pensado! El agua que corre te puede tumbar.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'library', look: 'library',
        q: { en: 'Why did Ms. Rosa say to stay away from the big window?', es: '¿Por qué la señora Rosa dijo que se alejaran de la ventana grande?' },
        choices: [
          { icon: '📚', en: 'The best books are far from the window', es: 'Los mejores libros están lejos de la ventana' },
          { ok: true, icon: '⛈️', en: 'It is safer away from windows during a storm', es: 'Es más seguro estar lejos de las ventanas durante una tormenta' },
          { icon: '🌞', en: 'The window was too sunny', es: 'Entraba mucho sol por la ventana' },
        ],
        hint: { en: 'Good try! Look at page {page:library}. What was happening outside?', es: '¡Buen intento! Mira la página {page:library}. ¿Qué pasaba afuera?' },
        why: { en: 'Yes! During a thunderstorm, stay inside and away from windows.', es: '¡Sí! Durante una tormenta eléctrica, quédate adentro y lejos de las ventanas.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'safe',
        q: { en: 'What did Alex and Dad do after the rain stopped?', es: '¿Qué hicieron Alex y papá después de que dejó de llover?' },
        choices: [
          { icon: '🏃', en: 'Ran outside right away', es: 'Salieron corriendo enseguida' },
          { ok: true, icon: '🕒', en: 'Waited 30 minutes after the last thunder', es: 'Esperaron 30 minutos después del último trueno' },
          { icon: '💦', en: 'Jumped in the running water', es: 'Saltaron en el agua que corría' },
        ],
        hint: { en: 'Good try! Look at pages {page:stopped} and {page:safe}.', es: '¡Buen intento! Mira las páginas {page:stopped} y {page:safe}.' },
        why: { en: 'Yes! The rain stopped, but they waited until there was no thunder for 30 minutes.', es: '¡Sí! Dejó de llover, pero esperaron hasta que pasaron 30 minutos sin truenos.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🏠', en: 'Never go outside when it rains', es: 'Nunca salgas cuando llueve' },
          { icon: '💦', en: 'Puddles and running water are fun to play in', es: 'Es divertido jugar en los charcos y en el agua que corre' },
          { ok: true, icon: '☔', en: 'Rainy days have safety rules that help you stay safe', es: 'Los días de lluvia tienen reglas que te ayudan a cuidarte' },
        ],
        hint: { en: 'Good try! Look at what Alex said on the last page.', es: '¡Buen intento! Mira lo que dijo Alex en la última página.' },
        why: { en: 'Yes! Walk, stay back from the curb, turn around at moving water, and go indoors when thunder roars.', es: '¡Sí! Camina, quédate lejos del borde de la acera, date la vuelta si el agua corre, y cuando truena, entra.' } },
    ],
    learned: {
      en: ['Wear bright colors in the rain so drivers can see you.', 'Wet ground is slippery. Walk, don’t run.', 'Stay back from the curb. Cars splash, and wet roads make it harder for cars to stop.', 'Turn around, don’t drown: never walk or play in moving water. Find another way.', 'When thunder roars, go indoors. Stay away from windows, and wait 30 minutes after the last thunder.'],
      es: ['Usa colores brillantes cuando llueve para que los conductores te vean.', 'El suelo mojado resbala. Camina, no corras.', 'Quédate lejos del borde de la acera. Los carros salpican, y con la calle mojada les cuesta más frenar.', 'Date la vuelta, no te ahogues: nunca camines ni juegues en agua que corre. Busca otro camino.', 'Cuando truena, entra. Aléjate de las ventanas y espera 30 minutos después del último trueno.'],
    },
  };

  BOOK_STORIES['rainyweather-safety--the-rainy-walk'] = {
    topic: 'rainyweather-safety',
    title: { en: 'The Rainy Walk', es: 'Una caminata bajo la lluvia' },
    blurb: { en: 'A new story: Alex and Dad walk to the library in the rain and use the rainy day safety rules.', es: 'Un cuento nuevo: Alex y papá caminan a la biblioteca bajo la lluvia y siguen las reglas para los días de lluvia.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
