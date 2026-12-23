/* ==========================================================================
   Hero Stories: "Just Between Us" — an ORIGINAL picture book for the Safe
   and Unsafe Secrets lesson (not the Hero Movie or lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   A new volunteer at after-school Robot Club, Mr. Grant, gives Alex extra
   snacks and praise, then a video-game gift card: "Just between us. Don't
   tell your parents. They wouldn't understand." He asks for Alex's number
   so they can text, and says to delete the messages. Alex says, "I need to
   ask my mom first," and that night thinks it through: special gifts, a
   secret from parents, private messages — warning signs. Alex compares it
   with a SAFE secret (planning Mom's surprise party with Dad: short, happy,
   everyone finds out). Alex tells Mom and Dad and shows the gift card. They
   say thank you and that Alex is not in trouble. Mom and Alex tell the
   school counselor, Mr. Ortiz, who says the school will take care of it.
   The next week Ms. Bell leads Robot Club, and Mr. Grant no longer helps.

   Guidance (child-safety / abuse-prevention guidance for families and
   schools, e.g. Darkness to Light, NSPCC, Committee for Children: warning
   signs of grooming include special attention and gifts, asking a child to
   keep secrets from caregivers, and private one-to-one contact or
   messages; a safe adult does not ask a child to keep secrets from their
   family; children are never in trouble for telling; schools follow
   reporting rules). Non-graphic on purpose. FLAG for expert review.

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/secrets-safety--just-between-us/, painted from the Hero Movie
   world by videos/books/secr-between.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) stands in the kitchen between Mom and Dad (bunnies), who listen kindly.',
      alt: { en: 'Alex talks with Mom and Dad.', es: 'Alex habla con mamá y papá.' } },
    club: { file: '01-club.webp',
      shows: 'In a classroom after school, Alex and Jamie (a deer) build a little robot on a desk. Mr. Grant (a frog in a green vest) stands nearby with a clipboard.',
      alt: { en: 'Alex and Jamie at Robot Club.', es: 'Alex y Jamie en el Club de Robots.' } },
    best: { file: '02-best.webp',
      shows: 'Mr. Grant hands Alex a snack box and smiles widely. Jamie works on the robot in the background.',
      alt: { en: 'Mr. Grant gives Alex extra snacks.', es: 'El señor Grant le da a Alex meriendas extra.' } },
    gift: { file: '03-gift.webp',
      shows: 'In the empty classroom, Mr. Grant holds out a small blue gift card to Alex. Alex looks surprised.',
      alt: { en: 'Mr. Grant offers Alex a gift card.', es: 'El señor Grant le ofrece a Alex una tarjeta de regalo.' } },
    parents: { file: '04-parents.webp',
      shows: 'Close-up: Mr. Grant leans down toward Alex with a sly smile. Alex holds the gift card and looks unsure, ears drooping.',
      alt: { en: '“Don’t tell your parents.”', es: '“No les digas a tus papás.”' } },
    phone: { file: '05-phone.webp',
      shows: 'Mr. Grant holds out a phone toward Alex. Alex steps back and holds up an open hand.',
      alt: { en: 'Mr. Grant asks for Alex’s phone number.', es: 'El señor Grant le pide a Alex su número de teléfono.' } },
    think: { file: '06-think.webp',
      shows: 'At home in the evening, Alex sits on the couch and thinks hard. A thought bubble holds three warning signs, each in a red circle: a gift card, a lock (a secret), and a phone.',
      alt: { en: 'Alex thinks about the warning signs.', es: 'Alex piensa en las señales de alerta.' } },
    party: { file: '07-party.webp',
      shows: 'Alex sits on the couch and smiles a little. A thought bubble shows balloons, a birthday cake and a SURPRISE! banner.',
      alt: { en: 'Alex remembers Mom’s surprise party.', es: 'Alex recuerda la fiesta sorpresa de mamá.' } },
    tell: { file: '08-tell.webp',
      shows: 'In the kitchen, Alex holds out the gift card to Mom and Dad. Mom and Dad listen closely.',
      alt: { en: 'Alex tells Mom and Dad.', es: 'Alex les cuenta a mamá y papá.' } },
    thanks: { file: '09-thanks.webp',
      shows: 'Mom bends down to Alex with a warm face. Dad smiles and holds an open hand toward Alex. Alex looks relieved.',
      alt: { en: '“Thank you for telling us.”', es: '“Gracias por contarnos.”' } },
    school: { file: '10-school.webp',
      shows: 'At school, Mom and Alex talk with Mr. Ortiz, the school counselor (a sheep in a green cardigan), who listens and nods.',
      alt: { en: 'Mom and Alex talk to the school counselor.', es: 'Mamá y Alex hablan con el consejero de la escuela.' } },
    robot: { file: '11-robot.webp',
      shows: 'Back at Robot Club, Ms. Bell (an elephant teacher) cheers as Alex and Jamie’s little robot rolls across the desk. Mr. Grant is not there.',
      alt: { en: 'Robot Club with Ms. Bell.', es: 'El Club de Robots con la señora Bell.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'club', pic: 'club',
        en: ['Alex loved Robot Club. Every Tuesday after school, Alex and Jamie built robots out of motors, wheels and wires.', 'This year, a new volunteer named Mr. Grant helped out.'],
        es: ['A Alex le encantaba el Club de Robots. Todos los martes después de clases, Alex y Jamie construían robots con motores, ruedas y cables.', 'Este año, un voluntario nuevo llamado el señor Grant venía a ayudar.'] },
      { id: 'best', pic: 'best',
        en: ['Mr. Grant started giving Alex extra snacks. “You’re my best builder,” he said. “Better than everyone else here.”', 'At first, Alex felt proud. But it was a little strange that nobody else got extra snacks.'],
        es: ['El señor Grant empezó a darle a Alex meriendas extra. “Nadie construye tan bien como tú”, le dijo. “Eres mejor que todos los demás.”', 'Al principio, Alex sintió orgullo. Pero era un poco raro que nadie más recibiera meriendas extra.'] },
      { id: 'gift', pic: 'gift',
        en: ['One Tuesday, Mr. Grant waited until the other kids left. He held out a gift card for a video game.', '“This is for you,” he said. “Don’t tell the others. They’ll be jealous. It’s just between us.”'],
        es: ['Un martes, el señor Grant esperó a que los otros niños se fueran. Le ofreció a Alex una tarjeta de regalo para un videojuego.', '“Esto es para ti”, dijo. “No les digas a los demás. Van a tener celos. Es solo entre nosotros.”'] },
      { id: 'parents', pic: 'parents',
        en: ['Then he leaned closer. “And don’t mention it to your parents. They wouldn’t understand. This is our special secret.”', 'Alex’s stomach felt tight. Why would a grown-up want to hide something from Mom and Dad?'],
        es: ['Luego se acercó más. “Y no se lo menciones a tus papás. No lo entenderían. Es nuestro secreto especial.”', 'Alex sintió un nudo en el estómago. ¿Por qué un adulto querría esconderles algo a mamá y papá?'] },
      { id: 'phone', pic: 'phone',
        en: ['“Give me your phone number,” Mr. Grant said, “so we can text. Just delete the messages after, okay?”', 'Alex stepped back. “I need to ask my mom first,” Alex said, and hurried out to the pickup line.'],
        es: ['“Dame tu número de teléfono”, dijo el señor Grant, “para que nos mandemos mensajes. Pero bórralos después, ¿sí?”', 'Alex dio un paso atrás. “Primero tengo que preguntarle a mi mamá”, dijo Alex, y salió rápido a donde recogen a los niños.'] },
      { id: 'think', pic: 'think',
        en: ['That night, Alex couldn’t stop thinking. Special gifts. A secret from Mom and Dad. Private messages to delete.', 'Those were warning signs. Alex remembered the rule: a safe grown-up does not ask a kid to keep secrets from their family.'],
        es: ['Esa noche, Alex no podía dejar de pensar. Regalos especiales. Un secreto para mamá y papá. Mensajes privados que había que borrar.', 'Esas eran señales de alerta. Alex recordó la regla: un adulto seguro no le pide a un niño que guarde secretos de su familia.'] },
      { id: 'party', pic: 'party',
        en: ['Alex thought about the secret Alex had kept with Dad last spring: Mom’s surprise party. That secret was fun, it lasted a few days, and in the end everyone knew and was happy.', 'Mr. Grant’s secret was different. It was supposed to last forever, and it hid things from Mom and Dad.'],
        es: ['Alex pensó en el secreto que había guardado con papá la primavera pasada: la fiesta sorpresa de mamá. Ese secreto era divertido, duró unos días, y al final todos lo supieron y se pusieron felices.', 'El secreto del señor Grant era diferente. Debía durar para siempre, y les escondía cosas a mamá y papá.'] },
      { id: 'tell', pic: 'tell',
        en: ['Alex walked into the kitchen and held out the gift card.', '“Mr. Grant gave me this. He told me not to tell you. He wants my phone number so we can text, and he said to delete the messages.”'],
        es: ['Alex entró a la cocina y les mostró la tarjeta de regalo.', '“El señor Grant me dio esto. Me dijo que no les contara. Quiere mi número para mandarnos mensajes, y me dijo que los borrara.”'] },
      { id: 'thanks', pic: 'thanks',
        en: ['Mom knelt down. “Thank you for telling us. You did exactly the right thing.”', '“You are not in trouble,” said Dad. “Not even a little. A grown-up should never ask you to keep secrets from us.”'],
        es: ['Mamá se agachó. “Gracias por contarnos. Hiciste justo lo correcto.”', '“No estás en problemas”, dijo papá. “Ni un poquito. Un adulto nunca debe pedirte que nos guardes secretos.”'] },
      { id: 'school', pic: 'school',
        en: ['The next morning, Mom and Alex talked with Mr. Ortiz, the school counselor.', 'Mr. Ortiz listened carefully. “Thank you, Alex. The school will take care of this. Telling was brave.”'],
        es: ['A la mañana siguiente, mamá y Alex hablaron con el señor Ortiz, el consejero de la escuela.', 'El señor Ortiz escuchó con atención. “Gracias, Alex. La escuela se va a encargar de esto. Contarlo fue muy valiente.”'] },
      { id: 'robot', pic: 'robot',
        en: ['The next Tuesday, Ms. Bell led Robot Club. Mr. Grant didn’t help there anymore.', 'Alex and Jamie’s robot rolled all the way across the desk. Alex felt light and happy again.'],
        es: ['El martes siguiente, la señora Bell dirigió el Club de Robots. El señor Grant ya no ayudaba ahí.', 'El robot de Alex y Jamie rodó de un lado al otro del escritorio. Alex volvió a sentirse en paz y con alegría.'] },
    ],
    questions: [
      { kind: 'recall', after: 'gift', look: 'gift',
        q: { en: 'What did Mr. Grant say about the gift card?', es: '¿Qué dijo el señor Grant sobre la tarjeta de regalo?' },
        choices: [
          { icon: '📢', en: '“Show it to the whole club!”', es: '“¡Enséñasela a todo el club!”' },
          { ok: true, icon: '🤫', en: '“It’s just between us.”', es: '“Es solo entre nosotros.”' },
          { icon: '🏫', en: '“Give it to your teacher.”', es: '“Dásela a tu maestra.”' },
        ],
        hint: { en: 'Good try! Look at page {page:gift}.', es: '¡Buen intento! Mira la página {page:gift}.' },
        why: { en: 'Yes! Asking a kid to keep a gift secret is a warning sign.', es: '¡Sí! Pedirle a un niño que guarde un regalo en secreto es una señal de alerta.' } },
      { kind: 'infer', after: 'parents', look: 'parents',
        q: { en: 'Which thing Mr. Grant said is the biggest warning sign?', es: '¿Cuál de las cosas que dijo el señor Grant es la señal de alerta más grande?' },
        choices: [
          { ok: true, icon: '🙊', en: '“Don’t mention it to your parents.”', es: '“No se lo menciones a tus papás.”' },
          { icon: '🤖', en: '“Let’s add wheels to the robot.”', es: '“Pongámosle ruedas al robot.”' },
          { icon: '👋', en: '“See you next Tuesday, everyone.”', es: '“Nos vemos el martes, todos.”' },
        ],
        hint: { en: 'Good try! Look at page {page:parents}.', es: '¡Buen intento! Mira la página {page:parents}.' },
        why: { en: 'Yes! A safe grown-up does not ask a kid to keep secrets from their family.', es: '¡Sí! Un adulto seguro no le pide a un niño que guarde secretos de su familia.' } },
      { kind: 'predict', after: 'phone', reveal: 'tell',
        q: { en: 'Alex has the gift card and a tight feeling inside. What do you think Alex will do?', es: 'Alex tiene la tarjeta de regalo y un nudo por dentro. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '🤐', en: 'Keep the secret, because Alex took the gift', es: 'Guardar el secreto, porque Alex aceptó el regalo' },
          { clue: true, icon: '🗣️', en: 'Tell Mom and Dad everything', es: 'Contarles todo a mamá y papá' },
          { icon: '📱', en: 'Text Mr. Grant and ask what to do', es: 'Mandarle un mensaje al señor Grant para preguntarle qué hacer' },
        ],
        clueWhy: { en: 'Good thinking! Even if you took a gift, you can always tell your family.', es: '¡Bien pensado! Aunque hayas aceptado un regalo, siempre le puedes contar a tu familia.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'compare', after: 'party', look: 'party',
        q: { en: 'How was Mom’s surprise party different from Mr. Grant’s secret?', es: '¿En qué se diferenciaba la fiesta sorpresa de mamá del secreto del señor Grant?' },
        choices: [
          { icon: '🎈', en: 'The party had balloons, so it had to be secret', es: 'La fiesta tenía globos, así que tenía que ser secreta' },
          { icon: '🤷', en: 'They were the same kind of secret', es: 'Eran el mismo tipo de secreto' },
          { ok: true, icon: '🎉', en: 'The party was short and happy, and everyone found out', es: 'La fiesta fue corta y feliz, y al final todos lo supieron' },
        ],
        hint: { en: 'Good try! Look at page {page:party}.', es: '¡Buen intento! Mira la página {page:party}.' },
        why: { en: 'Yes! A surprise ends soon and makes people happy. It does not hide things from your family.', es: '¡Sí! Una sorpresa termina pronto y hace feliz a la gente. No le esconde cosas a tu familia.' } },
      { kind: 'feeling', after: 'thanks', look: 'thanks',
        q: { en: 'How did Alex feel after Mom and Dad said, “You are not in trouble”?', es: '¿Cómo se sintió Alex cuando mamá y papá dijeron: “No estás en problemas”?' },
        choices: [
          { ok: true, icon: '😌', en: 'Relieved', es: 'Alivio' },
          { icon: '😨', en: 'More scared', es: 'Con más miedo' },
          { icon: '😡', en: 'Angry at Mom and Dad', es: 'Con enojo hacia mamá y papá' },
        ],
        hint: { en: 'Good try! Look at Alex’s face on page {page:thanks}.', es: '¡Buen intento! Mira la cara de Alex en la página {page:thanks}.' },
        why: { en: 'Yes! Telling took the heavy secret away.', es: '¡Sí! Contarlo le quitó el peso del secreto.' } },
    ],
    recap: [
      { kind: 'cause', look: 'school',
        q: { en: 'Why did Mom and Alex talk to Mr. Ortiz?', es: '¿Por qué mamá y Alex hablaron con el señor Ortiz?' },
        choices: [
          { icon: '🏆', en: 'To win a prize for the robot', es: 'Para ganar un premio por el robot' },
          { ok: true, icon: '🛡️', en: 'So the school could keep Alex and other kids safe', es: 'Para que la escuela pudiera proteger a Alex y a los otros niños' },
          { icon: '🎁', en: 'To get another gift card', es: 'Para conseguir otra tarjeta de regalo' },
        ],
        hint: { en: 'Good try! Look at page {page:school}.', es: '¡Buen intento! Mira la página {page:school}.' },
        why: { en: 'Yes! Telling the school helps protect every kid in the club.', es: '¡Sí! Avisarle a la escuela ayuda a proteger a todos los niños del club.' } },
      { kind: 'theme', look: 'thanks',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🎁', en: 'Always keep a secret if someone gives you a gift', es: 'Siempre guarda un secreto si alguien te da un regalo' },
          { icon: '🙅', en: 'Never go to after-school clubs', es: 'Nunca vayas a clubes después de clases' },
          { ok: true, icon: '🗣️', en: 'If a grown-up asks you to keep a secret from your family, tell your family', es: 'Si un adulto te pide que guardes un secreto de tu familia, cuéntaselo a tu familia' },
        ],
        hint: { en: 'Good try! Think about what Dad said on page {page:thanks}.', es: '¡Buen intento! Piensa en lo que dijo papá en la página {page:thanks}.' },
        why: { en: 'Yes! You are never in trouble for telling.', es: '¡Sí! Nunca estás en problemas por contar.' } },
    ],
    learned: {
      en: ['A safe grown-up does not ask a kid to keep secrets from their family.', 'Warning signs: special gifts or attention, “just between us,” secret messages, or “delete this.”', 'You can say, “I need to ask my mom (or dad) first.”', 'You are never in trouble for telling, even if you took a gift.', 'A surprise is short and happy, and everyone finds out. A secret that hides things from your family should be told.', 'If the first grown-up does not help, keep telling until someone does.'],
      es: ['Un adulto seguro no le pide a un niño que guarde secretos de su familia.', 'Señales de alerta: regalos o atención especial, “solo entre nosotros”, mensajes secretos o “borra esto”.', 'Puedes decir: “Primero tengo que preguntarle a mi mamá (o a mi papá).”', 'Nunca estás en problemas por contar, aunque hayas aceptado un regalo.', 'Una sorpresa es corta y feliz, y al final todos lo saben. Un secreto que le esconde cosas a tu familia se debe contar.', 'Si el primer adulto no te ayuda, sigue contando hasta que alguien lo haga.'],
    },
  };

  BOOK_STORIES['secrets-safety--just-between-us'] = {
    topic: 'secrets-safety',
    title: { en: 'Just Between Us', es: 'Solo entre nosotros' },
    blurb: { en: 'A new story: a club helper gives Alex a gift and asks for a secret from Mom and Dad, and Alex spots the warning signs and tells.', es: 'Un cuento nuevo: un ayudante del club le da a Alex un regalo y le pide guardar un secreto de mamá y papá, y Alex reconoce las señales de alerta y lo cuenta.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
