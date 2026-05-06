/*
  Constructor Function
  - New Syntax
*/

class User {
  constructor(id, username, salary) {
    this.i = id;
    this.u = username;
    this.s = salary + 1000;
  }
}

// function User(id, username, salary) {
//   this.i = id;
//   this.u = username;
//   this.s = salary + 1000;
// }

let userOne = new User(100, "Elzero", 5000);

console.log(userOne.i); // 100
console.log(userOne.u); // Elzero
console.log(userOne.s); // 6000

console.log(userOne instanceof User); // true
console.log(userOne.constructor === User); // true
