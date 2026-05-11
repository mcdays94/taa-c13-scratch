/**
 * Converts a string to kebab-case.
 *
 * Examples:
 *   - "Hello World" → "hello-world"
 *   - "fooBarBaz" → "foo-bar-baz"
 *   - "already-kebab" → "already-kebab"
 */
export function kebabCase(s: string): string {
  if (!s) return s;

  return s
    // Insert hyphen before uppercase letters, then lowercase
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    // Replace spaces and underscores with hyphens
    .replace(/[\s_]+/g, '-')
    // Lowercase everything
    .toLowerCase()
    // Remove duplicate hyphens
    .replace(/-+/g, '-')
    // Trim leading/trailing hyphens
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncates a string to at most `len` characters, appending an ellipsis.
 * Default ellipsis is "…" (single-character Unicode ellipsis).
 * If the input is already at most `len` characters, returns it unchanged.
 */
export function truncate(s: string, len: number, ellipsis?: string): string {
  const ell = ellipsis ?? '…';

  if (s.length <= len) {
    return s;
  }

  const available = len - ell.length;
  if (available <= 0) {
    return ell.slice(0, len);
  }

  return s.slice(0, available) + ell;
}
