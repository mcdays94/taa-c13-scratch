import { describe, it, expect } from "vitest";
import { kebabCase, truncate } from "./string-utils";

describe("kebabCase", () => {
  it("handles a single lowercase word", () => {
    expect(kebabCase("hello")).toBe("hello");
  });

  it("handles a multi-word string", () => {
    expect(kebabCase("Hello World")).toBe("hello-world");
  });

  it("handles a camelCase string", () => {
    expect(kebabCase("fooBarBaz")).toBe("foo-bar-baz");
  });

  it("handles already-kebab case", () => {
    expect(kebabCase("already-kebab")).toBe("already-kebab");
  });
});

describe("truncate", () => {
  it("returns the string unchanged when shorter than len", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("returns the string unchanged when exactly len", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });

  it("truncates with default ellipsis", () => {
    expect(truncate("hello world", 8)).toBe("hello w\u2026");
  });

  it("truncates with custom ellipsis", () => {
    expect(truncate("hello world", 8, "...")).toBe("hello...");
  });
});
