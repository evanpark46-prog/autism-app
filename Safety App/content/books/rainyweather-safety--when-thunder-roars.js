/* ==========================================================================
   Hero Stories: "When Thunder Roars" — an ORIGINAL picture book for the
   Rainy Weather lesson (not the Hero Movie or lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   Alex plays ball in the yard while Grandma sits on the porch. Dark clouds
   come and thunder rumbles. Grandma says the rule, "When thunder roars, go
   indoors!", and they go inside right away. Alex dries off, and Grandma
   keeps Alex back from the window during the lightning. They read on the
   couch. The rain stops but thunder still rumbles, so they wait. Later
   Grandma says it is safe; there is a rainbow, and Alex hops in a little
   puddle on the path.

   Guidance (National Weather Service "When Thunder Roars, Go Indoors";
   Ready.gov thunderstorms & lightning; CDC lightning safety): if you hear
   thunder, go inside a building right away; stay away from windows during
   the storm; wait until the thunder has stopped for a while (NWS: 30
   minutes after the last thunder) before going back out; a grown-up
   decides when it is safe.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/rainyweather-safety--when-thunder-roars/, painted from the Hero
   Movie world by videos/books/rain-thunder.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) grins. Grandma (bunny in a lavender cardigan and round glasses) holds a book. Behind them, the window shows rain and a lightning bolt.',
      alt: { en: 'Alex and Grandma stay inside during a storm.', es: 'Alex y la abuela se quedan adentro durante una tormenta.' } },
    play: { file: '01-play.webp',
      shows: 'On a sunny day, Alex runs and plays with a red ball on the lawn. Grandma stands on the porch, smiling.',
      alt: { en: 'Alex plays ball outside.', es: 'Alex juega a la pelota afuera.' } },
    clouds: { file: '02-clouds.webp',
      shows: 'The sky turns dark. Gray storm clouds fill the sky. Alex looks up, surprised. Grandma looks worried.',
      alt: { en: 'Dark clouds come.', es: 'Llegan nubes oscuras.' } },
    rumble: { file: '03-rumble.webp',
      shows: 'Jagged lines by the dark clouds show the sound of thunder. Alex looks up with wide eyes. Grandma looks worried.',
      alt: { en: 'Rumble! Thunder!', es: '¡Pum! ¡Un trueno!' } },
    rule: { file: '04-rule.webp',
      shows: 'Rain falls. Grandma stands on the porch and talks, holding out an open hand. Alex walks toward the porch.',
      alt: { en: 'Grandma says the rule.', es: 'La abuela dice la regla.' } },
    inside: { file: '05-inside.webp',
      shows: 'Inside by the front door, Alex and Grandma walk in. Raindrops drip off Alex.',
      alt: { en: 'Alex and Grandma go inside.', es: 'Alex y la abuela entran a la casa.' } },
    dry: { file: '06-dry.webp',
      shows: 'In the living room, Alex laughs with a striped blue towel around the shoulders. Drops of water fall off Alex. Grandma smiles.',
      alt: { en: 'Alex dries off.', es: 'Alex se seca.' } },
    window: { file: '07-window.webp',
      shows: 'The window shows rain and lightning. Alex stands near the window, surprised. Grandma holds out an open hand and talks.',
      alt: { en: 'Stay away from the window.', es: 'Aléjate de la ventana.' } },
    cozy: { file: '08-cozy.webp',
      shows: 'By the couch, Grandma holds a book and reads. Alex listens, smiling. The window behind them still shows the storm.',
      alt: { en: 'They read while the storm goes by.', es: 'Leen mientras pasa la tormenta.' } },
    stopped: { file: '09-stopped.webp',
      shows: 'The window shows a gray sky with no rain, and jagged lines show thunder. Alex points at the window and talks. Grandma holds up her hand like a stop sign.',
      alt: { en: 'The rain stopped, but there is still thunder.', es: 'Dejó de llover, pero todavía truena.' } },
    wait: { file: '10-wait.webp',
      shows: 'The window shows a blue sky and a rainbow. Alex grins. Grandma laughs and holds out an open hand.',
      alt: { en: 'Now it is safe.', es: 'Ahora no hay peligro.' } },
    puddle: { file: '11-puddle.webp',
      shows: 'Outside, a rainbow is in the sky. Alex hops over a little puddle on the lawn, with splashes. Grandma laughs on the porch.',
      alt: { en: 'Alex hops in a little puddle.', es: 'Alex salta en un charquito.' } },
    proud: { file: '12-proud.webp',
      shows: 'By the porch, with a rainbow in the sky, Alex waves and talks. Grandma laughs.',
      alt: { en: 'Alex says the rule.', es: 'Alex dice la regla.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'play', pic: 'play',
        en: ['Alex was playing ball in the yard.', 'Grandma was on the porch.'],
        es: ['Alex jugaba a la pelota en el jardín.', 'La abuela estaba en el porche.'] },
      { id: 'clouds', pic: 'clouds',
        en: ['Then the sky got dark.', 'Big gray clouds came.'],
        es: ['Luego el cielo se puso oscuro.', 'Llegaron unas nubes grandes y grises.'] },
      { id: 'rumble', pic: 'rumble',
        en: ['Rumble, rumble!', 'Alex heard thunder.'],
        es: ['¡Pum, pum!', 'Alex oyó un trueno.'] },
      { id: 'rule', pic: 'rule',
        en: ['“Alex, come inside!” called Grandma.', '“When thunder roars, go indoors!”'],
        es: ['“¡Alex, ven adentro!”, dijo la abuela.', '“¡Cuando truena, a la casa!”'] },
      { id: 'inside', pic: 'inside',
        en: ['Alex and Grandma went inside right away.', 'Then the rain came down hard.'],
        es: ['Alex y la abuela entraron a la casa enseguida.', 'Luego empezó a llover fuerte.'] },
      { id: 'dry', pic: 'dry',
        en: ['Alex was wet!', 'Alex dried off with a big towel.'],
        es: ['¡Alex tenía la ropa mojada!', 'Alex se secó con una toalla grande.'] },
      { id: 'window', pic: 'window',
        en: ['Flash! Lightning lit up the window.', '“Let’s stay away from the window during a storm,” said Grandma.', '“Come sit with me.”'],
        es: ['¡Zas! Un rayo iluminó la ventana.', '“Durante una tormenta, nos alejamos de la ventana”, dijo la abuela.', '“Ven a sentarte conmigo”.'] },
      { id: 'cozy', pic: 'cozy',
        en: ['Grandma read a book to Alex.', 'The storm went boom and splash outside.', 'Inside, they were safe.'],
        es: ['La abuela le leyó un libro a Alex.', 'Afuera, la tormenta hacía pum y plaf.', 'Adentro, no había peligro.'] },
      { id: 'stopped', pic: 'stopped',
        en: ['Then the rain stopped.', '“Can I go play now?” asked Alex.', 'Rumble… “Not yet,” said Grandma. “I still hear thunder. We wait.”'],
        es: ['Luego dejó de llover.', '“¿Ya puedo ir a jugar?”, preguntó Alex.', 'Pum… “Todavía no”, dijo la abuela. “Todavía oigo truenos. Esperamos”.'] },
      { id: 'wait', pic: 'wait',
        en: ['They waited a long time. The thunder was gone.', 'The sun came out.', '“Now it’s safe,” said Grandma.'],
        es: ['Esperaron mucho rato. Ya no había truenos.', 'Salió el sol.', '“Ahora no hay peligro”, dijo la abuela.'] },
      { id: 'puddle', pic: 'puddle',
        en: ['Look, a rainbow!', 'Alex hopped in a little puddle. Splash!'],
        es: ['¡Mira, un arcoíris!', 'Alex saltó en un charquito. ¡Plaf!'] },
      { id: 'proud', pic: 'proud',
        en: ['“I know the rule,” said Alex.', '“When thunder roars…”', '“…go indoors!”'],
        es: ['“Yo sé la regla”, dijo Alex.', '“Cuando truena…”', '“…¡a la casa!”'] },
    ],
    questions: [
      { kind: 'recall', after: 'rumble', look: 'rumble',
        q: { en: 'What did Alex hear?', es: '¿Qué oyó Alex?' },
        choices: [
          { ok: true, icon: '🌩️', en: 'Thunder', es: 'Un trueno' },
          { icon: '🎵', en: 'Music', es: 'Música' },
        ],
        hint: { en: 'Good try! Look at page {page:rumble}.', es: '¡Buen intento! Mira la página {page:rumble}.' },
        why: { en: 'Yes! Rumble, rumble. That was thunder.', es: '¡Sí! Pum, pum. Era un trueno.' } },
      { kind: 'recall', after: 'rule', look: 'rule',
        q: { en: 'What is Grandma’s rule?', es: '¿Cuál es la regla de la abuela?' },
        choices: [
          { icon: '⚽', en: 'When thunder roars, play some more', es: 'Cuando truena, sigue jugando' },
          { ok: true, icon: '🏠', en: 'When thunder roars, go indoors', es: 'Cuando truena, a la casa' },
        ],
        hint: { en: 'Good try! Look at page {page:rule}.', es: '¡Buen intento! Mira la página {page:rule}.' },
        why: { en: 'Yes! When thunder roars, go indoors.', es: '¡Sí! Cuando truena, a la casa.' } },
      { kind: 'recall', after: 'window', look: 'window',
        q: { en: 'During a storm, where should you stay?', es: 'Durante una tormenta, ¿dónde debes quedarte?' },
        choices: [
          { ok: true, icon: '🛋️', en: 'Inside, away from the window', es: 'Adentro, lejos de la ventana' },
          { icon: '🪟', en: 'Right next to the window', es: 'Junto a la ventana' },
        ],
        hint: { en: 'Good try! Look at what Grandma said on page {page:window}.', es: '¡Buen intento! Mira lo que dijo la abuela en la página {page:window}.' },
        why: { en: 'Yes! Stay inside and away from windows.', es: '¡Sí! Quédate adentro y lejos de las ventanas.' } },
      { kind: 'predict', after: 'stopped', reveal: 'wait',
        q: { en: 'The rain stopped, but Grandma still hears thunder. What do you think they will do?', es: 'Dejó de llover, pero la abuela todavía oye truenos. ¿Qué crees que harán?' },
        choices: [
          { clue: true, icon: '⏳', en: 'Wait inside', es: 'Esperar adentro' },
          { icon: '🏃', en: 'Run outside to play', es: 'Salir corriendo a jugar' },
        ],
        clueWhy: { en: 'Good thinking! Thunder means it is not safe yet.', es: '¡Bien pensado! Si truena, todavía hay peligro.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'sequence', after: 'wait', look: 'wait',
        q: { en: 'When could Alex go back outside?', es: '¿Cuándo pudo Alex salir otra vez?' },
        choices: [
          { icon: '🌧️', en: 'As soon as the rain stopped', es: 'En cuanto dejó de llover' },
          { ok: true, icon: '👵', en: 'When Grandma said it was safe', es: 'Cuando la abuela dijo que no había peligro' },
        ],
        hint: { en: 'Good try! Look at page {page:wait}.', es: '¡Buen intento! Mira la página {page:wait}.' },
        why: { en: 'Yes! They waited until the thunder was gone and Grandma said, “Now it’s safe.”', es: '¡Sí! Esperaron hasta que no hubo truenos y la abuela dijo: “Ahora no hay peligro”.' } },
    ],
    recap: [
      { kind: 'feeling', look: 'puddle',
        q: { en: 'How did Alex feel at the end?', es: '¿Qué sintió Alex al final?' },
        choices: [
          { ok: true, icon: '😄', en: 'Happy', es: 'Alegría' },
          { icon: '😢', en: 'Sad', es: 'Tristeza' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:puddle}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:puddle}.' },
        why: { en: 'Yes! Alex laughed and hopped in a puddle.', es: '¡Sí! Alex se rio y saltó en un charquito.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🏠', en: 'When thunder roars, go indoors and wait until a grown-up says it is safe', es: 'Cuando truena, entra a la casa y espera hasta que un adulto diga que no hay peligro' },
          { icon: '🌳', en: 'When thunder roars, stand under a tree', es: 'Cuando truena, párate debajo de un árbol' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! When thunder roars, go indoors.', es: '¡Sí! Cuando truena, a la casa.' } },
    ],
    learned: {
      en: ['When thunder roars, go indoors, right away.', 'Inside, stay away from windows during the storm.', 'If the rain stops but you still hear thunder, it is not safe yet. Wait.', 'A grown-up will tell you when it is safe to go back outside.'],
      es: ['Cuando truena, entra a la casa enseguida.', 'Adentro, aléjate de las ventanas durante la tormenta.', 'Si deja de llover pero todavía oyes truenos, todavía hay peligro. Espera.', 'Un adulto te dirá cuándo puedes volver a salir.'],
    },
  };

  BOOK_STORIES['rainyweather-safety--when-thunder-roars'] = {
    topic: 'rainyweather-safety',
    title: { en: 'When Thunder Roars', es: 'Cuando truena' },
    blurb: { en: 'A new story: thunder means Alex and Grandma go inside and wait until it is safe.', es: 'Un cuento nuevo: cuando truena, Alex y la abuela entran a la casa y esperan hasta que no haya peligro.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
