/*
  Object
  - Dig Deeper
  - Dot Notation vs Bracket Notation
  - Dynamic Property Name
*/

/* let user = {
  theName: "Osama",
  country: "Egypt", // => "country": "Egypt",
};

console.log(user.theName); // Osama */

// --------------------------------------------------

/* let user = {
  theName: "Osama",
  //"country of": "Egypt",
  //"country-of": "Egypt",
  //"1countryof": "Egypt",
};

console.log(user.theName); // Osama

//console.log(user.country of);
//console.log(user.country-of);
//console.log(user.country!of);
//console.log(user."country of"); // Uncaught SyntaxError: Unexpected string */

// --------------------------------------------------

/* let user = {
  theName: "Osama",
  "country of": "Egypt",
  100: "Number",
};

console.log(user.theName); // Osama

//console.log(user.100);
//console.log(user."100"); */

// --------------------------------------------------

/* let user = {
  theName: "Osama",
  "country of": "Egypt",
};

console.log(user.theName); // Osama
console.log(user["theName"]); // Osama
console.log(user["country of"]); // Egypt */

// --------------------------------------------------

let myVar = "country";

let user = {
  theName: "Osama",
  country: "Egypt",
};

console.log(user.theName); // Osama
console.log(user.country); // Egypt
console.log(user.myVar); // undefined
console.log(user[myVar]); // Egypt */
