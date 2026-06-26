// filepath: tests/capitalize.test.js
import { capitalize } from '../src/capitalize.js';

describe('capitalize', () => {
  test('capitalizes the first character of a lowercase word', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('uppercases an already-capital first character', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  test('leaves the rest of the string unchanged', () => {
    expect(capitalize('hELLO')).toBe('HELLO');
  });

  test('works with multi-word strings (only the very first character)', () => {
    expect(capitalize('hello world')).toBe('Hello world');
  });

  test('returns an empty string unchanged', () => {
    expect(capitalize('')).toBe('');
  });

  test('does not crash on a single character', () => {
    expect(capitalize('a')).toBe('A');
  });
});