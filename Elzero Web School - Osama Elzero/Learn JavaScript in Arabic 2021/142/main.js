/*
  Regular Expression

  Quantifiers
  $  => End With Something
  ^  => Start With Something
  ?= => Followed By Something
  ?! => Not Followed By Something
*/

let myString = "We Love Programming";
let names = "1OsamaZ 2AhmedZ 3Mohammed 4MoustafaZ 5GamalZ";

console.log(/ing$/gi.test(myString)); // true
console.log(/^we/gi.test(myString)); // true
console.log(/lz$/g.test(names)); // false
console.log(/lz$/gi.test(names)); // true
console.log(/^2/gi.test(names)); // false
console.log(/^1/gi.test(names)); // true
console.log(/^\d/gi.test(names)); // true
console.log(/^\w/gi.test(names)); // true
console.log(/^\s/gi.test(names)); // false

console.log(names.match(/\d\w{5}(?=Z)/gi)); // (3) ['1Osama', '2Ahmed', '5Gamal']
console.log(names.match(/\d\w{8}/gi)); // (2) ['3Mohammed', '4Moustafa']
console.log(names.match(/\d\w{8}(?!Z)/gi)); // ['3Mohammed']
