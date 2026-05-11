# Plan: Add String Utility Module

## Overview
Create a TypeScript string utility module with kebabCase and truncate functions, along with vitest tests.

## Files to Create/Modify

1. **Create `package.json`**
   - Initialize npm project with name, version, and type: "module"
   - Add `vitest` to devDependencies
   - Add `"test": "vitest run"` script

2. **Create `tsconfig.json`** (optional but recommended)
   - Set compiler options for ES2020, strict mode, and ES modules
   - Configure outDir as "dist" and rootDir as "."

3. **Create `src/string-utils.ts`**
   - Export function `kebabCase(s: string): string`
     - Convert input to lowercase
     - Handle camelCase by inserting hyphens before uppercase letters
     - Replace spaces and underscores with hyphens
     - Remove duplicate hyphens
     - Trim leading/trailing hyphens
   - Export function `truncate(s: string, len: number, ellipsis?: string): string`
     - Default ellipsis to Unicode character "…" (U+2026)
     - If s.length <= len, return s unchanged
     - Otherwise return s.slice(0, len - ellipsis.length) + ellipsis
     - Handle edge case where len < ellipsis.length

4. **Create `src/string-utils.test.ts`**
   - Import { describe, it, expect } from 'vitest'
   - Import { kebabCase, truncate } from './string-utils'
   - Test kebabCase with:
     - Single lowercase word: "hello" → "hello"
     - Multi-word string: "Hello World" → "hello-world"
     - camelCase string: "fooBarBaz" → "foo-bar-baz"
     - Already kebab-case: "already-kebab" → "already-kebab"
   - Test truncate with:
     - String shorter than len: "hello" with len 10 → "hello"
     - String exactly equal to len: "hello" with len 5 → "hello"
     - String longer than len: "hello world" with len 8 → "hello w…"
     - Custom ellipsis: "hello world" with len 8 and ellipsis "..." → "hello..."

5. **Run `npm install`**
   - Install vitest and any TypeScript dependencies

6. **Verify with `npm test`**
   - All tests should pass

## Implementation Notes

- kebabCase algorithm:
  1. Insert space before uppercase letters (for camelCase conversion)
  2. Convert to lowercase
  3. Replace spaces/underscores with hyphens
  4. Clean up multiple consecutive hyphens
  5. Trim hyphens from start/end

- truncate algorithm:
  1. Use default ellipsis "…" if not provided
  2. If string length <= max length, return as-is
  3. Calculate available space: len - ellipsis.length
  4. If available space < 0, return ellipsis truncated to len
  5. Return slice(0, available space) + ellipsis

## Open Questions

None - the task spec is clear and unambiguous.
