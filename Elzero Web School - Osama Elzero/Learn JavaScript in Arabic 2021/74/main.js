/*
  Filter
  - Filter Longest Word By Number
*/

// Filter Words More Than 4 Characters
let sentence = "I Love Foood Code Too Playing Much";

let smallWords = sentence
  .split(" ")
  .filter(function (ele) {
    //return ele.length > 4; // Foood Playing
    return ele.length <= 4;
  })
  .join(" ");

console.log(smallWords); // I Love Code Too Much

// Ignor Numbers
let ignoreNumbers = "Elz123er4o";

/* let ign = ignoreNumbers
  .split("")
  .map(function (ele) {
    return isNaN(parseInt(ele)) ? ele : "";
  })
  .join("");

console.log(ign); // Elzero */

let ign = ignoreNumbers
  .split("")
  .filter(function (ele) {
    return isNaN(parseInt(ele));
  })
  .join("");

console.log(ign); // Elzero */

// Filter Strings + Multipl
let mix = "A13BS2ZX";

let mixedContent = mix
  .split("")
  .filter(function (ele) {
    return !isNaN(parseInt(ele)); // 132
  })
  .map(function (ele) {
    return ele * ele; // 1*1=1 | 3*3=9 | 2*2=4
  })
  .join("");

console.log(mixedContent); // 194 */
