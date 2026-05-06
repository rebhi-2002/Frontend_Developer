/*
  Destructuring
  - Destructuring Object
*/

const user = {
  theName: "Osama",
  theAge: 39,
  theTitle: "Developer",
  theCountry: "Egypt",
};

console.log(user.theName); // Osama
console.log(user.theAge); // 39
console.log(user.theTitle); // Developer
console.log(user.theCountry); // Egypt

// let theName = user.theName;
// let theAge = user.theAge;
// let theTitle = user.theTitle;
// let theCountry = user.theCountry;

// console.log(theName); // Osama
// console.log(theAge); // 39
// console.log(theTitle); // Developer
// console.log(theCountry); // Egypt

// ({ theName, theAge, theTitle, theCountry } = user);
const { theName, theAge, theTitle, theCountry } = user;

console.log(theName); // Osama
console.log(theAge); // 39
console.log(theTitle); // Developer
console.log(theCountry); // Egypt

// -----------------------------------------------------------
/* const { theName, theAge, theCountry } = user;

console.log(theName); // Osama
console.log(theAge); // 39
console.log(theCountry); // Egypt */
