// Fits a salon name of any length to the full width of the poster, on the server, by moving the
// typeface's own width axis (50 to 150) instead of stretching letters.

// Letter widths of Anybody ExtraBold in hundredths of an em, "narrow/wide" end of its axis, measured in the browser.
const WIDTHS: Record<string, string> = {
  "34/94": "0", "30/91": "1", "34/97": "2", "33/98": "35689", "36/93": "4", "29/88": "7", "35/105": "a", "34/106": "boöpqdgğeéCÇDJ",
  "34/98": "cç", "26/75": "f", "34/104": "hnsşRruü", "17/45": "ıil", "18/48": "j,", "36/98": "kvy", "51/152": "m", "25/85": "t",
  "58/142": "w", "36/102": "x", "23/92": "z", "34/118": "A", "34/110": "BSŞGĞQUÜHOÖV", "23/96": "EZ", "23/88": "FL", "17/49": "Iİ",
  "35/100": "K", "55/138": "M", "44/123": "N&", "34/102": "P", "28/105": "T", "55/158": "W", "37/110": "XY",
  "13/28": "'’", "18/35": ".", "22/74": "-", "23/40": "+", "9/42": " ",
};
const LETTERS = new Map(
  Object.entries(WIDTHS).flatMap(([pair, letters]) => {
    const [narrow, wide] = pair.split("/").map((n) => Number(n) / 100);
    return [...letters].map((letter) => [letter, [narrow, wide]] as const);
  }),
);
const measure = (text: string) =>
  [...text].reduce(([n, w], letter) => {
    const [narrow, wide] = LETTERS.get(letter) ?? [0.36, 1.06];
    return [n + narrow, w + wide];
  }, [0, 0]);

export function splitWords(name: string, lineCount: number): string[] {
  const words = name.split(" ");
  const count = Math.min(lineCount, words.length);
  let best = [name];
  // At most twelve words on four lines: trying every split is instant.
  const walk = (start: number, lines: string[]) => {
    if (lines.length === count - 1) {
      const all = [...lines, words.slice(start).join(" ")];
      const longest = (list: string[]) => Math.max(...list.map((line) => line.length));
      if (best.length < all.length || longest(all) < longest(best)) best = all;
      return;
    }
    for (let end = start + 1; end < words.length; end += 1) walk(end, [...lines, words.slice(start, end).join(" ")]);
  };
  walk(0, []);
  return best;
}

export function nameLines(name: string, wide: boolean) {
  const clean = name.trim().split(/\s+/).slice(0, 12).join(" ");
  // Desktop is short and wide, a phone is narrow and tall. Heights are in thousandths of the page width.
  const lineCount = wide ? (clean.length > 18 ? 2 : 1) : clean.length > 24 ? 4 : clean.length > 14 ? 3 : 2;
  const texts = splitWords(clean, lineCount);
  const cap = (wide ? 250 : 580) / texts.length;
  const biggest = wide ? 270 : 320;
  // 1.04 keeps the tails of Ş, Ç and y clear of the dots of İ, Ğ and Ü on the line below.
  let y = 0;
  const lines = texts.map((text) => {
    const [narrow, widest] = measure(text);
    const size = Math.min(biggest, cap, 1000 / narrow);
    const stretch = Math.min(1, Math.max(0, (1000 / size - narrow) / (widest - narrow)));
    y += size * (y ? 1.04 : 0.8);
    return {
      text,
      size: Math.round(size),
      width: Math.round(50 + stretch * 100),
      length: Math.round(size * (narrow + (widest - narrow) * stretch)),
      y: Math.round(y),
    };
  });
  const last = lines[lines.length - 1];
  // Room for g, y, ş and ç under the last line.
  return { lines, height: Math.round(last.y + last.size * 0.24) };
}
