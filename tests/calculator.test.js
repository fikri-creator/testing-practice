// filepath: tests/calculator.test.js
import { calculator } from '../src/calculator.js';

describe('calculator', () => {
  describe('add', () => {
    test('adds two positive integers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(calculator.add(-4, -6)).toBe(-10);
    });

    test('adds a positive and a negative number', () => {
      expect(calculator.add(10, -3)).toBe(7);
    });

    test('adds floating-point numbers', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe('subtract', () => {
    test('subtracts a smaller number from a larger one', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('returns a negative when subtracting a larger number', () => {
      expect(calculator.subtract(4, 10)).toBe(-6);
    });

    test('subtracts with negatives', () => {
      expect(calculator.subtract(-5, -2)).toBe(-3);
    });
  });

  describe('divide', () => {
    test('divides evenly', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    test('produces a fraction for uneven division', () => {
      expect(calculator.divide(10, 4)).toBe(2.5);
    });

    test('handles negative results', () => {
      expect(calculator.divide(-9, 3)).toBe(-3);
    });
  });

  describe('multiply', () => {
    test('multiplies two positive integers', () => {
      expect(calculator.multiply(3, 7)).toBe(21);
    });

    test('returns 0 when either operand is 0', () => {
      expect(calculator.multiply(0, 99)).toBe(0);
      expect(calculator.multiply(99, 0)).toBe(0);
    });

    test('handles negatives', () => {
      expect(calculator.multiply(-4, 5)).toBe(-20);
      expect(calculator.multiply(-4, -5)).toBe(20);
    });
  });
});