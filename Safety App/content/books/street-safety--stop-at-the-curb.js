/* ==========================================================================
   Hero Stories: "Stop at the Curb" — an ORIGINAL picture book for the
   Crossing the Street Safely lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex and Grandma walk to the mailbox. At a driveway, a parked car's white
   back-up lights turn on and it beeps, so Grandma and Alex stop and wait
   until the lights go off. Alex mails the letter. Alex's ball bounces away
   and rolls into the street. Alex stops at the curb and calls Grandma. A car
   drives by right then. Grandma looks left, right and left again, then gets
   the ball while Alex waits on the sidewalk. High five: "Stop at the curb!"

   Safety guidance (NHTSA child pedestrian safety; Safe Kids Worldwide;
   AAP): young children should walk with an adult and hold hands near
   streets; stop at the curb (the edge of the street); never run into the
   street after a ball or toy — ask a grown-up; white lights on a car mean it
   is backing up, so stop and wait; look left, right and left again.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/street-safety--stop-at-the-curb/, painted from the Hero Movie
   world by videos/books/street-curb.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) and Grandma (bunny with glasses, a white bun and a lilac cardigan) hold hands on the sidewalk by the street. Alex holds a red ball.',
      alt: { en: 'Alex and Grandma hold hands by the street.', es: 'Alex y la abuela van de la mano junto a la calle.' } },
    walk: { file: '01-walk.webp',
      shows: 'Grandma and Alex walk along the sidewalk holding hands. Grandma carries a letter. Alex carries a red ball.',
      alt: { en: 'Alex and Grandma walk on the sidewalk.', es: 'Alex y la abuela caminan por la acera.' } },
    lights: { file: '02-lights.webp',
      shows: 'Next to a driveway, a parked car has bright white lights on at the back. A bubble says BEEP! Grandma holds an arm across Alex to stop. Both look at the car.',
      alt: { en: 'A car has white lights on. Grandma and Alex stop.', es: 'Un carro tiene luces blancas prendidas. La abuela y Alex se detienen.' } },
    past: { file: '03-past.webp',
      shows: 'The car’s white lights are off. Grandma and Alex walk past the driveway holding hands.',
      alt: { en: 'The lights are off. Alex and Grandma walk past.', es: 'Las luces se apagaron. Alex y la abuela pasan.' } },
    mail: { file: '04-mail.webp',
      shows: 'Alex reaches up and puts the letter into a red mailbox. Grandma smiles.',
      alt: { en: 'Alex mails the letter.', es: 'Alex echa la carta en el buzón.' } },
    bounce: { file: '05-bounce.webp',
      shows: 'On the sidewalk, Alex bounces the red ball and laughs. Grandma stands by the mailbox.',
      alt: { en: 'Alex bounces the ball.', es: 'Alex hace botar la pelota.' } },
    rolls: { file: '06-rolls.webp',
      shows: 'The red ball rolls off the sidewalk and into the street. Alex looks surprised.',
      alt: { en: 'The ball rolls into the street.', es: 'La pelota rueda hasta la calle.' } },
    curb: { file: '07-curb.webp',
      shows: 'Alex stands still at the edge of the grass by the curb, hands up, and does not step into the street. The ball is in the street.',
      alt: { en: 'Alex stops at the curb.', es: 'Alex se detiene en la orilla de la acera.' } },
    call: { file: '08-call.webp',
      shows: 'Alex calls out to Grandma. Grandma walks over quickly.',
      alt: { en: 'Alex calls Grandma.', es: 'Alex llama a la abuela.' } },
    car: { file: '09-car.webp',
      shows: 'A yellow car drives fast along the street, near the ball. Grandma holds Alex’s hand on the sidewalk, and they both watch the car go by.',
      alt: { en: 'A car drives by. Alex and Grandma wait.', es: 'Pasa un carro. Alex y la abuela esperan.' } },
    get: { file: '10-get.webp',
      shows: 'Grandma steps into the empty street and picks up the ball. Alex waits on the sidewalk, smiling.',
      alt: { en: 'Grandma gets the ball. Alex waits.', es: 'La abuela recoge la pelota. Alex espera.' } },
    cheer: { file: '11-cheer.webp',
      shows: 'Grandma and Alex laugh and give each other a high five on the sidewalk. The ball sits by Alex’s feet.',
      alt: { en: 'Alex and Grandma do a high five.', es: 'Alex y la abuela chocan la mano.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'walk', pic: 'walk',
        en: ['Alex and Grandma went for a walk.', 'Grandma had a letter to mail.', 'Alex had a red ball.'],
        es: ['Alex y la abuela salieron a caminar.', 'La abuela tenía una carta para el buzón.', 'Alex tenía una pelota roja.'] },
      { id: 'lights', pic: 'lights',
        en: ['BEEP! A car had white lights on.', '“Stop,” said Grandma. “White lights mean the car is backing up.”', 'Alex stopped.'],
        es: ['¡PIIP! Un carro tenía luces blancas prendidas.', '“Alto”, dijo la abuela. “Las luces blancas quieren decir que el carro va de reversa.”', 'Alex se detuvo.'] },
      { id: 'past', pic: 'past',
        en: ['They waited.', 'The lights turned off.', 'Now they could walk past.'],
        es: ['Esperaron.', 'Las luces se apagaron.', 'Ahora sí podían pasar.'] },
      { id: 'mail', pic: 'mail',
        en: ['They got to the mailbox.', 'Alex put the letter in.', 'Bye, letter!'],
        es: ['Llegaron al buzón.', 'Alex echó la carta.', '¡Adiós, carta!'] },
      { id: 'bounce', pic: 'bounce',
        en: ['Alex bounced the ball.', 'Bounce, bounce, bounce!'],
        es: ['Alex hizo botar la pelota.', '¡Bota, bota, bota!'] },
      { id: 'rolls', pic: 'rolls',
        en: ['Oh no! The ball rolled away.', 'It rolled into the street.'],
        es: ['¡Ay, no! La pelota se fue rodando.', 'Rodó hasta la calle.'] },
      { id: 'curb', pic: 'curb',
        en: ['Alex wanted to run and get it.', 'But Alex stopped at the curb.', 'The curb is the edge of the street.'],
        es: ['Alex quería correr por ella.', 'Pero Alex se detuvo en la orilla de la acera.', 'Ahí termina la acera y empieza la calle.'] },
      { id: 'call', pic: 'call',
        en: ['“Grandma! My ball is in the street!”', 'Grandma came right away.'],
        es: ['“¡Abuela! ¡Mi pelota está en la calle!”', 'La abuela vino enseguida.'] },
      { id: 'car', pic: 'car',
        en: ['Zoom! A car went by.', 'Grandma held Alex’s hand.', '“I’m glad you stopped,” said Grandma.'],
        es: ['¡Zum! Pasó un carro.', 'La abuela tomó la mano de Alex.', '“Qué bueno que te detuviste”, dijo la abuela.'] },
      { id: 'get', pic: 'get',
        en: ['Grandma looked left, right, and left again.', 'No cars. Grandma got the ball.', 'Alex waited on the sidewalk.'],
        es: ['La abuela miró a la izquierda, a la derecha y otra vez a la izquierda.', 'No venían carros. La abuela recogió la pelota.', 'Alex esperó en la acera.'] },
      { id: 'cheer', pic: 'cheer',
        en: ['“Here’s your ball!”', 'They did a big high five.', '“Stop at the curb!” said Alex.'],
        es: ['“¡Aquí tienes tu pelota!”', 'Chocaron la mano bien fuerte.', '“¡Me detengo en la orilla!”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'vocab', after: 'lights', look: 'lights',
        q: { en: 'What do white lights on the back of a car mean?', es: '¿Qué quieren decir las luces blancas en la parte de atrás de un carro?' },
        choices: [
          { ok: true, icon: '🚗', en: 'The car is backing up', es: 'El carro va de reversa' },
          { icon: '😴', en: 'The car is sleeping', es: 'El carro está dormido' },
        ],
        hint: { en: 'Good try! Look at what Grandma said.', es: '¡Buen intento! Mira lo que dijo la abuela.' },
        why: { en: 'Yes! White lights mean the car is backing up. Stop and wait.', es: '¡Sí! Las luces blancas quieren decir que va de reversa. Detente y espera.' } },
      { kind: 'feeling', after: 'rolls', look: 'rolls',
        q: { en: 'How did Alex feel when the ball rolled away?', es: '¿Qué sintió Alex cuando la pelota se fue rodando?' },
        choices: [
          { ok: true, icon: '😮', en: 'Surprised', es: 'Sorpresa' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at Alex’s face.', es: '¡Buen intento! Mira la cara de Alex.' },
        why: { en: 'Yes! Alex felt surprised. Oh no, the ball!', es: '¡Sí! Alex sintió sorpresa. ¡Ay, no, la pelota!' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '👀', en: 'Alex’s eyes and mouth are open wide', es: 'Alex tiene los ojos y la boca muy abiertos' },
            { icon: '😂', en: 'Alex is laughing', es: 'Alex se está riendo' },
          ],
          hint: { en: 'Look at page {page:rolls}.', es: 'Mira la página {page:rolls}.' },
          why: { en: 'Yes! Big eyes and an open mouth can mean surprised.', es: '¡Sí! Ojos grandes y la boca abierta pueden querer decir sorpresa.' } } },
      { kind: 'predict', after: 'rolls', reveal: 'curb',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🛑', en: 'Stop at the curb', es: 'Detenerse en la orilla' },
          { icon: '🏃', en: 'Run into the street', es: 'Correr a la calle' },
        ],
        clueWhy: { en: 'Good thinking! Alex already stopped once today, for the car with white lights.', es: '¡Bien pensado! Alex ya se detuvo una vez hoy, por el carro con luces blancas.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'recall', after: 'call', look: 'call',
        q: { en: 'Who did Alex call for help?', es: '¿A quién llamó Alex para pedir ayuda?' },
        choices: [
          { ok: true, icon: '👵', en: 'Grandma', es: 'A la abuela' },
          { icon: '🐦', en: 'A bird', es: 'A un pájaro' },
        ],
        hint: { en: 'Good try! Look at page {page:call}.', es: '¡Buen intento! Mira la página {page:call}.' },
        why: { en: 'Yes! Alex called Grandma. A grown-up gets the ball.', es: '¡Sí! Alex llamó a la abuela. Un adulto recoge la pelota.' } },
      { kind: 'cause', after: 'car', look: 'car',
        q: { en: 'Why was Grandma glad Alex stopped?', es: '¿Por qué la abuela se alegró de que Alex se detuviera?' },
        choices: [
          { ok: true, icon: '🚗', en: 'A car went by fast', es: 'Pasó un carro rápido' },
          { icon: '🍪', en: 'It was time for a snack', es: 'Era hora de comer algo' },
        ],
        hint: { en: 'Good try! Look at page {page:car}.', es: '¡Buen intento! Mira la página {page:car}.' },
        why: { en: 'Yes! A car came. Stopping at the curb kept Alex safe.', es: '¡Sí! Vino un carro. Detenerse en la orilla mantuvo a Alex a salvo.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'get',
        q: { en: 'What did Grandma do before she got the ball?', es: '¿Qué hizo la abuela antes de recoger la pelota?' },
        choices: [
          { ok: true, icon: '👀', en: 'Looked left, right, and left again', es: 'Miró a la izquierda, a la derecha y otra vez a la izquierda' },
          { icon: '🏃', en: 'Ran without looking', es: 'Corrió sin mirar' },
        ],
        hint: { en: 'Good try! Look at page {page:get}.', es: '¡Buen intento! Mira la página {page:get}.' },
        why: { en: 'Yes! Look left, right, and left again.', es: '¡Sí! Izquierda, derecha y otra vez izquierda.' } },
      { kind: 'theme', look: 'cheer',
        q: { en: 'What is the rule when a ball rolls into the street?', es: '¿Cuál es la regla cuando una pelota rueda a la calle?' },
        choices: [
          { ok: true, icon: '🛑', en: 'Stop at the curb and get a grown-up', es: 'Detenerte en la orilla y llamar a un adulto' },
          { icon: '⚽', en: 'Run and get it fast', es: 'Correr por ella rápido' },
        ],
        hint: { en: 'Good try! Look at what Alex said at the end.', es: '¡Buen intento! Mira lo que dijo Alex al final.' },
        why: { en: 'Yes! Stop at the curb. A grown-up gets the ball.', es: '¡Sí! Detente en la orilla. Un adulto recoge la pelota.' } },
    ],
    learned: {
      en: ['Walk with your grown-up and hold hands near the street.', 'The curb is the edge of the street. Stop there.', 'If your ball rolls into the street, don’t run after it. Get a grown-up.', 'White lights on a car mean it is backing up. Stop and wait.', 'Before crossing, look left, right, and left again.'],
      es: ['Camina con tu adulto y tómalo de la mano cerca de la calle.', 'La orilla de la acera es donde empieza la calle. Detente ahí.', 'Si tu pelota rueda a la calle, no corras por ella. Llama a un adulto.', 'Las luces blancas de un carro quieren decir que va de reversa. Detente y espera.', 'Antes de cruzar, mira a la izquierda, a la derecha y otra vez a la izquierda.'],
    },
  };

  BOOK_STORIES['street-safety--stop-at-the-curb'] = {
    topic: 'street-safety',
    title: { en: 'Stop at the Curb', es: 'Me detengo en la orilla' },
    blurb: { en: 'A new story: a walk with Grandma, a beeping car, and a ball that rolls into the street.', es: 'Un cuento nuevo: un paseo con la abuela, un carro que pita y una pelota que rueda a la calle.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
