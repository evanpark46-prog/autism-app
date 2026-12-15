"""English pronunciations for the CHiAKi singing voice (tools/songs/sing_ds.py).

The voicebank wants ARPAbet phonemes, one group per SUNG syllable (the
song's own | splits). Instead of a hand-written list per song, each word is
turned into sounds by eSpeak (already installed with Kokoro: phonemizer +
espeakng_loader), mapped from IPA to ARPAbet, then split across the word's
sung syllables (one vowel each).

Hand entries in OVERRIDES win; add one there when eSpeak's version doesn't
fit how the word is sung.

CLI check (no audio): python tools/songs/en_lexicon.py <timeline.json> [lang-speed]
  or:               python tools/songs/en_lexicon.py --words "some|one new says"
"""
import json, os, re, sys

PKGS = os.environ.get('KOKORO_PKGS') or os.path.join(os.path.expanduser('~'), '.cache', 'kokoro', 'pkgs')
if PKGS not in sys.path: sys.path.insert(0, PKGS)

VOWELS = {'aa', 'ae', 'ah', 'ao', 'aw', 'ax', 'ay', 'eh', 'er', 'ey', 'ih', 'iy', 'ow', 'oy', 'uh', 'uw'}

# One entry per sung syllable (lower case, apostrophes kept). These were
# tuned by ear for the first song; anything else comes from eSpeak.
OVERRIDES = {
    'some': 's ah m', 'one': 'w ah n', 'new': 'n uw', 'says': 's eh z', 'want': 'w aa n t', 'a': 'ax',
    'treat': 't r iy t', 'no': 'n ow', 'thank': 'th ae ng k', 'you': 'y uw', 'i': 'ay', "won't": 'w ow n t',
    'go': 'g ow', 'run': 'r ah n', 'and': 'ae n d', 'tell': 't eh l', 'my': 'm ay', 'grown': 'g r ow n',
    'up': 'ah p', 'see': 's iy', 'pup': 'p ah p', 'ride': 'r ay d', 'when': 'w eh n', "don't": 'd ow n t',
    'know': 'n ow', 'who': 'hh uw', 'is': 'ih z', 'say': 's ey', 'then': 'dh eh n', 'am': 'ae m',
    'safe': 's ey f', 'su': 's uw', 'per': 'p er', 'the': 'dh ax', 'to': 't uw', 'fire': 'f ay r',
    'grr': 'g r er', 'shh': 'sh uh', 'hmm': 'hh ah m', 'mmm': 'm ah m', 'uh': 'ah', 'oh': 'ow', 'ok': 'ow', 'kay': 'k ey',
}

# IPA (eSpeak en-us) -> ARPAbet, longest match first.
IPA = [
    ('aɪɚ', 'ay r'), ('aʊɚ', 'aw r'), ('ɑːɹ', 'aa r'), ('ɔːɹ', 'ao r'), ('oːɹ', 'ao r'), ('ɛəɹ', 'eh r'),
    ('ɛɹ', 'eh r'), ('ɪɹ', 'ih r'), ('ʊɹ', 'uh r'), ('iɹ', 'iy r'), ('ɪə', 'ih r'),
    ('aɪ', 'ay'), ('aʊ', 'aw'), ('eɪ', 'ey'), ('oʊ', 'ow'), ('ɔɪ', 'oy'), ('tʃ', 'ch'), ('dʒ', 'jh'),
    ('n̩', 'ax n'), ('l̩', 'ax l'), ('m̩', 'ax m'),
    ('ɑː', 'aa'), ('ɔː', 'ao'), ('ɜː', 'er'), ('iː', 'iy'), ('uː', 'uw'), ('oː', 'ow'),
    ('ɑ', 'aa'), ('æ', 'ae'), ('ʌ', 'ah'), ('ə', 'ax'), ('ɐ', 'ah'), ('ɔ', 'ao'), ('ɛ', 'eh'), ('ɜ', 'er'),
    ('ɝ', 'er'), ('ɚ', 'er'), ('ɪ', 'ih'), ('ᵻ', 'ih'), ('i', 'iy'), ('ʊ', 'uh'), ('u', 'uw'), ('o', 'ow'),
    ('e', 'eh'), ('a', 'ae'),
    ('θ', 'th'), ('ð', 'dh'), ('ʃ', 'sh'), ('ʒ', 'zh'), ('ŋ', 'ng'), ('ɹ', 'r'), ('r', 'r'), ('ɾ', 'd'),
    ('ʔ', 't'), ('ɡ', 'g'), ('g', 'g'), ('j', 'y'), ('h', 'hh'), ('x', 'k'),
    ('p', 'p'), ('b', 'b'), ('t', 't'), ('d', 'd'), ('k', 'k'), ('f', 'f'), ('v', 'v'), ('s', 's'),
    ('z', 'z'), ('m', 'm'), ('n', 'n'), ('l', 'l'), ('w', 'w'),
]
SKIP = set('ːˑˈˌ.‿ ̃-')


def norm(text):
    t = text.lower().replace('’', "'").replace('-', '')
    return ''.join(ch for ch in t if ch.isalpha() or ch == "'").strip("'")


def ipa_to_arpa(ipa):
    out, i = [], 0
    while i < len(ipa):
        if ipa[i] in SKIP:
            i += 1
            continue
        for k, v in IPA:
            if ipa.startswith(k, i):
                out.extend(v.split())
                i += len(k)
                break
        else:
            i += 1          # unknown mark: skip it
    return out


_backend = None
def phonemize(words):
    """IPA for each word (cached per process)."""
    global _backend
    if _backend is None:
        import espeakng_loader
        from phonemizer.backend.espeak.wrapper import EspeakWrapper
        EspeakWrapper.set_library(espeakng_loader.get_library_path())
        if hasattr(EspeakWrapper, 'set_data_path'):
            EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
        from phonemizer.backend import EspeakBackend
        _backend = EspeakBackend('en-us', with_stress=False)
    return _backend.phonemize(list(words), strip=True)


def fit_vowels(ph, n):
    """Make the phoneme list have exactly n vowels, or return None."""
    ph = list(ph)
    v = lambda: sum(p in VOWELS for p in ph)
    # r-colored endings after a diphthong count as one sung syllable: f ay er -> f ay r
    i = 1
    while v() > n and i < len(ph):
        if ph[i] == 'er' and ph[i - 1] in VOWELS:
            ph[i] = 'r'
        i += 1
    # drop schwas, from the end, until it fits
    for j in range(len(ph) - 1, -1, -1):
        if v() <= n: break
        if ph[j] == 'ax' and v() > 1: del ph[j]
    # still too many: a sung "er" can shrink to a plain r ("slip-pery" -> slip-pry)
    for j in range(len(ph) - 1, -1, -1):
        if v() <= n: break
        if ph[j] == 'er' and v() > 1: ph[j] = 'r'
    # still too many: drop a short vowel from the middle of the word ("fam-i-ly" -> fam-ly)
    while v() > n:
        vi = [j for j, p in enumerate(ph) if p in VOWELS]
        mid = [j for j in vi[1:-1] if ph[j] in ('ih', 'ah', 'uh', 'eh')]
        if not mid: break
        del ph[mid[-1]]
    # the same consonant twice in a row is said once
    ph = [p for j, p in enumerate(ph) if j == 0 or p != ph[j - 1] or p in VOWELS]
    return ph if v() == n else None


ONSET2 = {(a, b) for a in ('p', 'b', 't', 'd', 'k', 'g', 'f', 'th', 'sh') for b in ('r', 'l', 'w', 'y')} \
    | {('s', b) for b in ('p', 't', 'k', 'm', 'n', 'l', 'w')}
def is_onset(cl):
    if len(cl) == 0: return True
    if len(cl) == 1: return cl[0] != 'ng'
    if len(cl) == 2: return tuple(cl) in ONSET2
    if len(cl) == 3: return cl[0] == 's' and tuple(cl[1:]) in ONSET2 and cl[1] in ('p', 't', 'k')
    return False


def split_syllables(ph, n):
    """Split one word's phonemes into n groups with one vowel each."""
    vi = [i for i, p in enumerate(ph) if p in VOWELS]
    if len(vi) != n: return None
    groups, start = [], 0
    for k in range(n):
        if k == n - 1:
            groups.append(ph[start:])
            break
        cl = ph[vi[k] + 1:vi[k + 1]]          # consonants between this vowel and the next
        # the longest end of the cluster that can start a syllable goes forward
        coda = len(cl)
        for j in range(len(cl)):
            if is_onset(cl[j:]):
                coda = j
                break
        if cl[:1] == ['ng']: coda = max(coda, 1)
        cut = vi[k] + 1 + coda
        groups.append(ph[start:cut])
        start = cut
    return groups


def words_of(syls):
    """Group timeline syllables into words: [[syllable index, ...], ...]."""
    words, cur = [], []
    for i, s in enumerate(syls):
        cur.append(i)
        if s.get('wordEnd', True):
            words.append(cur)
            cur = []
    if cur: words.append(cur)
    return words


def lexicon_for(syls):
    """Phonemes (list) for every syllable index, plus a list of problems."""
    out, problems, todo = {}, [], []
    for w in words_of(syls):
        keys = [norm(syls[i]['text']) for i in w]
        if all(k in OVERRIDES for k in keys):
            for i, k in zip(w, keys): out[i] = OVERRIDES[k].split()
        else:
            todo.append((w, keys))
    if not todo: return out, problems
    # one eSpeak call for every word and every lone syllable we might need
    asks = sorted({''.join(k) for _, k in todo} | {k for _, ks in todo for k in ks})
    ipa = dict(zip(asks, phonemize(asks)))
    for w, keys in todo:
        n = len(w)
        whole = fit_vowels(ipa_to_arpa(ipa.get(''.join(keys), '')), n)
        groups = split_syllables(whole, n) if whole else None
        if not groups:
            # fall back to each syllable on its own
            groups = []
            for k in keys:
                g = OVERRIDES[k].split() if k in OVERRIDES else fit_vowels(ipa_to_arpa(ipa.get(k, '')), 1)
                groups.append(g)
            if any(g is None for g in groups):
                problems.append(f'"{"|".join(syls[i]["text"] for i in w)}" (eSpeak: {ipa.get("".join(keys), "?")})')
                continue
        for i, k, g in zip(w, keys, groups):
            out[i] = OVERRIDES[k].split() if k in OVERRIDES and n > 1 else g
    return out, problems


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    if sys.argv[1] == '--words':
        syls = []
        for word in sys.argv[2].split():
            parts = word.split('|')
            for j, p in enumerate(parts): syls.append({'text': p, 'wordEnd': j == len(parts) - 1})
    else:
        tl = json.load(open(sys.argv[1], encoding='utf8'))
        key = (sys.argv[2] if len(sys.argv) > 2 else 'en-normal').split('-')
        syls = tl['langs'][key[0]][key[1]]['syl']
    lex, problems = lexicon_for(syls)
    for i, s in enumerate(syls):
        if i in lex: print(f'{s["text"]:>12} -> {" ".join(lex[i])}')
    if problems:
        print('PROBLEMS:', *problems, sep='\n  ')
        sys.exit(1)
