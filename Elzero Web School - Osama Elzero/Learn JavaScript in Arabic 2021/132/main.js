/*
  Spread Operator => ...Iterable
  "Allow Iterable To Expand In Place"
*/

// Spread With String => Expand String

console.log("Osama"); // Osama
console.log(..."Osama"); // O s a m a
console.log([..."Osama"]); // (5) ['O', 's', 'a', 'm', 'a']

// Concatenate Arrays

let myArray1 = [1, 2, 3];
let myArray2 = [4, 5, 6];

let allArrays = [...myArray1, ...myArray2];
console.log(allArrays); // (6) [1, 2, 3, 4, 5, 6]

// Copy Array

let copiedArray = [...myArray1];
console.log(copiedArray); // (3) [1, 2, 3]

// Push Inside Array

let allFriends = ["Osama", "Sayed", "Ahmed"];
let thisYearFriends = ["Sameh", "Mahmoud"];

allFriends.push(...thisYearFriends);

console.log(allFriends); // (5) ['Osama', 'Sayed', 'Ahmed', 'Sameh', 'Mahmoud']

// Use With Math Object

let myNums = [10, 20, -100, 100, 1000, 500];
console.log(Math.max(myNums)); // NaN
console.log(Math.max(10, 20, -100, 100, 1000, 500)); // 1000
console.log(Math.max(...myNums)); // 1000

// Spread With Objects => Merge Objects

let objOne = {
  a: 1,
  b: 2,
};
let objTwo = {
  c: 3,
  d: 4,
};

console.log({ ...objOne, ...objTwo, e: 5 }); // {a: 1, b: 2, c: 3, d: 4, e: 5}
