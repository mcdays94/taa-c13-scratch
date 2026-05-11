# Plan: Add String Utility Module

## Files to Create

1. **`package.json`** - Initialize npm project with vitest as devDependency and a `test` script running `vitest run`

2. **`tsconfig.json`** - Basic TypeScript configuration for a Node.js project

3. **`src/string-utils.ts`** - New module exporting two functions:
   - `kebabCase(s: string): string` - Converts input to kebab-case by:
     * Inserting hyphens before uppercase letters and lowercasing them
     * Replacing spaces/underscores with hyphens
     * Removing duplicate hyphens and trimming leading/trailing hyphens
   - `truncate(s: string, len: number, ellipsis?: string): string` - Truncates string to at most `len` chars with default ellipsis `"…"`

4. **`src/string-utils.test.ts`** - Vitest test file covering:
   - `kebabCase`: single lowercase word, multi-word string, camelCase string
   - `truncate`: string shorter than `len`, exactly `len`, longer than `len`, custom ellipsis

## Implementation Details

### kebabCase algorithm:
1. Handle empty string edge case
2. Insert hyphen before uppercase letters, then lowercase all
3. Replace spaces and underscores with hyphens
4. Replace multiple consecutive hyphens with single hyphen
5. Trim leading/trailing hyphens

### truncate algorithm:
1. Default ellipsis to `"…"` (Unicode ellipsis character)
2. If `s.length <= len`, return `s` unchanged
3. Calculate available space: `len - ellipsis.length`
4. Return `s.slice(0, availableSpace) + ellipsis`
5. Ensure result is always ≤ `len` characters

## Open Questions

- None - task specification is clear and complete.
