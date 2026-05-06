// import sayHello, { myNumber, arr, saySomething as s } from "./main.js";

// console.log(myNumber); // 10
// console.log(arr); // (4) [1, 2, 3, 4]
// console.log(s()); // Something
// console.log(sayHello()); // Hello

// -------------------------------------------------------

// import elzero, { myNumber, arr, saySomething as s } from "./main.js";

// console.log(myNumber); // 10
// console.log(arr); // (4) [1, 2, 3, 4]
// console.log(s()); // Something
// console.log(elzero()); // Hello

// -------------------------------------------------------

import * as all from "./main.js";

console.log(all);
// Module {Symbol(Symbol.toStringTag): 'Module'}
//  > arr: Array(4)
//  > default: ƒ ()
//    myNumber: 10
//  > saySomething: ƒ saySomething()
//    Symbol(Symbol.toStringTag): "Module"
//  > get arr: ƒ ()
//  > set arr: ƒ ()
//  > get default: ƒ ()
//  > set default: ƒ ()
//  > get myNumber: ƒ ()
//  > set myNumber: ƒ ()
//  > get saySomething: ƒ ()
//  > set saySomething: ƒ ()

console.log(all.myNumber); // 10
console.log(all.arr); // (4) [1, 2, 3, 4]
