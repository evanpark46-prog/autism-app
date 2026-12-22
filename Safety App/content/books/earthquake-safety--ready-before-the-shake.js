/* ==========================================================================
   Hero Stories: "Ready Before the Shake" — an ORIGINAL picture book for the
   Earthquake Safety lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Dad and Alex make a family earthquake plan: strap the tall bookshelf to
   the wall and move heavy things low; pack an emergency backpack (water,
   canned food, first aid kit, flashlight, whistle); keep shoes and a
   flashlight by the door; pick a meeting spot right outside (the mailbox)
   and an out-of-town contact (Aunt Rita); after a quake, text, because
   texts often get through when calls can't. Two weeks later Alex and Jamie
   are walking home when the ground shakes: they move away from the street
   lamp, trees and houses to open grass, drop and cover, wait out an
   aftershock, text Dad and Aunt Rita, and walk to the meeting spot. Dad
   keeps everyone outside until he checks the house.

   Guidance (Ready.gov earthquakes, Make a Plan, Build a Kit; FEMA; Great
   ShakeOut): secure tall furniture, heavy items low; kit with water, food,
   first aid kit, flashlight, whistle to signal for help; sturdy shoes and
   a flashlight within reach; meeting place outside the home; out-of-town
   contact; text instead of calling when networks are busy; outdoors, move
   to a clear area away from buildings, trees and poles, then drop and
   cover; expect aftershocks; don't go back inside until it is checked.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/earthquake-safety--ready-before-the-shake/, painted from the
   Hero Movie world by videos/books/quake-ready.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) holds a red backpack with a white cross on it and grins. Next to Alex is a tall bookshelf with a strap at the top that holds it to the wall.',
      alt: { en: 'Alex holds the emergency backpack.', es: 'Alex sostiene la mochila de emergencia.' } },
    plan: { file: '01-plan.webp',
      shows: 'In the kitchen, Dad (tall bunny in a straw hat and green vest) holds up a paper with a list and talks. Alex listens.',
      alt: { en: 'Dad and Alex start a family plan.', es: 'Papá y Alex empiezan un plan familiar.' } },
    shelf: { file: '02-shelf.webp',
      shows: 'In the living room, Dad holds the top of a tall bookshelf. A dark strap at the top holds the bookshelf to the wall. Alex carries a stack of books. The heavy books are on the bottom shelf.',
      alt: { en: 'Dad straps the bookshelf to the wall.', es: 'Papá sujeta el librero a la pared.' } },
    kit: { file: '03-kit.webp',
      shows: 'On the kitchen table: a water jug, two cans of food, a first aid kit, a whistle and a red backpack. Alex holds a red flashlight. Dad holds a jug of water.',
      alt: { en: 'Packing the emergency kit.', es: 'Preparando la mochila de emergencia.' } },
    shoes: { file: '04-shoes.webp',
      shows: 'By the front door, Alex puts a red flashlight on the bench next to a pair of orange sneakers.',
      alt: { en: 'Shoes and a flashlight by the door.', es: 'Zapatos y una linterna junto a la puerta.' } },
    spot: { file: '05-spot.webp',
      shows: 'Outside on the sidewalk, Dad points to a red mailbox in front of a cream house with a green door. Alex looks.',
      alt: { en: 'The meeting spot is the mailbox.', es: 'El punto de encuentro es el buzón.' } },
    contact: { file: '06-contact.webp',
      shows: 'In the living room, Dad holds a phone and talks. Alex holds a small card with a list.',
      alt: { en: 'Text Dad and Aunt Rita.', es: 'Mandarles un mensaje a papá y a la tía Rita.' } },
    walk: { file: '07-walk.webp',
      shows: 'Alex and Jamie (a deer in a teal hoodie) walk on the sidewalk, smiling. A street lamp stands nearby.',
      alt: { en: 'Alex and Jamie walk home.', es: 'Alex y Jamie caminan a casa.' } },
    shake: { file: '08-shake.webp',
      shows: 'Wobble lines show the street lamp, a tree and a garage shaking. Alex looks surprised. Jamie looks scared.',
      alt: { en: 'The ground shakes!', es: '¡El suelo se sacude!' } },
    open: { file: '09-open.webp',
      shows: 'On the grass strip by the street, away from the street lamp, the tree and the houses, Alex and Jamie crouch low with one arm over the head. The lamp and the tree still shake.',
      alt: { en: 'They move to open grass and drop and cover.', es: 'Se mueven al pasto abierto y se agachan y se cubren.' } },
    aftershock: { file: '10-aftershock.webp',
      shows: 'Small wobble lines show the street lamp and the tree shaking a little. Alex and Jamie stay low with one arm over the head. Alex talks to Jamie.',
      alt: { en: 'They stay down for the aftershock.', es: 'Se quedan abajo durante la réplica.' } },
    text: { file: '11-text.webp',
      shows: 'On the grass strip, Alex looks down at a phone. Jamie stands nearby and looks at Alex.',
      alt: { en: 'Alex texts Dad and Aunt Rita.', es: 'Alex les manda un mensaje a papá y a la tía Rita.' } },
    meet: { file: '12-meet.webp',
      shows: 'At the red mailbox, Dad smiles and reaches out toward Alex. He holds a flashlight, and the red backpack sits by his feet. Jamie stands with Alex.',
      alt: { en: 'Dad meets them at the meeting spot.', es: 'Papá espera en el punto de encuentro.' } },
  };

  /* ---------------- 4th–5th grade ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['On Saturday, Dad showed Alex a sheet of paper.', '“Earthquakes can happen with no warning,” Dad said. “We can’t stop them, but we can get ready before one comes.', 'Today, let’s make our family earthquake plan.”'],
        es: ['El sábado, papá le mostró a Alex una hoja de papel.', '“Los terremotos pueden pasar sin aviso”, dijo papá. “No podemos evitarlos, pero podemos prepararnos antes de que llegue uno.', 'Hoy vamos a hacer el plan de terremoto de la familia”.'] },
      { id: 'shelf', pic: 'shelf',
        en: ['First, they walked around the house looking for things that could fall.', 'Dad strapped the tall bookshelf to the wall.', 'Alex moved the heavy books to the bottom shelf. “Heavy things go low,” Dad said.'],
        es: ['Primero, recorrieron la casa buscando cosas que se podían caer.', 'Papá sujetó el librero alto a la pared con una correa.', 'Alex pasó los libros pesados al estante de abajo. “Las cosas pesadas van abajo”, dijo papá.'] },
      { id: 'kit', pic: 'kit',
        en: ['Next, they packed an emergency kit in a backpack:', 'water, food in cans, a first aid kit, a flashlight, and a whistle.', '“A whistle can help people find you,” Dad said. “It’s louder than shouting.”'],
        es: ['Después, prepararon una mochila de emergencia:', 'agua, comida en lata, un botiquín, una linterna y un silbato.', '“Un silbato ayuda a que otros te encuentren”, dijo papá. “Se oye más que un grito”.'] },
      { id: 'shoes', pic: 'shoes',
        en: ['Alex put a flashlight and sneakers by the front door.', '“After an earthquake, there might be broken glass,” Dad said. “Shoes keep your feet safe.', 'And if the lights go out, you’ll know right where the flashlight is.”'],
        es: ['Alex puso una linterna y unos tenis junto a la puerta de la casa.', '“Después de un terremoto, puede haber vidrios rotos”, dijo papá. “Los zapatos te protegen los pies.', 'Y si se va la luz, sabrás dónde está la linterna”.'] },
      { id: 'spot', pic: 'spot',
        en: ['Then they went outside.', '“If we’re ever apart after an earthquake, we meet here, at our mailbox,” Dad said.', '“It’s our meeting spot.”'],
        es: ['Luego salieron.', '“Si alguna vez estamos separados después de un terremoto, nos vemos aquí, en nuestro buzón”, dijo papá.', '“Es nuestro punto de encuentro”.'] },
      { id: 'contact', pic: 'contact',
        en: ['“One more thing,” Dad said. “After an earthquake, phone lines can get very busy. A text often gets through when a call can’t.', 'Text me, and text Aunt Rita, too. She lives far away, so she can help our family check in with each other.”', 'Alex wrote the plan on a small card for the backpack.'],
        es: ['“Una cosa más”, dijo papá. “Después de un terremoto, las líneas de teléfono pueden estar muy ocupadas. Un mensaje de texto a veces llega cuando una llamada no puede.', 'Mándame un mensaje a mí y también a la tía Rita. Ella vive lejos, así que puede ayudar a que la familia se comunique”.', 'Alex escribió el plan en una tarjeta pequeña para la mochila.'] },
      { id: 'walk', pic: 'walk',
        en: ['Two weeks later, Alex and Jamie were walking home from the library.', 'They were talking about their books.'],
        es: ['Dos semanas después, Alex y Jamie volvían a casa de la biblioteca.', 'Iban hablando de sus libros.'] },
      { id: 'shake', pic: 'shake',
        en: ['Suddenly, the ground rolled and shook.', 'The street lamp swayed. The trees shook.', '“Earthquake!” said Alex.'],
        es: ['De repente, el suelo se sacudió.', 'El poste de luz se balanceaba. Los árboles temblaban.', '“¡Terremoto!”, dijo Alex.'] },
      { id: 'open', pic: 'open',
        en: ['Alex remembered: move away from buildings, trees, and poles.', '“This way, Jamie!” They moved to the open grass by the street.', 'Then they dropped down and covered their heads and necks.'],
        es: ['Alex se acordó: hay que alejarse de los edificios, los árboles y los postes.', '“¡Por aquí, Jamie!”. Se movieron al pasto abierto junto a la calle.', 'Luego se agacharon y se cubrieron la cabeza y el cuello.'] },
      { id: 'aftershock', pic: 'aftershock',
        en: ['The shaking stopped. Jamie wanted to get up right away.', '“Wait,” said Alex. “There might be an aftershock.”', 'A moment later, the ground shook again, a little. They stayed down until it stopped.'],
        es: ['El suelo dejó de moverse. Jamie quería levantarse enseguida.', '“Espera”, dijo Alex. “Puede venir una réplica”.', 'Un momento después, el suelo volvió a temblar un poco. Se quedaron abajo hasta que paró.'] },
      { id: 'text', pic: 'text',
        en: ['When it was calm, Alex tried to call Dad. The call didn’t go through.', 'So Alex sent a text to Dad and Aunt Rita: “I’m OK. With Jamie. Walking to our meeting spot.”', 'Then Jamie used the phone to text home.'],
        es: ['Cuando todo se calmó, Alex intentó llamar a papá. La llamada no entró.', 'Entonces Alex les mandó un mensaje a papá y a la tía Rita: “Estoy bien. Estoy con Jamie. Vamos a nuestro punto de encuentro”.', 'Luego Jamie usó el teléfono para avisar a su casa.'] },
      { id: 'meet', pic: 'meet',
        en: ['Dad was waiting at the mailbox with the emergency backpack and a flashlight.', '“You followed the plan!” Dad said. “We’ll stay out here until I check the house for damage.”', 'Getting ready before the shake helped them stay safe.'],
        es: ['Papá estaba esperando en el buzón con la mochila de emergencia y una linterna.', '“¡Siguieron el plan!”, dijo papá. “Vamos a quedarnos aquí afuera hasta que yo revise si la casa tiene daños”.', 'Prepararse antes del terremoto les ayudó a estar a salvo.'] },
    ],
    questions: [
      { kind: 'cause', after: 'shelf', look: 'shelf',
        q: { en: 'Why did Dad strap the bookshelf to the wall?', es: '¿Por qué papá sujetó el librero a la pared?' },
        choices: [
          { ok: true, icon: '📚', en: 'So it won’t tip over when the ground shakes', es: 'Para que no se caiga cuando el suelo se mueva' },
          { icon: '🎨', en: 'To make it look nicer', es: 'Para que se vea más bonito' },
          { icon: '🧗', en: 'So Alex can climb it', es: 'Para que Alex pueda treparlo' },
        ],
        hint: { en: 'Good try! Look at page {page:shelf}.', es: '¡Buen intento! Mira la página {page:shelf}.' },
        why: { en: 'Yes! Tall furniture can tip over in an earthquake. Heavy things go low.', es: '¡Sí! Los muebles altos se pueden caer en un terremoto. Las cosas pesadas van abajo.' } },
      { kind: 'recall', after: 'kit', look: 'kit',
        q: { en: 'Why is there a whistle in the kit?', es: '¿Por qué hay un silbato en la mochila?' },
        choices: [
          { icon: '🐕', en: 'To call the dog', es: 'Para llamar al perro' },
          { icon: '🎵', en: 'To play music', es: 'Para tocar música' },
          { ok: true, icon: '📣', en: 'It can help people find you', es: 'Ayuda a que otros te encuentren' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:kit}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:kit}.' },
        why: { en: 'Yes! A whistle is louder than shouting.', es: '¡Sí! Un silbato se oye más que un grito.' } },
      { kind: 'infer', after: 'contact', look: 'contact',
        q: { en: 'Why did Dad say to text instead of call?', es: '¿Por qué papá dijo que es mejor mandar un mensaje que llamar?' },
        choices: [
          { icon: '🔊', en: 'Calls are too loud', es: 'Las llamadas hacen mucho ruido' },
          { ok: true, icon: '💬', en: 'Texts often get through when phone lines are busy', es: 'Los mensajes a veces llegan cuando las líneas están ocupadas' },
          { icon: '🎮', en: 'Texting is more fun', es: 'Mandar mensajes es más divertido' },
        ],
        hint: { en: 'Good try! Look at page {page:contact}.', es: '¡Buen intento! Mira la página {page:contact}.' },
        why: { en: 'Yes! After an earthquake, many people call at once, so a text has a better chance.', es: '¡Sí! Después de un terremoto, mucha gente llama a la vez, así que un mensaje tiene más probabilidad de llegar.' } },
      { kind: 'predict', after: 'shake', reveal: 'open',
        q: { en: 'The ground is shaking on the sidewalk. What do you think Alex will do?', es: 'El suelo se sacude en la acera. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '🐢', en: 'Move away from the lamp, trees, and houses, then drop and cover', es: 'Alejarse del poste, los árboles y las casas, y luego agacharse y cubrirse' },
          { icon: '🏮', en: 'Hold on to the street lamp', es: 'Agarrarse del poste de luz' },
          { icon: '🏃', en: 'Run home as fast as possible', es: 'Correr a casa lo más rápido posible' },
        ],
        clueWhy: { en: 'Good thinking! Outside, get away from things that could fall.', es: '¡Bien pensado! Afuera, aléjate de las cosas que se pueden caer.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'text', look: 'text',
        q: { en: 'What did Alex do when the call didn’t go through?', es: '¿Qué hizo Alex cuando la llamada no entró?' },
        choices: [
          { icon: '🔁', en: 'Kept calling over and over', es: 'Siguió llamando una y otra vez' },
          { icon: '📚', en: 'Went back to the library', es: 'Volvió a la biblioteca' },
          { ok: true, icon: '💬', en: 'Sent a text to Dad and Aunt Rita', es: 'Les mandó un mensaje a papá y a la tía Rita' },
        ],
        hint: { en: 'Good try! Look at page {page:text}.', es: '¡Buen intento! Mira la página {page:text}.' },
        why: { en: 'Yes! Just like the plan said.', es: '¡Sí! Tal como decía el plan.' } },
    ],
    recap: [
      { kind: 'feeling', look: 'meet',
        q: { en: 'How did Dad feel when Alex got to the meeting spot?', es: '¿Qué sintió papá cuando Alex llegó al punto de encuentro?' },
        choices: [
          { icon: '🥱', en: 'Bored', es: 'Aburrimiento' },
          { ok: true, icon: '😊', en: 'Proud and relieved', es: 'Orgullo y alivio' },
          { icon: '😠', en: 'Angry', es: 'Enojo' },
        ],
        hint: { en: 'Good try! Look at what Dad said on page {page:meet}.', es: '¡Buen intento! Mira lo que dijo papá en la página {page:meet}.' },
        why: { en: 'Yes! Dad said, “You followed the plan!”', es: '¡Sí! Papá dijo: “¡Siguieron el plan!”' } },
      { kind: 'theme', look: 'meet',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🎒', en: 'Getting ready before an earthquake helps you stay safe during and after it', es: 'Prepararte antes de un terremoto te ayuda a estar a salvo durante y después' },
          { icon: '🏫', en: 'Earthquakes only happen at school', es: 'Los terremotos solo pasan en la escuela' },
          { icon: '🧑', en: 'Only grown-ups need an earthquake plan', es: 'Solo los adultos necesitan un plan de terremoto' },
        ],
        hint: { en: 'Good try! Look at the last page.', es: '¡Buen intento! Mira la última página.' },
        why: { en: 'Yes! The plan helped Alex know what to do.', es: '¡Sí! El plan ayudó a Alex a saber qué hacer.' } },
    ],
    learned: {
      en: ['Get ready before: strap tall furniture to the wall, and put heavy things on low shelves.', 'Pack an emergency kit: water, food, a first aid kit, a flashlight, and a whistle.', 'Keep shoes and a flashlight where you can grab them fast.', 'Pick a meeting spot outside and a contact who lives far away. After an earthquake, text, because texts often get through when calls can’t.', 'Outside during shaking: move away from buildings, trees, and poles, then drop and cover. Expect aftershocks, and stay out of the house until a grown-up checks it.'],
      es: ['Prepárate antes: sujeta los muebles altos a la pared y pon las cosas pesadas en los estantes de abajo.', 'Prepara una mochila de emergencia: agua, comida, un botiquín, una linterna y un silbato.', 'Ten zapatos y una linterna donde los puedas agarrar rápido.', 'Elige un punto de encuentro afuera y un contacto que viva lejos. Después de un terremoto, manda mensajes de texto, porque a veces llegan cuando las llamadas no.', 'Afuera, si el suelo se mueve: aléjate de los edificios, los árboles y los postes, y luego agáchate y cúbrete. Puede haber réplicas; no entres a la casa hasta que un adulto la revise.'],
    },
  };

  BOOK_STORIES['earthquake-safety--ready-before-the-shake'] = {
    topic: 'earthquake-safety',
    title: { en: 'Ready Before the Shake', es: 'Un plan antes del terremoto' },
    blurb: { en: 'A new story: Alex and Dad make an earthquake plan, and it helps when the ground shakes.', es: 'Un cuento nuevo: Alex y papá hacen un plan de terremoto, y les sirve cuando el suelo se sacude.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
