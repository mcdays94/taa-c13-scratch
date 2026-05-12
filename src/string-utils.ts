export function kebabCase(s: string): string {
  return s
    .replace(/[ _]+/g, '-')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/-+/g, '-');
}

export function truncate(s: string, len: number, ellipsis: string = '…'): string {
  if (s.length <= len) {
    return s;
  }
  const keep = len - ellipsis.length;
  if (keep < 0) {
    return ellipsis.slice(0, len);
  }
  return s.slice(0, keep) + ellipsis;
}
