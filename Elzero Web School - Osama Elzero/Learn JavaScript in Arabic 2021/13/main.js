/*
  Var
  - Redeclare (Yes)
  - Access Before Declare (Undefined)
  - Variable Scope Drama [Added To Window] ()
  - Block or Function Scope

  Let
  - Redeclare (No => Error)
  - Access Before Declare (Error)
  - Variable Scope Drama ()
  - Block or Function Scope

  Const
  - Redeclare (No => Error)
  - Access Before Declare (Error)
  - Variable Scope Drama ()
  - Block or Function Scope
*/

// ES 6

/* Var */

// (1)

var a = 1; // declare to variable => أعلنت عنه
var a = 2; // redeclare => بس عاملله اعلان للمرة الثانية variable نفس ال

console.log(a);

// (2)

console.log(a); // undefined

var a = 1;

// (3)

var aabb = 1;

window.aabb;

// -------------------------------------------------------------------------------------------

/* Let */

// (1)

let a = 1; // declare to variable
let a = 2; // redeclare

console.log(a); // Uncaught SyntaxError: Identifier 'a' has already been declared

/*
//let a = 1;
let a = 2;
console.log(a); // 2
*/

// (2)

console.log(a); // Uncaught ReferenceError: Cannot access 'a' before initialization

let a = 1;

// (3)

let aabb = 1;

window.aabb;

// -------------------------------------------------------------------------------------------

/* Const */

// (1)

const a = 1; // declare to variable
const a = 2; // redeclare

console.log(a); // Uncaught SyntaxError: Identifier 'a' has already been declared

// (2)

console.log(a); // Uncaught ReferenceError: Cannot access 'a' before initialization

const a = 1;

// -------------------------------------------------------------------------------------------
