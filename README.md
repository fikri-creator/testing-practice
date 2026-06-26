# Testing Practice

Odin Project — Testing Practice. Implement a handful of small JS functions
and write Jest tests for each one.

## Stack

- Node 18+
- Jest 29
- Babel (`@babel/preset-env`) for ESM → CJS transpilation, since Jest 29
  does not have stable ESM support

## Setup

```bash
npm install
npm test
```

## Exercises

| #   | File                                           | What it does                                         |
| --- | ---------------------------------------------- | ---------------------------------------------------- |
| 1   | [`src/capitalize.js`](src/capitalize.js)       | Uppercases the first character of a string           |
| 2   | [`src/reverseString.js`](src/reverseString.js) | Returns the input string reversed                    |
| 3   | [`src/calculator.js`](src/calculator.js)       | Object with `add`, `subtract`, `divide`, `multiply`  |
| 4   | [`src/caesarCipher.js`](src/caesarCipher.js)   | Caesar-shift cipher, preserving case and punctuation |
| 5   | [`src/analyzeArray.js`](src/analyzeArray.js)   | `{ average, min, max, length }` for a number array   |

## Layout

```
src/      — implementation files
tests/    — `*.test.js` mirroring the source filename
```

## Result

```
Test Suites: 5 passed, 5 total
Tests:       44 passed, 44 total
```
