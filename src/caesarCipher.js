// filepath: src/caesarCipher.js
//
// Caesar cipher: shift every letter in `string` by `shift` positions in the
// alphabet. Preserves case, leaves non-letters (digits, punctuation, spaces)
// untouched, and wraps from 'z' → 'a' (and 'Z' → 'A').
//
const A_LOWER = 'a'.charCodeAt(0); // 97
const A_UPPER = 'A'.charCodeAt(0); // 65
const ALPHA_LEN = 26;

function shiftCode(code, base) {
  // Normalize shift into [0, ALPHA_LEN) so negative or huge shifts work.
  const offset = ((code - base) + ((Number(arguments[2]) % ALPHA_LEN) + ALPHA_LEN) % ALPHA_LEN) % ALPHA_LEN;
  return base + offset;
}

export function caesarCipher(string, shift) {
  if (typeof string !== 'string') return string;

  return string
    .split('')
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= A_LOWER && code <= A_LOWER + ALPHA_LEN - 1) {
        return String.fromCharCode(shiftCode(code, A_LOWER, shift));
      }
      if (code >= A_UPPER && code <= A_UPPER + ALPHA_LEN - 1) {
        return String.fromCharCode(shiftCode(code, A_UPPER, shift));
      }
      return char; // non-letters unchanged
    })
    .join('');
}