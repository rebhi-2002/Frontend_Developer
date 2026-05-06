/*
  Regular Expression

  - replace
  - replaceAll
*/

let txt = "We Love Programming And @ Because @ Is Amazing";
console.log(txt.replace("@", "JavaScript")); // We Love Programming And JavaScript Because @ Is Amazing
console.log(txt.replaceAll("@", "JavaScript")); // We Love Programming And JavaScript Because JavaScript Is Amazing
let re = /@/gi;
console.log(txt.replaceAll(re, "JavaScript")); // We Love Programming And JavaScript Because JavaScript Is Amazing
console.log(txt.replaceAll(/@/gi, "JavaScript")); // We Love Programming And JavaScript Because JavaScript Is Amazing
