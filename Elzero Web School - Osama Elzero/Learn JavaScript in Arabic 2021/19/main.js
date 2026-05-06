/*
  - + Unary Plus [Return Number If Its Not Number]
  - - Unary Negation [Return Number If Its Not Number + Negates It]
  Tests
  - Normal Number
  - String Number
  - String Negative Number
  - String Text
  - Float
  - Hexadecimal Numeral System => 0xFF
  - null
  - false
  - true
*/

console.log(100); // 100 => number
console.log("100"); // 100 => string

console.log(+100); // 100 => number
console.log(+"100"); // 100 => number
console.log(+"-100"); // -100 => number
console.log(+"Osama"); // NaN
console.log(+"15.5"); // 15.5 => number
console.log(+0xff); // 255 => number
console.log(+null); // 0 => number
console.log(+false); // 0 => number
console.log(+true); // 1 => number

console.log(-100); // -100 => number
console.log(-"100"); // -100 => number
console.log(-"-100"); // 100 => number
console.log(-"Osama"); // NaN
console.log(-"15.5"); // -15.5 => number
console.log(-0xff); // -255 => number
console.log(-null); // -0 => number
console.log(-false); // -0 => number
console.log(-true); // -1 => number

console.log(Number("100")); // 100 => number
