/*
  Promise Training

  We Will Go To The Meeting, Promise Me That We Will Find The 4 Employees
  .then(We Will Choose Two Pepole)
  .then(We Will Test Them Then Get One Of Them)
  .catch(No One Came)

  Then    => Promise Is Successfull Use The Resolved Data
  Catch   => Promise Is Failed, Catch The Error
  Finally => Promise Is Successful Or Failed Finally Do Something
*/

// ---------------------------------------------------------------------

/* const myPromise = new Promise((resolveFunction, rejectFunction) => {
  let employees = ["Osama", "Ahmed", "Sayed", "Mahmoud"];
  if (employees.length === 4) {
    resolveFunction(employees);
  } else {
    rejectFunction(Error("Number Of Employees Is Not 4"));
  }
});

myPromise.then((resolveValue) => {
  resolveValue.length = 2;
  // console.log(resolveValue); // (2) ['Osama', 'Ahmed']
  return resolveValue;
});

myPromise.then((resolveValue) => {
  resolveValue.length = 1;
  return resolveValue;
});

myPromise.then((resolveValue) => {
  console.log(`The Choosen Emplyee Is ${resolveValue}`); // The Choosen Emplyee Is Osama
}); */

// ---------------------------------------------------------------------

/* const myPromise = new Promise((resolveFunction, rejectFunction) => {
  let employees = [];
  if (employees.length === 4) {
    resolveFunction(employees);
  } else {
    rejectFunction(Error("Number Of Employees Is Not 4"));
  }
});

myPromise.then((resolveValue) => {
  resolveValue.length = 2;
  return resolveValue;
});

myPromise.then((resolveValue) => {
  resolveValue.length = 1;
  return resolveValue;
});

myPromise.then((resolveValue) => {
  console.log(`The Choosen Emplyee Is ${resolveValue}`);
}); */

// - Output

// Uncaught (in promise) Error: Number Of Employees Is Not 4
//    at main.js:47:20
//    at new Promise (<anonymous>)
//    at main.js:42:19
// (anonymous) @ main.js:47
// (anonymous) @ main.js:42
// Promise.then (async)
// (anonymous) @ main.js:51

// Uncaught (in promise) Error: Number Of Employees Is Not 4
//    at main.js:47:20
//    at new Promise (<anonymous>)
//    at main.js:42:19
// (anonymous) @ main.js:47
// (anonymous) @ main.js:42
// Promise.then (async)
// (anonymous) @ main.js:56

// Uncaught (in promise) Error: Number Of Employees Is Not 4
//    at main.js:47:20
//    at new Promise (<anonymous>)
//    at main.js:42:19
// (anonymous) @ main.js:47
// (anonymous) @ main.js:42
// Promise.then (async)
// (anonymous) @ main.js:61

// ---------------------------------------------------------------------

/* const myPromise = new Promise((resolveFunction, rejectFunction) => {
  let employees = [];
  if (employees.length === 4) {
    resolveFunction(employees);
  } else {
    rejectFunction("Number Of Employees Is Not 4");
  }
});

myPromise.then((resolveValue) => {
  resolveValue.length = 2;
  return resolveValue;
});

myPromise.then((resolveValue) => {
  resolveValue.length = 1;
  return resolveValue;
});

myPromise.then((resolveValue) => {
  console.log(`The Choosen Emplyee Is ${resolveValue}`);
}); */

// - Output

// Uncaught (in promise) Number Of Employees Is Not 4
//  Promise.then (async)
//  (anonymous) @ main.js:105

// Uncaught (in promise) Number Of Employees Is Not 4
//  Promise.then (async)
//  (anonymous) @ main.js:110

// Uncaught (in promise) Number Of Employees Is Not 4
//  Promise.then (async)
//  (anonymous) @ main.js:115

// ---------------------------------------------------------------------

/* const myPromise = new Promise((resolveFunction, rejectFunction) => {
  let employees = [];
  if (employees.length === 4) {
    resolveFunction(employees);
  } else {
    rejectFunction(Error("Number Of Employees Is Not 4"));
  }
})
  .then((resolveValue) => {
    resolveValue.length = 2;
    return resolveValue;
  })
  .then((resolveValue) => {
    resolveValue.length = 1;
    return resolveValue;
  })
  .then((resolveValue) => {
    console.log(`The Choosen Emplyee Is ${resolveValue}`);
  }); */

// - Output

// Uncaught (in promise) Error: Number Of Employees Is Not 4
//     at main.js:140:20
//     at new Promise (<anonymous>)
//     at main.js:135:19
// (anonymous) @ main.js:140
// (anonymous) @ main.js:135
// Promise.then (async)
// (anonymous) @ main.js:151

// ---------------------------------------------------------------------

const myPromise = new Promise((resolveFunction, rejectFunction) => {
  let employees = [];
  if (employees.length === 4) {
    resolveFunction(employees);
  } else {
    rejectFunction(Error("Number Of Employees Is Not 4"));
  }
})
  .then((resolveValue) => {
    resolveValue.length = 2;
    return resolveValue;
  })
  .then((resolveValue) => {
    resolveValue.length = 1;
    return resolveValue;
  })
  .then((resolveValue) => {
    console.log(`The Choosen Emplyee Is ${resolveValue}`);
  })
  .catch((rejectReason) => console.log(rejectReason))
  .finally(console.log("The Operation Is Done"));

// - Output

// The Operation Is Done

// Error: Number Of Employees Is Not 4
//     at main.js:173:20
//     at new Promise (<anonymous>)
//     at main.js:168:19
