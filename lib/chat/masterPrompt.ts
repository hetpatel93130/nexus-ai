export const MAX_DRAFT = 6000;
const words = /[\p{L}\p{N}][\p{L}\p{M}\p{N}'’_-]*/gu;

export function canDesign(value: string) {
  const tokens = value.matchAll(words);
  for (let i = 0; i < 9; i++) if (tokens.next().done) return false;
  return true;
}
