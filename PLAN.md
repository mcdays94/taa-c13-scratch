# Plan: Add string utility module

1. **Create `package.json`** — initialise a minimal project with `name`, `version`, `type: "module"`, and a `test` script that runs `vitest run`.

2. **Add dev dependencies** — install `typescript`, `vitest`, and `@types/node` (if needed) so that `npm test` works out-of-the-box.

3. **Create `tsconfig.json`** — emit a standard, strict TypeScript config (`target: ES2020`, `module: ESNext`, `moduleResolution: bundler`, `outDir: dist`, `strict: true`) so the source compiles cleanly.

4. **Create `src/string-utils.ts`** — export two self-contained, fully-typed functions:
   - `kebabCase(s: string): string`  
     Convert input to kebab-case by:
     1. Inserting a hyphen before each uppercase letter (except the first character if it is uppercase).
     2. Replacing spaces/underscores with hyphens.
     3. Lower-casing the whole result.
     4. Collapsing multiple consecutive hyphens into one.
   - `truncate(s: string, len: number, ellipsis = "…"): string`  
     If `s.length <= len`, return `s`. Otherwise return `s.slice(0, len - ellipsis.length) + ellipsis`, ensuring the total length never exceeds `len`.

5. **Create `src/string-utils.test.ts`** using vitest (`describe`, `it`, `expect`). Cover:
   - `kebabCase`:
     - single lowercase word → unchanged (`"hello"`)
     - multi-word string with spaces → `"hello-world"`
     - camelCase string → `"foo-bar-baz"`
   - `truncate`:
     - string shorter than `len` → unchanged
     - string exactly equal to `len` → unchanged
     - string longer than `len` → truncated with default ellipsis
     - custom ellipsis parameter used correctly

6. **Verify** — run `npm test` and confirm all tests pass. If the TypeScript compiler is invoked, ensure there are no type errors.

## Open questions
- None — the task spec is explicit and the workspace is empty, so we define the full project layout.
