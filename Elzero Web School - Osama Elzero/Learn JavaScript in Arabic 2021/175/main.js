/*
  To Understand Ajax, Fetch, Promises

  Event Loop + Callback Queue

  Story
  - JavaScript Is A Single Threaded Language "All Operations Executed in Single Thread"
  - Call Stack Track All Calls
  - Every Function Is Done Its Poped Out
  - When You Call Asynchronous Function It Send To Browser API
  - Asynchronous Function Like Settimeout Start Its Own Thread
  - Browser API Act As A Second Thread
  - API Finish Waiting And Send Back The Function For Processing
  - Browser API Add The Callback To Callback Queue
  - Event Loop Wait For Call Stack To Be Empty
  - Event Loop Get Callback From Callback Queue And Add It To Call Stack
  - Callback Queue Follow FIFO "First In First Out" Rule
*/

/* console.log("One");
setTimeout(() => {
  console.log("Three");
}, 0);
setTimeout(() => {
  console.log("Four");
}, 0);
console.log("Two");

let myVar = 100;
myVar += 100;
console.log(myVar);

// One
// Two
// 200
// Three
// Four */

// ----------------------------------------------------

/* console.log(myVar);

let myVar = 100;
myVar += 100;

// Uncaught ReferenceError: Cannot access 'myVar' before initialization */

// ----------------------------------------------------

setTimeout(() => {
  console.log(myVar);
}, 0);

let myVar = 100;
myVar += 100;

// 200

/* These APIs can include functions that are synchronous and asynchronous. for example, the
setTimeout will use the event loop, console.log() will synchronous write to the browsers
console (implementations vary between engines), fetch will call an asynchronous function that can
be await ed. */
