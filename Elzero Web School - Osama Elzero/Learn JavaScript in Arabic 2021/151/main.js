/*
  Constructor Function
  - Update Properties
  - Built In Constructors
*/

class User {
  constructor(id, username, salary) {
    this.i = id;
    this.u = username;
    this.s = salary;
  }
  updateName(newName) {
    this.u = newName;
  }
}

let userOne = new User(100, "Elzero", 5000);

console.log(userOne.u); // Elzero
userOne.updateName("Osama");
console.log(userOne.u); // Osama

let strOne = "Elzero";
let strTwo = new String("Elzero");

console.log(typeof strOne); // string
console.log(typeof strTwo); // object

console.log(strOne instanceof String); // false
console.log(strTwo instanceof String); // true

console.log(strOne.constructor === String); // true
console.log(strTwo.constructor === String); // true

// -----------------------------------------------------------

let numOne = 100;
let numTwo = new Number(100);

console.log(typeof numOne); // number
console.log(typeof numTwo); // object

console.log(numOne instanceof Number); // false
console.log(numTwo instanceof Number); // true

console.log(numOne.constructor === Number); // true
console.log(numTwo.constructor === Number); // true
