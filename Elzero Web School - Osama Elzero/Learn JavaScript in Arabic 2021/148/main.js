/*
  Constructor Function
*/

function User(id, username, salary) {
  this.i = id;
  this.u = username;
  this.s = salary + 1000;
}

let userOne = new User(100, "Elzero", 5000);
let userTwo = new User(101, "Hassan", 6000);
let userThree = new User(102, "Sayed", 7000);

console.log(userOne.i); // 100
console.log(userOne.u); // Elzero
console.log(userOne.s); // 6000

console.log(userTwo.i); // 101
console.log(userTwo.u); // Hassan
console.log(userTwo.s); // 7000

console.log(userThree.i); // 102
console.log(userThree.u); // Sayed
console.log(userThree.s); // 8000

// const userOne = {
//   id: 100,
//   username: "Elzero",
//   salary: 5000,
// };

// const userTwo = {
//   id: 101,
//   username: "Hassan",
//   salary: 6000,
// };

// const userThree = {
//   id: 102,
//   username: "Sayed",
//   salary: 7000,
// };
