/*
  Array Methods
  - Array.every(CallbackFunc(Element, Index, Array), This Argument)
  --- CallbackFunc => Function To Run On Every Element On The Given Array
  ------ Element => The Current Element To Process
  ------ Index => Index Of Current Element
  ------ Array => The Current Array Working With
  --- This Argument => Value To Use As This When Executing CallbackFunc
  --
*/

const locations = {
  20: "Place 1",
  30: "Place 2",
  10: "Place 3",
  //50: "Place 3",
  40: "Place 4",
};

let mainLocation = 15;

let locationsArray = Object.keys(locations);

console.log(locationsArray); // (4) ['10', '20', '30', '40']

let locationsArrayNumbers = locationsArray.map((n) => +n);

console.log(locationsArrayNumbers); // (4) [10, 20, 30, 40]

let check = locationsArrayNumbers.every(function (e) {
  return e > this;
}, mainLocation);

console.log(check); // false
