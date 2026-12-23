/* ==========================================================================
   Hero Stories: "Oops or On Purpose?" — an ORIGINAL picture book for the
   Bullying lesson (not the lesson story).
   The Pre-K–K story (band 0) of the lesson's three original stories.

   In the block corner, Finn trips and knocks down Alex's tower. "Oops! I'm
   sorry!" It was an accident, so Alex says "That's okay" and they build it
   again. At recess, a bigger kid named Gus pushes in front of Alex at the
   slide: "No babies on the slide!" The next day, and the next, Gus does it
   again: mean on purpose, again and again. That is bullying. Alex uses a
   strong voice ("STOP! I don't like that.") and tells Ms. Dot, the recess
   aide. Ms. Dot talks to Gus, and now Gus waits for a turn like everyone.

   Guidance (bullying for young children: an accident is different from
   being mean on purpose again and again; say "Stop, I don't like that" in a
   strong voice; tell a grown-up; bullying is never your fault).

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/bullying-safety--oops-or-on-purpose/, painted from the Hero
   Movie world by videos/books/bully-oops.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the playground, Alex (lavender-white bunny, yellow hoodie) stands tall by the slide with a big smile, next to Finn (a little fox).',
      alt: { en: 'Alex and Finn at the playground.', es: 'Alex y Finn en el patio de juegos.' } },
    blocks: { file: '01-blocks.webp',
      shows: 'In the classroom, Alex kneels beside a tall tower of colored blocks. Finn walks over to look.',
      alt: { en: 'Alex builds a tall tower.', es: 'Alex construye una torre alta.' } },
    oops: { file: '02-oops.webp',
      shows: 'The blocks lie scattered on the floor. Finn looks worried with open hands. Alex looks surprised.',
      alt: { en: 'Oops! The tower falls.', es: '¡Uy! La torre se cae.' } },
    fix: { file: '03-fix.webp',
      shows: 'Alex and Finn smile and build the block tower again, side by side.',
      alt: { en: 'Alex and Finn build again.', es: 'Alex y Finn vuelven a construir.' } },
    push: { file: '04-push.webp',
      shows: 'At the slide ladder, a bigger kid (Gus, a raccoon in a red hoodie) steps in front of Alex and points. Alex looks surprised.',
      alt: { en: 'Gus pushes in front.', es: 'Gus se mete delante.' } },
    again: { file: '05-again.webp',
      shows: 'By the slide again, Gus laughs. Alex looks sad with droopy ears.',
      alt: { en: 'Gus does it again.', es: 'Gus lo vuelve a hacer.' } },
    stop: { file: '06-stop.webp',
      shows: 'Alex holds up a hand in a stop sign with a serious face. Gus looks surprised.',
      alt: { en: 'Alex says stop.', es: 'Alex dice alto.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex talks to Ms. Dot (a duck recess aide in a bright vest with a whistle), who bends down and listens.',
      alt: { en: 'Alex tells Ms. Dot.', es: 'Alex le dice a la señora Dot.' } },
    slide: { file: '08-slide.webp',
      shows: 'Alex zooms down the slide with a big laugh. Finn and Gus wait in line by the ladder.',
      alt: { en: 'Whee! Down the slide.', es: '¡Wiii! Por el tobogán.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'blocks', pic: 'blocks',
        en: ['Alex built a tall, tall tower with blocks.', 'Finn came over to look.'],
        es: ['Alex construyó una torre muy, muy alta con bloques.', 'Finn se acercó a mirar.'] },
      { id: 'oops', pic: 'oops',
        en: ['Finn tripped. CRASH! The tower fell down.', '“Oops! I’m sorry, Alex!” said Finn.'],
        es: ['Finn se tropezó. ¡PUM! La torre se cayó.', '“¡Uy! ¡Perdón, Alex!”, dijo Finn.'] },
      { id: 'fix', pic: 'fix',
        en: ['Finn did not mean to. It was an accident, an oops.', '“That’s okay,” said Alex. They built the tower again, together.'],
        es: ['Finn no lo hizo a propósito. Fue sin querer.', '“Está bien”, dijo Alex. Y volvieron a construir la torre en equipo.'] },
      { id: 'push', pic: 'push',
        en: ['At recess, a bigger kid named Gus pushed in front of Alex at the slide.', '“No babies on the slide!” said Gus.'],
        es: ['En el recreo, un niño más grande que se llama Gus se metió delante de Alex en el tobogán.', '“¡Los bebés no pueden subir al tobogán!”, dijo Gus.'] },
      { id: 'again', pic: 'again',
        en: ['The next day, Gus did it again. And the next day, too.', 'Gus was mean on purpose, again and again. That is bullying.'],
        es: ['Al día siguiente, Gus lo volvió a hacer. Y al otro día también.', 'Gus lo hacía a propósito, una y otra vez. Eso es acoso escolar.'] },
      { id: 'stop', pic: 'stop',
        en: ['Alex stood tall and used a strong voice.', '“STOP! I don’t like that.”'],
        es: ['Alex se enderezó y usó una voz fuerte.', '“¡ALTO! No me gusta eso.”'] },
      { id: 'tell', pic: 'tell',
        en: ['Then Alex went to Ms. Dot, the recess helper.', '“Gus pushes me and calls me names every day.” “Thank you for telling me,” said Ms. Dot.'],
        es: ['Luego Alex fue con la señora Dot, la ayudante del recreo.', '“Gus me empuja y me dice cosas feas todos los días.” “Gracias por decírmelo”, dijo la señora Dot.'] },
      { id: 'slide', pic: 'slide',
        en: ['Ms. Dot talked to Gus. Now Gus waits for a turn, like everyone.', 'And Alex went WHEEE down the slide!'],
        es: ['La señora Dot habló con Gus. Ahora Gus espera su turno, como todos.', '¡Y Alex bajó por el tobogán: WIIII!'] },
    ],
    questions: [
      { kind: 'recall', after: 'oops', look: 'oops',
        q: { en: 'What did Finn say when the tower fell?', es: '¿Qué dijo Finn cuando se cayó la torre?' },
        choices: [
          { ok: true, icon: '🙏', en: '“Oops! I’m sorry!”', es: '“¡Uy! ¡Perdón!”' },
          { icon: '😝', en: '“Ha ha!”', es: '“¡Ja, ja!”' },
        ],
        hint: { en: 'Good try! Look at page {page:oops}.', es: '¡Buen intento! Mira la página {page:oops}.' },
        why: { en: 'Yes! Finn said sorry.', es: '¡Sí! Finn pidió perdón.' } },
      { kind: 'infer', after: 'fix', look: 'fix',
        q: { en: 'Did Finn knock the tower down on purpose?', es: '¿Finn tiró la torre a propósito?' },
        choices: [
          { icon: '😈', en: 'Yes, on purpose', es: 'Sí, a propósito' },
          { ok: true, icon: '🤭', en: 'No, it was an accident', es: 'No, fue sin querer' },
        ],
        hint: { en: 'Good try! Finn tripped. Look at page {page:fix}.', es: '¡Buen intento! Finn se tropezó. Mira la página {page:fix}.' },
        why: { en: 'Yes! It was an oops, an accident.', es: '¡Sí! Fue sin querer.' } },
      { kind: 'feeling', after: 'again', look: 'again',
        q: { en: 'How did Alex feel when Gus kept doing it?', es: '¿Cómo se sintió Alex cuando Gus lo seguía haciendo?' },
        choices: [
          { ok: true, icon: '😢', en: 'Sad', es: 'Triste' },
          { icon: '😄', en: 'Happy', es: 'Feliz' },
        ],
        hint: { en: 'Good try! Look at Alex’s ears on page {page:again}.', es: '¡Buen intento! Mira las orejas de Alex en la página {page:again}.' },
        why: { en: 'Yes! Being bullied feels bad.', es: '¡Sí! Sufrir acoso se siente mal.' } },
      { kind: 'predict', after: 'stop', reveal: 'tell',
        q: { en: 'Alex said stop. What do you think Alex will do next?', es: 'Alex dijo alto. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🧑‍🏫', en: 'Tell a grown-up', es: 'Decirle a un adulto' },
          { icon: '👊', en: 'Push Gus back', es: 'Empujar a Gus' },
        ],
        clueWhy: { en: 'Good thinking! Tell a grown-up.', es: '¡Bien pensado! Dile a un adulto.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'tell', look: 'tell',
        q: { en: 'Who did Alex tell?', es: '¿A quién le dijo Alex?' },
        choices: [
          { icon: '🙊', en: 'Nobody', es: 'A nadie' },
          { ok: true, icon: '🦆', en: 'Ms. Dot, the recess helper', es: 'A la señora Dot, la ayudante del recreo' },
        ],
        hint: { en: 'Good try! Look at page {page:tell}.', es: '¡Buen intento! Mira la página {page:tell}.' },
        why: { en: 'Yes! Alex told Ms. Dot.', es: '¡Sí! Alex le dijo a la señora Dot.' } },
    ],
    recap: [
      { kind: 'cause', look: 'again',
        q: { en: 'Why was what Gus did bullying?', es: '¿Por qué lo que hizo Gus era acoso escolar?' },
        choices: [
          { ok: true, icon: '🔁', en: 'Gus was mean on purpose, again and again', es: 'Gus lo hacía a propósito, una y otra vez' },
          { icon: '🤭', en: 'Gus made one oops', es: 'Gus se equivocó una vez' },
        ],
        hint: { en: 'Good try! Look at page {page:again}.', es: '¡Buen intento! Mira la página {page:again}.' },
        why: { en: 'Yes! Mean on purpose, again and again, is bullying.', es: '¡Sí! Ser cruel a propósito, una y otra vez, es acoso escolar.' } },
      { kind: 'theme', look: 'tell',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙊', en: 'Keep bullying a secret', es: 'Guardar el acoso en secreto' },
          { ok: true, icon: '🗣️', en: 'If someone is mean on purpose, say stop and tell a grown-up', es: 'Si alguien es cruel a propósito, di alto y dile a un adulto' },
        ],
        hint: { en: 'Good try! Think about what Alex said, and who Alex told.', es: '¡Buen intento! Piensa en lo que dijo Alex, y a quién se lo dijo.' },
        why: { en: 'Yes! Say stop, and tell a grown-up.', es: '¡Sí! Di alto, y dile a un adulto.' } },
    ],
    learned: {
      en: ['An oops is an accident. You can say, “That’s okay.”', 'Being mean on purpose, again and again, is bullying.', 'Use a strong voice: “Stop! I don’t like that.”', 'Tell a grown-up.', 'Bullying is never your fault.'],
      es: ['Un “uy” es algo sin querer. Puedes decir: “Está bien”.', 'Ser cruel a propósito, una y otra vez, es acoso escolar.', 'Usa una voz fuerte: “¡Alto! No me gusta eso.”', 'Dile a un adulto.', 'El acoso escolar nunca es tu culpa.'],
    },
  };

  BOOK_STORIES['bullying-safety--oops-or-on-purpose'] = {
    topic: 'bullying-safety',
    title: { en: 'Oops or On Purpose?', es: '¿Sin querer o a propósito?' },
    blurb: { en: 'A new story: Finn knocks down Alex’s tower by accident, but Gus is mean on purpose, again and again. Alex says stop and tells a grown-up.', es: 'Un cuento nuevo: Finn tira la torre de Alex sin querer, pero Gus es cruel a propósito, una y otra vez. Alex dice alto y le dice a un adulto.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
