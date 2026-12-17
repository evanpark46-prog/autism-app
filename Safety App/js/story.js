/* ==========================================================================
   Safety Library — story illustrations
   Original kid-friendly illustrations generated for this project. Each key
   below maps to an optimized WebP file in img/generated/.

   TO ADD A NEW ILLUSTRATION:
   Add an image to img/generated/, add a key here pointing to it, then reference
   that key from a step's "illustration" field in js/data.js.
   ========================================================================== */

const ILLUSTRATIONS = {
  'park-approach': { file: 'img/generated/park-approach.webp', alt: 'A child keeps a safe distance from an unfamiliar adult in a park.' },
  'park-safe': { file: 'img/generated/park-safe.webp', alt: 'A child asks a uniformed park helper for help.' },
  'street-corner': { file: 'img/generated/street-corner.webp', alt: 'A child waits safely at the corner before crossing the street.' },
  'street-crossing': { file: 'img/generated/street-crossing.webp', alt: 'A child crosses calmly at a marked crosswalk with the walk signal.' },
  'store-lost': { file: 'img/generated/store-lost.webp', alt: 'A child stays calm after becoming separated in a grocery store.' },
  'store-helper': { file: 'img/generated/store-helper.webp', alt: 'A child asks a grocery store cashier for help.' },

  /* Topic-specific original illustrations. */
  'emergency-call': { file: 'img/generated/emergency-safety.webp', alt: 'A child alerts a grown-up after hearing a smoke alarm.' },
  'emergency-help': { file: 'img/generated/emergency-safety.webp', alt: 'A grown-up safely turns off a smoking pan after a child speaks up.' },
  'fire-alert': { file: 'img/generated/fire-safety.webp', alt: 'A class calmly follows its teacher during a fire drill.' },
  'fire-safe': { file: 'img/generated/fire-safety.webp', alt: 'A class gathers at its outdoor meeting spot during a fire drill.' },
  'earthquake-shake': { file: 'img/generated/earthquake-safety.webp', alt: 'Children drop, cover, and hold on under sturdy classroom desks.' },
  'earthquake-safe': { file: 'img/generated/earthquake-safety.webp', alt: 'A child protects their head and neck under a desk during an earthquake drill.' },
  'storm-outside': { file: 'img/generated/rainyweather-safety.webp', alt: 'A child stays safely indoors during a thunderstorm.' },
  'storm-safe': { file: 'img/generated/rainyweather-safety.webp', alt: 'A child dries off and watches a storm safely from indoors.' },
  'advocacy-uncomfortable': { file: 'img/generated/selfadvocacy-safety.webp', alt: 'A child uses headphones and asks a teacher for a sensory break.' },
  'advocacy-help': { file: 'img/generated/selfadvocacy-safety.webp', alt: 'A teacher listens as a child calmly asks for a break.' },

  'boundaries-uncomfortable': { file: 'img/generated/body-boundaries-safety.webp', alt: 'A child confidently offers a high-five instead of a hug.' },
  'boundaries-safe': { file: 'img/generated/body-boundaries-safety.webp', alt: 'An adult warmly respects a child’s choice and returns a high-five.' },
  'secret-worried': { file: 'img/generated/secrets-safety.webp', alt: 'Children share a happy birthday surprise with a parent.' },
  'secret-safe': { file: 'img/generated/secrets-safety.webp', alt: 'A family enjoys a temporary birthday surprise together.' },
  'report-unsure': { file: 'img/generated/reporting-safety.webp', alt: 'Two children calmly talk beside the playground swings.' },
  'report-help': { file: 'img/generated/reporting-safety.webp', alt: 'A classmate makes room so another child can take a turn on the swing.' },
  'awareness-scan': { file: 'img/generated/awareness-safety.webp', alt: 'A child puts away a toy and pays attention in a parking lot.' },
  'awareness-safe': { file: 'img/generated/awareness-safety.webp', alt: 'A child looks both ways and holds a grown-up’s hand in a parking lot.' },
  'plan-before': { file: 'img/generated/plan-safety.webp', alt: 'A child checks with a parent before visiting a friend.' },
  'plan-safe': { file: 'img/generated/plan-safety.webp', alt: 'A family shares contact details before a child visits a friend.' },
  'privacy-uncomfortable': { file: 'img/generated/privacy-safety.webp', alt: 'A child knocks and waits outside a closed bedroom door.' },
  'privacy-safe': { file: 'img/generated/privacy-safety.webp', alt: 'Siblings smile after one knocks and waits before entering.' },
  'bully-uncomfortable': { file: 'img/generated/bullying-safety.webp', alt: 'A child calmly tells a trusted teacher about a playground problem.' },
  'bully-help': { file: 'img/generated/bullying-safety.webp', alt: 'A teacher listens closely and supports a child who reports bullying.' },
  'online-screen': { file: 'img/generated/online-safety.webp', alt: 'A child shows an unfamiliar online request to a parent.' },
  'online-safe': { file: 'img/generated/online-safety.webp', alt: 'A parent helps a child choose a safe response to an online request.' },
  'cyberbully-uncomfortable': { file: 'img/generated/cyberbullying-safety.webp', alt: 'A child shows an upsetting online message to an older sibling.' },
  'cyberbully-help': { file: 'img/generated/cyberbullying-safety.webp', alt: 'An older sibling helps a child block and report an unkind message.' },
  'citizenship-bystander': { file: 'img/generated/citizenship-safety.webp', alt: 'A child checks on a classmate who fell at the playground.' },
  'citizenship-help': { file: 'img/generated/citizenship-safety.webp', alt: 'A child calls a nearby playground supervisor to help a classmate.' },
  'rights-voice': { file: 'img/generated/rights-safety.webp', alt: 'A child raises a hand and waits for a turn to speak in a class circle.' },
  'rights-safe': { file: 'img/generated/rights-safety.webp', alt: 'A teacher makes sure every child gets a turn to share.' },
  'water-play': { file: 'img/generated/water-safety.webp', alt: 'A child waits on the pool deck for a grown-up to supervise.' },
  'water-safe': { file: 'img/generated/water-safety.webp', alt: 'A child fastens a life jacket while a grown-up supervises the pool.' },
  'home-alone': { file: 'img/generated/home-safety.webp', alt: 'Two siblings keep the front door closed when an unfamiliar visitor arrives.' },
  'home-safe': { file: 'img/generated/home-safety.webp', alt: 'Two siblings call a parent instead of opening the door.' },
  'bike-ride': { file: 'img/generated/bike-safety.webp', alt: 'A child fastens a bicycle helmet before riding.' },
  'bike-safe': { file: 'img/generated/bike-safety.webp', alt: 'A grown-up checks that a child’s bicycle helmet fits snugly.' },
  'peer-pressure-moment': { file: 'img/generated/peer-pressure-safety.webp', alt: 'A child calmly declines an unsafe playground suggestion.' },
  'peer-pressure-safe': { file: 'img/generated/peer-pressure-safety.webp', alt: 'A child and a supportive friend choose the safe play area.' },

  /* These four newer topics reuse an existing topic's art file as a
     placeholder (no dedicated illustration generated yet). */
  'firstaid-alert': { file: 'img/generated/emergency-safety.webp', alt: 'A child gets a grown-up’s help right away during a first-aid emergency.' },
  'firstaid-safe': { file: 'img/generated/emergency-safety.webp', alt: 'A grown-up takes care of a first-aid emergency after a child speaks up fast.' },
  'seizure-alert': { file: 'img/generated/seizure-safety.webp', alt: 'A classmate rests on their side on the rug with a jacket under their head. The teacher kneels nearby and watches the time. Alex stays calm.' },
  'seizure-safe': { file: 'img/generated/seizure-safety.webp', alt: 'The teacher stays with a classmate who is lying on their side, with a soft jacket under their head and space all around.' },
  'money-alert': { file: 'img/generated/peer-pressure-safety.webp', alt: 'A child gets an unexpected call or message asking for money.' },
  'money-safe': { file: 'img/generated/peer-pressure-safety.webp', alt: 'A child checks with a grown-up before responding to a money request.' },
  'dating-alert': { file: 'img/generated/body-boundaries-safety.webp', alt: 'A teen thinks through a boundary in a friendship or relationship.' },
  'dating-safe': { file: 'img/generated/body-boundaries-safety.webp', alt: 'A teen and a respectful friend check in with each other.' },
};

// Optional "wrong choice" variant per illustration key, shown when a
// decision/sequence step's answer was incorrect. Falls back to the normal
// scene image for any key without a distinct variant (the vast majority,
// until art is generated for them).
const ILLUSTRATION_WRONG_VARIANTS = {};

/* Per-scene / per-answer pictures (img/choices/, registered in
   js/choice-images.js by tools/build-choice-images.js). which = 'scene' or
   a 0-based choice index. Returns '' when that picture hasn't been made yet,
   so callers fall back to the existing artwork. */
function choiceImageSrc(topicId, levelIndex, stepIndex, which){
  if (typeof CHOICE_IMAGES === 'undefined' || levelIndex == null || stepIndex == null) return '';
  const tail = which === 'scene' ? 'scene' : `C${Number(which) + 1}`;
  return CHOICE_IMAGES[`${topicId}/L${levelIndex + 1}-S${String(stepIndex + 1).padStart(2, '0')}-${tail}`] || '';
}
function choiceImageHtml(src, alt){
  return `<img src="${src}" alt="${escapeHtml(alt || '')}" loading="eager">`;
}

// Story pictures are switched off: the old scene art didn't match the stories,
// and lessons now teach with Hero Movies (movie.html). The text stories also
// live in Hero Stories (storybook.html).
const STORY_PICTURES = false;

function getIllustration(key, wrong){
  if (!STORY_PICTURES) return '';
  const pic = ILLUSTRATIONS[key];
  if (!pic) return '';
  const file = (wrong && ILLUSTRATION_WRONG_VARIANTS[key]) || pic.file;
  return `<img src="${file}" alt="${pic.alt}" loading="lazy">`;
}

/* Dialogue scenes use their own panel for every conversation instead of
   reusing the topic card artwork. Four topics also have a second generated
   panel that shows the immediate, kid-friendly consequence of a wrong answer. */
const DIALOGUE_SCENE_COUNTS = {
  'stranger-safety': 10,
  'street-safety': 6,
  'lost-safety': 6,
  'emergency-safety': 6,
  'fire-safety': 6,
  'earthquake-safety': 6,
  'rainyweather-safety': 6,
  'selfadvocacy-safety': 6,
  'body-boundaries-safety': 6,
  'secrets-safety': 6,
  'reporting-safety': 6,
  'awareness-safety': 6,
  'plan-safety': 6,
  'privacy-safety': 6,
  'bullying-safety': 6,
  'online-safety': 6,
  'cyberbullying-safety': 6,
  'citizenship-safety': 6,
  'rights-safety': 6,
  'water-safety': 6,
  'home-safety': 6,
  'bike-safety': 6,
  'peer-pressure-safety': 6,
};

// Per-scene, not per-topic: several topics only have consequence art for
// SOME of their scenes (the ones where the wrong choice is an actual
// depictable action, rather than a comprehension/belief question with
// nothing physical to show). Falls back to the plain scene image for any
// scene number not listed here.
const DIALOGUE_CONSEQUENCE_SCENES = {
  'street-safety': new Set([1, 2, 3, 4, 5, 6]),
  'lost-safety': new Set([1, 2, 3, 4, 5, 6]),
  'emergency-safety': new Set([1, 2, 3, 4, 5, 6]),
  'fire-safety': new Set([1, 2, 3, 4, 5, 6]),
  'stranger-safety': new Set([1, 4, 6, 7, 9]),
  'earthquake-safety': new Set([1, 3, 4]),
  'rainyweather-safety': new Set([1, 3]),
  'home-safety': new Set([2, 5]),
  'bike-safety': new Set([1, 3, 5]),
  'body-boundaries-safety': new Set([5]),
  'secrets-safety': new Set([2, 5]),
  'water-safety': new Set([1, 3, 5]),
  'awareness-safety': new Set([3]),
  'privacy-safety': new Set([3]),
  'online-safety': new Set([3, 5]),
};

function dialogueArtworkFile(topicId, sceneNumber, consequence){
  if (!STORY_PICTURES) return '';
  const count = DIALOGUE_SCENE_COUNTS[topicId];
  if (!count || sceneNumber < 1 || sceneNumber > count) return '';
  const hasConsequenceArt = DIALOGUE_CONSEQUENCE_SCENES[topicId] && DIALOGUE_CONSEQUENCE_SCENES[topicId].has(sceneNumber);
  const kind = consequence && hasConsequenceArt ? 'consequence' : 'dialogue';
  return `img/generated/dialogue/${topicId}/${kind}-${String(sceneNumber).padStart(2, '0')}.jpg`;
}

function getDialogueIllustration(topicId, sceneNumber, alt){
  const file = dialogueArtworkFile(topicId, sceneNumber, false);
  if (!file) return '';
  const consequenceFile = dialogueArtworkFile(topicId, sceneNumber, true);
  return `<img src="${file}" data-dialogue-image data-dialogue-base-src="${file}" data-dialogue-consequence-src="${consequenceFile}" alt="${escapeHtml(alt || '')}" loading="eager">`;
}

/* Tappable exploration hotspots for Level 1 scenes — a low-stakes, optional
   bonus layer on top of the core lesson. Each hotspot points at something
   visible in that scene's artwork and reveals a short reinforcing phrase
   (spoken aloud) when tapped. x/y are percentages within the rendered
   image. Pilot: stranger-safety's three Level 1 scenes only. */
const DIALOGUE_HOTSPOTS = {
  'stranger-safety': {
    1: [
      {
        x: 74, y: 46,
        en: { label: 'How she feels', text: 'I’m not sure about this. It’s okay to feel unsure.' },
        es: { label: 'Cómo se siente', text: 'No estoy segura de esto. Está bien sentirse insegura.' },
      },
      {
        x: 24, y: 40,
        en: { label: 'Stranger', text: 'Someone you don’t know is called a stranger.' },
        es: { label: 'Desconocido', text: 'Alguien que no conoces se llama un desconocido.' },
      },
    ],
    2: [
      {
        x: 27, y: 58,
        en: { label: 'Telling a helper', text: 'It’s always okay to tell a helper what happened.' },
        es: { label: 'Contarle a un ayudante', text: 'Siempre está bien contarle a un ayudante lo que pasó.' },
      },
      {
        x: 70, y: 40,
        en: { label: 'Lifeguard', text: 'A lifeguard is a helper you can trust.' },
        es: { label: 'Salvavidas', text: 'Un salvavidas es un ayudante en quien puedes confiar.' },
      },
    ],
    3: [
      {
        x: 28, y: 36,
        en: { label: 'Staying near a helper', text: 'Staying near a helper keeps you safe.' },
        es: { label: 'Quedarte cerca de un ayudante', text: 'Quedarte cerca de un ayudante te mantiene segura.' },
      },
      {
        x: 72, y: 54,
        en: { label: 'Feeling safe', text: 'It’s okay to feel better once you’re safe.' },
        es: { label: 'Sentirse segura', text: 'Está bien sentirse mejor una vez que estás segura.' },
      },
    ],
  },
};

function getDialogueHotspots(topicId, sceneNumber, lang){
  const topicSpots = DIALOGUE_HOTSPOTS[topicId];
  const spots = topicSpots && topicSpots[sceneNumber];
  if (!spots) return [];
  return spots.map(spot => ({
    x: spot.x, y: spot.y,
    label: (spot[lang] || spot.en).label,
    text: (spot[lang] || spot.en).text,
  }));
}
