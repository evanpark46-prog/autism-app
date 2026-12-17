/* ==========================================================================
   Hero Stories: "Alex Knows the Code Word" — an ORIGINAL picture book for
   the Someone I Don't Know lesson (not the Hero Movie story).
   The 4th–6th grade story (band 2) of the lesson's three original stories.

   After art club at the library, Alex waits on the sidewalk with Ms. Reed,
   the club leader, because Mom is running late. A car pulls up and a
   grown-up Alex doesn't know calls Alex by name: "Your mom sent me. Hop in!"
   Alex stays far from the car and asks for the family code word. The
   grown-up doesn't know it and rushes Alex, so Alex steps back, says "No!"
   and goes to Ms. Reed. The car drives off. Ms. Reed calls Mom (who sent no
   one) and the police; Alex describes the car and the jacket. At home the
   family goes over the pick-up plan, the common tricks (knowing your name,
   "your mom sent me", an emergency, rushing) and picks a new code word.

   Safety guidance: National Center for Missing & Exploited Children
   (KidSmartz): a family code word for anyone not on the pick-up list; never
   go near or get into a car without checking first; stay out of arm's reach
   of a car; you don't have to be polite to someone pressuring you; get away
   and tell a trusted adult; if someone grabs you, yell "This is not my
   grown-up!" and pull away. Reporting details (car, clothes, direction)
   helps keep other kids safe. Most people are kind; the plan is the same for
   everyone.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/stranger-safety--code-word/, painted from the Hero Movie world by
   videos/books/stranger-code-word (node ../../hero-kit/script/book-pics.mjs).
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, sunflower-yellow hoodie, blue backpack) stands confidently on a sunny neighborhood sidewalk next to Ms. Reed (a frog club leader in a teal cardigan with a lanyard). A speech bubble over Alex shows a key and a question mark.',
      alt: { en: 'Alex stands on a sidewalk next to Ms. Reed, the art club leader.', es: 'Alex está en una acera junto a la señora Reed, la líder del club de arte.' } },
    club: { file: '01-club.webp',
      shows: 'Inside the library, Alex holds up a painting of a rocket. Ms. Reed (frog, teal cardigan, lanyard) leans in, smiling.',
      alt: { en: 'At art club in the library, Alex shows Ms. Reed a rocket painting.', es: 'En el club de arte de la biblioteca, Alex le enseña a la señora Reed una pintura de un cohete.' } },
    wait: { file: '02-wait.webp',
      shows: 'On the sidewalk outside, Alex and Ms. Reed wait together. Ms. Reed looks at her phone. Alex’s blue backpack has a name tag on the outside that says ALEX.',
      alt: { en: 'Alex and Ms. Reed wait on the sidewalk. Alex’s backpack has a name tag.', es: 'Alex y la señora Reed esperan en la acera. La mochila de Alex tiene una etiqueta con su nombre.' } },
    car: { file: '03-car.webp',
      shows: 'A silver car stops at the curb. A grown-up Alex does not know (a cat in a red jacket) leans out of the driver’s window, waving Alex over. Alex stands on the sidewalk, far from the car, looking unsure. Ms. Reed is a few steps behind Alex.',
      alt: { en: 'A grown-up in a red jacket leans out of a silver car and waves to Alex.', es: 'Un adulto con chaqueta roja se asoma por la ventana de un carro plateado y le hace señas a Alex.' } },
    think: { file: '04-think.webp',
      shows: 'Close on Alex, finger on chin, thinking hard. A thought bubble shows a key (the family code word) and Mom’s face.',
      alt: { en: 'Alex thinks about the family code word.', es: 'Alex piensa en la palabra clave de la familia.' } },
    ask: { file: '05-ask.webp',
      shows: 'Alex stays on the sidewalk, out of reach of the car, one hand raised palm-out, asking a question. The driver shrugs with both hands up.',
      alt: { en: 'Alex stays back from the car and asks for the code word. The driver shrugs.', es: 'Alex se queda lejos del carro y pide la palabra clave. El conductor se encoge de hombros.' } },
    no: { file: '06-no.webp',
      shows: 'Alex takes big steps back toward the library, one hand up like a stop sign, saying "No!" in a loud, clear voice.',
      alt: { en: 'Alex steps back and says “No!” in a loud voice.', es: 'Alex se aleja y dice “¡No!” con voz fuerte.' } },
    leader: { file: '07-leader.webp',
      shows: 'Ms. Reed stands beside Alex with a protective arm out. The silver car drives away down the street.',
      alt: { en: 'Ms. Reed stands with Alex as the silver car drives away.', es: 'La señora Reed se queda con Alex mientras el carro plateado se va.' } },
    call: { file: '08-call.webp',
      shows: 'Ms. Reed talks on her phone. Alex stands close to her, listening.',
      alt: { en: 'Ms. Reed calls Mom while Alex listens.', es: 'La señora Reed llama a mamá mientras Alex escucha.' } },
    officer: { file: '09-officer.webp',
      shows: 'A police officer (a zebra in uniform) writes in a small notebook while Alex points down the street, describing the car. Ms. Reed stands beside them.',
      alt: { en: 'Alex tells a police officer about the car while the officer takes notes.', es: 'Alex le describe el carro a una policía mientras ella toma notas.' } },
    mom: { file: '10-mom.webp',
      shows: 'Mom (bunny) arrives and hugs Alex tight on the sidewalk. Ms. Reed smiles nearby.',
      alt: { en: 'Mom arrives and hugs Alex.', es: 'Mamá llega y abraza a Alex.' } },
    plan: { file: '11-plan.webp',
      shows: 'In the kitchen at home, Mom, Dad and Alex sit at the table with a big paper: the pick-up plan, with little faces of the grown-ups on the list.',
      alt: { en: 'Mom, Dad and Alex go over the pick-up plan at the kitchen table.', es: 'Mamá, papá y Alex repasan el plan para recoger a Alex en la mesa de la cocina.' } },
    newWord: { file: '12-new-word.webp',
      shows: 'Alex whispers into Mom’s ear, hand cupped, grinning. Dad smiles. The backpack on a chair now has the name tag turned to the inside.',
      alt: { en: 'Alex whispers the new code word to Mom.', es: 'Alex le susurra a mamá la nueva palabra clave.' } },
  };

  /* ---------------- Grades 4–6 ---------------- */
  const L3 = {
    pages: [
      { id: 'club', pic: 'club',
        en: ['Every Thursday, Alex went to art club at the library.', 'Today Alex painted a rocket blasting past the moon.', '“That’s out of this world,” said Ms. Reed, the club leader.'],
        es: ['Todos los jueves, Alex iba al club de arte de la biblioteca.', 'Hoy Alex pintó un cohete pasando junto a la luna.', '“¡Está fuera de este mundo!”, dijo la señora Reed, la líder del club.'] },
      { id: 'wait', pic: 'wait',
        en: ['At 4:30, families came to pick up the other kids.', 'Ms. Reed checked her phone. “Your mom texted. She’s running about ten minutes late.”', '“Let’s wait right here together,” she said.'],
        es: ['A las 4:30, las familias llegaron por los demás niños.', 'La señora Reed miró su teléfono. “Tu mamá mandó un mensaje. Va a llegar unos diez minutos tarde.”', '“Vamos a esperar aquí”, dijo.'] },
      { id: 'car', pic: 'car',
        en: ['A silver car pulled up to the curb.', 'The driver, a grown-up in a red jacket, leaned out the window.', '“Alex! Your mom sent me. She’s stuck at work, so hop in. We need to hurry!”'],
        es: ['Un carro plateado se detuvo junto a la acera.', 'El conductor, un adulto con chaqueta roja, se asomó por la ventana.', '“¡Alex! Tu mamá me mandó. Se quedó atrapada en el trabajo, así que súbete. ¡Tenemos que darnos prisa!”'] },
      { id: 'think', pic: 'think',
        en: ['Alex had never seen this grown-up before. But the grown-up knew Alex’s name.', 'Then Alex remembered the family plan.', 'Anyone who picks me up is on our list, or they know our code word.'],
        es: ['Alex nunca había visto a este adulto. Pero el adulto sabía su nombre.', 'Entonces Alex recordó el plan de la familia.', 'Quien me recoja tiene que estar en nuestra lista o saber nuestra palabra clave.'] },
      { id: 'ask', pic: 'ask',
        en: ['Alex stayed on the sidewalk, far from the car door.', '“What’s our code word?” Alex asked.', 'The grown-up shrugged. “Code word? There’s no time for that. Your mom said to hurry. Come on!”'],
        es: ['Alex se quedó en la acera, lejos de la puerta del carro.', '“¿Cuál es nuestra palabra clave?”, preguntó Alex.', 'El adulto se encogió de hombros. “¿Palabra clave? No hay tiempo para eso. Tu mamá dijo que nos diéramos prisa. ¡Vamos!”'] },
      { id: 'no', pic: 'no',
        en: ['No code word meant no ride.', 'Alex took big steps back and said in a loud, clear voice, “No! I’m not going with you.”', 'Alex didn’t say sorry or explain. When someone is pressuring you, you don’t have to be polite.'],
        es: ['Sin palabra clave, no hay viaje.', 'Alex dio pasos grandes hacia atrás y dijo con voz fuerte y clara: “¡No! No me voy contigo.”', 'Alex no pidió perdón ni dio explicaciones. Cuando alguien te presiona, no tienes que ser amable.'] },
      { id: 'leader', pic: 'leader',
        en: ['Ms. Reed was at Alex’s side in two seconds.', '“Can I help you?” she asked the driver in a firm voice.', 'The driver didn’t answer. The silver car sped off toward Oak Street.'],
        es: ['En dos segundos, la señora Reed estaba al lado de Alex.', '“¿Le puedo ayudar en algo?”, le preguntó al conductor con voz firme.', 'El conductor no contestó. El carro plateado se fue rápido hacia la calle Roble.'] },
      { id: 'call', pic: 'call',
        en: ['Ms. Reed called Mom right away.', '“I didn’t send anyone,” Mom said. Her voice was shaky. “I’m five minutes away. Please stay with Alex.”', 'Then Ms. Reed called the police.'],
        es: ['La señora Reed llamó a mamá enseguida.', '“Yo no mandé a nadie”, dijo mamá con la voz temblorosa. “Estoy a cinco minutos. Por favor, quédese con Alex.”', 'Luego la señora Reed llamó a la policía.'] },
      { id: 'officer', pic: 'officer',
        en: ['Officer Diaz asked Alex what happened.', '“A silver car,” Alex said. “The driver wore a red jacket. The car went toward Oak Street.”', '“Those details really help,” said Officer Diaz. “You’re helping keep other kids safe, too.”'],
        es: ['La agente Díaz le preguntó a Alex qué pasó.', '“Un carro plateado”, dijo Alex. “El conductor tenía una chaqueta roja. El carro se fue hacia la calle Roble.”', '“Esos detalles ayudan mucho”, dijo la agente Díaz. “También estás ayudando a cuidar a otros niños.”'] },
      { id: 'mom', pic: 'mom',
        en: ['Mom hurried up the sidewalk and hugged Alex tight.', '“How did that grown-up know my name?” Alex asked.', 'Mom pointed at the backpack. “Your name tag. Knowing your name doesn’t make someone a person you know.”'],
        es: ['Mamá llegó apurada por la acera y abrazó fuerte a Alex.', '“¿Cómo sabía ese adulto mi nombre?”, preguntó Alex.', 'Mamá señaló la mochila. “Por la etiqueta con tu nombre. Que alguien sepa tu nombre no lo convierte en una persona que conoces.”'] },
      { id: 'plan', pic: 'plan',
        en: ['That night, the family went over the pick-up plan.', '“The grown-ups on our list are Mom, Dad and Grandma,” said Dad. “Anyone else has to know the code word. No code word, no ride, even if they say it’s an emergency.”', '“And if anyone ever grabs you,” said Mom, “yell, ‘This is not my grown-up!’ Pull away and run to a safe place.”'],
        es: ['Esa noche, la familia repasó el plan para recoger a Alex.', '“Los adultos de nuestra lista son mamá, papá y la abuela”, dijo papá. “Cualquier otra persona tiene que saber la palabra clave. Sin palabra clave, no hay viaje, aunque digan que es una emergencia.”', '“Y si alguien alguna vez te agarra”, dijo mamá, “grita: ‘¡Este no es mi adulto!’. Suéltate y corre a un lugar seguro.”'] },
      { id: 'tricks', pic: 'plan',
        en: ['They talked about the tricks the driver used: knowing Alex’s name, saying “your mom sent me,” and rushing.', '“Tricks are a signal to check first,” said Mom. “You don’t have to figure out if someone is good or bad. Just follow the plan.”', '“And it’s never a kid’s fault when a grown-up tries a trick,” said Dad.'],
        es: ['Hablaron de los trucos que usó el conductor: saber el nombre de Alex, decir “tu mamá me mandó” y apurar a Alex.', '“Los trucos son una señal para preguntar primero”, dijo mamá. “No tienes que adivinar si alguien es bueno o malo. Solo sigue el plan.”', '“Y nunca es culpa de un niño cuando un adulto intenta un truco”, dijo papá.'] },
      { id: 'new-word', pic: 'newWord',
        en: ['Because Alex had asked for the code word out loud, they picked a new one.', 'Alex whispered an idea in Mom’s ear. Mom laughed. “Perfect.”', 'Then Alex turned the backpack name tag to the inside.'],
        es: ['Como Alex había pedido la palabra clave en voz alta, escogieron una nueva.', 'Alex le susurró una idea al oído a mamá. Mamá se rio. “Perfecta.”', 'Luego Alex volteó la etiqueta del nombre de la mochila hacia adentro.'] },
    ],
    questions: [
      { kind: 'predict', after: 'car', reveal: 'think',
        q: { en: 'The driver knows Alex’s name and says Mom sent them. What do you think Alex will do?', es: 'El conductor sabe el nombre de Alex y dice que mamá le mandó. ¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, en: 'Stay back and check the family plan', es: 'Quedarse lejos y recordar el plan de la familia' },
          { en: 'Get in the car, because the driver knows Alex’s name', es: 'Subirse al carro, porque el conductor sabe su nombre' },
          { en: 'Walk up to the window to talk', es: 'Acercarse a la ventana para hablar' },
        ],
        clueWhy: { en: 'Good thinking! Alex had never seen this grown-up, and the driver was rushing.', es: '¡Bien pensado! Alex nunca había visto a este adulto, y el conductor tenía prisa.' },
        guessWhy: { en: 'That could happen! Let’s find out.', es: '¡Eso podría pasar! Vamos a ver.' } },
      { kind: 'infer', after: 'ask', look: 'ask',
        q: { en: 'The driver said there was “no time” for the code word. What does that tell you?', es: 'El conductor dijo que “no había tiempo” para la palabra clave. ¿Qué te dice eso?' },
        choices: [
          { ok: true, en: 'The driver didn’t know it, so Mom didn’t send them', es: 'El conductor no la sabía, así que mamá no le mandó' },
          { en: 'Mom forgot to tell the driver, so it’s fine', es: 'Mamá se olvidó de decírsela, así que está bien' },
          { en: 'Code words only matter on weekends', es: 'Las palabras clave solo importan los fines de semana' },
        ],
        hint: { en: 'Good try! Read what the driver said on page {page:ask}.', es: '¡Buen intento! Lee lo que dijo el conductor en la página {page:ask}.' },
        why: { en: 'Yes! No code word means no ride, every time.', es: '¡Sí! Sin palabra clave no hay viaje, siempre.' } },
      { kind: 'cause', after: 'officer', look: 'officer',
        q: { en: 'Why did Officer Diaz say Alex’s details “really help”?', es: '¿Por qué la agente Díaz dijo que los detalles de Alex “ayudan mucho”?' },
        choices: [
          { ok: true, en: 'The car, the jacket and the direction help the police find the driver', es: 'El carro, la chaqueta y la dirección ayudan a la policía a encontrar al conductor' },
          { en: 'The officer wanted to paint the car', es: 'La agente quería pintar el carro' },
          { en: 'Alex was in trouble', es: 'Alex estaba en problemas' },
        ],
        hint: { en: 'Good try! Think about what the police will do next.', es: '¡Buen intento! Piensa en lo que hará la policía después.' },
        why: { en: 'Yes! Clear details help keep other kids safe, too.', es: '¡Sí! Los detalles claros también ayudan a cuidar a otros niños.' } },
      { kind: 'infer', after: 'mom', look: 'wait',
        q: { en: 'How did the driver know Alex’s name?', es: '¿Cómo sabía el conductor el nombre de Alex?' },
        choices: [
          { ok: true, en: 'It was on the name tag outside Alex’s backpack', es: 'Estaba en la etiqueta de afuera de la mochila de Alex' },
          { en: 'The driver was a friend of the family', es: 'El conductor era amigo de la familia' },
          { en: 'Ms. Reed told the driver', es: 'La señora Reed se lo dijo al conductor' },
        ],
        hint: { en: 'Good try! Look closely at Alex’s backpack on page {page:wait}.', es: '¡Buen intento! Mira bien la mochila de Alex en la página {page:wait}.' },
        why: { en: 'Yes! Knowing your name doesn’t make someone a person you know.', es: '¡Sí! Saber tu nombre no convierte a alguien en una persona que conoces.' } },
      { kind: 'theme', after: 'tricks', look: 'tricks',
        q: { en: 'Mom said, “You don’t have to figure out if someone is good or bad.” What did she mean?', es: 'Mamá dijo: “No tienes que adivinar si alguien es bueno o malo.” ¿Qué quiso decir?' },
        choices: [
          { ok: true, en: 'Follow the plan with everyone, and let grown-ups decide', es: 'Sigue el plan con todos y deja que los adultos decidan' },
          { en: 'Only check first with people who look mean', es: 'Solo pregunta primero con la gente que se ve mala' },
          { en: 'Everyone you don’t know is dangerous', es: 'Toda la gente que no conoces es peligrosa' },
        ],
        hint: { en: 'Good try! Read what Mom said again.', es: '¡Buen intento! Vuelve a leer lo que dijo mamá.' },
        why: { en: 'Yes! Most people are kind, but the plan is the same for everyone.', es: '¡Sí! La mayoría de la gente es amable, pero el plan es igual para todos.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'no',
        q: { en: 'What did Alex do when the driver didn’t know the code word?', es: '¿Qué hizo Alex cuando el conductor no supo la palabra clave?' },
        choices: [
          { ok: true, en: 'Said “No!”, stepped back and went to Ms. Reed', es: 'Dijo “¡No!”, se alejó y fue con la señora Reed' },
          { en: 'Said sorry and explained', es: 'Pidió perdón y dio explicaciones' },
          { en: 'Walked closer to the car', es: 'Se acercó más al carro' },
        ],
        hint: { en: 'Good try! Look back at page {page:no}.', es: '¡Buen intento! Vuelve a mirar la página {page:no}.' },
        why: { en: 'Yes! Say no, get away, and go to a trusted grown-up.', es: '¡Sí! Di que no, aléjate y ve con un adulto de confianza.' } },
      { kind: 'theme', look: 'new-word',
        q: { en: 'Why did the family pick a new code word?', es: '¿Por qué la familia escogió una nueva palabra clave?' },
        choices: [
          { ok: true, en: 'Alex had asked for it out loud, so it should change', es: 'Alex la había pedido en voz alta, así que debía cambiar' },
          { en: 'They forgot the old one', es: 'Se les olvidó la anterior' },
          { en: 'Code words have to change every day', es: 'Las palabras clave tienen que cambiar todos los días' },
        ],
        hint: { en: 'Good try! Read page {page:new-word} again.', es: '¡Buen intento! Vuelve a leer la página {page:new-word}.' },
        why: { en: 'Yes! Once a code word has been used, pick a new one.', es: '¡Sí! Cuando ya se usó una palabra clave, escojan una nueva.' } },
    ],
    learned: {
      en: ['Know your family’s pick-up list and code word.', 'No code word, no ride, even if they say it’s an emergency.', 'Stay out of reach of a car, and never go with someone without checking first.', 'Knowing your name doesn’t make someone a person you know. Keep your name off the outside of your things.', 'Tricks like rushing or “your mom sent me” are a signal to check first.', 'Say no in a loud voice, get away and tell a trusted grown-up. You don’t have to be polite.', 'Details like the car, clothes and direction help keep other kids safe.', 'It is never a kid’s fault when a grown-up tries a trick.'],
      es: ['Debes saber quién está en la lista de tu familia para recogerte y cuál es su palabra clave.', 'Sin palabra clave no hay viaje, aunque digan que es una emergencia.', 'Quédate fuera del alcance de un carro y nunca te vayas con nadie sin preguntar primero.', 'Que alguien sepa tu nombre no lo convierte en una persona que conoces. No pongas tu nombre por fuera de tus cosas.', 'Trucos como apurarte o decir “tu mamá me mandó” son una señal para preguntar primero.', 'Di que no con voz fuerte, aléjate y cuéntale a un adulto de confianza. No tienes que ser amable.', 'Detalles como el carro, la ropa y la dirección ayudan a cuidar a otros niños.', 'Nunca es culpa de un niño cuando un adulto intenta un truco.'],
    },
  };

  BOOK_STORIES['stranger-safety--code-word'] = {
    topic: 'stranger-safety',
    title: { en: 'Alex Knows the Code Word', es: 'Alex sabe la palabra clave' },
    blurb: { en: 'A new story: a car at pick-up, a family code word, and a plan.', es: 'Un cuento nuevo: un carro a la salida, una palabra clave y un plan.' },
    scenes: S, cover: 'cover', band: 2, levels: [L3],
  };
})();
