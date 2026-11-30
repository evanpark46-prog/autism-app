/* Fun Practice & Review extras for "Crossing the Street Safely" (worksheets + teacher guide).
   Format: see PRACTICE_EXTRAS in js/practice-extras.js. Every text is { en, es }.
   Never use he/she for Alex. Keep everything true to current pedestrian-safety guidance (NHTSA, AAP). */
PRACTICE_EXTRAS['street-safety'] = {
  motto: { en: 'Stop, look, listen, then walk!', es: '¡Alto, mira, escucha y camina!' },
  tips: [
    { icon: '🚸', en: 'Cross at a crosswalk or a corner. Drivers expect you there.', es: 'Cruza en el cruce peatonal o en la esquina. Ahí los conductores te esperan.' },
    { icon: '👀', en: 'Stop at the curb. Look left, right, and left again.', es: 'Detente en la acera. Mira a la izquierda, a la derecha y a la izquierda otra vez.' },
    { icon: '🚶', en: 'Wait for the walk signal. Then walk, don’t run, and keep looking.', es: 'Espera la señal de cruzar. Luego camina, no corras, y sigue mirando.' },
    { icon: '👋', en: 'Wave at the driver. Wait until you are sure they see you.', es: 'Saluda al conductor con la mano. Espera hasta tener claro que te vio.' },
  ],
  vocab: [
    { word: { en: 'crosswalk', es: 'cruce peatonal' }, mean: { en: 'Painted lines where people cross the street', es: 'Líneas pintadas donde la gente cruza la calle' } },
    { word: { en: 'curb', es: 'borde de la acera' }, mean: { en: 'The edge of the sidewalk where you stop before the street', es: 'La orilla de la acera donde te detienes antes de la calle' } },
    { word: { en: 'walk signal', es: 'señal de cruzar' }, mean: { en: 'A light that shows when it is your turn to walk', es: 'Una luz que te muestra cuándo es tu turno de cruzar' } },
    { word: { en: 'crossing guard', es: 'guardia de cruce' }, mean: { en: 'A helper who helps kids cross the street', es: 'Una persona que ayuda a los niños a cruzar la calle' } },
    { word: { en: 'driver', es: 'conductor' }, mean: { en: 'The person who makes a car go and stop', es: 'La persona que hace que un carro avance y se detenga' } },
    { word: { en: 'siren', es: 'sirena' }, mean: { en: 'A loud sound from an ambulance or fire truck', es: 'Un sonido fuerte de una ambulancia o un camión de bomberos' } },
  ],
  safeOrNot: [
    { safe: true, en: 'Holding a grown-up’s hand at a busy corner', es: 'Tomar la mano de un adulto en una esquina con mucho tráfico' },
    { safe: false, en: 'Chasing a ball into the street', es: 'Correr detrás de una pelota hacia la calle' },
    { safe: true, en: 'Pressing the crosswalk button and waiting for your turn', es: 'Apretar el botón del cruce y esperar tu turno' },
    { safe: false, en: 'Crossing while playing a game on a tablet', es: 'Cruzar mientras juegas un juego en una tableta' },
    { safe: true, en: 'Waiting for the crossing guard to say it is time to go', es: 'Esperar a que el guardia de cruce te diga que ya puedes pasar' },
    { safe: false, en: 'Crossing when the red hand is showing', es: 'Cruzar cuando se ve la mano roja' },
    { safe: true, en: 'Staying on the sidewalk while a fire truck goes by', es: 'Quedarte en la acera mientras pasa un camión de bomberos' },
    { safe: false, en: 'Running across the street to catch the school bus', es: 'Cruzar la calle corriendo para alcanzar el autobús escolar' },
  ],
  fillBlank: [
    { en: 'I cross the street at the ___.', es: 'Cruzo la calle en el ___ peatonal.', answer: { en: 'crosswalk', es: 'cruce' } },
    { en: 'I look left, right, and ___ again.', es: 'Miro a la izquierda, a la derecha y a la ___ otra vez.', answer: { en: 'left', es: 'izquierda' } },
    { en: 'I walk across the street. I don’t ___.', es: 'Cruzo la calle caminando. No ___.', answer: { en: 'run', es: 'corro' } },
    { en: 'A red hand means ___.', es: 'Una mano roja significa ___.', answer: { en: 'stop', es: 'alto' } },
    { en: 'I wave so the ___ can see me.', es: 'Saludo con la mano para que el ___ me vea.', answer: { en: 'driver', es: 'conductor' } },
  ],
  challenge: [
    { icon: '🚦', en: 'Find a crosswalk near your home with a grown-up. Show where the walk signal is.', es: 'Busca con un adulto un cruce peatonal cerca de tu casa. Muestra dónde está la señal de cruzar.' },
    { icon: '👀', en: 'Play “left, right, left” at the curb with a grown-up. Say what you see each way.', es: 'Juega a “izquierda, derecha, izquierda” en la acera con un adulto. Di lo que ves en cada lado.' },
    { icon: '🔴', en: 'Play Red Light, Green Light with your family. Red means stop!', es: 'Juega a “luz roja, luz verde” con tu familia. ¡Rojo significa alto!' },
  ],
  riddle: { q: { en: 'I have stripes, but I am not a zebra. People walk on me to cross the street. What am I?', es: 'Tengo rayas, pero no soy una cebra. La gente camina sobre mí para cruzar la calle. ¿Qué soy?' }, a: { en: 'A crosswalk!', es: '¡Un cruce peatonal!' } },
  draw: { en: 'Draw yourself at a crosswalk, looking left and right before you cross.', es: 'Dibújate en un cruce peatonal, mirando a la izquierda y a la derecha antes de cruzar.' },
  talk: [
    { en: 'Why is it a good idea to walk, not run, across the street?', es: '¿Por qué es buena idea cruzar la calle caminando y no corriendo?' },
    { en: 'Looking at a driver’s eyes can feel hard. What else can you do so a driver sees you?', es: 'Mirar a los ojos a un conductor puede ser difícil. ¿Qué más puedes hacer para que un conductor te vea?' },
    { en: 'Who are the grown-ups who help you cross the street?', es: '¿Quiénes son los adultos que te ayudan a cruzar la calle?' },
  ],
};
