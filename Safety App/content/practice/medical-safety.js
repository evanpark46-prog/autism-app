/* Fun Practice & Review extras for "Going to the Doctor or Dentist" (worksheets + teacher guide).
   Format: see PRACTICE_EXTRAS in js/practice-extras.js. Every text is { en, es }.
   Never use he/she for Alex. Sensitive lesson: keep it gentle and factual, true to the lesson (ask why, pause signal, trusted adult stays). */
PRACTICE_EXTRAS['medical-safety'] = {
  motto: { en: 'Ask, tell, pause: checkups go well!', es: '¡Pregunto, aviso, pido pausa, y todo sale bien!' },
  tips: [
    { icon: '❓', en: 'Not sure what will happen? Ask a grown-up before the visit. You can bring a favorite toy, too!', es: '¿No sabes qué va a pasar? Pregúntale a un adulto antes de la visita. ¡También puedes traer tu juguete favorito!' },
    { icon: '✋', en: 'Too loud or too bright? Tell the doctor or dentist. Raise your hand to ask for a pause.', es: '¿Mucho ruido o mucha luz? Díselo al médico o al dentista. Levanta la mano para pedir una pausa.' },
    { icon: '🩺', en: 'Checkup touch is explained first and has a health reason. Your trusted grown-up is there or knows about it.', es: 'El contacto médico se explica primero y tiene una razón de salud. Tu adulto de confianza está ahí o lo sabe.' },
    { icon: '🗣️', en: 'It’s always okay to ask “Why?” or say “Ouch, that hurt.”', es: 'Siempre está bien preguntar “¿Por qué?” o decir “¡Ay, eso dolió!”' },
  ],
  vocab: [
    { word: { en: 'checkup', es: 'chequeo' }, mean: { en: 'A visit to make sure your body is healthy', es: 'Una visita para ver que tu cuerpo está sano' } },
    { word: { en: 'dentist', es: 'dentista' }, mean: { en: 'A doctor who takes care of your teeth', es: 'Un médico que cuida tus dientes' } },
    { word: { en: 'stethoscope', es: 'estetoscopio' }, mean: { en: 'A tool the doctor uses to listen to your heart', es: 'Una herramienta que usa el médico para escuchar tu corazón' } },
    { word: { en: 'pause signal', es: 'señal de pausa' }, mean: { en: 'A sign, like raising your hand, that means “Please stop for a moment”', es: 'Una seña, como levantar la mano, que quiere decir “Paren un momento, por favor”' } },
    { word: { en: 'shot', es: 'vacuna' }, mean: { en: 'A quick pinch of medicine that helps keep you from getting sick', es: 'Un pinchacito rápido de medicina que te ayuda a no enfermarte' } },
    { word: { en: 'trusted grown-up', es: 'adulto de confianza' }, mean: { en: 'A grown-up who keeps you safe and can stay with you', es: 'Un adulto que te cuida y se puede quedar contigo' } },
  ],
  safeOrNot: [
    { safe: true, en: 'Holding your grown-up’s hand while you get a shot', es: 'Tomarle la mano a tu adulto mientras te ponen una vacuna' },
    { safe: false, en: 'Taking medicine from a friend’s backpack', es: 'Tomar medicina de la mochila de un amigo' },
    { safe: true, en: 'Telling the nurse that your tummy hurts', es: 'Decirle a la enfermera que te duele la panza' },
    { safe: false, en: 'Hiding that you feel sick so you can skip the doctor', es: 'Esconder que te sientes mal para no ir al médico' },
    { safe: true, en: 'Taking medicine only when a trusted grown-up gives it to you', es: 'Tomar medicina solo cuando te la da un adulto de confianza' },
    { safe: false, en: 'Eating vitamins like candy', es: 'Comer vitaminas como si fueran dulces' },
    { safe: true, en: 'Looking at pictures of the dentist’s office before your visit', es: 'Ver fotos del consultorio del dentista antes de tu visita' },
    { safe: false, en: 'Keeping it a secret if a touch at a checkup felt wrong', es: 'Guardar en secreto un contacto en un chequeo que se sintió mal' },
  ],
  fillBlank: [
    { en: 'I can raise my ___ to ask for a pause.', es: 'Puedo levantar la ___ para pedir una pausa.', answer: { en: 'hand', es: 'mano' } },
    { en: 'It is always okay to ask ___ the doctor needs to check something.', es: 'Siempre está bien preguntar ___ el médico necesita revisar algo.', answer: { en: 'why', es: 'por qué' } },
    { en: 'The doctor uses a ___ to listen to my heart.', es: 'El médico usa un ___ para escuchar mi corazón.', answer: { en: 'stethoscope', es: 'estetoscopio' } },
    { en: 'My trusted grown-up can ___ in the room with me.', es: 'Mi adulto de confianza se puede ___ en la sala conmigo.', answer: { en: 'stay', es: 'quedar' } },
    { en: 'The ___ takes care of my teeth.', es: 'El ___ cuida mis dientes.', answer: { en: 'dentist', es: 'dentista' } },
  ],
  challenge: [
    { icon: '❓', en: 'Think of one question to ask at your next doctor or dentist visit. Write it or draw it.', es: 'Piensa en una pregunta para tu próxima visita al médico o al dentista. Escríbela o dibújala.' },
    { icon: '🧸', en: 'Give your stuffed animal a pretend checkup. Tell it each step before you do it.', es: 'Hazle un chequeo de mentiritas a tu peluche. Dile cada paso antes de hacerlo.' },
    { icon: '✋', en: 'Pick a pause signal with your grown-up, like raising your hand. Practice it!', es: 'Elige con tu adulto una señal de pausa, como levantar la mano. ¡Practícala!' },
  ],
  riddle: { q: { en: 'I have two ear tips and a long tube. I listen to your heart go thump-thump. What am I?', es: 'Tengo dos puntas para los oídos y un tubo largo. Escucho tu corazón hacer pum-pum. ¿Qué soy?' }, a: { en: 'A stethoscope!', es: '¡Un estetoscopio!' } },
  draw: { en: 'Draw something comforting you can bring to your next checkup.', es: 'Dibuja algo que te dé consuelo y que puedas llevar a tu próximo chequeo.' },
  talk: [
    { en: 'What could make a doctor or dentist visit feel calmer for you?', es: '¿Qué podría hacer que una visita al médico o al dentista se sienta más tranquila para ti?' },
    { en: 'What sounds, lights or feelings at a checkup are hard for you? What could you say?', es: '¿Qué sonidos, luces o sensaciones de un chequeo te cuestan? ¿Qué podrías decir?' },
    { en: 'Who can you tell if something at a checkup ever feels wrong?', es: '¿A quién le puedes contar si algo en un chequeo alguna vez se siente mal?' },
  ],
};
