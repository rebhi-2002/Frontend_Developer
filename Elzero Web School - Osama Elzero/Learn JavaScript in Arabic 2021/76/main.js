/*
  Reduce
  - Longest Word
  - Remove Characters + Use Reduce
*/

let theBiggest = ["Bla", "Propaganda", "Other", "AAA", "Battery", "Test", "Propaganda_Two"];

let check = theBiggest.reduce(function (acc, current) {
  console.log(`Acc => ${acc}`);
  console.log(`Current Element => ${current}`);
  console.log(acc.length > current.length ? acc : current);
  console.log(`#############`);
  return acc.length > current.length ? acc : current;
});
console.log(check); // Propaganda_Two */

// Acc => Bla
// Current Element => Propaganda
// Propaganda
// #############
// Acc => Propaganda
// Current Element => Other
// Propaganda
// #############
// Acc => Propaganda
// Current Element => AAA
// Propaganda
// #############
// Acc => Propaganda
// Current Element => Battery
// Propaganda
// #############
// Acc => Propaganda
// Current Element => Test
// Propaganda
// #############
// Acc => Propaganda
// Current Element => Propaganda_Two
// Propaganda_Two
// #############

let removeChars = ["E", "@", "@", "L", "Z", "@", "@", "E", "R", "@", "O"];

let finalStrings = removeChars
  .filter(function (ele) {
    return !ele.startsWith("@");
  })
  .reduce(function (acc, current) {
    return `${acc}${current}`;
  });

console.log(finalStrings); // ELZERO */

// Acc => E
// Current Element => L
// EL
// #############
// Acc => EL
// Current Element => Z
// ELZ
// #############
// Acc => ELZ
// Current Element => E
// ELZE
// #############
// Acc => ELZE
// Current Element => R
// ELZER
// #############
// Acc => ELZER
// Current Element => O
// ELZERO
// #############
