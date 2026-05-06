/*
  Function
  - Return
  - Automatic Semicolon Insertion [No Line Terminator Allowed]
  - Interruptting
*/

/* function sayHello(userName) {
  return `Hello ${userName}`;
}

// console.log(sayHello("Osama"));

let result = sayHello("Osama");

console.log(result); */

// -----------------------------------------------------------------------

/* function calc(num1, num2) {
  return num1 + num2;
}

let result = calc(10, 20);

console.log(result + 100); // 130 */

// -----------------------------------------------------------------------

/* function calc(num1, num2) {
  return num1 + num2;
  let x = 1; // Remove unreachable code
}

let result = calc(10, 20);

console.log(result + 100); // 130 */

// -----------------------------------------------------------------------

/* function calc(num1, num2) {
  return;
  num1 + num2;
}

let result = calc(10, 20);

console.log(result + 100); // NaN => 100 + undefined يلي هي result لأنه حاصل جمع ال */

// -----------------------------------------------------------------------

/* function calc(num1, num2) {
  return;
  num1 + num2;
}

let result = calc(10, 20);

console.log(result); // undefined */

// -----------------------------------------------------------------------

function generate(start, end) {
  for (let i = start; i <= end; i++) {
    if (i === 15) {
      return `Interruptting`;
    }
    console.log(i);
  }
}

generate(10, 20);
