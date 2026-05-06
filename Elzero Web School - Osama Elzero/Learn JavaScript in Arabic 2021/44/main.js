/*
  Arrays Methods [Sort]
  - sort(Function [Opt])
  - reverse
*/

/*

//let myFriends = [10, "Sayed", "Mohamed", "90", 1000, 100, 20, "10", -20, -10];

console.log(myFriends); // [10, 'Sayed', 'Mohamed', '90', 1000, 100, 20, '10', -20, -10]
console.log(myFriends.sort()); // [-10, -20, 10, '10', 100, 1000, 20, '90', 'Mohamed', 'Sayed']

//let myFriends = [10, "Sayed", "Mohamed", "90", 2000, 100, 20, "10", -20, -10];

console.log(myFriends.sort()); // [-10, -20, 10, '10', 100, 20, 2000, '90', 'Mohamed', 'Sayed']

//let myFriends = [10, "Sayed", "Mohamed", "90", 9000, 100, 20, "10", -20, -10];

console.log(myFriends.sort()); //  [-10, -20, 10, '10', 100, 20, '90', 9000, 'Mohamed', 'Sayed']

*/

/* let myFriends = [10, "Sayed", "Mohamed", "90", 9000, 100, 20, "10", -20, -10];

console.log(myFriends); // [10, 'Sayed', 'Mohamed', '90', 9000, 100, 20, '10', -20, -10]
console.log(myFriends.sort()); //  [-10, -20, 10, '10', 100, 20, '90', 9000, 'Mohamed', 'Sayed']
console.log(myFriends.reverse()); // ['Sayed', 'Mohamed', 9000, '90', 20, 100, '10', 10, -20, -10] */

/* let myFriends = [10, "Sayed", "Mohamed", "90", 9000, 100, 20, "10", -20, -10];

console.log(myFriends); // [10, 'Sayed', 'Mohamed', '90', 9000, 100, 20, '10', -20, -10]
console.log(myFriends.reverse()); //  [-10, -20, '10', 20, 100, 9000, '90', 'Mohamed', 'Sayed', 10] */

let myFriends = [10, "Sayed", "Mohamed", "90", 9000, 100, 20, "10", -20, -10];

console.log(myFriends); // [10, 'Sayed', 'Mohamed', '90', 9000, 100, 20, '10', -20, -10]
console.log(myFriends.sort().reverse()); // ["Sayed", "Mohamed", 9000, "90", 20, 100, "10", 10, -20, -10];
