/**
 * Professional kashida (tatweel ـ) insertion for Arabic display typography.
 *
 * Follows the classical calligraphic priorities, simplified for the web:
 *  1. After the "seen" family (س ش ص ض) — the most natural elongation.
 *  2. Before a final round/open letter (ه ة د ذ ر ز و ى ي ن ل).
 *  3. Before the last letter of the word.
 * Never breaks a lam-alef ligature, never touches non-joining letters,
 * skips short words, and only elongates where both sides actually join.
 */
const TATWEEL = "ـ";
const ARABIC = /[ء-ي]/;
// Letters that connect to the following letter (dual-joining).
const DUAL_JOINING = new Set("بتثجحخسشصضطظعغفقكلمنهيئـ".split(""));
const SEEN_FAMILY = new Set("سشصض".split(""));
const ROUND_FINALS = new Set("هةدذرزوىينل".split(""));
const ALEF_FORMS = new Set("اأإآ".split(""));
const HARAKAT = /[ً-ٰٟ]/;

function candidates(word: string): { index: number; score: number }[] {
  const letters: { ch: string; i: number }[] = [];
  for (let i = 0; i < word.length; i++) {
    if (!HARAKAT.test(word[i])) letters.push({ ch: word[i], i });
  }
  const out: { index: number; score: number }[] = [];
  for (let k = 0; k < letters.length - 1; k++) {
    const cur = letters[k].ch;
    const next = letters[k + 1].ch;
    if (!DUAL_JOINING.has(cur) || !ARABIC.test(next)) continue;
    if (cur === "ل" && ALEF_FORMS.has(next)) continue; // keep لا ligature
    if (next === TATWEEL || cur === TATWEEL) continue;
    // Insert after the letter AND any diacritics attached to it.
    let insertAt = letters[k].i + 1;
    while (insertAt < word.length && HARAKAT.test(word[insertAt])) insertAt++;
    let score = 1;
    if (SEEN_FAMILY.has(cur)) score = 4;
    else if (k === letters.length - 2 && ROUND_FINALS.has(next)) score = 3;
    else if (k === letters.length - 2) score = 2;
    if (k === 0) score -= 0.5; // elongating right after the first letter looks weak
    out.push({ index: insertAt, score });
  }
  return out;
}

export interface KashidaOptions {
  /** Tatweel characters per elongation (1 = subtle, 2–3 = display). */
  length?: number;
  /** How many words in the phrase get elongated; the longest words win. */
  words?: number;
  /** Minimum letters for a word to be eligible. */
  minLetters?: number;
}

export function kashida(text: string, opts: KashidaOptions = {}): string {
  const { length = 1, words = 1, minLetters = 4 } = opts;
  const tokens = text.split(/(\s+)/);
  const ranked = tokens
    .map((t, i) => ({ t, i, n: t.replace(HARAKAT, "").length }))
    .filter(({ t, n }) => ARABIC.test(t) && n >= minLetters && !t.includes(TATWEEL))
    .sort((a, b) => b.n - a.n)
    .slice(0, words);

  for (const { t, i } of ranked) {
    const c = candidates(t);
    if (!c.length) continue;
    // Highest score; ties go to the later position (closer to the word end).
    const best = c.reduce((a, b) => (b.score >= a.score ? b : a));
    tokens[i] = t.slice(0, best.index) + TATWEEL.repeat(length) + t.slice(best.index);
  }
  return tokens.join("");
}
