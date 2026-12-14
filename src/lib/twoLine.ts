/** Characters in the longer line when the title is split into the most even two lines. */
export function twoLineLength(title: string): number {
  const words = title.split(/\s+/);
  let best = title.length;
  for (let i = 1; i < words.length; i++) {
    const longer = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
    best = Math.min(best, longer);
  }
  return best;
}
