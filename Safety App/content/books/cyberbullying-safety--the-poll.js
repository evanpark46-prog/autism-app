/* ==========================================================================
   Hero Stories: "The Poll" — an ORIGINAL picture book for the Cyberbullying
   lesson (not the lesson story).
   The 4th–6th story (band 2) of the lesson's three original stories.

   An anonymous account in the class chat app posts a poll with classmates'
   photos: "Who has the WEIRDEST laugh?" Votes and laughing comments pile
   up, and Ruby is winning. Alex almost taps a vote, because it seems small
   and everyone is doing it. Next day Alex sees Ruby in the hallway wiping
   her eyes. Alex doesn't vote or comment, and tells Jamie why. Alex takes
   screenshots and reports the account in the app, then also tells the
   school counselor, Mr. Ortiz, because a report alone may not stop it at
   school. Alex and Jamie check on Ruby and invite her to sit with them.
   Days later the account is gone, and Ruby laughs her big laugh at recess.

   Guidance (cyberbullying for 4th–6th graders: anonymous accounts and
   polls are still bullying; "just one vote" adds to the harm; be an
   upstander: don't join in, save proof, report to the platform AND tell a
   trusted adult at school or home, and support the person targeted).

   Format: same as content/books/stranger-safety.js. One book (band: 2,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/cyberbullying-safety--the-poll/, painted from the Hero Movie
   world by videos/books/cyber-poll.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   Spanish stays gender-neutral for Alex and Jamie.
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds a tablet with a poll on it: three photo squares with bars. Alex looks determined.',
      alt: { en: 'Alex sees the poll.', es: 'Alex ve la encuesta.' } },
    poll: { file: '01-poll.webp',
      shows: 'Close-up of a tablet: a poll from a gray “no face” account shows three classmates’ photos (a mouse, a fox and a puppy) with bars and a laughing face.',
      alt: { en: 'The poll.', es: 'La encuesta.' } },
    votes: { file: '02-votes.webp',
      shows: 'Close-up of the tablet: the mouse’s bar is the longest, and laughing faces and comment bubbles pile up beside it.',
      alt: { en: 'The votes pile up.', es: 'Los votos se juntan.' } },
    ruby: { file: '03-ruby.webp',
      shows: 'In the school hallway, Ruby (a mouse in a purple dress) looks at a phone and wipes her eyes. Alex watches from a few steps away.',
      alt: { en: 'Ruby is upset.', es: 'Ruby está triste.' } },
    choose: { file: '04-choose.webp',
      shows: 'Jamie (a deer) asks Alex something, holding a phone. Alex shakes a hand “no” with a serious face.',
      alt: { en: 'Alex won’t vote.', es: 'Alex no vota.' } },
    proof: { file: '05-proof.webp',
      shows: 'Close-up of the tablet: a camera flash shows a screenshot being saved, and a red flag marks the poll as reported.',
      alt: { en: 'Screenshot and report.', es: 'Captura y reporte.' } },
    counselor: { file: '06-counselor.webp',
      shows: 'In the classroom’s calm corner, Mr. Ortiz (a sheep, the school counselor) looks at the screenshots on the tablet with Alex and nods.',
      alt: { en: 'Alex tells the counselor.', es: 'Alex le cuenta al orientador.' } },
    checkin: { file: '07-checkin.webp',
      shows: 'On the playground, Alex and Jamie talk kindly to Ruby. Ruby gives a small smile.',
      alt: { en: 'Alex and Jamie check on Ruby.', es: 'Alex y Jamie hablan con Ruby.' } },
    laugh: { file: '08-laugh.webp',
      shows: 'On the playground, Ruby laughs a big laugh. Alex and Jamie laugh too.',
      alt: { en: 'Ruby’s great laugh.', es: 'La gran risa de Ruby.' } },
  };

  /* ---------------- 4th–6th ---------------- */
  const L1 = {
    pages: [
      { id: 'poll', pic: 'poll',
        en: ['One night, a new account with no name and no face showed up in the class chat app.', 'It posted a poll with three classmates’ photos: “Who has the WEIRDEST laugh? VOTE!”'],
        es: ['Una noche, apareció una cuenta nueva sin nombre y sin cara en la aplicación de chat de la clase.', 'Publicó una encuesta con fotos de tres compañeros: “¿Quién tiene la risa MÁS RARA? ¡VOTEN!”'] },
      { id: 'votes', pic: 'votes',
        en: ['Votes poured in. Laughing comments piled up. Ruby was “winning.”', 'Alex’s thumb hovered over the vote button. It was just one vote. Everyone was doing it.'],
        es: ['Llegaron muchos votos. Se juntaron comentarios con risas. Ruby iba “ganando”.', 'El pulgar de Alex quedó sobre el botón de votar. Era solo un voto. Todo el mundo lo estaba haciendo.'] },
      { id: 'ruby', pic: 'ruby',
        en: ['The next morning, Alex saw Ruby in the hallway, looking at her phone.', 'She wiped her eyes and walked away fast.', 'Alex’s stomach dropped. That poll wasn’t a joke to Ruby.'],
        es: ['A la mañana siguiente, Alex vio a Ruby en el pasillo, mirando su teléfono.', 'Ruby se secó los ojos y se fue rápido.', 'A Alex se le encogió el estómago. Esa encuesta no era ninguna broma para Ruby.'] },
      { id: 'choose', pic: 'choose',
        en: ['“Did you vote?” Jamie asked.', '“No,” said Alex. “And I’m not going to. Every vote makes it worse for Ruby.”', 'Jamie looked at the phone for a long moment, then put it away.'],
        es: ['“¿Votaste?”, preguntó Jamie.', '“No”, dijo Alex. “Y no voy a votar. Cada voto lo hace peor para Ruby.”', 'Jamie se quedó mirando el teléfono un buen rato, y luego lo guardó.'] },
      { id: 'proof', pic: 'proof',
        en: ['After school, Alex took screenshots of the poll and the comments.', 'Then Alex used the app’s report button: “Bullying or harassment.”'],
        es: ['Después de clases, Alex tomó capturas de pantalla de la encuesta y de los comentarios.', 'Luego Alex usó el botón de reportar de la aplicación: “Acoso o intimidación”.'] },
      { id: 'counselor', pic: 'counselor',
        en: ['A report could get the account taken down, but it couldn’t stop what was happening at school.', 'So Alex also showed the screenshots to Mr. Ortiz, the school counselor.', '“Thank you for telling me,” he said. “We’ll handle this, and we’ll make sure Ruby is okay.”'],
        es: ['Un reporte podía hacer que quitaran la cuenta, pero no podía detener lo que pasaba en la escuela.', 'Así que Alex también le enseñó las capturas al señor Ortiz, el orientador de la escuela.', '“Gracias por contarme”, dijo. “Nos vamos a encargar de esto, y vamos a asegurarnos de que Ruby esté bien.”'] },
      { id: 'checkin', pic: 'checkin',
        en: ['At recess, Alex and Jamie found Ruby.', '“That poll was mean,” said Alex. “We didn’t vote. Want to hang out with us?”', 'Ruby gave a small smile. “Yeah. I’d like that.”'],
        es: ['En el recreo, Alex y Jamie buscaron a Ruby.', '“Esa encuesta fue cruel”, dijo Alex. “No votamos. ¿Quieres pasar el rato con Jamie y conmigo?”', 'Ruby sonrió un poquito. “Sí. Me gustaría.”'] },
      { id: 'laugh', pic: 'laugh',
        en: ['A few days later, the account was gone, and Mr. Ortiz had talked with the whole class.', 'At recess, Jamie told a terrible joke. Ruby laughed her big, honking laugh.', '“Your laugh is the best,” said Alex. And everyone nearby laughed too.'],
        es: ['Unos días después, la cuenta ya no estaba, y el señor Ortiz había hablado con toda la clase.', 'En el recreo, Jamie contó un chiste malísimo. Ruby soltó su risa grande y escandalosa.', '“Tu risa es la mejor”, dijo Alex. Y toda la gente cerca se rio también.'] },
    ],
    questions: [
      { kind: 'recall', after: 'poll', look: 'poll',
        q: { en: 'What did the poll ask?', es: '¿Qué preguntaba la encuesta?' },
        choices: [
          { icon: '🍕', en: 'Who likes pizza best', es: 'A quién le gusta más la pizza' },
          { ok: true, icon: '😂', en: 'Who has the weirdest laugh', es: 'Quién tiene la risa más rara' },
          { icon: '🐶', en: 'Who has the cutest pet', es: 'Quién tiene la mascota más bonita' },
        ],
        hint: { en: 'Good try! Look at page {page:poll}.', es: '¡Buen intento! Mira la página {page:poll}.' },
        why: { en: 'Yes! A poll that makes fun of people is cyberbullying.', es: '¡Sí! Una encuesta que se burla de las personas es ciberacoso.' } },
      { kind: 'predict', after: 'ruby', reveal: 'choose',
        q: { en: 'Alex saw that Ruby was hurt. What do you think Alex will do about the vote?', es: 'Alex vio que a Ruby le dolió. ¿Qué crees que hará Alex con su voto?' },
        choices: [
          { icon: '🗳️', en: 'Vote for Ruby', es: 'Votar por Ruby' },
          { clue: true, icon: '🙅', en: 'Not vote at all', es: 'No votar' },
          { icon: '💬', en: 'Add a funny comment', es: 'Poner un comentario chistoso' },
        ],
        clueWhy: { en: 'Good thinking! Not joining in is the first step.', es: '¡Bien pensado! No participar es el primer paso.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'infer', after: 'counselor', look: 'counselor',
        q: { en: 'Why did Alex tell Mr. Ortiz, even after reporting the account in the app?', es: '¿Por qué Alex le contó al señor Ortiz, aunque ya había reportado la cuenta en la aplicación?' },
        choices: [
          { ok: true, icon: '🏫', en: 'The school could stop it at school and help Ruby', es: 'La escuela podía detenerlo en la escuela y ayudar a Ruby' },
          { icon: '⭐', en: 'To get a prize', es: 'Para ganar un premio' },
          { icon: '😠', en: 'To get Jamie in trouble', es: 'Para meter a Jamie en problemas' },
        ],
        hint: { en: 'Good try! Look at page {page:counselor}.', es: '¡Buen intento! Mira la página {page:counselor}.' },
        why: { en: 'Yes! Report it in the app AND tell a trusted adult.', es: '¡Sí! Repórtalo en la aplicación Y dile a un adulto de confianza.' } },
      { kind: 'feeling', after: 'checkin', look: 'checkin',
        q: { en: 'How do you think Ruby felt when Alex and Jamie came over?', es: '¿Qué crees que sintió Ruby cuando Alex y Jamie se acercaron?' },
        choices: [
          { icon: '😡', en: 'Furious', es: 'Furia' },
          { ok: true, icon: '🙂', en: 'Less alone', es: 'Menos soledad' },
          { icon: '😴', en: 'Sleepy', es: 'Sueño' },
        ],
        hint: { en: 'Good try! Look at Ruby’s smile on page {page:checkin}.', es: '¡Buen intento! Mira la sonrisa de Ruby en la página {page:checkin}.' },
        why: { en: 'Yes! Reaching out helps someone who was bullied feel less alone.', es: '¡Sí! Acercarse ayuda a que alguien que sufrió acoso no se sienta en soledad.' } },
      { kind: 'vocab', after: 'laugh', look: 'checkin',
        q: { en: 'An upstander is someone who…', es: 'Alguien que defiende a otros es alguien que…' },
        choices: [
          { icon: '🧍', en: 'stands up on a chair', es: 'se para en una silla' },
          { icon: '👀', en: 'watches and laughs along', es: 'mira y se ríe también' },
          { ok: true, icon: '🦸', en: 'speaks up or helps when someone is being bullied', es: 'habla o ayuda cuando alguien sufre acoso' },
        ],
        hint: { en: 'Good try! Think about everything Alex did.', es: '¡Buen intento! Piensa en todo lo que hizo Alex.' },
        why: { en: 'Yes! Alex was an upstander.', es: '¡Sí! Alex defendió a Ruby.' } },
    ],
    recap: [
      { kind: 'cause', look: 'votes',
        q: { en: 'Why is “just one vote” still a problem?', es: '¿Por qué “solo un voto” sigue siendo un problema?' },
        choices: [
          { icon: '🔋', en: 'It uses too much battery', es: 'Gasta mucha batería' },
          { ok: true, icon: '📈', en: 'Every vote adds to the hurt', es: 'Cada voto suma al daño' },
          { icon: '🤷', en: 'It isn’t a problem', es: 'No es un problema' },
        ],
        hint: { en: 'Good try! Look at what Alex told Jamie on page {page:choose}.', es: '¡Buen intento! Mira lo que Alex le dijo a Jamie en la página {page:choose}.' },
        why: { en: 'Yes! Small clicks add up to big hurt.', es: '¡Sí! Los clics pequeños se suman y lastiman mucho.' } },
      { kind: 'theme', look: 'proof',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '🙈', en: 'If it’s anonymous, it doesn’t matter', es: 'Si es anónimo, no importa' },
          { icon: '🗳️', en: 'Vote so you fit in', es: 'Vota para encajar' },
          { ok: true, icon: '🦸', en: 'Don’t join in, save proof, report and tell, and support the person', es: 'No participes, guarda la prueba, reporta y cuéntalo, y apoya a la persona' },
        ],
        hint: { en: 'Good try! Think about each step Alex took.', es: '¡Buen intento! Piensa en cada paso que dio Alex.' },
        why: { en: 'Yes! That’s how upstanders stop cyberbullying.', es: '¡Sí! Así se detiene el ciberacoso.' } },
    ],
    learned: {
      en: ['Anonymous accounts and polls that make fun of people are cyberbullying.', 'Don’t vote, like or comment. Every click adds to the hurt.', 'Save screenshots as proof.', 'Report it in the app AND tell a trusted adult at school or home.', 'Check on the person who was targeted.'],
      es: ['Las cuentas anónimas y las encuestas que se burlan de las personas son ciberacoso.', 'No votes, no des “me gusta” y no comentes. Cada clic suma al daño.', 'Guarda capturas de pantalla como prueba.', 'Repórtalo en la aplicación Y dile a un adulto de confianza en la escuela o en casa.', 'Acércate a la persona afectada.'],
    },
  };

  BOOK_STORIES['cyberbullying-safety--the-poll'] = {
    topic: 'cyberbullying-safety',
    title: { en: 'The Poll', es: 'La encuesta' },
    blurb: { en: 'A new story: an anonymous account posts a mean poll about classmates. Alex doesn’t vote, saves proof, reports it, tells the counselor and checks on Ruby.', es: 'Un cuento nuevo: una cuenta anónima publica una encuesta cruel sobre compañeros. Alex no vota, guarda la prueba, la reporta, le cuenta al orientador y se acerca a Ruby.' },
    scenes: S, cover: 'cover', band: 2, levels: [L1],
  };
})();
