/* Fun Practice & Review extras for "Finding a Safe Helper" (worksheets + teacher guide).
   Format: see PRACTICE_EXTRAS in js/practice-extras.js. Every text is { en, es }.
   Never use he/she for Alex. A safe helper has a real role (uniform, name tag, badge) and helps out in the open. */
PRACTICE_EXTRAS['safehelper-safety'] = {
  motto: { en: 'Stop, look, find a safe helper!', es: '¡Para, mira y busca un ayudante seguro!' },
  tips: [
    { icon: '🏷️', en: 'A uniform, apron or name tag is a clue. That person’s job is to help.', es: 'Un uniforme, un delantal o un gafete es una pista. El trabajo de esa persona es ayudar.' },
    { icon: '👮', en: 'Outside, look for a police officer, a park ranger, or a parent with kids.', es: 'Afuera, busca a un oficial de policía, un guardabosques o una mamá o un papá con sus hijos.' },
    { icon: '🙅', en: 'Someone with no badge says “Come with me”? Say “No, thank you” and find a real helper.', es: '¿Alguien sin gafete te dice “Ven conmigo”? Di “No, gracias” y busca a un ayudante de verdad.' },
    { icon: '🧍', en: 'Stay with your helper in an open spot until your family comes.', es: 'Quédate con tu ayudante en un lugar visible hasta que llegue tu familia.' },
  ],
  vocab: [
    { word: { en: 'safe helper', es: 'ayudante seguro' }, mean: { en: 'A person whose job is to help, like a store worker', es: 'Una persona cuyo trabajo es ayudar, como un trabajador de tienda' } },
    { word: { en: 'uniform', es: 'uniforme' }, mean: { en: 'Special clothes some workers wear for their job', es: 'Ropa especial que usan algunos trabajadores' } },
    { word: { en: 'name tag', es: 'gafete' }, mean: { en: 'A small card on a worker’s shirt with their name', es: 'Una tarjetita en la camisa de un trabajador con su nombre' } },
    { word: { en: 'security guard', es: 'guardia de seguridad' }, mean: { en: 'A worker who helps keep a place safe', es: 'Un trabajador que ayuda a cuidar un lugar' } },
    { word: { en: 'park ranger', es: 'guardabosques' }, mean: { en: 'A helper whose job is to take care of a park', es: 'Una persona cuyo trabajo es cuidar un parque' } },
    { word: { en: 'help desk', es: 'mostrador de ayuda' }, mean: { en: 'A spot where workers help lost families find each other', es: 'Un lugar donde los trabajadores ayudan a las familias a reencontrarse' } },
  ],
  safeOrNot: [
    { safe: true, en: 'At the pool, telling the lifeguard you can’t find your family', es: 'En la piscina, decirle al salvavidas que no encuentras a tu familia' },
    { safe: false, en: 'Leaving the mall with someone who says they know your dad', es: 'Salir del centro comercial con alguien que dice que conoce a tu papá' },
    { safe: true, en: 'At the zoo, asking a worker in a zoo shirt for help', es: 'En el zoológico, pedirle ayuda a un trabajador con camiseta del zoológico' },
    { safe: false, en: 'Following a person with no badge down “a shortcut”', es: 'Seguir a una persona sin gafete por “un atajo”' },
    { safe: true, en: 'At the library, asking the person at the front desk for help', es: 'En la biblioteca, pedirle ayuda a la persona del mostrador' },
    { safe: false, en: 'Going out to the parking lot on your own to look for your car', es: 'Ir al estacionamiento por tu cuenta a buscar el carro' },
    { safe: true, en: 'At the movies, asking a worker with a name tag for help', es: 'En el cine, pedirle ayuda a un trabajador con gafete' },
    { safe: false, en: 'Getting in someone’s car because they look nice', es: 'Subirte al carro de alguien porque se ve amable' },
  ],
  fillBlank: [
    { en: 'A store worker often wears a ___ or a name tag.', es: 'Un trabajador de tienda muchas veces lleva ___ o gafete.', answer: { en: 'uniform', es: 'uniforme' } },
    { en: 'A real helper never asks me to go somewhere ___ with them.', es: 'Un ayudante de verdad nunca me pide ir a ___ con él a algún lugar.', answer: { en: 'alone', es: 'solas' } },
    { en: 'If someone with no badge says “Come with me,” I say ___.', es: 'Si alguien sin gafete dice “Ven conmigo”, le digo que ___.', answer: { en: 'no', es: 'no' } },
    { en: 'At a big park, a park ___ can help me.', es: 'En un parque grande, un ___ me puede ayudar.', answer: { en: 'ranger', es: 'guardabosques' } },
    { en: 'While a helper helps me, I ___ right with them.', es: 'Mientras un ayudante me ayuda, me ___ con esa persona.', answer: { en: 'stay', es: 'quedo' } },
  ],
  challenge: [
    { icon: '🔍', en: 'Play “Spot the Helper” at a store with a grown-up: find three people with uniforms or name tags.', es: 'Jueguen a “Encuentra al ayudante” en una tienda con un adulto: busca tres personas con uniforme o gafete.' },
    { icon: '🎭', en: 'Act it out with a grown-up: say “Excuse me, I can’t find my family” to a pretend helper.', es: 'Actúalo con un adulto: dile a un ayudante de mentira “Disculpe, no encuentro a mi familia”.' },
    { icon: '🗺️', en: 'Next time you go somewhere new, ask a grown-up where the help desk is.', es: 'La próxima vez que vayas a un lugar nuevo, pregúntale a un adulto dónde está el mostrador de ayuda.' },
  ],
  riddle: { q: { en: 'I sit on a worker’s shirt and tell you their name. What am I?', es: 'Voy en la camisa de un trabajador y te digo su nombre. ¿Qué soy?' }, a: { en: 'A name tag!', es: '¡Un gafete!' } },
  draw: { en: 'Draw three safe helpers you could ask for help. Show what they wear.', es: 'Dibuja tres ayudantes seguros a quienes podrías pedir ayuda. Muestra lo que llevan puesto.' },
  talk: [
    { en: 'Who are the safe helpers at our school? How can you spot them?', es: '¿Quiénes son los ayudantes seguros en nuestra escuela? ¿Cómo los reconoces?' },
    { en: 'Why doesn’t “looking nice” tell you if someone is a safe helper?', es: '¿Por qué “verse amable” no te dice si alguien es un ayudante seguro?' },
    { en: 'What words could you use to ask a helper for help when you feel worried?', es: '¿Qué palabras podrías usar para pedirle ayuda a un ayudante cuando sientes preocupación?' },
  ],
};
