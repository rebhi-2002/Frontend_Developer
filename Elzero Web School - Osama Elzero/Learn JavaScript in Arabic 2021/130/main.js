/*
  Array Methods
  - Array.some(CallbackFunc(Element, Index, Array), This Argument)
  --- CallbackFunc => Function To Run On Every Element On The Given Array
  ------ Element => The Current Element To Process
  ------ Index => Index Of Current Element
  ------ Array => The Current Array Working With
  --- This Argument => Value To Use As This When Executing CallbackFunc
  --
  Using
  - Check if Element Exists In Array
  - Check If Number In Range
*/

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/* let check = nums.some(function (e) {
  console.log("Test");
  return e > 5;
});

// let check = nums.some((e) => e > 5);

console.log(check); // true */

// -----------------------------------------------

/* let myNumber = 5;

let check = nums.some(function (e) {
  console.log(this);
  return e > 5;
});

console.log(check);

// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
// Window {window: Window, self: Window, document: document, name: '', location: Location, …}
// true */

// -----------------------------------------------

/* let myNumber = 5;

let check = nums.some(function (e) {
  console.log(this);
  return e > 5;
}, myNumber);

console.log(check);

// Number {5}
// Number {5}
// Number {5}
// Number {5}
// Number {5}
// Number {5}
// true */

// -----------------------------------------------

/* let myNumber = 5;

let check = nums.some(function (e) {
  return e > this;
}, myNumber);

console.log(check); // true */

// -----------------------------------------------

/* let myNumber = 10;

let check = nums.some(function (e) {
  return e > this;
}, myNumber);

console.log(check); // false */

// -----------------------------------------------

/* function checkValues(arr, val) {
  return arr.some(function (e) {
    return e === val;
  });
}

console.log(checkValues(nums, 20)); // false
console.log(checkValues(nums, 5)); // true */

// -----------------------------------------------

/* let range = {
  min: 10,
  max: 20,
};

let checkNumberInRange = nums.some(function (e) {
  // console.log(this.min);
  // console.log(this.max);
  return e >= this.min && e <= this.max ? e : "";
}, range);

console.log(checkNumberInRange); // true */

// -----------------------------------------------

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let range = {
  min: 10,
  max: 20,
};

let checkNumberInRange = nums.some(function (e) {
  // console.log(this.min);
  // console.log(this.max);
  return e >= this.min && e <= this.max ? e : "";
}, range);

console.log(checkNumberInRange); // false */
