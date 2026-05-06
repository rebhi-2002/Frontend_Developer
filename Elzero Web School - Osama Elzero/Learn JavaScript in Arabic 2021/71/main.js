/*
  Higher Order Functions
  ---> is a function that accepts functions as parameters and/or returns a function.

  - Map
  --- method creates a new array
  --- populated with the results of calling a provided function on every element
  --- in the calling array.

  Syntax map(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array => The current Array

  Notes
  - Map Return A New Array

  Examples
  - Anonymous Function
  - Named Function

*/

let myNums = [1, 2, 3, 4, 5, 6];

let newArray = [];

for (let i = 0; i < myNums.length; i++) {
  newArray.push(myNums[i] + myNums[i]);
}

console.log(newArray); // [2, 4, 6, 8, 10, 12]

// Same Idea With Map

/* let addSelf = myNums.map(function (element, index, arr) {
  return element + element;
}, 10);

console.log(addSelf); // [2, 4, 6, 8, 10, 12] */

// -------------------------------------------------------------

/* let addSelf = myNums.map(function (element, index, arr) {
  console.log(`Current Element => ${element}`);
  console.log(`Current Index => ${index}`);
  console.log(`Array => ${arr}`);
  console.log(`This => ${this}`);
}, 10); */

// Current Element => 1
// Current Index => 0
// Array => 1,2,3,4,5,6
// This => 10
// Current Element => 2
// Current Index => 1
// Array => 1,2,3,4,5,6
// This => 10
// Current Element => 3
// Current Index => 2
// Array => 1,2,3,4,5,6
// This => 10
// Current Element => 4
// Current Index => 3
// Array => 1,2,3,4,5,6
// This => 10
// Current Element => 5
// Current Index => 4
// Array => 1,2,3,4,5,6
// This => 10
// Current Element => 6
// Current Index => 5
// Array => 1,2,3,4,5,6
// This => 10

// -------------------------------------------------------------

/* let addSelf = myNums.map(function (element, index, arr) {
  // console.log(`Current Element => ${element}`);
  // console.log(`Current Index => ${index}`);
  // console.log(`Array => ${arr}`);
  // console.log(`This => ${this}`);
  return element + element;
}, 10);

console.log(addSelf); */

// -------------------------------------------------------------

//let addSelf = myNums.map((element) => element + element);
/* let addSelf = myNums.map((a) => a + a);

console.log(addSelf); // [2, 4, 6, 8, 10, 12] */

// -------------------------------------------------------------

function addition(ele) {
  return ele + ele;
}

let add = myNums.map(addition);

console.log(add); // [2, 4, 6, 8, 10, 12] */
