/* ==========================================================================
   Hero Stories: "Is It an Emergency?" — an ORIGINAL picture book for the
   Calling for Help in an Emergency lesson (not the Hero Movie or lesson
   story). The Pre-K–K story (band 0) of the lesson's three original stories.

   Mom and Alex play a card game: is it an emergency? Spilled juice and a
   lost teddy are not (get a towel, ask for help). Fire and smoke are (get
   out, then call 911). Someone hurt who can't get up is (call 911). Alex
   practices 9-1-1 and the home address on a toy phone; Mom's rule: 911 is
   only for real emergencies, never for a joke. At Grandma's, Grandma slips
   on a wet floor and can't get up. Alex thinks: is it an emergency? Yes.
   Alex brings Grandma's phone and she calls 911. Firefighters come and wrap
   her leg. Grandma is proud.

   Safety guidance (911.gov / National Emergency Number Association; Red
   Cross; Safe Kids): teach young children what an emergency is (someone
   badly hurt or not waking up, fire or smoke, danger) and what isn't; how to
   dial 9-1-1 and say their name and address; 911 is never for games or
   jokes; practice only on a toy or unplugged phone.

   Format: same as content/books/stranger-safety.js. One book (band: 0,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/emergency-safety--is-it-an-emergency/, painted from the Hero
   Movie world by videos/books/emergency-is-it.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the living room, Alex (lavender-white bunny, yellow hoodie) holds a red toy phone. Big red numbers “9 1 1” float above. Mom (bunny in a teal dress) smiles.',
      alt: { en: 'Alex holds a toy phone. The numbers 9 1 1 float above.', es: 'Alex sostiene un teléfono de juguete. Arriba flotan los números 9 1 1.' } },
    game: { file: '01-game.webp',
      shows: 'Mom kneels by the couch and holds up a picture card. Alex looks at it, ready to play.',
      alt: { en: 'Mom holds up a picture card.', es: 'Mamá muestra una tarjeta con un dibujo.' } },
    spill: { file: '02-spill.webp',
      shows: 'Two picture cards, a juice box and a teddy bear, each with a green check mark. Alex gives a thumbs-up and laughs.',
      alt: { en: 'Spilled juice and a lost teddy: not emergencies.', es: 'Jugo derramado y un osito perdido: no son emergencias.' } },
    smoke: { file: '03-smoke.webp',
      shows: 'A picture card of fire with a red “!” sign. Alex points at it with a surprised face.',
      alt: { en: 'Fire: an emergency!', es: 'Fuego: ¡una emergencia!' } },
    hurt: { file: '04-hurt.webp',
      shows: 'A picture card of a hurt face with a bandage and a red “!” sign. Alex points at it. Mom listens.',
      alt: { en: 'Someone badly hurt: an emergency!', es: 'Alguien muy lastimado: ¡una emergencia!' } },
    practice: { file: '05-practice.webp',
      shows: 'Alex holds the red toy phone and talks into it. Big red numbers “9 1 1” float above. Mom kneels and smiles.',
      alt: { en: 'Alex practices on the toy phone.', es: 'Alex practica con el teléfono de juguete.' } },
    rule: { file: '06-rule.webp',
      shows: 'Mom kneels and holds up one finger, talking seriously but kindly. Alex listens and thinks.',
      alt: { en: 'Mom tells Alex the 911 rule.', es: 'Mamá le dice a Alex la regla del 911.' } },
    fall: { file: '07-fall.webp',
      shows: 'In Grandma’s kitchen, Grandma (bunny with glasses and a lavender cardigan) is down low on the floor by a puddle, holding her leg. Alex looks scared.',
      alt: { en: 'Grandma slipped and can’t get up.', es: 'La abuela se resbaló y no se puede levantar.' } },
    think: { file: '08-think.webp',
      shows: 'Close-up: Alex, hand on chin, thinks. The hurt-face card with a red “!” floats nearby.',
      alt: { en: 'Alex thinks: is it an emergency?', es: 'Alex piensa: ¿es una emergencia?' } },
    call: { file: '09-call.webp',
      shows: 'Grandma, still on the floor, holds a phone to her ear showing 911. Alex stands close beside her.',
      alt: { en: 'Grandma calls 911. Alex stays close.', es: 'La abuela llama al 911. Alex se queda cerca.' } },
    help: { file: '10-help.webp',
      shows: 'A firefighter (a lion in a red helmet) kneels and holds Grandma’s hand. Grandma’s leg is wrapped in a white bandage. Alex watches calmly.',
      alt: { en: 'A firefighter helps Grandma.', es: 'Un bombero ayuda a la abuela.' } },
    proud: { file: '11-proud.webp',
      shows: 'Grandma, her leg wrapped, smiles at Alex in the living room. Alex laughs and raises a hand high.',
      alt: { en: 'Grandma is proud of Alex.', es: 'La abuela está orgullosa de Alex.' } },
  };

  /* ---------------- Pre-K–K ---------------- */
  const L1 = {
    pages: [
      { id: 'game', pic: 'game',
        en: ['Mom held up a picture card.', '“Let’s play a game,” she said.', '“Is it an emergency?”'],
        es: ['Mamá mostró una tarjeta con un dibujo.', '“Vamos a jugar”, dijo.', '“¿Es una emergencia?”'] },
      { id: 'spill', pic: 'spill',
        en: ['“Spilled juice?” asked Mom.', '“No! Get a towel,” said Alex.', '“A lost teddy?” “No! Ask for help to look.”'],
        es: ['“¿Jugo derramado?”, preguntó mamá.', '“¡No! Traigo una toalla”, dijo Alex.', '“¿Un osito perdido?” “¡No! Pido ayuda para buscarlo.”'] },
      { id: 'smoke', pic: 'smoke',
        en: ['“Fire and smoke?” asked Mom.', '“Yes! That is an emergency!” said Alex.', '“Get out. Then call 911.”'],
        es: ['“¿Fuego y humo?”, preguntó mamá.', '“¡Sí! ¡Eso es una emergencia!”, dijo Alex.', '“Salgo. Luego llamo al 911.”'] },
      { id: 'hurt', pic: 'hurt',
        en: ['“Someone is badly hurt and can’t get up?”', '“Yes! That is an emergency too!”', '“Call 911.”'],
        es: ['“¿Alguien está muy lastimado y no se puede levantar?”', '“¡Sí! ¡Eso también es una emergencia!”', '“Llamo al 911.”'] },
      { id: 'practice', pic: 'practice',
        en: ['Alex practiced on a toy phone.', 'Nine, one, one!', '“My name is Alex. I live at 12 Oak Street.”'],
        es: ['Alex practicó con un teléfono de juguete.', '¡Nueve, uno, uno!', '“Me llamo Alex. Vivo en el número 12 de la calle Oak.”'] },
      { id: 'rule', pic: 'rule',
        en: ['“911 is only for real emergencies,” said Mom.', '“Never for a joke or a game.”', '“Only for real,” said Alex.'],
        es: ['“El 911 es solo para emergencias de verdad”, dijo mamá.', '“Nunca para bromas ni juegos.”', '“Solo de verdad”, dijo Alex.'] },
      { id: 'fall', pic: 'fall',
        en: ['The next day, Alex was at Grandma’s house.', 'Oops! Grandma slipped on the wet floor.', '“Ouch! My leg! I can’t get up.”'],
        es: ['Al día siguiente, Alex estaba en casa de la abuela.', '¡Uy! La abuela se resbaló en el piso mojado.', '“¡Ay! ¡Mi pierna! No me puedo levantar.”'] },
      { id: 'think', pic: 'think',
        en: ['Alex felt scared.', 'Alex thought, “Is it an emergency?”', '“Yes! Grandma is hurt and can’t get up.”'],
        es: ['Alex sintió miedo.', 'Alex pensó: “¿Es una emergencia?”', '“¡Sí! La abuela está lastimada y no se puede levantar.”'] },
      { id: 'call', pic: 'call',
        en: ['Alex ran and got Grandma’s phone.', 'Grandma called 911.', 'Alex stayed right next to her.'],
        es: ['Alex corrió por el teléfono de la abuela.', 'La abuela llamó al 911.', 'Alex se quedó a su lado.'] },
      { id: 'help', pic: 'help',
        en: ['Ding-dong! The firefighters came to help.', 'They wrapped Grandma’s leg.', 'Alex held Grandma’s hand.'],
        es: ['¡Din, don! Llegaron los bomberos a ayudar.', 'Le vendaron la pierna a la abuela.', 'Alex tomó la mano de la abuela.'] },
      { id: 'proud', pic: 'proud',
        en: ['“You knew it was an emergency,” said Grandma.', '“And you helped so fast!”', '“911 is for real emergencies!” said Alex.'],
        es: ['“Supiste que era una emergencia”, dijo la abuela.', '“¡Y ayudaste rapidísimo!”', '“¡El 911 es para emergencias de verdad!”, dijo Alex.'] },
    ],
    questions: [
      { kind: 'recall', after: 'spill', look: 'spill',
        q: { en: 'Is spilled juice an emergency?', es: '¿El jugo derramado es una emergencia?' },
        choices: [
          { ok: true, icon: '🧻', en: 'No. Get a towel.', es: 'No. Trae una toalla.' },
          { icon: '📞', en: 'Yes. Call 911.', es: 'Sí. Llama al 911.' },
        ],
        hint: { en: 'Good try! Look at what Alex said.', es: '¡Buen intento! Mira lo que dijo Alex.' },
        why: { en: 'Yes! Spilled juice is not an emergency.', es: '¡Sí! El jugo derramado no es una emergencia.' } },
      { kind: 'vocab', after: 'hurt', look: 'hurt',
        q: { en: 'Which one is an emergency?', es: '¿Cuál es una emergencia?' },
        choices: [
          { ok: true, icon: '🤕', en: 'Someone is badly hurt', es: 'Alguien está muy lastimado' },
          { icon: '🧸', en: 'A lost teddy', es: 'Un osito perdido' },
        ],
        hint: { en: 'Good try! Look at the cards with a red sign.', es: '¡Buen intento! Mira las tarjetas con la señal roja.' },
        why: { en: 'Yes! Someone badly hurt is an emergency. Call 911.', es: '¡Sí! Alguien muy lastimado es una emergencia. Llama al 911.' } },
      { kind: 'cause', after: 'rule', look: 'rule',
        q: { en: 'When can you call 911?', es: '¿Cuándo puedes llamar al 911?' },
        choices: [
          { ok: true, icon: '🚨', en: 'Only in a real emergency', es: 'Solo en una emergencia de verdad' },
          { icon: '😜', en: 'For a funny joke', es: 'Para hacer una broma' },
        ],
        hint: { en: 'Good try! Look at Mom’s rule.', es: '¡Buen intento! Mira la regla de mamá.' },
        why: { en: 'Yes! 911 is only for real emergencies.', es: '¡Sí! El 911 es solo para emergencias de verdad.' } },
      { kind: 'feeling', after: 'fall', look: 'fall',
        q: { en: 'How did Alex feel when Grandma fell?', es: '¿Qué sintió Alex cuando la abuela se cayó?' },
        choices: [
          { ok: true, icon: '😟', en: 'Scared', es: 'Miedo' },
          { icon: '😄', en: 'Happy', es: 'Alegría' },
        ],
        hint: { en: 'Good try! Look at Alex’s face and ears.', es: '¡Buen intento! Mira la cara y las orejas de Alex.' },
        why: { en: 'Yes! Alex felt scared. Alex still knew what to do.', es: '¡Sí! Alex sintió miedo. Aun así, Alex supo qué hacer.' },
        then: {
          q: { en: 'How do you know?', es: '¿Cómo lo sabes?' },
          choices: [
            { ok: true, icon: '👂', en: 'Alex’s ears are down', es: 'Alex tiene las orejas caídas' },
            { icon: '🎉', en: 'Alex is laughing', es: 'Alex se está riendo' },
          ],
          hint: { en: 'Look at page {page:fall}.', es: 'Mira la página {page:fall}.' },
          why: { en: 'Yes! Alex’s ears are down and Alex looks worried.', es: '¡Sí! Alex tiene las orejas caídas y se ve preocupación en su cara.' } } },
      { kind: 'predict', after: 'think', reveal: 'call',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { clue: true, icon: '📞', en: 'Get the phone to call 911', es: 'Traer el teléfono para llamar al 911' },
          { icon: '📺', en: 'Go watch TV', es: 'Ir a ver la tele' },
        ],
        clueWhy: { en: 'Good thinking! Alex knew it was an emergency.', es: '¡Bien pensado! Alex supo que era una emergencia.' },
        guessWhy: { en: 'That could happen! Let’s see.', es: '¡Eso podría pasar! Vamos a ver.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'practice',
        q: { en: 'What did Alex practice on the toy phone?', es: '¿Qué practicó Alex con el teléfono de juguete?' },
        choices: [
          { ok: true, icon: '🏠', en: '911, my name, and my address', es: 'El 911, mi nombre y mi dirección' },
          { icon: '🎵', en: 'A song', es: 'Una canción' },
        ],
        hint: { en: 'Good try! Look at page {page:practice}.', es: '¡Buen intento! Mira la página {page:practice}.' },
        why: { en: 'Yes! Knowing your address helps helpers find you.', es: '¡Sí! Saber tu dirección ayuda a que te encuentren.' } },
      { kind: 'theme', look: 'proud',
        q: { en: 'What did Alex learn?', es: '¿Qué aprendió Alex?' },
        choices: [
          { ok: true, icon: '🚨', en: 'Call 911 for real emergencies', es: 'Llamar al 911 en emergencias de verdad' },
          { icon: '🙈', en: 'Hide when someone is hurt', es: 'Esconderse si alguien se lastima' },
        ],
        hint: { en: 'Good try! Look at what Alex said at the end.', es: '¡Buen intento! Mira lo que dijo Alex al final.' },
        why: { en: 'Yes! 911 is for real emergencies.', es: '¡Sí! El 911 es para emergencias de verdad.' } },
    ],
    learned: {
      en: ['An emergency is when someone is badly hurt, can’t wake up, or there is fire or danger.', 'Spilled juice or a lost toy is not an emergency.', 'In an emergency, call 911 or get a grown-up.', 'If there is a fire, get out first. Then call 911.', 'Learn your name and your address.', 'Practice on a toy phone only.', '911 is only for real emergencies, never for a joke.'],
      es: ['Una emergencia es cuando alguien está muy lastimado, no despierta, o hay fuego o peligro.', 'El jugo derramado o un juguete perdido no son emergencias.', 'En una emergencia, llama al 911 o busca a un adulto.', 'Si hay fuego, sal primero. Luego llama al 911.', 'Apréndete tu nombre y tu dirección.', 'Practica solo con un teléfono de juguete.', 'El 911 es solo para emergencias de verdad, nunca para bromas.'],
    },
  };

  BOOK_STORIES['emergency-safety--is-it-an-emergency'] = {
    topic: 'emergency-safety',
    title: { en: 'Is It an Emergency?', es: '¿Es una emergencia?' },
    blurb: { en: 'A new story: a card game, a toy phone, and a real day when Alex knows what to do.', es: 'Un cuento nuevo: un juego de tarjetas, un teléfono de juguete y un día de verdad en que Alex sabe qué hacer.' },
    scenes: S, cover: 'cover', band: 0, levels: [L1],
  };
})();
