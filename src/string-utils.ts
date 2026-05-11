export function kebabCase(s: string): string {
  return s
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function truncate(
  s: string,
  len: number,
  ellipsis: string = "\u2026",
): string {
  if (s.length <= len) {
    return s;
  }

  const available = len - ellipsis.length;

  if (available < 0) {
    return ellipsis.slice(0, len);
  }

  return s.slice(0, available) + ellipsis;
}
