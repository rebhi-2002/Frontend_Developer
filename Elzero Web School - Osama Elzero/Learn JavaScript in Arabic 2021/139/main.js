/*
  Regular Expression
  Character Classes
  \b => matches at the beginning or end of a word.
  \B => matches Not at the beginning/end of a word.

  Test Method
  pattern.test(input)
*/

let names = "Sayed 1Spam 2Spam 3Spam Spam4 Spam5 Osama Ahmed Aspamo";

// let re = /\bspam/gi;
// console.log(names.match(re)); // (2) ['Spam', 'Spam'] => "Spam4 Spam5"

// let re = /spam\b/gi;
// console.log(names.match(re)); // (3) ['Spam', 'Spam', 'Spam'] => "1Spam 2Spam 3Spam"

let re = /(\bspam|spam\b)/gi;
console.log(names.match(re)); // (5) ['Spam', 'Spam', 'Spam', 'Spam', 'Spam'] => "1Spam 2Spam 3Spam Spam4 Spam5"

console.log(re.test(names)); // true
console.log(/(\bspam|spam\b)/gi.test("Osama")); // false
console.log(/(\bspam|spam\b)/gi.test("1Spam")); // true
console.log(/(\bspam|spam\b)/gi.test("Spam1")); // true
