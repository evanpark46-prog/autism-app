/* ==========================================================================
   Hero Stories: "Change of Plans" — an ORIGINAL picture book for the
   Finding My Calm lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Alex is packed for the lake. A thunderstorm cancels the trip. Alex's
   disappointment turns hot ("That's not fair!") and climbs to a 3 on the
   class's 1–5 feelings meter. Alex notices it at a 3, while there's still
   a choice, and uses tools: squeezing a pillow and box breathing, until the
   meter is back at 1. Then Alex apologizes for yelling, names the feeling
   (disappointed), and makes a plan B with Mom: an indoor beach picnic today
   and the lake next Saturday. A rainbow comes out; next week, the lake.

   Guidance (CASEL social-emotional learning; Zones of Regulation and
   5-point scale approaches; AAP on coping with disappointment and change):
   name the feeling; rate its size and catch it early; use a calming tool
   (deep pressure, box breathing); repair after yelling; once calm,
   problem-solve flexibly. Storms and swimming: no swimming in thunderstorms.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/selfregulation-safety--change-of-plans/, painted from the Hero
   Movie world by videos/books/selfreg-plans.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) points at a rainbow outside the window, grinning. A beach ball sits on the floor. A feelings meter numbered 1 to 5 shows a green 1.',
      alt: { en: 'Alex points at a rainbow through the window.', es: 'Alex señala un arcoíris por la ventana.' } },
    excited: { file: '01-excited.webp',
      shows: 'On a sunny morning, Alex hops with a beach ball held up high, laughing. Mom (bunny in a teal dotted dress) grins.',
      alt: { en: 'Alex is excited to go to the lake.', es: 'Alex está con muchas ganas de ir al lago.' } },
    rain: { file: '02-rain.webp',
      shows: 'Dark storm clouds and rain fill the window. Mom holds a phone and looks sorry. Alex looks surprised. The beach ball is on the floor.',
      alt: { en: 'A storm comes. Mom says they can’t go.', es: 'Llega una tormenta. Mamá dice que no pueden ir.' } },
    rising: { file: '03-rising.webp',
      shows: 'Rain on the window. Alex has angry eyebrows, red cheeks, hot red lines and tight fists. Next to Alex, a feelings meter from 1 to 5 is filled up to a yellow 3.',
      alt: { en: 'Alex’s feelings meter climbs to 3.', es: 'El medidor de sentimientos de Alex sube a 3.' } },
    notice: { file: '04-notice.webp',
      shows: 'Alex stands still, hand at the chin, thinking. The feelings meter shows 3, with a red dotted arrow pointing up toward 5.',
      alt: { en: 'Alex notices the meter is at 3.', es: 'Alex se da cuenta de que el medidor está en 3.' } },
    tools: { file: '05-tools.webp',
      shows: 'Alex squeezes a yellow pillow, eyes closed. A card shows box breathing: a square with arrows and four dots on each side.',
      alt: { en: 'Alex squeezes a pillow and does box breathing.', es: 'Alex aprieta un cojín y hace la respiración en caja.' } },
    down: { file: '06-down.webp',
      shows: 'Alex stands calmly, smiling a little. The pillow is on the floor. The feelings meter shows a green 1.',
      alt: { en: 'The meter is back down to 1.', es: 'El medidor bajó a 1.' } },
    talk: { file: '07-talk.webp',
      shows: 'Alex talks to Mom with an open hand, looking a little sad. Mom listens with a hand on her chest.',
      alt: { en: 'Alex tells Mom how it feels.', es: 'Alex le dice a mamá lo que siente.' } },
    solve: { file: '08-solve.webp',
      shows: 'Alex and Mom both think, hands at their chins. A thought cloud shows three ideas: a purple blanket-fort tent, a beach ball, and a calendar with one day circled in blue.',
      alt: { en: 'Alex and Mom think of a plan B.', es: 'Alex y mamá piensan en un plan B.' } },
    picnic: { file: '09-picnic.webp',
      shows: 'Rain on the window. Alex and Mom have a picnic on a pink striped beach towel on the living room floor, holding sandwiches and laughing. A beach ball sits nearby.',
      alt: { en: 'Alex and Mom have a beach picnic indoors.', es: 'Alex y mamá hacen un pícnic de playa en la casa.' } },
    rainbow: { file: '10-rainbow.webp',
      shows: 'The rain has stopped and a rainbow shines outside the window. Alex points at it, smiling. Mom smiles too.',
      alt: { en: 'The rain stops and a rainbow appears.', es: 'Deja de llover y aparece un arcoíris.' } },
    lake: { file: '11-lake.webp',
      shows: 'At a sunny lake with a sandy beach, Alex laughs and holds up the beach ball. Mom waves.',
      alt: { en: 'Alex and Mom go to the lake the next week.', es: 'Alex y mamá van al lago la semana siguiente.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'excited', pic: 'excited',
        en: ['On Saturday morning, Alex was packed and ready for the lake.', 'Swimsuit, towel, beach ball. Alex had been counting down the days all week.', '“We leave in ten minutes!” said Mom.'],
        es: ['El sábado en la mañana, Alex tenía todo empacado para ir al lago.', 'Traje de baño, toalla, pelota de playa. Alex llevaba toda la semana contando los días.', '“¡Nos vamos en diez minutos!”, dijo mamá.'] },
      { id: 'rain', pic: 'rain',
        en: ['Then thunder boomed, and rain poured down the window.', 'Mom checked the weather on the phone. “There’s a thunderstorm all day. It isn’t safe to swim in a storm.”', '“We can’t go to the lake today. I’m sorry.”'],
        es: ['Entonces retumbó un trueno, y la lluvia empezó a caer sobre la ventana.', 'Mamá revisó el clima en el teléfono. “Va a haber tormenta todo el día. No es seguro nadar con tormenta.”', '“Hoy no podemos ir al lago. Lo siento.”'] },
      { id: 'rising', pic: 'rising',
        en: ['Alex’s stomach dropped. Then Alex’s face got hot, and both hands closed into fists.', '“That’s not fair! You promised!”', 'Alex’s class used a feelings meter from 1 to 5. Alex was climbing fast, already at a 3.'],
        es: ['A Alex se le hizo un hueco en el estómago. Luego se le calentó la cara y las manos se le cerraron en puños.', '“¡No es justo! ¡Me lo prometiste!”', 'La clase de Alex usaba un medidor de sentimientos del 1 al 5. Alex estaba subiendo rápido; ya iba en 3.'] },
      { id: 'notice', pic: 'notice',
        en: ['Alex stopped and checked the meter.', 'At a 3, I can still choose what to do, Alex thought. At a 5, it’s much harder.', 'Alex decided to bring the number down before it got any bigger.'],
        es: ['Alex se detuvo y revisó el medidor.', 'En el 3 todavía puedo escoger qué hacer, pensó Alex. En el 5 es mucho más difícil.', 'Alex decidió bajar el número antes de que creciera más.'] },
      { id: 'tools', pic: 'tools',
        en: ['Alex grabbed a soft pillow from the couch and squeezed it tight.', 'Then Alex tried box breathing: breathe in for 4, hold for 4, breathe out for 4, hold for 4.', 'Around the box, again and again.'],
        es: ['Alex tomó un cojín suave del sillón y lo apretó fuerte.', 'Luego Alex probó la respiración en caja: inhala contando hasta 4, aguanta 4, exhala 4, aguanta 4.', 'Alrededor de la caja, una y otra vez.'] },
      { id: 'down', pic: 'down',
        en: ['After a few minutes, Alex’s hands relaxed. The hot feeling faded.', '3… 2… 1.', 'Alex was still disappointed, but now Alex was calm enough to talk.'],
        es: ['Después de unos minutos, las manos de Alex se relajaron. El calor se fue.', '3… 2… 1.', 'Alex seguía sintiendo desilusión, pero ahora tenía suficiente calma para hablar.'] },
      { id: 'talk', pic: 'talk',
        en: ['“Mom, I’m sorry I yelled,” Alex said. “I’m really disappointed. I was so excited to swim.”', '“I’m disappointed too,” said Mom. “It’s OK to feel that way.”', '“Thanks for calming down. Now we can figure this out.”'],
        es: ['“Mamá, perdón por gritar”, dijo Alex. “Siento mucha desilusión. Tenía muchas ganas de nadar.”', '“Yo también siento desilusión”, dijo mamá. “Está bien sentirse así.”', '“Gracias por calmarte. Ahora podemos resolver esto.”'] },
      { id: 'solve', pic: 'solve',
        en: ['They thought of ideas for a plan B.', 'Build a blanket fort? Have a beach picnic in the living room? Go to the lake next Saturday instead?', '“Let’s have the picnic today and go to the lake next Saturday,” said Mom. Alex grinned.'],
        es: ['Pensaron ideas para un plan B.', '¿Hacer un fuerte con cobijas? ¿Un pícnic de playa en la sala? ¿Ir al lago el próximo sábado?', '“Hagamos el pícnic hoy y vamos al lago el próximo sábado”, dijo mamá. Alex sonrió.'] },
      { id: 'picnic', pic: 'picnic',
        en: ['Alex spread the beach towel on the living room floor.', 'They ate sandwiches, tossed the beach ball, and listened to the rain.', '“This is the first beach with a roof,” Alex said, laughing.'],
        es: ['Alex extendió la toalla de playa en el piso de la sala.', 'Comieron sándwiches, se aventaron la pelota de playa y escucharon la lluvia.', '“Es la primera playa con techo”, dijo Alex riéndose.'] },
      { id: 'rainbow', pic: 'rainbow',
        en: ['In the afternoon, the rain stopped.', '“Look!” Alex pointed. A rainbow stretched across the sky.', 'Alex thought, Plans can change, and I can still have a good day.'],
        es: ['En la tarde, dejó de llover.', '“¡Mira!”, dijo Alex, señalando. Un arcoíris cruzaba el cielo.', 'Alex pensó: Los planes pueden cambiar, y aun así puedo tener un buen día.'] },
      { id: 'lake', pic: 'lake',
        en: ['The next Saturday, the sky was bright and clear.', 'Alex and Mom finally went to the lake.', '“Worth the wait,” said Alex, holding up the beach ball.'],
        es: ['El sábado siguiente, el cielo estaba despejado.', 'Por fin, Alex y mamá fueron al lago.', '“Valió la pena esperar”, dijo Alex, levantando la pelota de playa.'] },
    ],
    questions: [
      { kind: 'cause', after: 'rain', look: 'rain',
        q: { en: 'Why did Mom cancel the lake trip?', es: '¿Por qué mamá canceló el viaje al lago?' },
        choices: [
          { ok: true, icon: '⛈️', en: 'A thunderstorm made swimming unsafe', es: 'Una tormenta hacía peligroso nadar' },
          { icon: '💼', en: 'Mom was too busy', es: 'Mamá tenía mucho trabajo' },
          { icon: '🏖️', en: 'Alex forgot the towel', es: 'A Alex se le olvidó la toalla' },
        ],
        hint: { en: 'Good try! Look at page {page:rain}.', es: '¡Buen intento! Mira la página {page:rain}.' },
        why: { en: 'Yes! It isn’t safe to swim in a thunderstorm.', es: '¡Sí! No es seguro nadar cuando hay tormenta.' } },
      { kind: 'vocab', after: 'rising', look: 'rising',
        q: { en: 'What is a “feelings meter”?', es: '¿Qué es un “medidor de sentimientos”?' },
        choices: [
          { ok: true, icon: '🌡️', en: 'A 1-to-5 scale that shows how big a feeling is', es: 'Una escala del 1 al 5 que muestra qué tan grande es un sentimiento' },
          { icon: '🌧️', en: 'A tool that measures rain', es: 'Un aparato que mide la lluvia' },
          { icon: '⏰', en: 'A kind of clock', es: 'Un tipo de reloj' },
        ],
        hint: { en: 'Good try! Look at the meter on page {page:rising}.', es: '¡Buen intento! Mira el medidor en la página {page:rising}.' },
        why: { en: 'Yes! 1 is calm, and 5 is too big to handle.', es: '¡Sí! El 1 es calma, y el 5 es demasiado grande para manejarlo.' } },
      { kind: 'predict', after: 'notice', reveal: 'tools',
        q: { en: 'Alex is at a 3. What do you think Alex will do next?', es: 'Alex está en 3. ¿Qué crees que hará Alex después?' },
        choices: [
          { clue: true, icon: '🧘', en: 'Use a calming tool to bring the number down', es: 'Usar algo que le ayude a calmarse para bajar el número' },
          { icon: '📣', en: 'Keep yelling until it reaches 5', es: 'Seguir gritando hasta llegar a 5' },
          { icon: '🏐', en: 'Throw the beach ball', es: 'Aventar la pelota de playa' },
        ],
        clueWhy: { en: 'Good thinking! At a 3, Alex can still choose what to do.', es: '¡Bien pensado! En el 3, Alex todavía puede escoger qué hacer.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'talk', look: 'down',
        q: { en: 'Why did Alex wait to talk to Mom until the meter was back at 1?', es: '¿Por qué Alex esperó a que el medidor bajara a 1 para hablar con mamá?' },
        choices: [
          { ok: true, icon: '💬', en: 'It’s easier to talk and solve problems when you feel calm', es: 'Es más fácil hablar y resolver problemas cuando sientes calma' },
          { icon: '😴', en: 'Mom was taking a nap', es: 'Mamá estaba tomando una siesta' },
          { icon: '📏', en: 'The meter told Alex what to say', es: 'El medidor le dijo a Alex qué decir' },
        ],
        hint: { en: 'Good try! Look at page {page:down}.', es: '¡Buen intento! Mira la página {page:down}.' },
        why: { en: 'Yes! A calm brain can listen, say sorry, and make a new plan.', es: '¡Sí! Con calma, puedes escuchar, pedir perdón y hacer un plan nuevo.' } },
      { kind: 'recall', after: 'solve', look: 'solve',
        q: { en: 'What was the plan B for that rainy day?', es: '¿Cuál fue el plan B para ese día de lluvia?' },
        choices: [
          { ok: true, icon: '🧺', en: 'A beach picnic in the living room', es: 'Un pícnic de playa en la sala' },
          { icon: '🏊', en: 'Swimming in the rain', es: 'Nadar bajo la lluvia' },
          { icon: '🛏️', en: 'Going to bed early', es: 'Irse a dormir temprano' },
        ],
        hint: { en: 'Good try! Look at page {page:solve}.', es: '¡Buen intento! Mira la página {page:solve}.' },
        why: { en: 'Yes! A picnic today, and the lake next Saturday.', es: '¡Sí! Un pícnic hoy, y el lago el próximo sábado.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'tools',
        q: { en: 'What did Alex do right after noticing the meter was at 3?', es: '¿Qué hizo Alex justo después de notar que el medidor estaba en 3?' },
        choices: [
          { ok: true, icon: '🛋️', en: 'Squeezed a pillow and did box breathing', es: 'Apretó un cojín e hizo la respiración en caja' },
          { icon: '🏞️', en: 'Went to the lake', es: 'Fue al lago' },
          { icon: '🧺', en: 'Had the picnic', es: 'Hizo el pícnic' },
        ],
        hint: { en: 'Good try! Look at page {page:tools}.', es: '¡Buen intento! Mira la página {page:tools}.' },
        why: { en: 'Yes! Calm first. The picnic came later.', es: '¡Sí! Primero la calma. El pícnic vino después.' } },
      { kind: 'theme', look: 'rainbow',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🌈', en: 'When plans change, notice your feeling early, calm down, then make a new plan', es: 'Cuando los planes cambian, fíjate pronto en lo que sientes, cálmate y luego haz un plan nuevo' },
          { icon: '🌧️', en: 'Rain ruins everything', es: 'La lluvia lo arruina todo' },
          { icon: '🚫', en: 'Never make plans', es: 'Nunca hagas planes' },
        ],
        hint: { en: 'Good try! Look at what Alex thought on page {page:rainbow}.', es: '¡Buen intento! Mira lo que pensó Alex en la página {page:rainbow}.' },
        why: { en: 'Yes! Plans can change, and you can still have a good day.', es: '¡Sí! Los planes pueden cambiar, y aun así puedes tener un buen día.' } },
    ],
    learned: {
      en: ['Feeling disappointed when plans change is normal.', 'Use a 1-to-5 feelings meter to check how big a feeling is.', 'Catch a feeling early, at a 2 or 3, while you can still choose what to do.', 'Try a calming tool, like squeezing a pillow or box breathing.', 'If you yelled, say sorry once you feel calm.', 'When you feel calm, make a plan B.', 'It isn’t safe to swim in a thunderstorm.'],
      es: ['Sentir desilusión cuando los planes cambian es normal.', 'Usa un medidor de sentimientos del 1 al 5 para ver qué tan grande es un sentimiento.', 'Fíjate en el sentimiento a tiempo, en el 2 o el 3, cuando todavía puedes escoger qué hacer.', 'Prueba algo que te calme, como apretar un cojín o la respiración en caja.', 'Si gritaste, pide perdón cuando ya sientas calma.', 'Cuando sientas calma, haz un plan B.', 'No es seguro nadar cuando hay tormenta.'],
    },
  };

  BOOK_STORIES['selfregulation-safety--change-of-plans'] = {
    topic: 'selfregulation-safety',
    title: { en: 'Change of Plans', es: 'Cambio de planes' },
    blurb: { en: 'A new story: a lake trip, a sudden thunderstorm, and a feelings meter that helps Alex catch a big feeling at a 3.', es: 'Un cuento nuevo: un viaje al lago, una tormenta inesperada y un medidor de sentimientos que ayuda a Alex a detener un sentimiento grande en el 3.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
