/*
  Destructuring
  " si a JavaScript expression that allows us to extract data from arrays,
    objects, and maps and set them into new, distinct variables. "
  - Destructuring Array
*/

// ------------------------------------------------

/* let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

let [a, b, c, d] = myFriends;

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // Maysa */

// ------------------------------------------------

/* let a = 1;
let b = 2;
let c = 3;
let d = 4;

let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

[a, b, c] = myFriends; // Uncaught SyntaxError: Identifier 'a' has already been declared

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // 4 */

// ------------------------------------------------

/* let a = 1;
let b = 2;
let c = 3;
let d = 4;

let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

[a, b, c, d, e] = myFriends;

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // Maysa
console.log(e); // undefined

// console.log(myFriends[4]); // undefined */

// ------------------------------------------------

/* let a = 1;
let b = 2;
let c = 3;
let d = 4;

let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

[a = "A", b, c, d, e = "Osama"] = myFriends;

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // Maysa
console.log(e); // Osama

// console.log(myFriends[4]); // undefined */

// ------------------------------------------------

/* let a = 1;
let b = 2;
let c = 3;
let d = 4;

let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

[a = "A", b, c, d, e = "Osama"] = myFriends;

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // Maysa
console.log(e); // Osama

// console.log(myFriends[4]); // undefined

let [x, y, z] = myFriends;

console.log(x); // Ahmed
console.log(y); // Sayed
console.log(z); // Ali */

// ------------------------------------------------

/* let a = 1;
let b = 2;
let c = 3;
let d = 4;

let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

[a = "A", b, c, d, e = "Osama"] = myFriends;

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // Maysa
console.log(e); // Osama

// console.log(myFriends[4]); // undefined

let [x, y, , z] = myFriends;

console.log(x); // Ahmed
console.log(y); // Sayed
console.log(z); // Maysa */

// ------------------------------------------------

let a = 1;
let b = 2;
let c = 3;
let d = 4;

let myFriends = ["Ahmed", "Sayed", "Ali", "Maysa"];

[a = "A", b, c, d, e = "Osama"] = myFriends;

console.log(a); // Ahmed
console.log(b); // Sayed
console.log(c); // Ali
console.log(d); // Maysa
console.log(e); // Osama

// console.log(myFriends[4]); // undefined

let [, y, , z] = myFriends;

console.log(y); // Sayed
console.log(z); // Maysa
