/*
  Scope
  - Block Scope [If, Switch, For]
*/

/* let a = 1;
let b = 2;

function showText() {
  let a = 10;
  let b = 20;
  console.log(`Function - From Local ${a}`);
  console.log(`Function - From Local ${b}`);
}

console.log(`From Global ${a}`);
console.log(`From Global ${b}`);

showText(); */

// ----------------------------------------------

/* var x = 10;

if (10 === 10) {
  var x = 50;
}

console.log(x); // 50 */

// ----------------------------------------------

/* var x = 10;

if (10 === 10) {
  let x = 50;
  console.log(`From If Block ${x}`); // From If Block 50
}

console.log(`From Global ${x}`); // From Global 10 */

// ----------------------------------------------

/* var x = 10;

if (10 === 10) {
  //let x = 50;
  console.log(`From If Block ${x}`); // From If Block 10
}

console.log(`From Global ${x}`); // From Global 10 */

// ----------------------------------------------

var x = 10;

if (10 === 10) {
  console.log(`From If Block ${x}`); // Uncaught ReferenceError: Cannot access 'x' before initialization
  let x = 50;
}

console.log(`From Global ${x}`);
