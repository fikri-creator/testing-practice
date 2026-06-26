// filepath: src/analyzeArray.js
export function analyzeArray(array) {
  if (!Array.isArray(array) || array.length === 0) {
    throw new Error('analyzeArray requires a non-empty array of numbers');
  }

  let sum = 0;
  let min = array[0];
  let max = array[0];

  for (const value of array) {
    sum += value;
    if (value < min) min = value;
    if (value > max) max = value;
  }

  return {
    average: sum / array.length,
    min,
    max,
    length: array.length,
  };
}