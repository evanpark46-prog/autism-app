/* ==========================================================================
   Safety Superheroes — service worker
   Precaches the app shell (pages, styles, core scripts, icons) so the site
   opens offline once visited. Lesson content (content/<id>.js) and topic
   images are cached at runtime, the first time each topic is actually
   opened -- so a fresh install doesn't force-download all 23 lessons, only
   the ones a learner has visited end up available offline.

   Bump CACHE_NAME (e.g. v1 -> v2) after editing any shell file below so
   returning visitors pick up the change instead of an old cached copy.
   ========================================================================== */

const CACHE_NAME = 'safety-superheroes-shell-v143';

// Recorded read-aloud voice clips (safety-voice site, or audio/narrator/ locally) live in their
// own cache that survives shell updates -- a clip never changes (its file
// name is a hash of the sentence), so there's no reason to download it twice.
const VOICE_CACHE = 'safety-superheroes-voice-v2';

const SHELL_FILES = [
  'index.html',
  'topic.html',
  'review.html',
  'games.html',
  'worksheet.html',
  'teacher.html',
  'parents.html',
  'about.html',
  'privacy.html',
  'analytics.html',
  'badges.html',
  'certificate.html',
  'boss-battle.html',
  'villain.html',
  'storybook.html',
  'say-it.html',
  'hero-route.html',
  'spot-danger.html',
  'help-call.html',
  'sign-match.html',
  'freeze.html',
  'who-helps.html',
  'go-bag.html',
  'words.html',
  'movie.html',
  'songs.html',
  'hero-rush.html',
  'vocab-quiz.html',
  'learn.html',
  'sort-it-out.html',
  '404.html',
  'manifest.json',
  'css/styles.css', 'css/fonts.css', 'fonts/atkinson-hyperlegible-7cd82a.woff2', 'fonts/atkinson-hyperlegible-fd943e.woff2', 'fonts/dancing-script-b73242.woff2', 'fonts/dm-sans-a70727.woff2', 'fonts/fredoka-05536e.woff2', 'fonts/nunito-e45092.woff2',
  'css/storybook.css',
  'js/i18n.js',
  'js/theme.js',
  'js/agebands.js',
  'js/textsize.js',
  'js/headingfont.js',
  'js/speechrate.js',
  'js/analytics.js',
  'js/favorites.js',
  'js/emotioncheckin.js',
  'js/calmmode.js',
  'js/profile.js',
  'js/music.js',
  'js/symbols.js',
  'js/glossary.js',
  'js/heroes.js',
  'js/animal-heroes.js',
  'js/kid-heroes.js',
  'js/hero-transition.js',
  'js/villains.js',
  'js/page-villain.js',
  'js/lesson-map.js',
  'js/choice-images.js',
  'js/page-storybook.js',
  'js/page-say-it.js',
  'js/safety-words.js',
  'js/hero-games-data.js',
  'js/page-hero-games.js',
  'js/voice-audio.js',
  'js/word-builder-data.js',
  'js/page-words.js',
  'js/movie-cast.js',
  'js/movie-sets.js',
  'js/movie-data.js',
  'js/page-movie.js',
  'js/song-tunes.js',
  'js/songs-data.js',
  'js/songs-lessons.js',
  'js/song-core.js',
  'js/song-pics.js',
  'js/song-pics-lessons.js',
  'js/page-songs.js',
  'js/film-data.js',
  'js/film-player.js',
  'js/soundfx.js',
  'js/categories.js',
  'js/topics-index.js',
  'js/story.js',
  'js/speech.js',
  'js/page-home.js',
  'js/practice-path.js',
  'js/say-ladder.js',
  'js/page-topic.js',
  'js/page-review.js',
  'js/page-worksheet.js',
  'js/page-teacher.js', 'js/page-standards.js', 'js/standards-data.js', 'standards.html',
  'js/practice-extras.js',
  'js/page-analytics.js',
  'js/page-badges.js',
  'js/page-certificate.js',
  'js/page-boss-battle.js',
  'js/lesson-pics.js',
  'js/page-hero-rush.js',
  'js/page-vocab-quiz.js',
  'js/page-learn.js',
  'js/page-sort-it-out.js',
  'js/boot.js',
  'js/pwa.js',
  'js/calmspace.js', 'js/tour.js', 'js/learning-plan.js', 'js/classwork.js', 'js/vendor/qrcode.min.js', 'js/share-app.js',
  'js/herobg.js',
  'js/vendor/three.r134.min.js',
  'js/vendor/vanta.clouds2.min.js',
  'js/vendor/gsap.min.js',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/icon-maskable-512.png',
  'img/apple-touch-icon.png',
  'img/og-banner.png',
  'img/vanta/noise.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_FILES.map(file => new Request(new URL(file, self.registration.scope), { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME && key !== VOICE_CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  // Music files stream with Range requests; let the browser handle them
  // directly (caching partial responses would break seeking and waste space).
  const path = new URL(request.url).pathname;
  if (path.includes('/audio/music/') || path.includes('/audio/movie/') || path.includes('/video/')) return;

  // Voice clips: cache-first in the long-lived voice cache. The list of
  // recorded sentences (index.json) grows over time, so check the network
  // first for that.
  if (path.includes('/safety-voice/') || path.includes('/audio/narrator/')){
    if (path.endsWith('index.json')){
      event.respondWith(
        fetch(request).then(response => {
          if (response && response.ok){ const copy = response.clone(); caches.open(VOICE_CACHE).then(c => c.put(request, copy)); }
          return response;
        }).catch(() => caches.match(request))
      );
      return;
    }
    event.respondWith(
      caches.open(VOICE_CACHE).then(cache => cache.match(request).then(hit => hit || fetch(request).then(response => {
        if (response && response.status === 200) cache.put(request, response.clone());
        return response;
      })))
    );
    return;
  }

  // Pages: try the network first so edits show up right away; fall back to
  // the cached shell copy when offline. ignoreSearch matters here -- pages
  // like topic.html?id=X vary by query string but the precached shell entry
  // has no query, so matching without it is what makes an offline visit to
  // a *different* topic still get the right page shell (which then shows
  // its own "couldn't load" message) instead of silently landing on Home.
  if (request.mode === 'navigate'){
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }).then(cached => cached || caches.match('index.html')))
    );
    return;
  }

  // Everything else (css/js/img/content): serve from cache if we have it,
  // otherwise fetch and stash a copy for next time (this is how a visited
  // topic's content/<id>.js and images become available offline).
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok){
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached);
    })
  );
});
