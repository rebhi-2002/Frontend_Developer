/*
  String Methods
  - Access With Index
  - Access with charAt()
  - length
  - trim()
  - toUpperCase()
  - toLowerCase()
  - Chain Methods
*/

// let theName = "Ahmed";
let theName = "  Ahmed  ";
let theList = [1, 2, 3, 4, 5];

console.log(theName); // Ahmed
console.log(theName[1]); // h
console.log(theName[5]); // undefined

console.log(theName.charAt(1)); // h
console.log(theName.charAt(5));

console.log(theName.length); // 5
console.log(theName.trim()); // Ahmed

console.log(theName.toUpperCase()); // AHMED
console.log(theName.toLowerCase()); // ahmed

console.log(theName.trim().charAt(2).toUpperCase()); // M
