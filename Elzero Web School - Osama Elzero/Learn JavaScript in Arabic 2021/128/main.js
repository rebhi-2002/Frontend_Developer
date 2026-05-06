/*
  Array Methods
  - Array.from(Iterable, MapFunc, This)
  --- Variable
  --- String Numbers
  --- Set
  --- Using The Map Function
  --- Arrow Function
  --- Shorten The Method + Use arguments
*/

console.log(Array.from("Osama")); // (5) ['O', 's', 'a', 'm', 'a']
console.log(Array.from(12345)); // []
console.log(Array.from("12345")); // (5) ['1', '2', '3', '4', '5']
console.log(
  Array.from("12345", function (n) {
    //return (parseInt(n) + parseInt(n)).toString();
    return +n + +n; // (5) [2, 4, 6, 8, 10]
  })
);
console.log(Array.from("12345", (n) => +n + +n)); // [2, 4, 6, 8, 10]

let myArray = [1, 1, 1, 2, 3, 4];

let mySet = new Set(myArray);

console.log(mySet); // Set(4) {1, 2, 3, 4}
console.log(Array.from(mySet)); // (4) [1, 2, 3, 4]

// console.log([...new Set(myArray)]); // (4) [1, 2, 3, 4] // Future

function testArgs() {
  return arguments;
}

console.log(testArgs("Osama", "Ahmed", "Sayed")); // Arguments(3) ['Osama', 'Ahmed', 'Sayed', callee: ƒ, Symbol(Symbol.iterator): ƒ]

function af() {
  return Array.from(arguments);
}

console.log(af("Osama", "Ahmed", "Sayed", 1, 2, 3)); // (6) ['Osama', 'Ahmed', 'Sayed', 1, 2, 3]
