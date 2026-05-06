/*
  Function
  - Anonymous Function
  - Calling Named Function vs Anonymous Function
  - Argument To Other Function
  - Task Without Name
  - SetTimeout
*/

/* function calc(num1, num2) {
  return num1 + num2;
}

console.log(calc(10, 20)); // 30 */

// ---------------------------------------------------

/* console.log(calc(10, 20)); // 30

function calc(num1, num2) {
  return num1 + num2;
} */

// ---------------------------------------------------

/* console.log(calculator(10, 20)); // Uncaught ReferenceError: Cannot access 'calculator' before initialization

let calculator = function (num1, num2) {
  return num1 + num2;
}; */

// ---------------------------------------------------

/* let calculator = function (num1, num2) {
  return num1 + num2;
};

console.log(calculator(10, 20)); // 30 */

// ---------------------------------------------------

/* let calculator = function elzero(num1, num2) {
  return num1 + num2;
};

console.log(elzero(10, 20)); // Uncaught ReferenceError: elzero is not defined */

// ---------------------------------------------------

/* let calculator = function (num1, num2) {
  return num1 + num2;
};

console.log(calculator(10, 20));

document.getElementById("show").onclick = function () {
  console.log("Show");
};

setTimeout(function () {
  console.log("Good");
}, 2000); // 2000 = 2s */

// ---------------------------------------------------

let calculator = function (num1, num2) {
  return num1 + num2;
};

console.log(calculator(10, 20));

function sayHello() {
  console.log("Hello Osama");
}

document.getElementById("show").onclick = sayHello;

setTimeout(function elzero() {
  console.log("Good");
}, 2000);
