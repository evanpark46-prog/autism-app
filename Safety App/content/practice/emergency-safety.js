/* Fun Practice & Review extras for "Calling for Help in an Emergency" (worksheets + teacher guide).
   Format: see PRACTICE_EXTRAS in js/practice-extras.js. Every text is { en, es }.
   Never use he/she for Alex. Keep everything true to current emergency guidance (911.gov, Red Cross). */
PRACTICE_EXTRAS['emergency-safety'] = {
  motto: { en: 'Stay calm, speak clear, help is near!', es: '¡Con calma y voz clara, la ayuda no tarda!' },
  tips: [
    { icon: '🔔', en: 'Smoke alarm beeping? Get out and go to your meeting spot. Tell a grown-up on the way.', es: '¿Suena la alarma de humo? Sal y ve a tu punto de encuentro. Avísale a un adulto al salir.' },
    { icon: '📞', en: 'Real emergency and no grown-up near? Call 911.', es: '¿Una emergencia real y ningún adulto cerca? Llama al 911.' },
    { icon: '🏠', en: 'Tell the 911 helper two things: where you are and what is happening.', es: 'Dile dos cosas al operador del 911: dónde estás y qué está pasando.' },
    { icon: '☎️', en: 'Stay on the phone. Hang up only when the 911 helper says it is okay.', es: 'Quédate en la línea. Cuelga solo cuando el operador te diga que está bien.' },
  ],
  vocab: [
    { word: { en: 'emergency', es: 'emergencia' }, mean: { en: 'Something serious that needs help right away', es: 'Algo serio que necesita ayuda de inmediato' } },
    { word: { en: 'dispatcher', es: 'operador del 911' }, mean: { en: 'The helper who answers when you call 911', es: 'La persona que contesta cuando llamas al 911' } },
    { word: { en: 'address', es: 'dirección' }, mean: { en: 'The street and number of the place where you live', es: 'La calle y el número del lugar donde vives' } },
    { word: { en: 'location', es: 'ubicación' }, mean: { en: 'The place where you are right now', es: 'El lugar donde estás ahora mismo' } },
    { word: { en: 'alarm', es: 'alarma' }, mean: { en: 'A loud sound that warns that something is wrong', es: 'Un sonido fuerte que avisa que algo anda mal' } },
    { word: { en: 'trusted adult', es: 'adulto de confianza' }, mean: { en: 'A grown-up you know who helps keep you safe', es: 'Un adulto que conoces y que te ayuda a estar a salvo' } },
  ],
  safeOrNot: [
    { safe: true, en: 'Learning your home address by heart', es: 'Aprenderte de memoria la dirección de tu casa' },
    { safe: false, en: 'Calling 911 as a joke', es: 'Llamar al 911 de broma' },
    { safe: true, en: 'Practicing a pretend 911 call with a toy phone', es: 'Practicar una llamada de mentira al 911 con un teléfono de juguete' },
    { safe: false, en: 'Pressing the school fire alarm just for fun', es: 'Activar la alarma de incendios de la escuela solo por diversión' },
    { safe: true, en: 'Telling a grown-up when a friend falls and cannot get up', es: 'Avisar a un adulto cuando un amigo se cae y no se puede levantar' },
    { safe: false, en: 'Not telling anyone when you smell smoke', es: 'No decirle a nadie cuando hueles humo' },
    { safe: true, en: 'Knowing where the phone is kept in your home', es: 'Saber dónde está el teléfono en tu casa' },
    { safe: false, en: 'Walking away when someone is badly hurt', es: 'Irte cuando alguien está muy lastimado' },
  ],
  fillBlank: [
    { en: 'In a real emergency, I can call ___.', es: 'En una emergencia real, puedo llamar al ___.', answer: { en: '911', es: '911' } },
    { en: 'The 911 helper needs my ___ so help can find my home.', es: 'El operador del 911 necesita mi ___ para que la ayuda encuentre mi casa.', answer: { en: 'address', es: 'dirección' } },
    { en: 'When the smoke alarm beeps, I go ___ to my meeting spot.', es: 'Cuando suena la alarma de humo, voy ___ a mi punto de encuentro.', answer: { en: 'outside', es: 'afuera' } },
    { en: 'I stay on the ___ until the helper says I can hang up.', es: 'Me quedo en la ___ hasta que el operador dice que puedo colgar.', answer: { en: 'phone', es: 'línea' } },
    { en: 'I take a deep breath and stay ___.', es: 'Respiro hondo y mantengo la ___.', answer: { en: 'calm', es: 'calma' } },
  ],
  challenge: [
    { icon: '🏠', en: 'Say your home address out loud to a grown-up.', es: 'Di la dirección de tu casa en voz alta a un adulto.' },
    { icon: '📱', en: 'Practice a pretend 911 call with a grown-up, using a toy phone.', es: 'Practica con un adulto una llamada de mentira al 911 con un teléfono de juguete.' },
    { icon: '📝', en: 'With a grown-up, write the phone numbers of two trusted adults.', es: 'Con un adulto, escribe los números de teléfono de dos adultos de confianza.' },
  ],
  riddle: { q: { en: 'I am three numbers. You call me when there is big trouble. What am I?', es: 'Soy tres números. Me llamas cuando hay un problema grande. ¿Qué soy?' }, a: { en: '911!', es: '¡El 911!' } },
  draw: { en: 'Draw a helper who might come when you call 911: a firefighter, a police officer or a paramedic.', es: 'Dibuja a alguien que puede venir cuando llamas al 911: un bombero, un policía o un paramédico.' },
  talk: [
    { en: 'What is something that is a real emergency? What is something that is not?', es: '¿Qué cosa es una emergencia real? ¿Qué cosa no lo es?' },
    { en: 'How can you help your body stay calm when you need to call for help?', es: '¿Cómo puedes ayudar a tu cuerpo a mantener la calma cuando necesitas pedir ayuda?' },
    { en: 'Who are the trusted adults you could call if you needed help?', es: '¿A qué adultos de confianza podrías llamar si necesitaras ayuda?' },
  ],
};
