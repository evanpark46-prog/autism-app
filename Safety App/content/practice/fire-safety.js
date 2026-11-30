/* Fun Practice & Review extras for "Fire Safety" (worksheets + teacher guide).
   Format: see PRACTICE_EXTRAS in js/practice-extras.js. Every text is { en, es }.
   Never use he/she for Alex. Keep everything true to current fire-safety guidance (NFPA, Red Cross). */
PRACTICE_EXTRAS['fire-safety'] = {
  motto: { en: 'Get low, get out, stay out!', es: '¡Agáchate, sal y quédate afuera!' },
  tips: [
    { icon: '🔔', en: 'Alarm rings? Walk out right away. Leave your stuff behind.', es: '¿Suena la alarma? Sal caminando enseguida. Deja tus cosas.' },
    { icon: '⬇️', en: 'Smoke goes up, so you go down low. Crawl under the smoke.', es: 'El humo sube, así que tú vas abajo. Gatea por debajo del humo.' },
    { icon: '✋', en: 'Touch a closed door with the back of your hand. Hot door? Keep it closed.', es: 'Toca una puerta cerrada con el dorso de la mano. ¿Está caliente? Déjala cerrada.' },
    { icon: '📍', en: 'Go to your meeting spot and stay there so grown-ups can count you.', es: 'Ve a tu punto de encuentro y quédate ahí para que los adultos te cuenten.' },
  ],
  vocab: [
    { word: { en: 'alarm', es: 'alarma' }, mean: { en: 'A loud sound that warns you to get out', es: 'Un sonido fuerte que te avisa que debes salir' } },
    { word: { en: 'smoke', es: 'humo' }, mean: { en: 'Gray or black cloud that comes from fire', es: 'Nube gris o negra que sale del fuego' } },
    { word: { en: 'meeting spot', es: 'punto de encuentro' }, mean: { en: 'The safe place outside where everyone gathers', es: 'El lugar seguro afuera donde todos se juntan' } },
    { word: { en: 'escape route', es: 'ruta de escape' }, mean: { en: 'A planned way to get out', es: 'Un camino planeado para salir' } },
    { word: { en: 'firefighter', es: 'bombero' }, mean: { en: 'A helper whose job is to put out fires and rescue people', es: 'Una persona que apaga incendios y rescata personas' } },
  ],
  safeOrNot: [
    { safe: true, en: 'Walking calmly outside when the alarm rings', es: 'Salir caminando con calma cuando suena la alarma' },
    { safe: false, en: 'Going back inside to get a favorite toy', es: 'Volver adentro por un juguete favorito' },
    { safe: true, en: 'Crawling low under smoke', es: 'Gatear por debajo del humo' },
    { safe: false, en: 'Hiding under the bed during a fire', es: 'Esconderse debajo de la cama durante un incendio' },
    { safe: true, en: 'Telling a grown-up when you smell something burning', es: 'Avisar a un adulto cuando hueles algo quemado' },
    { safe: false, en: 'Playing with matches or a lighter', es: 'Jugar con fósforos o un encendedor' },
    { safe: true, en: 'Practicing a fire drill with your family', es: 'Practicar un simulacro de incendio con tu familia' },
    { safe: false, en: 'Opening a door that feels hot', es: 'Abrir una puerta que se siente caliente' },
  ],
  fillBlank: [
    { en: 'When the alarm rings, I walk ___ right away.', es: 'Cuando suena la alarma, salgo ___ enseguida.', answer: { en: 'outside', es: 'afuera' } },
    { en: 'Smoke rises, so I stay ___.', es: 'El humo sube, así que me quedo ___.', answer: { en: 'low', es: 'abajo' } },
    { en: 'If I smell burning, I tell a ___.', es: 'Si huelo algo quemado, le aviso a un ___.', answer: { en: 'grown-up', es: 'adulto' } },
    { en: 'Once I am out, I stay ___.', es: 'Cuando ya salí, no vuelvo ___.', answer: { en: 'out', es: 'adentro' } },
    { en: 'Every home needs ___ ways out.', es: 'Toda casa necesita ___ salidas.', answer: { en: 'two', es: 'dos' } },
  ],
  challenge: [
    { icon: '🏠', en: 'Find two ways out of your bedroom with a grown-up.', es: 'Busca con un adulto dos salidas de tu cuarto.' },
    { icon: '🔊', en: 'Listen to your smoke alarm when a grown-up tests it.', es: 'Escucha la alarma de humo cuando un adulto la prueba.' },
    { icon: '🌳', en: 'Pick your family’s meeting spot outside.', es: 'Elige el punto de encuentro de tu familia afuera.' },
  ],
  riddle: { q: { en: 'I go up, never down. When you see me, you get low. What am I?', es: 'Subo y nunca bajo. Cuando me ves, te agachas. ¿Qué soy?' }, a: { en: 'Smoke!', es: '¡El humo!' } },
  draw: { en: 'Draw your home and your family’s meeting spot outside.', es: 'Dibuja tu casa y el punto de encuentro de tu familia afuera.' },
  talk: [
    { en: 'What would you leave behind in a fire? Why is that okay?', es: '¿Qué dejarías atrás en un incendio? ¿Por qué está bien?' },
    { en: 'Why do firefighters want you to stay outside once you are out?', es: '¿Por qué los bomberos quieren que te quedes afuera cuando ya saliste?' },
    { en: 'How can you tell a grown-up if the alarm is too loud for you?', es: '¿Cómo puedes decirle a un adulto si la alarma es demasiado fuerte para ti?' },
  ],
};
