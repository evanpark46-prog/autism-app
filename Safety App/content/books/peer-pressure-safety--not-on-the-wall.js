/* ==========================================================================
   Hero Stories: "Not on the Wall!" — an ORIGINAL picture book for the
   Peer Pressure lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   At Leo's house, Leo wants to color on the wall: "It will be fun!" Alex's
   tummy says uh-oh. "No thanks. Walls are not for coloring." Leo pushes:
   "Just a little bit!" Alex says no again, then shares a better idea: a
   GIANT picture on paper. Leo's mom tapes big paper to the wall, and they
   draw a giant dragon. "This is more fun," says Leo.

   Guidance (peer pressure for young children: notice your uh-oh feeling;
   say "No thanks"; say it again if a friend keeps asking; offer a better
   idea; good friends can pick something fun and okay together).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/peer-pressure-safety--not-on-the-wall/, painted from the Hero
   Movie world by videos/books/peer-wall.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) and Leo (a puppy) smile in front of a giant paper taped to the wall with a green dragon drawn on it.',
      alt: { en: 'Alex, Leo and the dragon picture.', es: 'Alex, Leo y el dibujo del dragón.' } },
    color: { file: '01-color.webp',
      shows: 'In Leo’s room, Alex and Leo each hold a crayon. A box of crayons sits on the floor.',
      alt: { en: 'Crayons at Leo’s house.', es: 'Crayones en la casa de Leo.' } },
    idea: { file: '02-idea.webp',
      shows: 'Leo grins and points a crayon at the bare bedroom wall.',
      alt: { en: 'Leo wants to color on the wall.', es: 'Leo quiere pintar en la pared.' } },
    uhoh: { file: '03-uhoh.webp',
      shows: 'Alex holds a hand on the tummy with a worried face. Little wavy lines show a funny feeling.',
      alt: { en: 'Alex’s uh-oh feeling.', es: 'Alex siente algo raro.' } },
    no: { file: '04-no.webp',
      shows: 'Alex shakes a hand “no” with a calm, serious face. Leo listens.',
      alt: { en: 'Alex says no thanks.', es: 'Alex dice no, gracias.' } },
    again: { file: '05-again.webp',
      shows: 'Leo leans in, holding up a crayon. Alex holds up a hand like a stop sign.',
      alt: { en: 'Alex says no again.', es: 'Alex vuelve a decir que no.' } },
    better: { file: '06-better.webp',
      shows: 'Alex smiles with a hand up and a lightbulb above, sharing an idea. Leo looks curious.',
      alt: { en: 'Alex has a better idea.', es: 'A Alex se le ocurre una idea mejor.' } },
    paper: { file: '07-paper.webp',
      shows: 'Leo’s mom (a grown-up puppy in a pink cardigan) tapes a big white sheet of paper to the wall. Alex and Leo watch, excited.',
      alt: { en: 'Big paper on the wall.', es: 'Un papel enorme en la pared.' } },
    dragon: { file: '08-dragon.webp',
      shows: 'Alex and Leo stand by the giant paper with a big green dragon drawn on it. Leo’s mom smiles.',
      alt: { en: 'A giant dragon.', es: 'Un dragón gigante.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'color', pic: 'color',
        en: ['Alex went to Leo’s house to play.', 'They got out the crayons.'],
        es: ['Alex fue a jugar a la casa de Leo.', 'Sacaron los crayones.'] },
      { id: 'idea', pic: 'idea',
        en: ['Leo grinned.', '“Let’s color on the wall! It will be fun!”'],
        es: ['Leo sonrió.', '“¡Vamos a pintar en la pared! ¡Va a ser divertido!”'] },
      { id: 'uhoh', pic: 'uhoh',
        en: ['Alex’s tummy felt funny. Uh-oh.', 'That did not feel like a good idea.'],
        es: ['Alex sintió algo raro en la panza. Uy, uy.', 'Eso no parecía buena idea.'] },
      { id: 'no', pic: 'no',
        en: ['“No thanks,” said Alex.', '“Walls are not for coloring.”'],
        es: ['“No, gracias”, dijo Alex.', '“Las paredes no son para pintar.”'] },
      { id: 'again', pic: 'again',
        en: ['“Come on! Just a little bit!” said Leo.', 'Alex said it again: “No.”'],
        es: ['“¡Ándale! ¡Solo un poquito!”, dijo Leo.', 'Alex lo volvió a decir: “No.”'] },
      { id: 'better', pic: 'better',
        en: ['Then Alex had a better idea.', '“Let’s make a GIANT picture on paper!”'],
        es: ['Entonces a Alex se le ocurrió una idea mejor.', '“¡Hagamos un dibujo GIGANTE en papel!”'] },
      { id: 'paper', pic: 'paper',
        en: ['Leo’s mom taped a big sheet of paper to the wall.', 'Now they could color high and low!'],
        es: ['La mamá de Leo pegó una hoja de papel enorme en la pared.', '¡Ahora podían pintar arriba y abajo!'] },
      { id: 'dragon', pic: 'dragon',
        en: ['They drew a giant dragon. “This is more fun!” said Leo.', '“Good choice, Alex,” said Leo’s mom.'],
        es: ['Dibujaron un dragón gigante. “¡Esto es más divertido!”, dijo Leo.', '“Buena decisión, Alex”, dijo la mamá de Leo.'] },
    ],
    questions: [
      { kind: 'recall', after: 'idea', look: 'idea',
        q: { en: 'What did Leo want to do?', es: '¿Qué quería hacer Leo?' },
        choices: [
          { ok: true, icon: '🖍️', en: 'Color on the wall', es: 'Pintar en la pared' },
          { icon: '🥪', en: 'Eat lunch', es: 'Comer' },
        ],
        hint: { en: 'Good try! Look at page {page:idea}.', es: '¡Buen intento! Mira la página {page:idea}.' },
        why: { en: 'Yes! Leo wanted to color on the wall.', es: '¡Sí! Leo quería pintar en la pared.' } },
      { kind: 'feeling', after: 'uhoh', look: 'uhoh',
        q: { en: 'How did Alex’s tummy feel?', es: '¿Cómo se sentía la panza de Alex?' },
        choices: [
          { icon: '🎉', en: 'Like a party', es: 'Como una fiesta' },
          { ok: true, icon: '😟', en: 'Funny, like “uh-oh”', es: 'Rara, como “uy, uy”' },
        ],
        hint: { en: 'Good try! Look at page {page:uhoh}.', es: '¡Buen intento! Mira la página {page:uhoh}.' },
        why: { en: 'Yes! That uh-oh feeling is a warning.', es: '¡Sí! Esa sensación rara es una alerta.' } },
      { kind: 'recall', after: 'again', look: 'again',
        q: { en: 'Leo said, “Just a little bit!” What did Alex do?', es: 'Leo dijo: “¡Solo un poquito!”. ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '✋', en: 'Said no again', es: 'Volvió a decir que no' },
          { icon: '🖍️', en: 'Colored on the wall', es: 'Pintó en la pared' },
        ],
        hint: { en: 'Good try! Look at page {page:again}.', es: '¡Buen intento! Mira la página {page:again}.' },
        why: { en: 'Yes! Alex said no again.', es: '¡Sí! Alex volvió a decir que no.' } },
      { kind: 'predict', after: 'better', reveal: 'paper',
        q: { en: 'Alex has a better idea! What do you think will happen?', es: '¡A Alex se le ocurrió una idea mejor! ¿Qué crees que pasará?' },
        choices: [
          { icon: '🧱', en: 'They color on the wall', es: 'Pintan en la pared' },
          { clue: true, icon: '📜', en: 'They color on big paper', es: 'Pintan en un papel grande' },
        ],
        clueWhy: { en: 'Good thinking! Big paper is a great idea.', es: '¡Bien pensado! Un papel grande es una gran idea.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'dragon', look: 'dragon',
        q: { en: 'What did Alex and Leo draw?', es: '¿Qué dibujaron Alex y Leo?' },
        choices: [
          { icon: '🐛', en: 'A tiny bug', es: 'Un bichito' },
          { ok: true, icon: '🐉', en: 'A giant dragon', es: 'Un dragón gigante' },
        ],
        hint: { en: 'Good try! Look at page {page:dragon}.', es: '¡Buen intento! Mira la página {page:dragon}.' },
        why: { en: 'Yes! A giant dragon on paper.', es: '¡Sí! Un dragón gigante en papel.' } },
    ],
    recap: [
      { kind: 'cause', look: 'no',
        q: { en: 'Why did Alex say no?', es: '¿Por qué Alex dijo que no?' },
        choices: [
          { ok: true, icon: '🧱', en: 'Walls are not for coloring', es: 'Las paredes no son para pintar' },
          { icon: '😠', en: 'Alex did not like Leo', es: 'A Alex no le caía bien Leo' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:no}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:no}.' },
        why: { en: 'Yes! Alex still liked Leo, and still said no.', es: '¡Sí! A Alex le seguía cayendo bien Leo, y aun así dijo que no.' } },
      { kind: 'theme', look: 'better',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🐑', en: 'Always do what friends say', es: 'Hacer siempre lo que dicen tus amigos' },
          { ok: true, icon: '💡', en: 'If a friend asks you to do something not okay, say no and share a better idea', es: 'Si un amigo te pide hacer algo que no está bien, di que no y comparte una idea mejor' },
        ],
        hint: { en: 'Good try! Think about what Alex said and did.', es: '¡Buen intento! Piensa en lo que Alex dijo e hizo.' },
        why: { en: 'Yes! Say no, and share a better idea.', es: '¡Sí! Di que no, y comparte una idea mejor.' } },
    ],
    learned: {
      en: ['Listen to your uh-oh feeling.', 'You can say, “No thanks.”', 'If a friend keeps asking, say no again.', 'Share a better idea.', 'Friends can pick something fun and okay together.'],
      es: ['Escucha esa sensación de “uy, uy”.', 'Puedes decir: “No, gracias”.', 'Si un amigo sigue insistiendo, vuelve a decir que no.', 'Comparte una idea mejor.', 'Las amistades pueden elegir algo divertido y que esté bien.'],
    },
  };

  BOOK_STORIES['peer-pressure-safety--not-on-the-wall'] = {
    topic: 'peer-pressure-safety',
    title: { en: 'Not on the Wall!', es: '¡En la pared no!' },
    blurb: { en: 'A new story: Leo wants to color on the wall. Alex listens to that uh-oh feeling, says no (twice!), and shares a better idea.', es: 'Un cuento nuevo: Leo quiere pintar en la pared. Alex escucha esa sensación rara, dice que no (¡dos veces!) y comparte una idea mejor.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
