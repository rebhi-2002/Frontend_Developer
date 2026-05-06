/*
  Logical Or ||
  -- Null + Undefined + Any Falsy Value
  Nullish Coalescing Operator ??
  -- Null + Undefined
*/

// let price = 100; // The Price Is 100
// let price; // The Price Is undefined
// let price = null; // The Price Is null
// let price = 0; // The Price Is 0

console.log(`The Price Is ${price}`);

console.log(Boolean(100)); // true
console.log(Boolean(-100)); // true
console.log(Boolean(0)); // false => Falsy Value
console.log(Boolean("")); // false => Falsy Value
console.log(Boolean(null)); // false => Falsy Value

// let price; // The Price Is 200
// let price = null; // The Price Is 200
// let price = 0; // The Price Is 200
// let price = false; // The Price Is 200
// let price = ""; // The Price Is 200

console.log(`The Price Is ${price || 200}`);

// let price = ""; // The Price Is 200 // The Price Is
// let price = null; // The Price Is 200 // The Price Is 200
// let price = 0; // The Price Is 200 // The Price Is

console.log(`The Price Is ${price || 200}`);
console.log(`The Price Is ${price ?? 200}`);
