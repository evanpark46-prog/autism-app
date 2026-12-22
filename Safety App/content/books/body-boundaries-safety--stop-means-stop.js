/* ==========================================================================
   Hero Stories: "Stop Means Stop" — an ORIGINAL picture book for the Body
   Boundaries lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Cousin Sam comes over. Alex and Sam play "Bear Cubs" in a pillow fort,
   rolling and wrestling. Then Sam grabs Alex in a tight bear hug and won't
   let go. Alex says "Stop"; Sam laughs, "Just one more!" Alex uses a strong
   voice, holds up a hand ("STOP! I don't like that."), wiggles free and
   steps away, then tells Aunt Rita. Aunt Rita thanks Alex: stop means stop,
   even in a game. Sam says sorry; they make a game rule (anyone says stop,
   everyone stops, then asks "Want to keep playing?"). Later Sam says
   "Stop! I need a break," and Alex stops right away.

   Guidance (body-safety / consent education for early elementary, e.g.
   Committee for Children, NSPCC "Talk PANTS", AAP): your body belongs to
   you; you can say stop to any touch, even in play and even with family;
   use a strong voice and move away; tell a trusted adult if someone doesn't
   stop; telling is not tattling; respect other people's "stop" too.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/body-boundaries-safety--stop-means-stop/, painted from the Hero
   Movie world by videos/books/body-stop.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) holds up one hand like a stop sign, smiling and strong. Cousin Sam (a tan bunny with curly hair in a pink hoodie) smiles beside Alex.',
      alt: { en: 'Alex holds up a hand for “stop.” Sam smiles.', es: 'Alex levanta la mano para decir “alto”. Sam sonríe.' } },
    visit: { file: '01-visit.webp',
      shows: 'In the living room, Aunt Rita (a bunny in a red striped top) waves. Sam and Alex grin at each other.',
      alt: { en: 'Sam and Aunt Rita come to visit.', es: 'Sam y la tía Rita vienen de visita.' } },
    play: { file: '02-play.webp',
      shows: 'Alex and Sam crouch low on the rug like bear cubs, arms out, laughing.',
      alt: { en: 'Alex and Sam play “Bear Cubs.”', es: 'Alex y Sam juegan a los “Ositos”.' } },
    squeeze: { file: '03-squeeze.webp',
      shows: 'Sam holds Alex in a tight bear hug, laughing. Alex looks worried, arms pinned.',
      alt: { en: 'Sam squeezes Alex in a tight bear hug.', es: 'Sam aprieta a Alex con un abrazo de oso muy fuerte.' } },
    stop1: { file: '04-stop1.webp',
      shows: 'Still in the bear hug, Alex says something with a worried face. Sam keeps laughing.',
      alt: { en: 'Alex says “Stop,” but Sam keeps squeezing.', es: 'Alex dice “Alto”, pero Sam sigue apretando.' } },
    loud: { file: '05-loud.webp',
      shows: 'Alex has stepped away and holds up one hand like a stop sign, with a strong, serious face. Sam looks surprised.',
      alt: { en: 'Alex says, “STOP! I don’t like that.”', es: 'Alex dice: “¡ALTO! No me gusta”.' } },
    upset: { file: '06-upset.webp',
      shows: 'Alex stands apart, looking upset. Sam shrugs with open hands.',
      alt: { en: 'Alex feels upset. Sam says it was a game.', es: 'Alex se siente mal. Sam dice que era un juego.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex talks to Aunt Rita with an open hand. Aunt Rita bends down a little and listens.',
      alt: { en: 'Alex tells Aunt Rita what happened.', es: 'Alex le cuenta a la tía Rita lo que pasó.' } },
    thanks: { file: '08-thanks.webp',
      shows: 'Aunt Rita talks kindly to Alex, palm open. Alex listens and looks calmer.',
      alt: { en: 'Aunt Rita thanks Alex for telling.', es: 'La tía Rita le da las gracias a Alex por contarle.' } },
    sorry: { file: '09-sorry.webp',
      shows: 'Sam looks down, a little sad, and talks to Alex. Aunt Rita stands nearby. Alex listens.',
      alt: { en: 'Sam says sorry.', es: 'Sam pide perdón.' } },
    rule: { file: '10-rule.webp',
      shows: 'Aunt Rita, Sam and Alex stand together. Alex talks with an open hand; Sam nods with a smile.',
      alt: { en: 'They make a game rule.', es: 'Hacen una regla para el juego.' } },
    break: { file: '11-break.webp',
      shows: 'Sam holds up a hand like a stop sign, laughing a little. Alex, who was chasing, has stopped with arms down.',
      alt: { en: 'Sam says “Stop!” and Alex stops right away.', es: 'Sam dice “¡Alto!” y Alex se detiene enseguida.' } },
    cheer: { file: '12-cheer.webp',
      shows: 'Alex and Sam laugh together. Aunt Rita smiles behind them.',
      alt: { en: 'Alex and Sam laugh together.', es: 'Alex y Sam se ríen juntos.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'visit', pic: 'visit',
        en: ['On Saturday, Alex’s cousin Sam came over with Aunt Rita.', 'Alex and Sam love to play together.'],
        es: ['El sábado, Sam, el primo de Alex, vino de visita con la tía Rita.', 'A Alex y a Sam les encanta jugar juntos.'] },
      { id: 'play', pic: 'play',
        en: ['They built a pillow fort and played “Bear Cubs.”', 'They growled, rolled on the rug and laughed.'],
        es: ['Hicieron un fuerte de almohadas y jugaron a los “Ositos”.', 'Gruñían, rodaban por la alfombra y se reían.'] },
      { id: 'squeeze', pic: 'squeeze',
        en: ['Then Sam grabbed Alex in a tight bear hug and did not let go.', 'It squeezed too hard.', 'The game was not fun for Alex anymore.'],
        es: ['Luego Sam agarró a Alex con un abrazo de oso muy fuerte y no soltaba a Alex.', 'Apretaba demasiado.', 'El juego ya no era divertido para Alex.'] },
      { id: 'stop1', pic: 'stop1',
        en: ['“Stop,” said Alex.', 'But Sam laughed. “Just one more!”', 'Sam squeezed again.'],
        es: ['“Alto”, dijo Alex.', 'Pero Sam se rió. “¡Solo una vez más!”', 'Sam volvió a apretar.'] },
      { id: 'loud', pic: 'loud',
        en: ['Alex used a strong voice and held up a hand.', '“STOP! I don’t like that.”', 'Then Alex wiggled free and stepped away.'],
        es: ['Alex usó una voz fuerte y levantó la mano.', '“¡ALTO! No me gusta”.', 'Luego Alex se soltó y se alejó.'] },
      { id: 'upset', pic: 'upset',
        en: ['Alex’s heart was beating fast. Alex felt upset.', 'Sam shrugged. “It’s just a game!”', 'Alex knew what to do next: tell a grown-up.'],
        es: ['El corazón de Alex latía rápido. Alex se sentía mal.', 'Sam se encogió de hombros. “¡Es solo un juego!”', 'Alex sabía qué hacer: contarle a un adulto.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex went to Aunt Rita.', '“I said stop, and Sam did not stop. I did not like it.”'],
        es: ['Alex fue con la tía Rita.', '“Dije alto, y Sam no se detuvo. No me gustó”.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['Aunt Rita listened.', '“Thank you for telling me,” she said. “Your body belongs to you. Stop means stop, even in a game.”'],
        es: ['La tía Rita escuchó.', '“Gracias por contarme”, dijo. “Tu cuerpo es tuyo. Alto quiere decir alto, aun en un juego”.'] },
      { id: 'sorry', pic: 'sorry',
        en: ['Aunt Rita talked with Sam.', 'Sam looked at Alex. “Sorry. Next time, I will stop when you say stop.”'],
        es: ['La tía Rita habló con Sam.', 'Sam miró a Alex. “Perdón. La próxima vez, me detengo cuando digas alto”.'] },
      { id: 'rule', pic: 'rule',
        en: ['Together they made a game rule.', 'When anyone says “stop,” everybody stops right away.', 'Then you ask, “Do you want to keep playing?”'],
        es: ['Juntos hicieron una regla para el juego.', 'Cuando alguien dice “alto”, todos se detienen enseguida.', 'Luego preguntas: “¿Quieres seguir jugando?”'] },
      { id: 'break', pic: 'break',
        en: ['Later, Alex was the bear and chased Sam around the fort.', '“Stop! I need a break,” said Sam.', 'Alex stopped right away.'],
        es: ['Más tarde, Alex era el oso y perseguía a Sam alrededor del fuerte.', '“¡Alto! Necesito un descanso”, dijo Sam.', 'Alex se detuvo enseguida.'] },
      { id: 'cheer', pic: 'cheer',
        en: ['“Thanks!” said Sam.', '“Do you want to keep playing?” asked Alex.', '“Yes!” They both laughed. Stop means stop, for everyone.'],
        es: ['“¡Gracias!”, dijo Sam.', '“¿Quieres seguir jugando?”, preguntó Alex.', '“¡Sí!” Los dos se rieron. Alto quiere decir alto, para todos.'] },
    ],
    questions: [
      { kind: 'recall', after: 'play', look: 'play',
        q: { en: 'What game did Alex and Sam play?', es: '¿A qué jugaron Alex y Sam?' },
        choices: [
          { ok: true, icon: '🐻', en: '“Bear Cubs” in a pillow fort', es: 'A los “Ositos” en un fuerte de almohadas' },
          { icon: '⚽', en: 'Soccer in the park', es: 'Fútbol en el parque' },
          { icon: '🎲', en: 'A board game', es: 'Un juego de mesa' },
        ],
        hint: { en: 'Good try! Look at page {page:play}.', es: '¡Buen intento! Mira la página {page:play}.' },
        why: { en: 'Yes! They built a pillow fort and played “Bear Cubs.”', es: '¡Sí! Hicieron un fuerte de almohadas y jugaron a los “Ositos”.' } },
      { kind: 'feeling', after: 'squeeze', look: 'squeeze',
        q: { en: 'How did Alex feel when Sam would not let go?', es: '¿Qué sintió Alex cuando Sam no dejaba de apretar?' },
        choices: [
          { ok: true, icon: '😣', en: 'Uncomfortable', es: 'Incomodidad' },
          { icon: '😄', en: 'Happy', es: 'Alegría' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at page {page:squeeze}.', es: '¡Buen intento! Mira la página {page:squeeze}.' },
        why: { en: 'Yes! The hug squeezed too hard, and it was not fun anymore.', es: '¡Sí! El abrazo apretaba demasiado, y ya no era divertido.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '📖', en: 'The story says the game was not fun for Alex anymore', es: 'El cuento dice que el juego ya no era divertido para Alex' },
            { icon: '🍪', en: 'Alex asked for a snack', es: 'Alex pidió algo de comer' },
            { icon: '🎵', en: 'Alex started to sing', es: 'Alex se puso a cantar' },
          ],
          hint: { en: 'Look at page {page:squeeze}.', es: 'Mira la página {page:squeeze}.' },
          why: { en: 'Right! The words and Alex’s worried face are clues.', es: '¡Correcto! Las palabras y la cara preocupada de Alex son pistas.' } } },
      { kind: 'predict', after: 'stop1', reveal: 'loud',
        q: { en: 'Sam did not stop. What do you think Alex will do next?', es: 'Sam no se detuvo. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '✋', en: 'Say “STOP” in a strong voice and move away', es: 'Decir “ALTO” con voz fuerte y alejarse' },
          { icon: '🤐', en: 'Stay quiet and wait', es: 'Quedarse en silencio y esperar' },
          { icon: '👊', en: 'Hit Sam', es: 'Pegarle a Sam' },
        ],
        clueWhy: { en: 'Good thinking! A strong voice and moving away keep you safe.', es: '¡Bien pensado! Una voz fuerte y alejarte te mantienen a salvo.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'cause', after: 'tell', look: 'tell',
        q: { en: 'Why did Alex tell Aunt Rita?', es: '¿Por qué Alex le contó a la tía Rita?' },
        choices: [
          { ok: true, icon: '🗣️', en: 'Alex said stop, and Sam did not stop', es: 'Alex dijo alto, y Sam no se detuvo' },
          { icon: '🍎', en: 'Alex wanted a snack', es: 'Alex quería algo de comer' },
          { icon: '🏠', en: 'Alex wanted Sam to go home', es: 'Alex quería que Sam se fuera a casa' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:tell}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:tell}.' },
        why: { en: 'Yes! When someone does not stop, tell a grown-up you trust.', es: '¡Sí! Cuando alguien no se detiene, cuéntale a un adulto de confianza.' } },
      { kind: 'vocab', after: 'rule', look: 'rule',
        q: { en: 'What does “Stop means stop” mean?', es: '¿Qué quiere decir “Alto quiere decir alto”?' },
        choices: [
          { ok: true, icon: '🛑', en: 'When someone says stop, you stop right away', es: 'Cuando alguien dice alto, te detienes enseguida' },
          { icon: '🔁', en: 'You stop after one more time', es: 'Te detienes después de una vez más' },
          { icon: '🧑', en: 'You only stop if a grown-up says so', es: 'Solo te detienes si lo dice un adulto' },
        ],
        hint: { en: 'Good try! Look at the game rule on page {page:rule}.', es: '¡Buen intento! Mira la regla del juego en la página {page:rule}.' },
        why: { en: 'Yes! Stop means stop right away, not “one more.”', es: '¡Sí! Alto quiere decir detenerse enseguida, no “una vez más”.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'break',
        q: { en: 'What did Alex do when Sam said, “Stop! I need a break”?', es: '¿Qué hizo Alex cuando Sam dijo: “¡Alto! Necesito un descanso”?' },
        choices: [
          { ok: true, icon: '🛑', en: 'Alex stopped right away', es: 'Alex se detuvo enseguida' },
          { icon: '🏃', en: 'Alex kept chasing Sam', es: 'Alex siguió persiguiendo a Sam' },
          { icon: '🐻', en: 'Alex gave Sam a tight bear hug', es: 'Alex le dio a Sam un abrazo de oso muy fuerte' },
        ],
        hint: { en: 'Good try! Look at page {page:break}.', es: '¡Buen intento! Mira la página {page:break}.' },
        why: { en: 'Yes! Alex followed the game rule and stopped right away.', es: '¡Sí! Alex siguió la regla del juego y se detuvo enseguida.' } },
      { kind: 'theme', look: 'cheer',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '✋', en: 'Stop means stop, even in a game, and you can tell a grown-up', es: 'Alto quiere decir alto, aun en un juego, y puedes contarle a un adulto' },
          { icon: '🚫', en: 'Never play with your cousins', es: 'Nunca juegues con tus primos' },
          { icon: '🤫', en: 'Keep it to yourself when a game goes wrong', es: 'No le cuentes a nadie cuando un juego sale mal' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! Everyone’s “stop” matters, and grown-ups can help.', es: '¡Sí! El “alto” de cada persona importa, y los adultos pueden ayudar.' } },
    ],
    learned: {
      en: ['Your body belongs to you, even when you are playing.', 'You can say “Stop” to any touch you don’t like, even with family.', 'If someone doesn’t stop, use a strong voice, hold up a hand and move away.', 'Then tell a grown-up you trust. Telling is not tattling.', 'Stop means stop, for everyone. When a friend says stop, stop right away.', 'Ask, “Do you want to keep playing?”'],
      es: ['Tu cuerpo es tuyo, aun cuando estás jugando.', 'Puedes decir “Alto” a cualquier toque que no te guste, aun en tu familia.', 'Si alguien no se detiene, usa una voz fuerte, levanta la mano y aléjate.', 'Luego cuéntale a un adulto de confianza. Contar no es acusar.', 'Alto quiere decir alto, para todos. Cuando un amigo dice alto, detente enseguida.', 'Pregunta: “¿Quieres seguir jugando?”'],
    },
  };

  BOOK_STORIES['body-boundaries-safety--stop-means-stop'] = {
    topic: 'body-boundaries-safety',
    title: { en: 'Stop Means Stop', es: 'Alto quiere decir alto' },
    blurb: { en: 'A new story: a game of “Bear Cubs” gets too rough, and Alex and cousin Sam learn the most important game rule.', es: 'Un cuento nuevo: un juego de “Ositos” se pone demasiado brusco, y Alex y su primo Sam aprenden la regla más importante del juego.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
