/*
  Object
  - Create With New Keyword new Object();
*/

/* let user = {};

console.log(user); // {}

user.age = 38; // Dot Notation
user["country"] = "Egypt"; // Bracket Notation

console.log(user); // {age: 38, country: 'Egypt'} */

// ---------------------------------------------------

/* let user = {
  age: 20,
};

console.log(user); // {age: 20}

user.age = 38; // Dot Notation
user["country"] = "Egypt"; // Bracket Notation

console.log(user); // {age: 38, country: 'Egypt'} */

// ---------------------------------------------------

/* let user = {
  age: 20,
};

console.log(user); // {age: 20}

user.age = 38; // Dot Notation
user["country"] = "Egypt"; // Bracket Notation

user.sayHello = function () {
  return `Hello`;
};

console.log(user); // {age: 38, country: 'Egypt', sayHello: ƒ}
console.log(user.age); // 38
console.log(user.country); // Egypt
console.log(user.sayHello()); // Hello */

// ---------------------------------------------------

let user = new Object({
  age: 20,
});

console.log(user); // {age: 20}

user.age = 38; // Dot Notation
user["country"] = "Egypt"; // Bracket Notation

user.sayHello = function () {
  return `Hello`;
};

console.log(user); // {age: 38, country: 'Egypt', sayHello: ƒ}
console.log(user.age); // 38
console.log(user.country); // Egypt
console.log(user.sayHello()); // Hello */

// ---------------------------------------------------
