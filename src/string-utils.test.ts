import { describe, it, expect } from 'vitest';
import { kebabCase, truncate } from './string-utils.js';

describe('kebabCase', () => {
  it('leaves a single lowercase word unchanged', () => {
    expect(kebabCase('hello')).toBe('hello');
  });

  it('converts a multi-word string with spaces', () => {
    expect(kebabCase('Hello World')).toBe('hello-world');
  });

  it('converts a camelCase string', () => {
    expect(kebabCase('fooBarBaz')).toBe('foo-bar-baz');
  });
});

describe('truncate', () => {
  it('returns the original string when it is shorter than len', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('returns the original string when it is exactly len', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('truncates a longer string with the default ellipsis', () => {
    expect(truncate('hello world', 6)).toBe('hello…');
  });

  it('uses a custom ellipsis when provided', () => {
    expect(truncate('hello world', 8, '...')).toBe('hello...');
  });
});
