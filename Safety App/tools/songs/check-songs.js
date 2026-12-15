#!/usr/bin/env node
/* Hero Jukebox: check songs before rendering audio.
   - every line's syllables fit the tune's notes (EN + ES, normal + slow)
   - every verse has a picture list as long as the tune, and every picture
     name exists and draws without an error
   - titles, hooks and tiles exist in both languages; hl indexes are in range

   - the singing voice can pronounce every line (skip with --no-sing)

   usage: node tools/songs/check-songs.js [id ...]   (no ids = all songs)    */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'merge-lessons.js')], { stdio: 'inherit' });

const ctx = vm.createContext({ console, Math, JSON, Date });
ctx.window = ctx; ctx.globalThis = ctx;
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
['js/song-tunes.js', 'js/songs-data.js', 'js/songs-lessons.js', 'js/song-core.js'].forEach(load);
let picsOk = true;
try {
  ['js/movie-cast.js', 'js/animal-heroes.js', 'js/kid-heroes.js', 'js/song-pics.js', 'js/song-pics-lessons.js'].forEach(f => {
    if (fs.existsSync(path.join(ROOT, f))) load(f);
  });
} catch (err) {
  picsOk = false;
  console.log(`! could not load the picture files: ${err.message}`);
}
vm.runInContext('this.__ = { SONG_TUNES, SONGS, songTimeline, PICS: typeof SONG_PICS !== "undefined" ? SONG_PICS : {} };', ctx);
const { SONG_TUNES, SONGS, songTimeline, PICS } = ctx.__;

const want = process.argv.slice(2).filter(a => !a.startsWith('--'));
const songs = want.length ? SONGS.filter(s => want.includes(s.id)) : SONGS;
if (want.length && songs.length !== want.length) {
  console.log('! not found:', want.filter(id => !SONGS.some(s => s.id === id)).join(', '));
  process.exitCode = 1;
}

let problems = 0;
const bad = (song, msg) => { problems += 1; console.log(`✗ ${song.id}: ${msg}`); };
songs.forEach(song => {
  const tune = SONG_TUNES[song.tune];
  if (!tune) return bad(song, `unknown tune "${song.tune}"`);
  ['en', 'es'].forEach(lang => {
    if (!song.title || !song.title[lang]) bad(song, `missing title.${lang}`);
    if (!song.hook || !song.hook[lang]) bad(song, `missing hook.${lang}`);
    [false, true].forEach(slow => {
      try { songTimeline(song, lang, { slow }); } catch (err) { if (!slow) bad(song, err.message); }
    });
  });
  if (song.tiles) ['en', 'es'].forEach(lang => { if (!song.tiles[lang]) bad(song, `missing tiles.${lang}`); });
  Object.keys(song.hl || {}).forEach(li => { if (+li >= tune.lines.length) bad(song, `hl line ${li} is past the end of the tune`); });
  song.verses.forEach((verse, vi) => {
    const lists = [verse.pics].concat(Object.values(verse.picsByLang || {}));
    lists.forEach(list => {
      if (!Array.isArray(list) || list.length !== tune.lines.length) bad(song, `verse ${vi + 1}: pics needs ${tune.lines.length} entries`);
      (list || []).forEach(name => {
        if (name == null || !picsOk) return;
        if (!PICS[name]) return bad(song, `verse ${vi + 1}: no picture called "${name}"`);
        try {
          const out = PICS[name]({ id: song.id, lang: 'en' });
          if (typeof out !== 'string' || out.length < 40) bad(song, `picture "${name}" returned nothing`);
        } catch (err) { bad(song, `picture "${name}" throws: ${err.message}`); }
      });
    });
    if (verse.pics && verse.pics[0] == null && vi === 0) bad(song, 'verse 1 must start with a picture');
  });
  if (!problems) console.log(`✓ ${song.id}${song.ready === false ? ' (no audio yet)' : ''}`);
});
// Can the singing voice pronounce every line? (same step the audio render
// runs first; English words come from tools/songs/en_lexicon.py)
if (!process.argv.includes('--no-sing') && songs.length) {
  try {
    require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'build-songs.js'), '--check', ...songs.map(s => s.id)], { stdio: 'inherit' });
  } catch (err) { problems += 1; console.log('✗ the singer can\'t pronounce something above: fix the words, or add the word to OVERRIDES in tools/songs/en_lexicon.py'); }
}
console.log(problems ? `${problems} problem(s)` : `all ${songs.length} song(s) OK`);
if (problems) process.exitCode = 1;
