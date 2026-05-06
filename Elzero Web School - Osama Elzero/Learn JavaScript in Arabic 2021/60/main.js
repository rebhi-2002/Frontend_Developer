/*
  Function
  - Default Function Parameters
  - Function Parameters Default [Undefined]
  - Old Strategies [Condition + Logical Or]
  - ES6 Method
*/

/* function sayHello(username, age) {
  return `Hello ${username} Your Age Is ${age}`;
}

console.log(sayHello("Osama", 38)); // Hello Osama Your Age Is 38
console.log(sayHello("Osama")); // Hello Osama Your Age Is undefined */

// --------------------------------------------------------------------------------

/* function sayHello(username, age) {
  if (age === undefined) {
    age = "Unknown";
  }
  return `Hello ${username} Your Age Is ${age}`;
}

console.log(sayHello("Osama", 38)); // Hello Osama Your Age Is 38
console.log(sayHello("Osama")); // Hello Osama Your Age Is Unknown */

// --------------------------------------------------------------------------------

/* function sayHello(username, age) {
  age = age || "Unknown";
  return `Hello ${username} Your Age Is ${age}`;
}

console.log(sayHello("Osama")); // Hello Osama Your Age Is Unknown */

// --------------------------------------------------------------------------------

/* function sayHello(username, age = "Unknown") {
  return `Hello ${username} Your Age Is ${age}`;
}

console.log(sayHello("Osama", 38)); // Hello Osama Your Age Is 38
console.log(sayHello("Osama")); // Hello Osama Your Age Is Unknown */

// --------------------------------------------------------------------------------

/* function sayHello(username = "Unknown", age = "Unknown") {
  return `Hello ${username} Your Age Is ${age}`;
}

console.log(sayHello()); // Hello Unknown Your Age Is Unknown */

// --------------------------------------------------------------------------------

function sayHello(username = "Unknown", age = "Unknown") {
  // if (age === undefined) {
  //   age = "Unknown";
  // }
  // age = age || "Unknown";
  return `Hello ${username} Your Age Is ${age}`;
}

console.log(sayHello());
