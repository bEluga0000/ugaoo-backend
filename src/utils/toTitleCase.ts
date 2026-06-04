/** Convert a string to Title Case (first letter of each word capitalised). */
export function toTitleCase(value: string | null | undefined): string | null {
  if (!value) return null;
  return value
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
