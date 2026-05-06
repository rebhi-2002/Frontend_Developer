/*
  - Set vs WeakSet
  "
    The WeakSet is weak,
    meaning references to objects in a WeakSet are held weakly.
    If no other references to an object stored in the WeakSet exist,
    those objects can be garbage collected.
  "
  --
  Set     => Can Store Any Data Values
  WeakSet => Collection Of Objects Only
  --
  Set     => Have Size Property
  WeakSet => Does Not Have Size Property
  --
  Set     => Have Keys, Values, Entries
  WeakSet => Does Not Have clear, Keys, Values and Entries
  --
  Set     => Can Use forEach
  WeakSet => Cannot Use forEach

  Usage: Store objects and removes them once they become inaccessible
*/

// Type Of Data

let mySet = new Set([1, 1, 1, 2, 3, "A", "A"]);

console.log(mySet); // Set(4) {1, 2, 3, 'A'}

// Size

console.log(`Size Of Elements Inside Set Is: ${mySet.size}`); // Size Of Elements Inside Set Is: 4

// Values + Keys [Alias For Values]

let iterator = mySet.keys(); // let iterator = mySet.values();

console.log(iterator); // SetIterator {1, 2, 3, 'A'}
//console.log(iterator.next()); // {value: 1, done: false}
console.log(iterator.next().value); // 1
console.log(iterator.next().value); // 2
console.log(iterator.next().value); // 3
console.log(iterator.next().value); // A
//console.log(iterator.next()); // {value: 'A', done: false}
console.log(iterator.next()); // {value: undefined, done: true}

// forEach

mySet.forEach((ele) => console.log(ele));

console.log("#".repeat(20));

// Type Of Data

// let myws = new WeakSet([1, 1, 1, 2, 3, "A", "A"]); // Uncaught TypeError: Invalid value used in weak set
let myws = new WeakSet([{ A: 1, B: 2 }]);

console.log(myws); // WeakSet {{…}}

// Size

// console.log(`Size Of Elements Inside WeakSet Is: ${myws.size}`); // Size Of Elements Inside WeakSet Is: undefined

// Values + Keys [Alias For Values]

// let iter = myws.keys(); // Uncaught TypeError: myws.keys is not a function
// console.log(iter.next().value);

// forEach

// myws.forEach((ele) => console.log(ele)); // Uncaught TypeError: myws.forEach is not a function

// - Search In Google: WeakSet Use Cases
