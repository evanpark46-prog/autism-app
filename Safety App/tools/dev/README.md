# Dev helpers

Test and authoring scripts used while building the app. They live here (not in a
temporary folder) so they survive between work sessions. All of them find the app
folder on their own; screenshots go to `tools/dev/out/` (ignored by git).

Browser tests use Playwright from the app's `node_modules` (`npm i playwright` in
`Safety App/` if it is missing, then `npx playwright install chromium`). Each test
starts its own small web server, so nothing else needs to be running.

| Script | What it checks | Run |
| --- | --- | --- |
| `saytest.js` | Say It flashcards walkthrough (EN desktop + ES phone), screenshots | `node tools/dev/saytest.js` |
| `ladder-test.js` | Say It ladder logic in Node (help steps, fading, spaced review) | `node tools/dev/ladder-test.js` |
| `stuck-test.js` | Say It "stuck → new situation" logic in Node | `node tools/dev/stuck-test.js` |
| `say-cards-validate.js` | Validates a Say It card file before merging | `node tools/dev/say-cards-validate.js cards.json` |
| `say-cards-merge.js` | Merges validated card files into `js/data.js` | `node tools/dev/say-cards-merge.js js/data.js cards.json …` |
| `songs/smoke.js`, `songs/test.js`, `songs/pics.js` | Hero Jukebox page checks | `node tools/dev/songs/smoke.js` |
| `kid-preview/shot.js` | Screenshot of the kid superheroes (`grid`, `big`, `fly`, or lesson ids) | `node tools/dev/kid-preview/shot.js grid` |

`say-cards-EXAMPLE.json` is the reference card file (Stranger Safety) that shows the
card shape: `{ front, back, act, say: true, alts?, slots? }`.

After any change to lesson text: `node tools/build-content.js`, then
`node tools/build-voice-list.js` and the voice recorder
(`PYTHONPATH=~/.cache/kokoro/pkgs python tools/voice/generate.py --model-dir ~/.cache/kokoro/model`;
it is resumable and only records missing clips).
