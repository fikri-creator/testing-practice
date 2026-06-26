// filepath: tests/analyzeArray.test.js
import { analyzeArray } from '../src/analyzeArray.js';

describe('analyzeArray', () => {
  test('returns the documented shape: average, min, max, length', () => {
    const object = analyzeArray([1, 8, 3, 4, 2, 6]);

    expect(object).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test('calculates the average correctly for an even-length array', () => {
    const object = analyzeArray([2, 4, 6, 8]);
    expect(object.average).toBe(5);
  });

  test('calculates the average correctly for an odd-length array', () => {
    const object = analyzeArray([1, 2, 3, 4, 5]);
    expect(object.average).toBe(3);
  });

  test('reports the correct length', () => {
    expect(analyzeArray([10, 20, 30]).length).toBe(3);
  });

  test('reports min and max even when the array is unsorted', () => {
    const object = analyzeArray([42, 7, 99, 1, 17]);
    expect(object.min).toBe(1);
    expect(object.max).toBe(99);
  });

  test('handles an array containing a single element', () => {
    const object = analyzeArray([5]);
    expect(object).toEqual({ average: 5, min: 5, max: 5, length: 1 });
  });

  test('handles negative numbers', () => {
    const object = analyzeArray([-3, -10, -1, -7]);
    expect(object).toEqual({ average: -5.25, min: -10, max: -1, length: 4 });
  });

  test('throws on an empty array', () => {
    expect(() => analyzeArray([])).toThrow();
  });
});