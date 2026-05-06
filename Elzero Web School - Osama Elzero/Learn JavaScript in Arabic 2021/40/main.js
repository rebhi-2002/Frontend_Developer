/*
  Arrays
  - Create Arrays [Two Methods] new Array() + []
  - Access Arrays Elements
  - Nested Arrays
  - Change Arrays Elements
  - Check For Array Array.isArray(arr);
*/

let myFriends = ["Ahmed", "Mohamed", "Sayed", ["Marwan", "Ali"]];

console.log(`Hello ${myFriends[0]}`); // Hello Ahmed
console.log(`Hello ${myFriends[2]}`); // Hello Sayed
console.log(`Hello ${myFriends[1][2]}`); // Hello h
console.log(`Hello ${myFriends[3]}`); // Hello Marwan,Ali
console.log(`Hello ${myFriends[3][1]}`); // Hello Ali
console.log(`${myFriends[3][1][2]}`); // i

console.log(myFriends); // ["Ahmed", "Mohamed", "Sayed", Array(2)];
myFriends[1] = "Gamal";
console.log(myFriends); // ['Ahmed', 'Gamal', 'Sayed', Array(2)]
myFriends[3] = "Sameh";
console.log(myFriends); // ['Ahmed', 'Gamal', 'Sayed', 'Sameh']
myFriends[3] = ["Sameh", "Ameer"];
console.log(myFriends); // ['Ahmed', 'Gamal', 'Sayed', Array(2)]

console.log(typeof myFriends); // object
console.log(Array.isArray(myFriends)); // true
let str = "Osama";
console.log(Array.isArray(str)); // false
