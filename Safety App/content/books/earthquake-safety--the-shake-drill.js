/* ==========================================================================
   Hero Stories: "The Shake Drill" — an ORIGINAL picture book for the
   Earthquake Safety lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Ms. Bell's class practices an earthquake drill: on "Earthquake!" drop,
   get under your desk, cover head and neck, hold a desk leg (if it slides,
   move with it); stay away from windows and tall shelves. Jamie feels
   nervous; Alex suggests counting to help wait. Alex asks what to do
   outside: move away from buildings, trees and poles, then drop and cover.
   A week later the ground shakes at recess. Ms. Dot calls to move away from
   the slide; Alex and Jamie walk to the open sand, drop and cover, and
   count. An aftershock comes; they stay down. Ms. Dot takes the class to
   the meeting spot, counts everyone, and they wait outside while grown-ups
   check the school.

   Guidance (Ready.gov earthquakes; Great ShakeOut "Drop, Cover, and Hold
   On"; FEMA/USGS for schools): drop, cover under a desk, hold on and move
   with it; away from windows and things that can fall; outdoors, move to a
   clear area away from buildings, trees, signs and poles if it is safe,
   then drop and cover; expect aftershocks; go to the meeting spot and be
   counted; don't go back in until the building is checked.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/earthquake-safety--the-shake-drill/, painted from the Hero
   Movie world by videos/books/quake-drill.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In a classroom, Alex (lavender-white bunny, yellow hoodie) and Jamie (a deer in a teal hoodie) crouch under two school desks. Each holds a desk leg and has one arm over the head. Alex grins and Jamie smiles.',
      alt: { en: 'Alex and Jamie practice the earthquake drill.', es: 'Alex y Jamie practican el simulacro de terremoto.' } },
    drill: { file: '01-drill.webp',
      shows: 'In the classroom, Ms. Bell (an elephant teacher in an orange cardigan) talks with an open hand by the whiteboard. A paper on the board shows a little figure under a desk and three colored dots. Alex and Jamie stand and listen.',
      alt: { en: 'Ms. Bell explains the drill.', es: 'La maestra Bell explica el simulacro.' } },
    desks: { file: '02-desks.webp',
      shows: 'Alex and Jamie crouch under their desks. Each holds a desk leg and has one arm over the head. Ms. Bell calls out.',
      alt: { en: 'Alex and Jamie get under their desks.', es: 'Alex y Jamie se meten debajo de sus pupitres.' } },
    hold: { file: '03-hold.webp',
      shows: 'Under their desks, Alex and Jamie hold the desk legs and look up at Ms. Bell. Ms. Bell points toward the tall cubby shelves.',
      alt: { en: 'Stay away from windows and tall shelves.', es: 'Aléjate de las ventanas y los estantes altos.' } },
    scared: { file: '04-scared.webp',
      shows: 'Under the desks, Jamie looks worried. Alex smiles and talks to Jamie.',
      alt: { en: 'Alex helps Jamie count.', es: 'Alex ayuda a Jamie a contar.' } },
    outside: { file: '05-outside.webp',
      shows: 'Alex asks Ms. Bell a question, with one hand up by the face. Ms. Bell answers with an open hand. Jamie listens.',
      alt: { en: 'Alex asks about being outside.', es: 'Alex pregunta qué hacer afuera.' } },
    recess: { file: '06-recess.webp',
      shows: 'On the playground, Alex walks and waves. Jamie stands by the slide, laughing. Ms. Dot (a duck in a bright green vest) stands by the swings.',
      alt: { en: 'Recess on the playground.', es: 'El recreo en el patio de juegos.' } },
    shake: { file: '07-shake.webp',
      shows: 'Wobble lines show the slide, the swings and a blue sign shaking. Alex and Ms. Dot look surprised. Jamie looks scared.',
      alt: { en: 'The ground shakes at recess!', es: '¡El suelo se mueve en el recreo!' } },
    away: { file: '08-away.webp',
      shows: 'Alex and Jamie walk away from the slide onto the open sand. Ms. Dot calls out with an open hand.',
      alt: { en: 'Alex and Jamie move away from the slide.', es: 'Alex y Jamie se alejan del tobogán.' } },
    drop: { file: '09-drop.webp',
      shows: 'On the open sand, away from the slide and the swings, Alex and Jamie crouch low with one arm over the head. Ms. Dot crouches low too.',
      alt: { en: 'They drop and cover on the open sand.', es: 'Se agachan y se cubren en la arena abierta.' } },
    aftershock: { file: '10-aftershock.webp',
      shows: 'Small wobble lines show the slide shaking a little. Alex, Jamie and Ms. Dot stay low with one arm over the head. Ms. Dot calls out.',
      alt: { en: 'An aftershock!', es: '¡Una réplica!' } },
    line: { file: '11-line.webp',
      shows: 'By the blue MEET HERE sign, Riley (a raccoon), Leo (a puppy), Jamie and Alex stand in a line. Ms. Dot points as she counts.',
      alt: { en: 'Ms. Dot counts everyone at the meeting spot.', es: 'La señora Dot cuenta a la clase en el punto de encuentro.' } },
    proud: { file: '12-proud.webp',
      shows: 'By the blue sign, Jamie and Alex give each other a high five, laughing.',
      alt: { en: 'Jamie and Alex give each other a high five.', es: 'Jamie y Alex se chocan los cinco.' } },
  };

  /* ---------------- 1st–3rd grade ---------------- */
  const L1 = {
    pages: [
      { id: 'drill', pic: 'drill',
        en: ['“Today we will practice our earthquake drill,” said Ms. Bell.', '“When I say ‘Earthquake!’, drop, cover, and hold on.', 'Get under your desk, cover your head and neck, and hold a desk leg.”'],
        es: ['“Hoy vamos a practicar el simulacro de terremoto”, dijo la maestra Bell.', '“Cuando yo diga ‘¡Terremoto!’, agáchense, cúbranse y sujétense.', 'Métanse debajo del pupitre, cúbranse la cabeza y el cuello, y agárrense de una pata del pupitre”.'] },
      { id: 'desks', pic: 'desks',
        en: ['“Earthquake!” called Ms. Bell.', 'Alex and Jamie dropped to the floor and crawled under their desks.', 'They put an arm over their heads and held on to a desk leg.'],
        es: ['“¡Terremoto!”, dijo la maestra Bell en voz alta.', 'Alex y Jamie se agacharon y se metieron debajo de sus pupitres.', 'Se pusieron un brazo sobre la cabeza y se agarraron de una pata del pupitre.'] },
      { id: 'hold', pic: 'hold',
        en: ['“If your desk slides, hold on and move with it,” said Ms. Bell.', '“And stay away from windows and tall shelves.', 'Glass can break, and things can fall.”'],
        es: ['“Si su pupitre se resbala, no se suelten y muévanse con él”, dijo la maestra Bell.', '“Y aléjense de las ventanas y de los estantes altos.', 'El vidrio se puede romper y las cosas se pueden caer”.'] },
      { id: 'scared', pic: 'scared',
        en: ['Jamie whispered, “I don’t like drills. My tummy feels funny.”', '“Let’s count,” said Alex. “Counting helps me wait.”', '“One, two, three…”'],
        es: ['Jamie susurró: “No me gustan los simulacros. Siento cosquillas en la panza”.', '“Contemos”, dijo Alex. “Contar me ayuda a esperar”.', '“Uno, dos, tres…”'] },
      { id: 'outside', pic: 'outside',
        en: ['After the drill, Alex had a question.', '“What if we are outside when the ground shakes?”', '“Move away from buildings, trees, and poles,” said Ms. Bell. “Then drop, cover your head and neck, and hold on.”'],
        es: ['Después del simulacro, Alex tenía una pregunta.', '“¿Y si estamos afuera cuando el suelo se mueve?”', '“Aléjense de los edificios, los árboles y los postes”, dijo la maestra Bell. “Luego agáchense, cúbranse la cabeza y el cuello, y sujétense”.'] },
      { id: 'recess', pic: 'recess',
        en: ['A week later, Alex and Jamie were playing near the slide at recess.', 'Ms. Dot, the recess helper, was by the swings.'],
        es: ['Una semana después, Alex y Jamie jugaban cerca del tobogán en el recreo.', 'La señora Dot, la ayudante del recreo, estaba junto a los columpios.'] },
      { id: 'shake', pic: 'shake',
        en: ['Suddenly, the ground began to shake!', 'The slide rattled. The swings shook.', 'Jamie could not move.'],
        es: ['¡De repente, el suelo empezó a moverse!', 'El tobogán vibraba. Los columpios se sacudían.', 'Jamie no se podía mover.'] },
      { id: 'away', pic: 'away',
        en: ['“Move away from the slide!” called Ms. Dot.', '“Come on, Jamie,” said Alex.', 'They walked out onto the open sand, away from the slide and the swings.'],
        es: ['“¡Aléjense del tobogán!”, dijo la señora Dot en voz alta.', '“Ven, Jamie”, dijo Alex.', 'Caminaron hasta la arena abierta, lejos del tobogán y de los columpios.'] },
      { id: 'drop', pic: 'drop',
        en: ['Then they dropped down low.', 'They covered their heads and necks with their arms.', 'Ms. Dot got down low too.'],
        es: ['Luego se agacharon bien abajo.', 'Se cubrieron la cabeza y el cuello con los brazos.', 'La señora Dot también se agachó.'] },
      { id: 'aftershock', pic: 'aftershock',
        en: ['“Let’s count,” said Alex. “One, two, three…”', 'At twenty, the shaking stopped. Then a small shake came again!', '“That’s an aftershock,” called Ms. Dot. “Stay down until it stops.”'],
        es: ['“Contemos”, dijo Alex. “Uno, dos, tres…”.', 'Al llegar a veinte, el suelo dejó de moverse. ¡Luego vino otro temblor pequeño!', '“Es una réplica”, dijo la señora Dot. “Quédense abajo hasta que pare”.'] },
      { id: 'line', pic: 'line',
        en: ['When it was calm, Ms. Dot took the class to the meeting spot by the blue sign.', 'She counted everyone. “No one is missing.', 'We will wait out here while the grown-ups check the school.”'],
        es: ['Cuando todo se calmó, la señora Dot llevó a la clase al punto de encuentro, junto al letrero azul.', 'Contó a la clase. “No falta nadie.', 'Vamos a esperar aquí afuera mientras los adultos revisan la escuela”.'] },
      { id: 'proud', pic: 'proud',
        en: ['“The drill helped!” said Jamie. “I knew what to do.”', '“Counting helped too,” said Alex.', 'They gave each other a high five.'],
        es: ['“¡El simulacro nos ayudó!”, dijo Jamie. “Yo sabía qué hacer”.', '“Contar también ayudó”, dijo Alex.', 'Se chocaron los cinco.'] },
    ],
    questions: [
      { kind: 'recall', after: 'desks', look: 'drill',
        q: { en: 'What should you do when Ms. Bell says “Earthquake!”?', es: '¿Qué debes hacer cuando la maestra Bell dice “¡Terremoto!”?' },
        choices: [
          { ok: true, icon: '🐢', en: 'Drop, cover, and hold on', es: 'Agacharte, cubrirte y sujetarte' },
          { icon: '🚪', en: 'Run to the door', es: 'Correr a la puerta' },
          { icon: '📦', en: 'Hide in the cubbies', es: 'Esconderte en los casilleros' },
        ],
        hint: { en: 'Good try! Look at page {page:drill}.', es: '¡Buen intento! Mira la página {page:drill}.' },
        why: { en: 'Yes! Get under your desk, cover your head and neck, and hold on.', es: '¡Sí! Métete debajo del pupitre, cúbrete la cabeza y el cuello, y sujétate.' } },
      { kind: 'cause', after: 'hold', look: 'hold',
        q: { en: 'Why should you stay away from windows and tall shelves?', es: '¿Por qué debes alejarte de las ventanas y los estantes altos?' },
        choices: [
          { icon: '🥱', en: 'Shelves are boring', es: 'Los estantes son aburridos' },
          { ok: true, icon: '🪟', en: 'Glass can break and things can fall', es: 'El vidrio se puede romper y las cosas se pueden caer' },
          { icon: '☀️', en: 'Windows are too bright', es: 'Las ventanas tienen mucha luz' },
        ],
        hint: { en: 'Good try! Look at what Ms. Bell said on page {page:hold}.', es: '¡Buen intento! Mira lo que dijo la maestra Bell en la página {page:hold}.' },
        why: { en: 'Yes! Stay away from things that can break or fall.', es: '¡Sí! Aléjate de las cosas que se pueden romper o caer.' } },
      { kind: 'feeling', after: 'scared', look: 'scared',
        q: { en: 'How did Jamie feel about the drill?', es: '¿Qué sentía Jamie con el simulacro?' },
        choices: [
          { icon: '🥱', en: 'Bored', es: 'Aburrimiento' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
          { ok: true, icon: '😟', en: 'Nervous', es: 'Nervios' },
        ],
        hint: { en: 'Good try! Look at what Jamie whispered on page {page:scared}.', es: '¡Buen intento! Mira lo que susurró Jamie en la página {page:scared}.' },
        why: { en: 'Yes! Counting with Alex helped Jamie wait.', es: '¡Sí! Contar con Alex ayudó a Jamie a esperar.' } },
      { kind: 'predict', after: 'shake', reveal: 'away',
        q: { en: 'The ground is shaking at recess. What do you think Alex and Jamie will do?', es: 'El suelo se mueve en el recreo. ¿Qué crees que harán Alex y Jamie?' },
        choices: [
          { icon: '🛝', en: 'Climb up the slide', es: 'Subirse al tobogán' },
          { clue: true, icon: '🐢', en: 'Move away from the slide, then drop and cover', es: 'Alejarse del tobogán y luego agacharse y cubrirse' },
          { icon: '🏫', en: 'Run inside the school', es: 'Correr adentro de la escuela' },
        ],
        clueWhy: { en: 'Good thinking! That’s what Ms. Bell said to do outside.', es: '¡Bien pensado! Eso es lo que la maestra Bell dijo que hay que hacer afuera.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'aftershock', look: 'aftershock',
        q: { en: 'What is an aftershock?', es: '¿Qué es una réplica?' },
        choices: [
          { ok: true, icon: '〰️', en: 'A smaller shake after the big one', es: 'Un temblor más pequeño después del grande' },
          { icon: '🔔', en: 'A loud school bell', es: 'Un timbre fuerte de la escuela' },
          { icon: '🍪', en: 'A snack at recess', es: 'Un bocadillo en el recreo' },
        ],
        hint: { en: 'Good try! Look at page {page:aftershock}.', es: '¡Buen intento! Mira la página {page:aftershock}.' },
        why: { en: 'Yes! When an aftershock comes, drop, cover, and hold on again.', es: '¡Sí! Cuando viene una réplica, agáchate, cúbrete y sujétate otra vez.' } },
    ],
    recap: [
      { kind: 'infer', look: 'line',
        q: { en: 'Why did Ms. Dot count everyone?', es: '¿Por qué la señora Dot contó a la clase?' },
        choices: [
          { icon: '⚽', en: 'To pick teams for a game', es: 'Para formar equipos para un juego' },
          { ok: true, icon: '🔢', en: 'To make sure no one was missing', es: 'Para asegurarse de que no faltara nadie' },
          { icon: '📏', en: 'To see who was the tallest', es: 'Para ver quién era más alto' },
        ],
        hint: { en: 'Good try! Look at page {page:line}.', es: '¡Buen intento! Mira la página {page:line}.' },
        why: { en: 'Yes! After an earthquake, grown-ups make sure everyone is there and safe.', es: '¡Sí! Después de un terremoto, los adultos se aseguran de que no falte nadie.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🐢', en: 'Practicing drills helps you know what to do in a real earthquake', es: 'Practicar simulacros te ayuda a saber qué hacer en un terremoto de verdad' },
          { icon: '🧑‍🏫', en: 'Drills are only for teachers', es: 'Los simulacros son solo para los maestros' },
          { icon: '🏃', en: 'Run as fast as you can when the ground shakes', es: 'Corre lo más rápido que puedas cuando el suelo se mueve' },
        ],
        hint: { en: 'Good try! Look at what Jamie said on the last page.', es: '¡Buen intento! Mira lo que dijo Jamie en la última página.' },
        why: { en: 'Yes! Jamie said, “The drill helped! I knew what to do.”', es: '¡Sí! Jamie dijo: “¡El simulacro nos ayudó! Yo sabía qué hacer”.' } },
    ],
    learned: {
      en: ['Earthquake drill: drop, get under your desk, cover your head and neck, and hold a desk leg. If the desk slides, move with it.', 'Stay away from windows and tall shelves. Glass can break, and things can fall.', 'Outside: move away from buildings, trees, and poles. Then drop and cover your head and neck.', 'After the shaking stops, an aftershock may come. Drop, cover, and hold on again.', 'Go to your meeting spot and let a grown-up count everyone.'],
      es: ['Simulacro de terremoto: agáchate, métete debajo del pupitre, cúbrete la cabeza y el cuello, y agárrate de una pata. Si el pupitre se resbala, muévete con él.', 'Aléjate de las ventanas y los estantes altos. El vidrio se puede romper y las cosas se pueden caer.', 'Afuera: aléjate de los edificios, los árboles y los postes. Luego agáchate y cúbrete la cabeza y el cuello.', 'Después de que el suelo deja de moverse, puede venir una réplica. Agáchate, cúbrete y sujétate otra vez.', 'Ve a tu punto de encuentro y deja que un adulto cuente a toda la clase.'],
    },
  };

  BOOK_STORIES['earthquake-safety--the-shake-drill'] = {
    topic: 'earthquake-safety',
    title: { en: 'The Shake Drill', es: 'El simulacro de terremoto' },
    blurb: { en: 'A new story: a class drill helps Alex and Jamie when the ground shakes at recess.', es: 'Un cuento nuevo: un simulacro en clase ayuda a Alex y a Jamie cuando el suelo se mueve en el recreo.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
