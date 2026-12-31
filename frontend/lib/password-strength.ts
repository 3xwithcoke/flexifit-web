/**
 * passwordStrength: a score from 0 to 4 for the meter on the register form.
 *
 *   0  nothing typed yet
 *   1  does not meet the rules in register.dto.ts (8+ characters, a letter, a number)
 *   2  meets the rules
 *   3  meets the rules + ONE of the bonuses below
 *   4  meets the rules + BOTH bonuses
 *
 * Bonuses: 12 or more characters; a symbol or a mix of UPPER and lower case.
 *
 * The meter only gives advice. What is actually accepted is decided by the
 * rules in register.dto.ts, so keep the two in step if you change either.
 */
// shortcut: counts length and character variety only, so "Password1234" scores well.
// Swap in a dictionary-based checker (e.g. zxcvbn) when real accounts depend on it.
export function passwordStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0;

  const meetsRules = password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
  if (!meetsRules) return 1;

  const long = password.length >= 12;
  const varied = /[^A-Za-z0-9]/.test(password) || (/[a-z]/.test(password) && /[A-Z]/.test(password));
  // true counts as 1 and false as 0 when added to a number.
  return (2 + Number(long) + Number(varied)) as 2 | 3 | 4;
}