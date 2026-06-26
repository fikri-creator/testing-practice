// filepath: tests/reverseString.test.js
import { reverseString } from '../src/reverseString.js';

describe('reverseString', () => {
  test('reverses a simple word', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  test('reverses a multi-word string and preserves spacing', () => {
    expect(reverseString('hello world')).toBe('dlrow olleh');
  });

  test('preserves case while reversing', () => {
    expect(reverseString('HeLLo')).toBe('oLLeH');
  });

  test('returns an empty string unchanged', () => {
    expect(reverseString('')).toBe('');
  });

  test('a single character returns itself', () => {
    expect(reverseString('a')).toBe('a');
  });

  test('palindromes read the same forwards and backwards', () => {
    expect(reverseString('racecar')).toBe('racecar');
  });
});