// Teksten in site.ts mogen accentwoorden bevatten tussen *sterretjes*:
// 'Een gezonde huid is een *mooie huid*'. Die worden cursieve Fraunces.

export type Part = { text: string; accent: boolean };

/** Splitst een tekst in stukken met en zonder accent. */
export function parts(text: string): Part[] {
  return text
    .split('*')
    .map((t, i) => ({ text: t, accent: i % 2 === 1 }))
    .filter((p) => p.text !== '');
}

/**
 * Dezelfde tekst per woord, zodat elk woord apart kan animeren. Een woord kan
 * uit meerdere stukken bestaan, bijv. 'handen*,' = cursief 'handen' + gewone ','.
 */
export function words(text: string): Part[][] {
  const result: Part[][] = [];
  let accent = false;
  for (const raw of text.split(' ').filter(Boolean)) {
    const word: Part[] = [];
    raw.split('*').forEach((piece, i) => {
      if (i > 0) accent = !accent;
      if (piece) word.push({ text: piece, accent });
    });
    if (word.length) result.push(word);
  }
  return result;
}

/** De tekst zonder markering, voor meta-tags en alt-teksten. */
export function plain(text: string): string {
  return text.replaceAll('*', '');
}
