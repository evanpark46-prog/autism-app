/* ==========================================================================
   Hero Stories: "Don't Pass It On" — an ORIGINAL picture book for the
   Cyberbullying lesson (not the lesson story).
   The 1st–3rd story (band 1) of the lesson's three original stories.

   At recess, Kai, the new kid, trips and lands in the sandbox. Some kids
   laugh; Alex helps Kai up. That night the class group chat on Mom's
   tablet fills with a photo of Kai covered in sand: "LOL! Share it!"
   Laughing faces pile up. Alex thinks about Kai's red cheeks and asks,
   "How would I feel?" Alex doesn't add a laughing face and doesn't share
   it. Alex takes a screenshot and shows Mom, who tells the teacher. Next
   day Ms. Reed talks with the class, the photo is deleted, and Alex sits
   with Kai at recess.

   Guidance (cyberbullying for 1st–3rd graders: sharing or "liking" a mean
   post makes it spread and hurts; don't pass it on; save proof; tell a
   grown-up; be kind to the person who was targeted).

   Format: same as content/books/stranger-safety.js. One book (band: 1,
   levels: [book]); listed in BOOK_EXTRA (js/page-storybook.js). Pictures:
   img/book/cyberbullying-safety--dont-pass-it-on/, painted from the Hero
   Movie world by videos/books/cyber-pass.
   Never use he/she for Alex (the learner's own name can replace "Alex").
   ========================================================================== */
(function(){
  const S = {
    cover: { file: '00-cover.webp',
      shows: 'Front cover. Alex (lavender-white bunny, yellow hoodie) holds a tablet with a firm face, finger off the screen, while laughing faces float above it.',
      alt: { en: 'Alex won’t pass it on.', es: 'Alex no lo comparte.' } },
    trip: { file: '01-trip.webp',
      shows: 'On the playground, Kai (a hedgehog in an orange shirt) sits in the sandbox with sand in the quills. Alex reaches out a hand to help.',
      alt: { en: 'Alex helps Kai up.', es: 'Alex ayuda a Kai a levantarse.' } },
    chat: { file: '02-chat.webp',
      shows: 'Close-up of a tablet: a group chat shows a photo of Kai sitting in the sand, with laughing faces under it.',
      alt: { en: 'A photo in the group chat.', es: 'Una foto en el chat del grupo.' } },
    pile: { file: '03-pile.webp',
      shows: 'Close-up of the tablet: more and more laughing faces pile up, with share arrows.',
      alt: { en: 'The laughing faces pile up.', es: 'Se juntan muchas caritas riéndose.' } },
    think: { file: '04-think.webp',
      shows: 'In the kitchen, Alex holds the tablet and thinks. A thought bubble shows Kai in the sand with red cheeks, looking down.',
      alt: { en: 'Alex thinks about Kai.', es: 'Alex piensa en Kai.' } },
    choose: { file: '05-choose.webp',
      shows: 'Close-up of the tablet: the share button has a big X over it, and a little camera flash shows a screenshot being saved.',
      alt: { en: 'Alex doesn’t share. Alex saves proof.', es: 'Alex no lo comparte. Alex guarda la prueba.' } },
    mom: { file: '06-mom.webp',
      shows: 'In the kitchen, Mom (a grown-up bunny) looks at the tablet with Alex and nods seriously.',
      alt: { en: 'Alex shows Mom.', es: 'Alex le enseña a mamá.' } },
    teacher: { file: '07-teacher.webp',
      shows: 'In the classroom, Ms. Reed (a frog teacher) talks to the class in front of the whiteboard. Alex and Kai listen.',
      alt: { en: 'Ms. Reed talks to the class.', es: 'La maestra Reed habla con la clase.' } },
    bench: { file: '08-bench.webp',
      shows: 'On a playground bench, Alex and Kai laugh together, sharing a snack.',
      alt: { en: 'Alex and Kai at recess.', es: 'Alex y Kai en el recreo.' } },
  };

  /* ---------------- 1st–3rd ---------------- */
  const L1 = {
    pages: [
      { id: 'trip', pic: 'trip',
        en: ['At recess, Kai, the new kid, tripped and landed in the sandbox.', 'Some kids laughed. Alex ran over. “Are you okay?”', 'Alex helped Kai up. Kai’s cheeks were red.'],
        es: ['En el recreo, Kai, que era nuevo en la escuela, se tropezó y cayó en el arenero.', 'Algunos niños se rieron. Alex fue corriendo. “¿Estás bien?”', 'Alex ayudó a Kai a levantarse. Kai tenía las mejillas rojas.'] },
      { id: 'chat', pic: 'chat',
        en: ['That night, Mom’s tablet buzzed. It was the class group chat.', 'Someone had posted a photo of Kai covered in sand. “LOL! Share it!”'],
        es: ['Esa noche, sonó la tableta de mamá. Era el chat del grupo de la clase.', 'Alguien había publicado una foto de Kai lleno de arena. “¡JAJAJA! ¡Compártanla!”'] },
      { id: 'pile', pic: 'pile',
        en: ['Laughing faces popped up under the photo. Five. Ten. Fifteen.', '“Send it to everyone!” someone wrote.'],
        es: ['Aparecieron caritas riéndose debajo de la foto. Cinco. Diez. Quince.', '“¡Mándenla a todos!”, escribió alguien.'] },
      { id: 'think', pic: 'think',
        en: ['Alex’s finger hovered over the laughing face.', 'Then Alex remembered Kai’s red cheeks. “How would I feel if that were me?”'],
        es: ['El dedo de Alex quedó sobre la carita riéndose.', 'Luego Alex se acordó de las mejillas rojas de Kai. “¿Cómo me sentiría si esa foto fuera mía?”'] },
      { id: 'choose', pic: 'choose',
        en: ['Alex didn’t add a laughing face. Alex didn’t share it.', 'Instead, Alex took a screenshot, to save the proof.'],
        es: ['Alex no puso una carita riéndose. Alex no la compartió.', 'En cambio, Alex tomó una captura de pantalla, para guardar la prueba.'] },
      { id: 'mom', pic: 'mom',
        en: ['Then Alex showed Mom.', '“This is cyberbullying,” said Mom. “Thank you for not passing it on.”', 'Mom sent the screenshot to Alex’s teacher, Ms. Reed.'],
        es: ['Luego Alex le enseñó a mamá.', '“Esto es ciberacoso”, dijo mamá. “Gracias por no compartirlo.”', 'Mamá le mandó la captura de pantalla a la maestra de Alex, la maestra Reed.'] },
      { id: 'teacher', pic: 'teacher',
        en: ['The next day, Ms. Reed talked with the class about posting kindly.', 'The photo was deleted. Nobody said who had told.'],
        es: ['Al día siguiente, la maestra Reed habló con la clase sobre publicar con amabilidad.', 'La foto se borró. Nadie dijo quién había avisado.'] },
      { id: 'bench', pic: 'bench',
        en: ['At recess, Alex sat with Kai on the bench and shared some crackers.', 'Kai told a joke so funny that Alex snorted.', '“Thanks for sitting with me,” said Kai.'],
        es: ['En el recreo, Alex se sentó con Kai en la banca y le compartió galletas.', 'Kai contó un chiste tan chistoso que a Alex se le salió un ronquido de risa.', '“Gracias por sentarte conmigo”, dijo Kai.'] },
    ],
    questions: [
      { kind: 'recall', after: 'trip', look: 'trip',
        q: { en: 'What did Alex do when Kai fell?', es: '¿Qué hizo Alex cuando Kai se cayó?' },
        choices: [
          { icon: '😂', en: 'Laughed with the others', es: 'Se rio con los demás' },
          { ok: true, icon: '🤝', en: 'Helped Kai up', es: 'Ayudó a Kai a levantarse' },
          { icon: '🏃', en: 'Ran away', es: 'Se fue corriendo' },
        ],
        hint: { en: 'Good try! Look at page {page:trip}.', es: '¡Buen intento! Mira la página {page:trip}.' },
        why: { en: 'Yes! Alex was kind to Kai.', es: '¡Sí! Alex fue amable con Kai.' } },
      { kind: 'predict', after: 'think', reveal: 'choose',
        q: { en: 'Alex thought about how Kai felt. What do you think Alex will do?', es: 'Alex pensó en cómo se sentía Kai. ¿Qué crees que hará Alex?' },
        choices: [
          { icon: '📤', en: 'Share the photo', es: 'Compartir la foto' },
          { icon: '😂', en: 'Add a laughing face', es: 'Poner una carita riéndose' },
          { clue: true, icon: '🛑', en: 'Not share it, and save proof', es: 'No compartirla, y guardar la prueba' },
        ],
        clueWhy: { en: 'Good thinking! Don’t pass on mean posts.', es: '¡Bien pensado! No compartas publicaciones crueles.' },
        guessWhy: { en: 'Hmm, let’s turn the page and see!', es: 'Mmm, ¡pasemos la página y veamos!' } },
      { kind: 'vocab', after: 'mom', look: 'mom',
        q: { en: 'Mom said, “This is cyberbullying.” What is cyberbullying?', es: 'Mamá dijo: “Esto es ciberacoso”. ¿Qué es el ciberacoso?' },
        choices: [
          { ok: true, icon: '📱', en: 'Being mean to someone online, again and again', es: 'Ser cruel con alguien en internet, una y otra vez' },
          { icon: '🚲', en: 'Riding a bike fast', es: 'Andar rápido en bici' },
          { icon: '🎂', en: 'Sending a birthday card', es: 'Mandar una tarjeta de cumpleaños' },
        ],
        hint: { en: 'Good try! Look at page {page:pile}.', es: '¡Buen intento! Mira la página {page:pile}.' },
        why: { en: 'Yes! Sharing a photo to laugh at someone is cyberbullying.', es: '¡Sí! Compartir una foto para burlarse de alguien es ciberacoso.' } },
      { kind: 'infer', after: 'choose', look: 'choose',
        q: { en: 'Why did Alex take a screenshot?', es: '¿Por qué Alex tomó una captura de pantalla?' },
        choices: [
          { icon: '😂', en: 'To laugh at it later', es: 'Para reírse después' },
          { ok: true, icon: '🧾', en: 'To show a grown-up what happened', es: 'Para enseñarle a un adulto lo que pasó' },
          { icon: '🖼️', en: 'To make it a wallpaper', es: 'Para ponerla de fondo de pantalla' },
        ],
        hint: { en: 'Good try! Look at page {page:choose}.', es: '¡Buen intento! Mira la página {page:choose}.' },
        why: { en: 'Yes! Proof helps grown-ups stop cyberbullying.', es: '¡Sí! La prueba ayuda a los adultos a detener el ciberacoso.' } },
      { kind: 'feeling', after: 'bench', look: 'bench',
        q: { en: 'How did Kai feel at the end?', es: '¿Qué sintió Kai al final?' },
        choices: [
          { icon: '😡', en: 'Angry', es: 'Enojo' },
          { ok: true, icon: '😊', en: 'Happy and thankful', es: 'Alegría y agradecimiento' },
          { icon: '😨', en: 'Scared', es: 'Miedo' },
        ],
        hint: { en: 'Good try! Look at what Kai said on page {page:bench}.', es: '¡Buen intento! Mira lo que dijo Kai en la página {page:bench}.' },
        why: { en: 'Yes! A kind friend can make a hard day better.', es: '¡Sí! Una amistad amable puede mejorar un día difícil.' } },
    ],
    recap: [
      { kind: 'cause', look: 'pile',
        q: { en: 'Why is adding a laughing face to a mean post a problem?', es: '¿Por qué poner una carita riéndose en una publicación cruel es un problema?' },
        choices: [
          { ok: true, icon: '📣', en: 'It helps the mean post spread and hurt more', es: 'Ayuda a que la publicación cruel se extienda y lastime más' },
          { icon: '🔋', en: 'It uses up the battery', es: 'Gasta la batería' },
          { icon: '🤷', en: 'It’s not a problem', es: 'No es ningún problema' },
        ],
        hint: { en: 'Good try! Think about Kai.', es: '¡Buen intento! Piensa en Kai.' },
        why: { en: 'Yes! Every share and laugh makes it bigger.', es: '¡Sí! Cada vez que alguien comparte o se ríe, se hace más grande.' } },
      { kind: 'theme', look: 'choose',
        q: { en: 'What is the big idea of this story?', es: '¿Cuál es la idea principal de este cuento?' },
        choices: [
          { icon: '📤', en: 'Share funny photos of anyone', es: 'Comparte fotos chistosas de cualquiera' },
          { ok: true, icon: '🛑', en: 'Don’t pass on mean posts. Tell a grown-up and be kind.', es: 'No compartas publicaciones crueles. Dile a un adulto y sé amable.' },
          { icon: '🙈', en: 'Ignore it and never tell', es: 'Ignóralo y nunca lo cuentes' },
        ],
        hint: { en: 'Good try! Think about what Alex chose.', es: '¡Buen intento! Piensa en lo que eligió Alex.' },
        why: { en: 'Yes! Stop it, save it, tell, and be kind.', es: '¡Sí! No lo compartas, guárdalo, cuéntalo y sé amable.' } },
    ],
    learned: {
      en: ['Sharing or laughing at a mean post makes it spread and hurt more.', 'Don’t pass it on.', 'Take a screenshot to save the proof.', 'Tell a grown-up you trust.', 'Be kind to the person who was hurt.'],
      es: ['Compartir o reírse de una publicación cruel hace que se extienda y lastime más.', 'No la compartas.', 'Toma una captura de pantalla para guardar la prueba.', 'Dile a un adulto de confianza.', 'Sé amable con la persona a la que lastimaron.'],
    },
  };

  BOOK_STORIES['cyberbullying-safety--dont-pass-it-on'] = {
    topic: 'cyberbullying-safety',
    title: { en: 'Don’t Pass It On', es: 'No lo compartas' },
    blurb: { en: 'A new story: a photo of the new kid falling in the sandbox fills the class chat with laughing faces. Alex doesn’t share it, saves proof, tells Mom, and sits with Kai.', es: 'Un cuento nuevo: una foto del niño nuevo cayendo en el arenero llena el chat de la clase de caritas riéndose. Alex no la comparte, guarda la prueba, le cuenta a mamá y se sienta con Kai.' },
    scenes: S, cover: 'cover', band: 1, levels: [L1],
  };
})();
