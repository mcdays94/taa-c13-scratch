import { describe, it, expect } from 'vitest';
import { kebabCase, truncate } from './string-utils.js';

describe('kebabCase', () => {
  it('returns a single lowercase word unchanged', () => {
    expect(kebabCase('hello')).toBe('hello');
  });

  it('converts a multi-word string to kebab-case', () => {
    expect(kebabCase('Hello World')).toBe('hello-world');
  });

  it('converts camelCase to kebab-case', () => {
    expect(kebabCase('fooBarBaz')).toBe('foo-bar-baz');
  });

  it('returns already-kebab strings unchanged', () => {
    expect(kebabCase('already-kebab')).toBe('already-kebab');
  });
});

describe('truncate', () => {
  it('returns string unchanged when shorter than len', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('returns string unchanged when exactly equal to len', () => {
    expect(truncate('hello world', 11)).toBe('hello world');
  });

  it('truncates string longer than len with default ellipsis', () => {
    const result = truncate('hello world', 8);
    expect(result.length).toBeLessThanOrEqual(8);
    expect(result).toBe('hello w…');
  });

  it('truncates string longer than len with custom ellipsis', () => {
    const result = truncate('hello world', 10, '...');
    expect(result.length).toBeLessThanOrEqual(10);
    expect(result).toBe('hello w...');
  });
});
