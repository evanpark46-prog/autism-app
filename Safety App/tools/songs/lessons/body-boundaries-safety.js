// Tune: "Mary Had a Little Lamb" (defined in tools/songs/lessons/fire-safety.js).
addSong({
  id: 'body-boundaries-safety',
  tune: 'mary-lamb',
  v: 1,
  title: { en: 'My Body Belongs to Me', es: 'Mi cuerpo me pertenece' },
  hook: {
    en: 'My body belongs to me. I can say “Stop.” I can pick a high-five. I tell a grown-up.',
    es: 'Mi cuerpo me pertenece. Puedo decir “¡Basta!”. Puedo chocar los cinco. Se lo cuento a un adulto.',
  },
  verses: [
    {
      pics: ['body-mine', 'body-head-toes', 'body-every-part', 'body-belongs'],
      en: ['“My bod|y be|longs to me!”', 'Head to toes, head to toes!', 'Ev|ery part of me, my bod|y,', 'it be|longs to me!'],
      es: ['Mi cuer|po_es só|lo mí|o,', '¡ca|be|za, ma|nos, pies!', 'Ca|da par|te de mi cuer|po', '¡me per|te|ne|ce!'],
    },
    {
      pics: ['body-tickle', 'body-stop', 'body-every-part', 'body-belongs'],
      en: ['Tick|ling’s not fun a|ny|more.', '“Stop! Stop! I don’t like that!”', 'Ev|ery part of me, my bod|y,', 'it be|longs to me!'],
      es: ['Ya no quie|ro cos|qui|llas.', '“¡Bas|ta! No me gus|ta.”', 'Ca|da par|te de mi cuer|po', '¡me per|te|ne|ce!'],
    },
    {
      pics: ['body-hug', 'body-high-five', 'body-every-part', 'body-belongs'],
      en: ['Aunt|ie wants a hug. I say,', '“High|-five, please! High|-five, please!”', 'Ev|ery part of me, my bod|y,', 'it be|longs to me!'],
      es: ['Mi tí|a quie|re_a|bra|zos.', '“¡Me|jor cho+|ca|mos los cin+|co!”', 'Ca|da par|te de mi cuer|po', '¡me per|te|ne|ce!'],
    },
    {
      pics: ['body-tell', null, 'body-every-part', 'body-belongs'],
      en: ['“Some|thing hap|pened,” I tell Dad,', '“and I did|n’t like it.”', 'Ev|ery part of me, my bod|y,', 'it be|longs to me!'],
      es: ['“Pa|só_al|go que no me gus+|tó”,', 'le cuen|to_a mi pa|pá.', 'Ca|da par|te de mi cuer|po', '¡me per|te|ne|ce!'],
    },
  ],
});
