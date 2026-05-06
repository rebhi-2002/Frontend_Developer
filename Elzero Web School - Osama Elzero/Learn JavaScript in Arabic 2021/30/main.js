/*
  String Challenge
  All Solutions Must Be In One Chain
  You Can Use Concatenate
*/

let a = "Elzero Web School";

// Include This Methods In Your Solution [slice, charAt]
console.log(a.charAt(2).toUpperCase() + a.slice(3, 6)); // Zero

// 8 H
console.log(a.slice(-4, -3).repeat(8).toUpperCase()); // HHHHHHHH

// Return Array
console.log(a.split(" ", 1)); // [Elzero]

// Use Only "substr" Method + Template Literals In Your Solution
console.log(a.substr(0, 6), a.substr(-6, 6)); // Elzero School

// Solution Must Be Dynamic And String May Change
console.log(a.slice(0, 2).toLowerCase() + a.slice(2).toUpperCase()); // elZERO WEB SCHOOL
