/* ==========================================================================
   Hero Stories: "The Allergy Plan" — an ORIGINAL picture book for the
   First Aid lesson (not the Hero Movie or lesson story).
   The 4th–5th grade story (band 2) of the lesson's three original stories.

   Before the class party, Ms. Bell explains that Riley has a serious
   peanut allergy and an allergy action plan with an epinephrine
   auto-injector kept in the classroom. Alex brought peanut-free cookies
   with the label to prove it. At the party, a visiting parent brings
   brownies; Riley asks Alex to share one, but Alex says to check with Ms.
   Bell first (never share food with someone who has allergies). Later
   Riley eats a granola bar from home that turns out to have nuts, and
   starts scratching: red bumps (hives), lips puffy, coughing, voice
   scratchy. Alex doesn't wait to see if it gets better — tells Ms. Bell
   right away with exactly what Alex saw. Ms. Bell follows the plan: uses
   the auto-injector, calls 911, the nurse comes; paramedics take Riley to
   be checked. Next day Riley is back and thanks Alex. The class makes a
   "Know the signs" poster.

   Guidance (FARE — Food Allergy Research & Education; AAP Allergy and
   Anaphylaxis Emergency Plan; CDC school food allergy guidelines): don't
   share food with classmates who have allergies; read labels; signs of
   a reaction (hives, swelling of lips/face, coughing, trouble breathing,
   throat tightness, vomiting); tell an adult immediately — don't wait;
   epinephrine is given right away and 911 is called; the person is
   checked at the hospital even if they feel better.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/firstaid-safety--the-allergy-plan/, painted from the Hero
   Movie world by videos/books/aid-allergy.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Riley never gets a pronoun either (EN or ES).
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. In the classroom, Alex (lavender-white bunny, yellow hoodie) and Riley (a raccoon in a green hoodie) smile together. A poster on the wall says “Know the signs.”',
      alt: { en: 'Alex and Riley.', es: 'Alex y Riley.' } },
    plan: { file: '01-plan.webp',
      shows: 'Ms. Bell (an elephant teacher in an orange cardigan) holds up a paper plan and a small yellow pen-shaped medicine. Alex and Riley listen.',
      alt: { en: 'Ms. Bell explains Riley’s allergy plan.', es: 'La maestra Bell explica el plan de alergia de Riley.' } },
    label: { file: '02-label.webp',
      shows: 'Alex holds up a box of cookies with a green “peanut free” check mark on it, smiling.',
      alt: { en: 'Alex’s cookies are peanut free.', es: 'Las galletas de Alex no tienen cacahuate.' } },
    party: { file: '03-party.webp',
      shows: 'The classroom party: a table with treats. Riley points at a plate of brownies. Alex holds up a hand.',
      alt: { en: 'Riley wants a brownie.', es: 'Riley quiere un brownie.' } },
    check: { file: '04-check.webp',
      shows: 'Alex and Riley stand by Ms. Bell, who reads the brownie label and shakes her head.',
      alt: { en: 'Ms. Bell checks the label.', es: 'La maestra Bell revisa la etiqueta.' } },
    bar: { file: '05-bar.webp',
      shows: 'Later, Riley eats a granola bar from a backpack.',
      alt: { en: 'Riley eats a granola bar from home.', es: 'Riley come una barra de granola de su casa.' } },
    signs: { file: '06-signs.webp',
      shows: 'Riley scratches one arm and looks worried. Small red bumps are on Riley’s face. Alex looks surprised.',
      alt: { en: 'Red bumps and a scratchy voice.', es: 'Ronchas rojas y la voz rasposa.' } },
    tell: { file: '07-tell.webp',
      shows: 'Alex hurries to Ms. Bell and talks fast, pointing back at Riley.',
      alt: { en: 'Alex tells Ms. Bell right away.', es: 'Alex le avisa a la maestra Bell enseguida.' } },
    epi: { file: '08-epi.webp',
      shows: 'Ms. Bell stands by Riley, holding the yellow pen-shaped medicine. Riley sits on a stool.',
      alt: { en: 'Ms. Bell follows the plan.', es: 'La maestra Bell sigue el plan.' } },
    call: { file: '09-call.webp',
      shows: 'Ms. Bell talks on a phone. The school nurse (a doctor in a white coat) hurries in.',
      alt: { en: 'Ms. Bell calls 911. The nurse comes.', es: 'La maestra Bell llama al 911. Llega la enfermera.' } },
    calm: { file: '10-calm.webp',
      shows: 'Jamie (a deer in a teal hoodie) and Alex stand quietly by the wall. Alex takes slow breaths.',
      alt: { en: 'The class stays calm.', es: 'La clase mantiene la calma.' } },
    back: { file: '11-back.webp',
      shows: 'The next day, Riley smiles and waves at Alex in the classroom. Alex grins.',
      alt: { en: 'Riley is back and says thank you.', es: 'Riley regresa y le da las gracias.' } },
    poster: { file: '12-poster.webp',
      shows: 'Alex and Riley stand by a big poster on the wall that says “Know the signs,” with pictures of red bumps, puffy lips and a cough.',
      alt: { en: 'The “Know the signs” poster.', es: 'El cartel “Conoce las señales”.' } },
  };

  /* ---------------- 4th–5th ---------------- */
  const L1 = {
    pages: [
      { id: 'plan', pic: 'plan',
        en: ['On Friday, Ms. Bell’s class was having a party.', 'Before it started, Ms. Bell reminded everyone: “Riley has a serious peanut allergy. Even a little peanut can make Riley very sick.”', '“Riley has an allergy plan, and the medicine is right here in our classroom.”'],
        es: ['El viernes, la clase de la maestra Bell iba a tener una fiesta.', 'Antes de empezar, la maestra Bell les recordó a todos: “Riley tiene una alergia seria al cacahuate. Hasta un poquito de cacahuate puede enfermar mucho a Riley”.', '“Riley tiene un plan de alergia, y la medicina está aquí mismo, en nuestro salón”.'] },
      { id: 'label', pic: 'label',
        en: ['Alex had brought cookies.', 'At the store, Alex and Mom had read the label carefully. It said “peanut free.”', 'Alex showed Ms. Bell the box, just to be sure.'],
        es: ['Alex había traído galletas.', 'En la tienda, Alex y mamá habían leído la etiqueta con cuidado. Decía “sin cacahuate”.', 'Alex le mostró la caja a la maestra Bell, para asegurarse.'] },
      { id: 'party', pic: 'party',
        en: ['A parent brought brownies for the party.', '“Can you get me a brownie?” Riley asked Alex.', '“Let’s check with Ms. Bell first,” said Alex. “We don’t share food unless we know it’s safe for you.”'],
        es: ['Una mamá trajo brownies para la fiesta.', '“¿Me pasas un brownie?”, le preguntó Riley a Alex.', '“Primero preguntemos a la maestra Bell”, dijo Alex. “No compartimos comida si no sabemos que es segura para ti”.'] },
      { id: 'check', pic: 'check',
        en: ['Ms. Bell read the label on the brownies.', '“These are made in a place with peanuts,” she said. “Not safe for Riley. Good thinking, Alex.”', 'Riley had a cookie from Alex’s box instead.'],
        es: ['La maestra Bell leyó la etiqueta de los brownies.', '“Estos se hacen en un lugar donde hay cacahuate”, dijo. “No son seguros para Riley. Bien pensado, Alex”.', 'Riley comió una galleta de la caja de Alex.'] },
      { id: 'bar', pic: 'bar',
        en: ['Later, Riley got hungry and ate a granola bar from home.', 'Nobody knew yet that this bar had nuts in it.'],
        es: ['Más tarde, a Riley le dio hambre y se comió una barra de granola de su casa.', 'Nadie sabía todavía que esa barra tenía nueces.'] },
      { id: 'signs', pic: 'signs',
        en: ['A few minutes later, Riley started scratching.', 'Red bumps popped up on Riley’s face and arms. Riley’s lips looked puffy.', 'Riley coughed. “My throat feels weird,” Riley said in a scratchy voice.'],
        es: ['Unos minutos después, Riley empezó a rascarse.', 'Le salieron ronchas rojas en la cara y los brazos. Los labios de Riley se veían hinchados.', 'Riley tosió. “Siento rara la garganta”, dijo Riley con la voz rasposa.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex did not wait to see if it would get better.', 'Alex went straight to Ms. Bell. “Riley has red bumps, puffy lips and a cough. Riley ate a granola bar.”', 'Alex said exactly what Alex saw.'],
        es: ['Alex no esperó a ver si se mejoraba.', 'Alex fue directo con la maestra Bell. “Riley tiene ronchas rojas, los labios hinchados y tos. Riley se comió una barra de granola”.', 'Alex dijo exactamente lo que vio.'] },
      { id: 'epi', pic: 'epi',
        en: ['Ms. Bell grabbed Riley’s allergy medicine and followed the plan.', 'The medicine was an auto-injector, a pen that gives a quick shot in the leg.', 'She used it right away.'],
        es: ['La maestra Bell agarró la medicina para la alergia de Riley y siguió el plan.', 'La medicina era un autoinyector, una pluma que pone una inyección rápida en la pierna.', 'Lo usó enseguida.'] },
      { id: 'call', pic: 'call',
        en: ['Then Ms. Bell called 911, and the school nurse came running.', 'Soon the paramedics arrived to take Riley to the hospital to be checked.', '“Even when the medicine helps, a doctor needs to check,” Ms. Bell explained.'],
        es: ['Luego la maestra Bell llamó al 911, y la enfermera de la escuela llegó corriendo.', 'Pronto llegaron los paramédicos para llevar a Riley al hospital para una revisión.', '“Aunque la medicina ayude, un doctor tiene que revisar”, explicó la maestra Bell.'] },
      { id: 'calm', pic: 'calm',
        en: ['The class was worried, but everyone stayed calm and gave the grown-ups room to help.', 'Alex took slow breaths.', 'Alex knew that telling fast was the most important part.'],
        es: ['La clase estaba preocupada, pero todos mantuvieron la calma y dejaron espacio a los adultos para ayudar.', 'Alex respiró despacio.', 'Alex sabía que avisar rápido era lo más importante.'] },
      { id: 'back', pic: 'back',
        en: ['The next day, Riley was back at school, feeling fine.', '“Thanks for telling Ms. Bell so fast,” said Riley.', '“You’d do the same for me,” said Alex.'],
        es: ['Al día siguiente, Riley regresó a la escuela y se sentía bien.', '“Gracias por avisarle tan rápido a la maestra Bell”, dijo Riley.', '“Tú harías lo mismo por mí”, dijo Alex.'] },
      { id: 'poster', pic: 'poster',
        en: ['The class made a poster called “Know the signs.”', 'Red bumps. Puffy lips or face. Coughing. Trouble breathing. A tight or weird throat.', 'If you see these, tell a grown-up right away.'],
        es: ['La clase hizo un cartel que se llamaba “Conoce las señales”.', 'Ronchas rojas. Labios o cara hinchados. Tos. Dificultad para respirar. La garganta apretada o rara.', 'Si ves esto, avísale a un adulto enseguida.'] },
    ],
    questions: [
      { kind: 'recall', after: 'plan', look: 'plan',
        q: { en: 'What is Riley allergic to?', es: '¿A qué le tiene alergia Riley?' },
        choices: [
          { icon: '🍓', en: 'Strawberries', es: 'A las fresas' },
          { icon: '🐱', en: 'Cats', es: 'A los gatos' },
          { ok: true, icon: '🥜', en: 'Peanuts', es: 'Al cacahuate' },
        ],
        hint: { en: 'Good try! Look at page {page:plan}.', es: '¡Buen intento! Mira la página {page:plan}.' },
        why: { en: 'Yes! Even a little peanut can make Riley very sick.', es: '¡Sí! Hasta un poquito de cacahuate puede enfermar mucho a Riley.' } },
      { kind: 'cause', after: 'check', look: 'party',
        q: { en: 'Why didn’t Alex just give Riley a brownie?', es: '¿Por qué Alex no le dio un brownie a Riley así nomás?' },
        choices: [
          { ok: true, icon: '🏷️', en: 'They didn’t know yet if it was safe for Riley', es: 'Todavía no sabían si era seguro para Riley' },
          { icon: '😋', en: 'Alex wanted all the brownies', es: 'Alex quería todos los brownies' },
          { icon: '🙅', en: 'Brownies are not allowed at parties', es: 'Los brownies no se permiten en las fiestas' },
        ],
        hint: { en: 'Good try! Look at what Alex said on page {page:party}.', es: '¡Buen intento! Mira lo que dijo Alex en la página {page:party}.' },
        why: { en: 'Yes! Don’t share food with someone who has allergies unless a grown-up says it’s safe.', es: '¡Sí! No compartas comida con alguien que tiene alergias, a menos que un adulto diga que es segura.' } },
      { kind: 'vocab', after: 'signs', look: 'signs',
        q: { en: 'Which of these is a sign of an allergic reaction?', es: '¿Cuál de estas es una señal de una reacción alérgica?' },
        choices: [
          { icon: '😄', en: 'Laughing at a joke', es: 'Reírse de un chiste' },
          { ok: true, icon: '🔴', en: 'Red bumps and puffy lips', es: 'Ronchas rojas y labios hinchados' },
          { icon: '🥱', en: 'Yawning after lunch', es: 'Bostezar después del almuerzo' },
        ],
        hint: { en: 'Good try! Look at page {page:signs}.', es: '¡Buen intento! Mira la página {page:signs}.' },
        why: { en: 'Yes! Coughing and a weird throat are signs too.', es: '¡Sí! La tos y la garganta rara también son señales.' } },
      { kind: 'predict', after: 'signs', reveal: 'tell',
        q: { en: 'What do you think Alex will do?', es: '¿Qué crees que hará Alex?' },
        choices: [
          { icon: '⏳', en: 'Wait and see if Riley gets better', es: 'Esperar a ver si Riley se mejora' },
          { icon: '💧', en: 'Give Riley some water and keep playing', es: 'Darle agua a Riley y seguir jugando' },
          { clue: true, icon: '🗣️', en: 'Tell Ms. Bell right away', es: 'Avisarle a la maestra Bell enseguida' },
        ],
        clueWhy: { en: 'Good thinking! Allergic reactions can get worse fast.', es: '¡Bien pensado! Las reacciones alérgicas pueden empeorar rápido.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'call', look: 'call',
        q: { en: 'Why did Riley go to the hospital even after getting the medicine?', es: '¿Por qué Riley fue al hospital aunque ya le habían dado la medicina?' },
        choices: [
          { ok: true, icon: '🩺', en: 'A doctor needs to check, even when the medicine helps', es: 'Un doctor tiene que revisar, aunque la medicina ayude' },
          { icon: '🎈', en: 'There was a party at the hospital', es: 'Había una fiesta en el hospital' },
          { icon: '📚', en: 'To get out of class', es: 'Para salir de clase' },
        ],
        hint: { en: 'Good try! Look at page {page:call}.', es: '¡Buen intento! Mira la página {page:call}.' },
        why: { en: 'Yes! The reaction can come back, so a doctor checks.', es: '¡Sí! La reacción puede regresar, así que un doctor revisa.' },
        then: {
          q: { en: 'What did Ms. Bell do right after using the medicine?', es: '¿Qué hizo la maestra Bell justo después de usar la medicina?' },
          choices: [
            { icon: '🧹', en: 'Cleaned up the party', es: 'Limpió la fiesta' },
            { ok: true, icon: '📞', en: 'Called 911', es: 'Llamó al 911' },
            { icon: '📝', en: 'Gave a spelling test', es: 'Hizo un examen de ortografía' },
          ],
          hint: { en: 'Look at page {page:call}.', es: 'Mira la página {page:call}.' },
          why: { en: 'Right! Medicine, then 911.', es: '¡Correcto! La medicina, y luego el 911.' } } },
    ],
    recap: [
      { kind: 'sequence', look: 'tell',
        q: { en: 'What did Alex tell Ms. Bell?', es: '¿Qué le dijo Alex a la maestra Bell?' },
        choices: [
          { icon: '🤷', en: '“Something is wrong, I don’t know what.”', es: '“Algo pasa, no sé qué”.' },
          { ok: true, icon: '📋', en: 'Exactly what Alex saw: red bumps, puffy lips, a cough, and the granola bar', es: 'Exactamente lo que vio: ronchas rojas, labios hinchados, tos y la barra de granola' },
          { icon: '🍪', en: '“Can I have another cookie?”', es: '“¿Me das otra galleta?”' },
        ],
        hint: { en: 'Good try! Look at page {page:tell}.', es: '¡Buen intento! Mira la página {page:tell}.' },
        why: { en: 'Yes! Clear details help grown-ups act fast.', es: '¡Sí! Los detalles claros ayudan a los adultos a actuar rápido.' } },
      { kind: 'theme', look: 'poster',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { ok: true, icon: '🚨', en: 'Know the signs of an allergic reaction and tell a grown-up right away', es: 'Conoce las señales de una reacción alérgica y avísale a un adulto enseguida' },
          { icon: '🍫', en: 'Brownies are bad for everyone', es: 'Los brownies le hacen mal a todos' },
          { icon: '🤐', en: 'Keep worries to yourself', es: 'Guárdate las preocupaciones' },
        ],
        hint: { en: 'Good try! Look at the poster on the last page.', es: '¡Buen intento! Mira el cartel en la última página.' },
        why: { en: 'Yes! Telling fast is the most important part.', es: '¡Sí! Avisar rápido es lo más importante.' } },
    ],
    learned: {
      en: ['Some people have serious food allergies. Don’t share food with them unless a grown-up says it’s safe.', 'Read food labels.', 'Signs of an allergic reaction: red bumps, puffy lips or face, coughing, trouble breathing, a tight or weird throat.', 'Don’t wait to see if it gets better. Tell a grown-up right away, and say exactly what you saw.', 'Grown-ups follow the allergy plan: medicine right away, then call 911.'],
      es: ['Algunas personas tienen alergias serias a ciertas comidas. No compartas comida con ellas a menos que un adulto diga que es segura.', 'Lee las etiquetas de la comida.', 'Señales de una reacción alérgica: ronchas rojas, labios o cara hinchados, tos, dificultad para respirar, la garganta apretada o rara.', 'No esperes a ver si se mejora. Avísale a un adulto enseguida, y di exactamente lo que viste.', 'Los adultos siguen el plan de alergia: la medicina enseguida, y luego llaman al 911.'],
    },
  };

  BOOK_STORIES['firstaid-safety--the-allergy-plan'] = {
    topic: 'firstaid-safety',
    title: { en: 'The Allergy Plan', es: 'El plan de alergia' },
    blurb: { en: 'A new story: at the class party, Alex spots the signs of an allergic reaction and tells a grown-up fast.', es: 'Un cuento nuevo: en la fiesta de la clase, Alex nota las señales de una reacción alérgica y avisa rápido a un adulto.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
