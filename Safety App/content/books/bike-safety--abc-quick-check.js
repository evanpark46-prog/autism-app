/* ==========================================================================
   Hero Stories: "The ABC Quick Check" — an ORIGINAL picture book for the
   Bike Safety lesson (not the Hero Movie or lesson story).
   The 1st–3rd grade story (band 1) of the lesson's three original stories.

   Before a ride on the park trail, Mom teaches the ABC Quick Check:
   A = Air (squeeze the tires; the back one is soft, so they pump it),
   B = Brakes (squeeze, push: the wheels stop), C = Chain (spin the pedals
   backward: smooth). Then the helmet check, a bright shirt and a bell.
   On the trail Alex rides on the right, rings the bell and says "On your
   left!" to pass a grown-up walking. Where the trail crosses a street, Alex
   stops, gets off and walks the bike across with Mom. On the way back the
   brakes feel soft; Alex stops and tells Mom instead of riding on. Mom
   tightens them; they walk the last bit. "ABC every ride!"

   Spanish: the letters don't match (aire, frenos, cadena), so the Spanish
   text names the three checks directly ("aire, frenos, cadena").

   Guidance (League of American Bicyclists "ABC Quick Check"; NHTSA; Safe
   Kids Worldwide): check air, brakes and chain before riding; helmet fit;
   be seen (bright clothes) and heard (bell, "On your left"); ride on the
   right; walk your bike across busy streets; if something feels wrong,
   stop and get a grown-up.

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/bike-safety--abc-quick-check/, painted from the Hero Movie
   world by videos/books/bike-abc.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. On the park trail, Alex (lavender-white bunny, yellow hoodie, red helmet) stands next to a blue bike and grins. Mom (a bunny in a teal dress and a green helmet) smiles beside her purple bike.',
      alt: { en: 'Alex and Mom get ready to ride.', es: 'Alex y mamá se preparan para andar en bici.' } },
    plan: { file: '01-plan.webp',
      shows: 'On the sidewalk by the house, Mom talks with an open hand. Alex stands next to a blue bike and listens.',
      alt: { en: 'Mom explains the ABC Quick Check.', es: 'Mamá explica la revisión rápida.' } },
    air: { file: '02-air.webp',
      shows: 'Alex crouches and squeezes the back tire. Mom holds a bike pump.',
      alt: { en: 'A is for Air.', es: 'Primero: el aire.' } },
    brakes: { file: '03-brakes.webp',
      shows: 'Alex stands beside the bike with both hands on the handlebars, squeezing the brakes. Mom watches.',
      alt: { en: 'B is for Brakes.', es: 'Luego: los frenos.' } },
    chain: { file: '04-chain.webp',
      shows: 'Alex crouches by the bike and turns a pedal. Mom points to the chain.',
      alt: { en: 'C is for Chain.', es: 'Después: la cadena.' } },
    ready: { file: '05-ready.webp',
      shows: 'Alex wears a red helmet and grins. A little bell is on the handlebars, with sound marks around it.',
      alt: { en: 'Helmet, bright shirt and bell: ready!', es: 'Casco, ropa de color vivo y timbre: ¡todo listo!' } },
    trail: { file: '06-trail.webp',
      shows: 'On the park trail, Alex rides the bike on the right side, smiling. Mom rides behind.',
      alt: { en: 'Alex rides on the right side of the trail.', es: 'Alex anda por el lado derecho del sendero.' } },
    pass: { file: '07-pass.webp',
      shows: 'Ahead on the trail, a grown-up (a koala in a pink hoodie) walks slowly. Alex rings the bell, with sound marks around it.',
      alt: { en: 'Ring-ring! “On your left!”', es: '¡Rin, rin! “¡Paso por su izquierda!”' } },
    thanks: { file: '08-thanks.webp',
      shows: 'The walker steps to the side and waves. Alex rides by slowly, smiling.',
      alt: { en: 'The walker says thanks.', es: 'La persona da las gracias.' } },
    walk: { file: '09-walk.webp',
      shows: 'At the sidewalk by a street, Alex stands beside the bike and walks it, holding the handlebars. Mom walks her bike too.',
      alt: { en: 'Alex walks the bike across the street.', es: 'Alex cruza la calle caminando con la bici.' } },
    soft: { file: '10-soft.webp',
      shows: 'On the trail, Alex has stopped and stands beside the bike, talking to Mom with a worried face. Mom listens.',
      alt: { en: 'The brakes feel soft. Alex stops and tells Mom.', es: 'Los frenos se sienten flojos. Alex se detiene y le dice a mamá.' } },
    fix: { file: '11-fix.webp',
      shows: 'Mom crouches by Alex’s bike with a small tool. Alex watches, smiling.',
      alt: { en: 'Mom fixes the brakes.', es: 'Mamá arregla los frenos.' } },
    home: { file: '12-home.webp',
      shows: 'Back on the sidewalk at home, Alex and Mom stand by their bikes, smiling. Alex raises a hand and cheers.',
      alt: { en: '“ABC every ride!”', es: '“¡Aire, frenos y cadena en cada paseo!”' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['On Saturday, Alex and Mom were going to ride bikes on the park trail.', '“Before every ride, we do the ABC Quick Check,” said Mom.', '“A is for Air. B is for Brakes. C is for Chain.”'],
        es: ['El sábado, Alex y mamá iban a andar en bici por el sendero del parque.', '“Antes de cada paseo, hacemos la revisión rápida”, dijo mamá.', '“Revisamos tres cosas: el aire, los frenos y la cadena”.'] },
      { id: 'air', pic: 'air',
        en: ['A is for Air. Alex squeezed each tire.', 'The front tire was hard. The back tire felt squishy!', 'Mom got the pump, and they filled it with air.'],
        es: ['Primero, el aire. Alex apretó cada llanta.', 'La llanta de adelante estaba dura. ¡La de atrás se sentía blandita!', 'Mamá trajo el inflador, y le pusieron aire.'] },
      { id: 'brakes', pic: 'brakes',
        en: ['B is for Brakes. Alex squeezed the brakes and pushed the bike.', 'The wheels did not roll. The brakes worked!'],
        es: ['Luego, los frenos. Alex apretó los frenos y empujó la bici.', 'Las ruedas no giraron. ¡Los frenos funcionaban!'] },
      { id: 'chain', pic: 'chain',
        en: ['C is for Chain. Alex turned a pedal backward.', 'The chain moved smoothly. It was not loose or stuck.'],
        es: ['Después, la cadena. Alex giró un pedal hacia atrás.', 'La cadena se movía bien. No estaba floja ni trabada.'] },
      { id: 'ready', pic: 'ready',
        en: ['Last, Alex did the helmet check: Eyes, Ears, Mouth.', 'Alex’s yellow hoodie was bright, so drivers and walkers could see Alex.', 'Ring-ring! The bell worked too.'],
        es: ['Al final, Alex hizo la prueba del casco: ojos, orejas, boca.', 'La sudadera amarilla de Alex era de color vivo, así que los conductores y las personas que caminaban podían ver a Alex.', '¡Rin, rin! El timbre también funcionaba.'] },
      { id: 'trail', pic: 'trail',
        en: ['On the trail, Alex rode on the right side.', 'Mom rode behind.', 'The wind felt great!'],
        es: ['En el sendero, Alex anduvo por el lado derecho.', 'Mamá iba detrás.', '¡El viento se sentía genial!'] },
      { id: 'pass', pic: 'pass',
        en: ['Up ahead, a grown-up was walking slowly.', 'Alex rang the bell. Ring-ring!', '“On your left!” called Alex.'],
        es: ['Más adelante, una persona adulta caminaba despacio.', 'Alex tocó el timbre. ¡Rin, rin!', '“¡Paso por su izquierda!”, avisó Alex.'] },
      { id: 'thanks', pic: 'thanks',
        en: ['The walker stepped to the side.', '“Thanks for letting me know!” said the walker.', 'Alex rode by slowly and carefully.'],
        es: ['La persona se hizo a un lado.', '“¡Gracias por avisar!”, le dijo a Alex.', 'Alex pasó despacio y con cuidado.'] },
      { id: 'walk', pic: 'walk',
        en: ['The trail crossed a street.', 'Alex stopped and got off the bike.', 'Alex and Mom looked left, right and left again. Then they walked their bikes across.'],
        es: ['El sendero cruzaba una calle.', 'Alex se detuvo y se bajó de la bici.', 'Alex y mamá miraron a la izquierda, a la derecha y otra vez a la izquierda. Luego cruzaron caminando con sus bicis.'] },
      { id: 'soft', pic: 'soft',
        en: ['On the way back, Alex squeezed the brakes. They felt soft, and the bike was slow to stop.', 'Alex did not keep riding.', 'Alex stopped and told Mom, “My brakes feel wrong.”'],
        es: ['De regreso, Alex apretó los frenos. Se sentían flojos, y a la bici le costaba detenerse.', 'Alex no siguió andando.', 'Alex se detuvo y le dijo a mamá: “Mis frenos se sienten raros”.'] },
      { id: 'fix', pic: 'fix',
        en: ['Mom took out a small tool and tightened the brakes.', '“Good call to stop,” said Mom. “If something feels wrong with your bike, stop and tell a grown-up.”', 'They walked the bikes the rest of the way, just to be safe.'],
        es: ['Mamá sacó una herramienta pequeña y ajustó los frenos.', '“Bien hecho, te detuviste”, dijo mamá. “Si algo se siente raro en tu bici, detente y avísale a un adulto”.', 'Caminaron con las bicis el resto del camino, por si acaso.'] },
      { id: 'home', pic: 'home',
        en: ['Back home, Alex raised a hand and cheered.', '“Air, Brakes, Chain,” said Alex.', '“ABC every ride!”'],
        es: ['De vuelta en casa, Alex levantó la mano y festejó.', '“Aire, frenos, cadena”, dijo Alex.', '“¡En cada paseo!”'] },
    ],
    questions: [
      { kind: 'vocab', after: 'plan', look: 'plan',
        q: { en: 'What do the letters A, B and C stand for?', es: '¿Cuáles son las tres cosas de la revisión rápida?' },
        choices: [
          { icon: '🍎', en: 'Apple, Banana, Cookie', es: 'Manzana, plátano y galleta' },
          { ok: true, icon: '🚲', en: 'Air, Brakes, Chain', es: 'Aire, frenos y cadena' },
          { icon: '🔤', en: 'Ask, Bike, Climb', es: 'Preguntar, bici y subir' },
        ],
        hint: { en: 'Good try! Look at page {page:plan}.', es: '¡Buen intento! Mira la página {page:plan}.' },
        why: { en: 'Yes! Air, Brakes, Chain.', es: '¡Sí! Aire, frenos y cadena.' } },
      { kind: 'recall', after: 'air', look: 'air',
        q: { en: 'What was wrong with the back tire?', es: '¿Qué tenía la llanta de atrás?' },
        choices: [
          { ok: true, icon: '🫓', en: 'It was squishy and needed air', es: 'Estaba blandita y le faltaba aire' },
          { icon: '🟦', en: 'It was the wrong color', es: 'Era del color equivocado' },
          { icon: '🔇', en: 'It was too quiet', es: 'Estaba muy callada' },
        ],
        hint: { en: 'Good try! Look at page {page:air}.', es: '¡Buen intento! Mira la página {page:air}.' },
        why: { en: 'Yes! So they pumped air into it before riding.', es: '¡Sí! Por eso le pusieron aire antes de andar.' } },
      { kind: 'cause', after: 'ready', look: 'ready',
        q: { en: 'Why is it good to wear bright clothes on a bike?', es: '¿Por qué es bueno usar ropa de color vivo en la bici?' },
        choices: [
          { icon: '⚡', en: 'It makes the bike go faster', es: 'Hace que la bici vaya más rápido' },
          { icon: '🌡️', en: 'It keeps you warm', es: 'Te da calor' },
          { ok: true, icon: '👀', en: 'Drivers and walkers can see you', es: 'Los conductores y las personas que caminan te pueden ver' },
        ],
        hint: { en: 'Good try! Look at page {page:ready}.', es: '¡Buen intento! Mira la página {page:ready}.' },
        why: { en: 'Yes! Being seen helps keep you safe.', es: '¡Sí! Que te vean te ayuda a estar a salvo.' } },
      { kind: 'predict', after: 'pass', reveal: 'thanks',
        q: { en: 'Alex said, “On your left!” What do you think the walker will do?', es: 'Alex dijo: “¡Paso por su izquierda!”. ¿Qué crees que hará la persona?' },
        choices: [
          { clue: true, icon: '↔️', en: 'Step to the side so Alex can pass', es: 'Hacerse a un lado para que Alex pase' },
          { icon: '😠', en: 'Get angry', es: 'Enojarse' },
          { icon: '🏃', en: 'Run away', es: 'Salir corriendo' },
        ],
        clueWhy: { en: 'Good thinking! A warning helps everyone share the trail.', es: '¡Bien pensado! Avisar ayuda a que todos compartan el sendero.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'recall', after: 'walk', look: 'walk',
        q: { en: 'What did Alex do where the trail crossed a street?', es: '¿Qué hizo Alex donde el sendero cruzaba una calle?' },
        choices: [
          { icon: '💨', en: 'Rode across fast', es: 'Cruzó rápido en la bici' },
          { ok: true, icon: '🚶', en: 'Got off, looked both ways and walked the bike across', es: 'Se bajó, miró a los dos lados y cruzó caminando con la bici' },
          { icon: '🔙', en: 'Went home', es: 'Se fue a casa' },
        ],
        hint: { en: 'Good try! Look at page {page:walk}.', es: '¡Buen intento! Mira la página {page:walk}.' },
        why: { en: 'Yes! Walking the bike across is the safe choice.', es: '¡Sí! Cruzar caminando con la bici es lo más seguro.' } },
    ],
    recap: [
      { kind: 'sequence', look: 'soft',
        q: { en: 'The brakes felt soft. What did Alex do?', es: 'Los frenos se sentían flojos. ¿Qué hizo Alex?' },
        choices: [
          { ok: true, icon: '🛑', en: 'Stopped and told Mom', es: 'Se detuvo y le dijo a mamá' },
          { icon: '🚲', en: 'Kept riding fast', es: 'Siguió andando rápido' },
          { icon: '🤫', en: 'Did not tell anyone', es: 'No le dijo a nadie' },
        ],
        hint: { en: 'Good try! Look at page {page:soft}.', es: '¡Buen intento! Mira la página {page:soft}.' },
        why: { en: 'Yes! If something feels wrong with your bike, stop and tell a grown-up.', es: '¡Sí! Si algo se siente raro en tu bici, detente y avísale a un adulto.' } },
      { kind: 'theme', look: 'home',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🏁', en: 'The fastest rider wins', es: 'Gana quien anda más rápido' },
          { ok: true, icon: '🔧', en: 'Check your bike before every ride, and ride so others can see and hear you', es: 'Revisa tu bici antes de cada paseo, y anda de forma que los demás te vean y te oigan' },
          { icon: '🎒', en: 'Always bring a snack', es: 'Siempre lleva algo de comer' },
        ],
        hint: { en: 'Good try! Think about the whole story.', es: '¡Buen intento! Piensa en todo el cuento.' },
        why: { en: 'Yes! Air, Brakes, Chain, every ride.', es: '¡Sí! Aire, frenos y cadena, en cada paseo.' } },
    ],
    learned: {
      en: ['Before every ride, do the ABC Quick Check: Air, Brakes, Chain.', 'Do the helmet check too: Eyes, Ears, Mouth.', 'Wear bright clothes so others can see you.', 'Ride on the right. Ring your bell and say “On your left!” before you pass.', 'Get off and walk your bike across streets.', 'If something feels wrong with your bike, stop and tell a grown-up.'],
      es: ['Antes de cada paseo, haz la revisión rápida: aire, frenos y cadena.', 'Haz también la prueba del casco: ojos, orejas, boca.', 'Usa ropa de color vivo para que te vean.', 'Anda por la derecha. Toca el timbre y di “¡Paso por su izquierda!” antes de pasar.', 'Bájate y cruza las calles caminando con la bici.', 'Si algo se siente raro en tu bici, detente y avísale a un adulto.'],
    },
  };

  BOOK_STORIES['bike-safety--abc-quick-check'] = {
    topic: 'bike-safety',
    title: { en: 'The ABC Quick Check', es: 'La revisión rápida de la bici' },
    blurb: { en: 'A new story: Alex learns to check a bike before every ride.', es: 'Un cuento nuevo: Alex aprende a revisar la bici antes de cada paseo.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
