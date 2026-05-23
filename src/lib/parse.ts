/** Helpers dùng chung — không import Prisma (an toàn cho Client Components). */

export function parseLines(text: string) {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseHighlights(text: string) {
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}
