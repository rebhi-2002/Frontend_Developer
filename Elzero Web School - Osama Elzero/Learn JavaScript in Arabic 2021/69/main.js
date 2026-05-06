/*
  Scope
  - Lexical Scope

  Search
  - Execution Context
  - Lexical Environment
*/

/* function parent() {
  let a = 10;
  function child() {
    console.log(a);
  }
  child();
}

parent(); // 10 */

// ----------------------------------------

/* function parent() {
  let a = 10;
  function child() {
    let a = 20;
    console.log(a);
  }
  child();
}

parent(); // 20 */

// ----------------------------------------

/* let a = 10;
function parent() {
  function child() {
    console.log(a);
  }
  child();
}

parent(); // 10 */

// ----------------------------------------

/* function parent() {
  let a = 10;
  function child() {
    console.log(a);
    function grand() {
      console.log(`From Grand ${a}`);
    }
    grand();
  }
  child();
}

parent();
// 10
// From Grand 10 */

// ----------------------------------------

/* function parent() {
  let a = 10;
  function child() {
    console.log(a);
    function grand() {
      let b = 100;
      console.log(`From Grand ${a}`);
      console.log(`From Grand ${b}`);
    }
    grand();
  }
  child();
}

parent();
// 10
// From Grand 10
// From Grand 100 */

// ----------------------------------------

function parent() {
  let a = 10;
  function child() {
    console.log(a);
    console.log(`From Child ${b}`);
    function grand() {
      let b = 100;
      console.log(`From Grand ${a}`);
      console.log(`From Grand ${b}`);
    }
    grand();
  }
  child();
}

parent();
// 10
// Uncaught ReferenceError: b is not defined */

// ----------------------------------------
