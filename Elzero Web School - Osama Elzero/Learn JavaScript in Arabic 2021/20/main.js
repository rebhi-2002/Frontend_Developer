/*
  Type Coercion (Type Casting)
  - +
  - -
  - "" - 2
  - false - true
*/

let a = "10";
let b = 20;
let c = true;

console.log(a + b); // 1020 => string
console.log(+a + b); // 30 => number
console.log(Number(a) + b); // 30 => number

console.log(a - b); // -10 => number
console.log(b - a); // 10 => number

console.log("" - 2); // -2
console.log(+""); // 0
console.log(0 - 2); // -2

console.log(false - true); // -1
console.log(0 - 1); // -1
console.log(+false - +true); // -1

console.log(b + c); // 21
console.log(a + b + c); // 1020true
console.log(+a + b + c); // 31
