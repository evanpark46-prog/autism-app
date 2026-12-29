/* One painted picture per lesson for the quiz games: the cover art of one of
   its Hero Stories (img/book/<lesson>--<story>/00-cover.webp). */
const LESSON_PICS = {
  'awareness-safety': 'i-spy-at-the-store',
  'bike-safety': 'abc-quick-check',
  'body-boundaries-safety': 'hug-high-five-or-wave',
  'bullying-safety': 'my-headphones',
  'citizenship-safety': 'i-can-be-the-somebody',
  'cyberbullying-safety': 'dont-pass-it-on',
  'dating-safety': 'is-ruby-okay',
  'earthquake-safety': 'be-a-turtle',
  'elopement-safety': 'ask-first',
  'emergency-safety': 'alex-makes-the-call',
  'fire-safety': 'fire-drill',
  'firstaid-safety': 'lean-forward-pinch',
  'home-safety': 'safety-detectives',
  'lost-safety': 'meeting-spot',
  'medical-safety': 'my-checkup',
  'money-safety': 'double-your-money',
  'online-safety': 'free-coins',
  'peer-pressure-safety': 'not-on-the-wall',
  'plan-safety': 'ask-first',
  'privacy-safety': 'ask-before-you-share',
  'rainyweather-safety': 'flood-warning',
  'reporting-safety': 'no-badge',
  'rights-safety': 'i-can-tell-you',
  'safehelper-safety': 'help-for-grandma',
  'secrets-safety': 'just-between-us',
  'seizure-safety': 'help-dont-film',
  'selfadvocacy-safety': 'can-you-help-me',
  'selfregulation-safety': 'blow-out-the-candle',
  'stranger-safety': 'check-first',
  'street-safety': 'eyes-up',
  'water-safety': 'inside-the-buoys',
};
function lessonPicSrc(topicId){ return LESSON_PICS[topicId] ? `img/book/${topicId}--${LESSON_PICS[topicId]}/00-cover.webp` : ''; }
// The picture only sets the scene for the words, so screen readers skip it.
function lessonPicHtml(topicId){
  const src = lessonPicSrc(topicId);
  return src ? `<span class="hg-pic" aria-hidden="true"><img src="${src}" alt="" width="1800" height="1200" decoding="async"></span>` : '';
}
// Shared bits of Sort It Out and Hero Quiz Rush.
const QUIZ_ROUND = 10;   // a short round; Play again deals new ones
function quizDots(results, index, total){
  return `<div class="qz-dots" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<span class="${i < results.length ? (results[i] ? 'is-right' : 'is-seen') : ''} ${i === index ? 'is-now' : ''}"></span>`).join('')}</div>`;
}
// Each step redraws the page, so put the keyboard back where the learner is:
// on Next after an answer (its description reads the feedback), else on the heading.
function quizFocus(root, selector){
  const el = root.querySelector(selector);
  if (!el) return;
  el.focus({ preventScroll: true });
  // on a phone Next (or the new question) can be off screen: bring it in, moving as little as possible
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.getAttribute('data-calm-mode') === 'on';
  el.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
}
