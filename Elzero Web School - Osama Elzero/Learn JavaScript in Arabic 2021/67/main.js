/*
  Scope
  - Global And Local Scope
*/

/* var a = 1;
let b = 2;

console.log(`From Global ${a}`); // From Global 1
console.log(`From Global ${b}`); // From Global 2 */

// ---------------------------------------------------------------------------

/* var a = 1;
let b = 2;

function showText() {
  console.log(`Function - From Global ${a}`);
  console.log(`Function - From Global ${b}`);
}

console.log(`From Global ${a}`); // From Global 1
console.log(`From Global ${b}`); // From Global 2

showText();
// Function - From Global 1
// Function - From Global 2 */

// ---------------------------------------------------------------------------

/* var a = 1;
let b = 2;

function showText() {
  console.log(`Function - From Global ${a}`);
  console.log(`Function - From Global ${b}`);
  var a = 1;
  let b = 2;
}

console.log(`From Global ${a}`); // From Global 1
console.log(`From Global ${b}`); // From Global 2

showText();
// Function - From Global undefined
// Uncaught ReferenceError: Cannot access 'b' before initialization */

// ---------------------------------------------------------------------------

/* var a = 1;
let b = 2;

function showText() {
  var a = 10;
  let b = 20;
  console.log(`Function - From Local ${a}`);
  console.log(`Function - From Local ${b}`);
}

console.log(`From Global ${a}`); // From Global 1
console.log(`From Global ${b}`); // From Global 2

showText();
// Function - From Local 10
// Function - From Local 20 */

// ---------------------------------------------------------------------------

//var a = 1;
//let b = 2;

function showText() {
  var a = 10;
  let b = 20;
  console.log(`Function - From Local ${a}`);
  console.log(`Function - From Local ${b}`);
}

console.log(`From Global ${a}`);
console.log(`From Global ${b}`);

showText();

// Uncaught ReferenceError: a is not defined
