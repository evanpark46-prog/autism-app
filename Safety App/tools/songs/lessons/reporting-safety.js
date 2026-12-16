// Tune: "London Bridge Is Falling Down" (defined in tools/songs/lessons/emergency-safety.js).
addSong({
  id: 'reporting-safety',
  tune: 'london-bridge',
  v: 1,
  title: { en: 'Tell a Grown-Up!', es: '¡Voy a avisar!' },
  hook: {
    en: 'Someone is hurt, or might get hurt? That’s telling: tell a grown-up! Small stuff? Ask nicely first.',
    es: '¿Alguien se lastimó o se puede lastimar? ¡Eso es contar: avisa a un adulto! ¿Algo pequeño? Primero pide bien.',
  },
  verses: [
    {
      pics: ['report-fall', 'report-hurt', 'report-help', 'report-tell'],
      en: ['Friend fell off the slide and cried,', 'some|one’s hurt, some|one’s hurt!', 'Quick, I say, “Help! Some|one’s hurt!”', 'Tell a grown|-up!'],
      es: ['Se ca|yó del to|bo|gán,', '¡ay, ay, ay! ¡Ay, ay, ay!', '“¡A|yu|da! ¡Se las|ti|mó!”', '¡Voy a_a|vi|sar!'],
    },
    {
      pics: ['report-rail', null, 'report-might', 'report-tell'],
      en: ['Climb|ing on the rail up high,', 'way up high, way up high!', '“Some|one might get hurt!” I say.', 'Tell a grown|-up!'],
      es: ['Tre|pa_en la ba|ran|da, ¡ay!', '¡qué al|to, qué al|to!', '“¡Al|guien se pue|de las|ti+|mar!”', '¡Voy a_a|vi|sar!'],
    },
    {
      pics: ['report-swing', 'report-wait', 'report-my-turn', null],
      en: ['Some|one’s had the swing so long.', 'Wait, wait, wait. Wait, wait, wait.', '“Can I have my turn now, please?”', 'Ask them nice|ly!'],
      es: ['No me pres|ta_el co|lum|pio.', 'Es|pe|ro, es|pe|ro.', '“¿Ya me to|ca_a mí, por fa+|vor?”', '¡Lo pi|do bien!'],
    },
    {
      pics: ['report-wont-share', null, 'report-take-turns', 'report-tell'],
      en: ['Asked two times, they still won’t share,', 'still won’t share, still won’t share.', '“Can you help us take turns, please?”', 'Tell a grown|-up!'],
      es: ['Dos ve|ces ya le pe|dí,', '¡y no me lo pres|ta!', '“¿Nos a|yu|da_a to|mar tur+|nos?”', '¡Voy a_a|vi|sar!'],
    },
  ],
});
