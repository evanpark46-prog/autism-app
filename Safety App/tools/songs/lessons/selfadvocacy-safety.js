// Tune: "Twinkle, Twinkle, Little Star" (defined in tools/songs/lessons/lost-safety.js).
addSong({
  id: 'selfadvocacy-safety',
  tune: 'twinkle',
  v: 1,
  title: { en: 'I Can Use My Words', es: 'Uso mis palabras' },
  hook: {
    en: 'Say what you need: “It’s too loud.” “I need a break.” “I don’t understand.” “Please stop.”',
    es: 'Di lo que necesitas: “Hay mucho ruido.” “Necesito un descanso.” “No entiendo.” “Para, por favor.”',
  },
  verses: [
    {
      pics: ['voice-loud-class', null, 'voice-too-loud', 'voice-break', 'voice-words', null],
      en: ['Class is loud and much too bright.', 'Ev|ery|thing is too much now.', '“It’s~ too~ loud!”~~', '“I~ need~ a break.”~',
        'I can use my words to say', 'what I need and how I feel.'],
      es: ['Mu|cha luz, mu|cho rui|do.', 'To|do_es de|ma|sia|do ya.', '“Hay~ mu|cho rui|do.”~', '“Ne|ce|si|to_un des|can|so.”',
        'U|so mis pa|la|bras, sí,', 'di|go lo que sien|to yo.'],
    },
    {
      pics: ['voice-teacher', 'voice-confused', 'voice-dont-understand', 'voice-help', 'voice-words', null],
      en: ['Teach|er says a lot of words,', 'but I don’t know what to do.', '“I~ don’t~ un|der|stand.”', '“Can you help me? Can you help?”',
        'I can use my words to say', 'what I need and how I feel.'],
      es: ['Ha|bla_y ha|bla la maes|tra,', 'y no sé qué de|bo_ha|cer.', '“No~ en|tien|do.”~~', '“¿Me a|yu|da, por fa|vor?”',
        'U|so mis pa|la|bras, sí,', 'di|go lo que sien|to yo.'],
    },
    {
      pics: ['voice-poke', null, 'voice-stop', null, 'voice-words', null],
      en: ['A kid pokes my arm a|gain.', 'I don’t like it. I can say:', '“Please~ stop. I don’t like that.”', '“Please~ stop. I don’t like that.”',
        'I can use my words to say', 'what I need and how I feel.'],
      es: ['Me pi|can el bra|zo, ¡ay!', 'Yo le di|go con mi voz:', '“Por fa|vor, pa|ra.~ ¡No!”', '“Pa|ra ya. No me gus|ta.”',
        'U|so mis pa|la|bras, sí,', 'di|go lo que sien|to yo.'],
    },
  ],
});
