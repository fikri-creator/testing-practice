// filepath: tests/caesarCipher.test.js
import { caesarCipher } from '../src/caesarCipher.js';

describe('caesarCipher', () => {
  test('shifts a simple lowercase word by the given factor', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });

  test('wraps around from z back to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves the original case for each letter', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('leaves punctuation, spaces, and other non-letters unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });

  test('does not shift digits or symbols', () => {
    expect(caesarCipher('1234!@#$', 5)).toBe('1234!@#$');
  });

  test('handles a shift of 0 (returns the input unchanged)', () => {
    expect(caesarCipher('Hello', 0)).toBe('Hello');
  });

  test('handles a negative shift (shifts backwards)', () => {
    expect(caesarCipher('def', -3)).toBe('abc');
  });

  test('wraps negative shifts the other way (a -> x with -3)', () => {
    expect(caesarCipher('abc', -3)).toBe('xyz');
  });

  test('handles a shift greater than 26 (full alphabet + N more)', () => {
    expect(caesarCipher('abc', 29)).toBe('def');
  });

  test('leaves the entire uppercase alphabet wrapping from Z to A', () => {
    expect(caesarCipher('XYZ', 3)).toBe('ABC');
  });

  test('handles mixed punctuation, case, and wrapping together', () => {
    expect(caesarCipher('aBc, Zz!', 1)).toBe('bCd, Aa!');
  });
});