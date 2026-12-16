addSong({
  id: 'medical-safety',
  tune: 'frere-jacques',
  v: 1,
  title: { en: 'Use My Words', es: 'Lo digo' },
  hook: { en: 'At the doctor I can ask what will happen, ask for a break, and show where it hurts.', es: 'Con el doctor puedo preguntar qué va a pasar, pedir un descanso y mostrar dónde me duele.' },
  verses: [
    {
      pics: ['med-doctor', null, 'med-ask', null, 'med-what', null, 'med-words', null],
      en: ['At the doc|tor,', 'at the doc|tor,', 'I can ask:', 'I can ask:',
        '“What will hap|pen to|day?”', '“What will hap|pen to|day?”', 'Use my words!', 'Use my words!'],
      es: ['Con el doc|tor,', 'con el doc|tor,', 'pre|gun|to:', 'pre|gun|to:',
        '“¿Qué va a pa|sar hoy?”', '“¿Qué va a pa|sar hoy?”', '¡Lo di|go!', '¡Lo di|go!'],
    },
    {
      pics: ['med-too-much', null, 'med-ask', null, 'med-break', null, 'med-words', null],
      en: ['If it’s too much,', 'if it’s too much,', 'I can say:', 'I can say:',
        '“Wait, I need a break, please!”', '“Wait, I need a break, please!”', 'Use my words!', 'Use my words!'],
      es: ['Si es mu|cho,', 'si es mu|cho,', 'le di|go:', 'le di|go:',
        '“Des|can|so, por fa|vor.”', '“Des|can|so, por fa|vor.”', '¡Lo di|go!', '¡Lo di|go!'],
    },
    {
      pics: ['med-hurts', null, 'med-point', null, null, null, 'med-words', null],
      en: ['When it hurts me,', 'when it hurts me,', 'I can point:', 'I can point:',
        '“It hurts right here! Right here!”', '“It hurts right here! Right here!”', 'Use my words!', 'Use my words!'],
      es: ['Si me due|le,', 'si me due|le,', 'se|ña|lo:', 'se|ña|lo:',
        '“Me due|le_a|quí, a|quí.”', '“Me due|le_a|quí, a|quí.”', '¡Lo di|go!', '¡Lo di|go!'],
    },
    {
      pics: ['med-medicine', null, 'med-ask-grownup', null, null, null, 'med-words', 'hero-cheer'],
      en: ['Med|i|cine time?', 'Med|i|cine time?', 'Wait! I ask', 'my grown|-up:',
        '“I need to ask Mom first.”', '“I need to ask Dad first.”', 'Use my words!', 'Use my words!'],
      es: ['¿Me|di|ci|na?', '¿Me|di|ci|na?', '¡Es|pe|ro!', 'Pre|gun|to:',
        '“Le pre|gun|to_a ma|má.”', '“Le pre|gun|to_a pa|pá.”', '¡Lo di|go!', '¡Lo di|go!'],
    },
  ],
});
