/*
  Number Methods
  - Two Dots To Call A Methods
  - toString()
  - toFixed()
  - parseInt()
  - parseFloat()
  - isInteger() [ES6]
  - isNaN() [ES6]
*/

console.log((100).toString()); // 100 => string
console.log(100..toString()); // 100 => string
console.log(100.10.toString()); // 100.1 => string
console.log((100.1).toString()); // 100.1 => string

console.log(100.555555.toFixed(2)); // 100.56 => string
console.log(100.554555.toFixed(2)); // 100.55 => string

console.log(Number("100")); // 100 => number
console.log(+"100"); // 100 => number
console.log(parseInt("100")); // 100 => number

console.log(Number("100 Osama")); // NaN
console.log(+"100 Osama"); // NaN
console.log(parseInt("100 Osama")); // 100 => number
console.log(parseInt("Osama 100 Osama")); // NaN

console.log(parseFloat("100 Osama")); // 100 => number
console.log(parseInt("100.500 Osama")); // 100 => number
console.log(parseFloat("100.500 Osama")); // 100.5 => number

console.log(Number.isInteger("100")); // false [0] => string
console.log(Number.isInteger(100.500)); // false [0] => float
console.log(Number.isInteger(100)); // true [1]

console.log(Number.isNaN("Osama")); // false [0]
console.log(Number.isNaN("Osama" / 20)); // true [1]