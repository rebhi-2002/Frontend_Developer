/*
  Async
  - Async Before Function Mean This Function Return A Promise
  - Async And Await Help In Creating Asynchronous Promise Behavior With Cleaner Style
*/

/* ========================================================================== *|

function getData() {
  return new Promise((res, rej) => {
    let users = ["Osama"];
    if (users.length > 0) {
      res("Users Found");
    } else {
      rej("No Users Found");
    }
  });
}

getData().then(
  (resolvedValue) => console.log(resolvedValue), // Users Found
  (rejectedValue) => console.log("Rejected " + rejectedValue)
);

/* ========================================================================== *|

function getData() {
  return new Promise((res, rej) => {
    let users = [];
    if (users.length > 0) {
      res("Users Found");
    } else {
      rej("No Users Found");
    }
  });
}

getData().then(
  (resolvedValue) => console.log(resolvedValue),
  (rejectedValue) => console.log("Rejected " + rejectedValue) // Rejected No Users Found"
);

/* ========================================================================== *|

function getData() {
  let users = [];
  if (users.length > 0) {
    return Promise.resolve("Users Found");
  } else {
    return Promise.reject("No Users Found");
  }
}

getData().then(
  (resolvedValue) => console.log(resolvedValue),
  (rejectedValue) => console.log("Rejected " + rejectedValue) // Rejected No Users Found
);

/* ========================================================================== *|

function getData() {
  let users = ["Osama"];
  if (users.length > 0) {
    return Promise.resolve("Users Found");
  } else {
    return Promise.reject("No Users Found");
  }
}

getData().then(
  (resolvedValue) => console.log(resolvedValue), // Users Found
  (rejectedValue) => console.log("Rejected " + rejectedValue)
);

/* ========================================================================== *|

function getData() {
  let users = ["Osama"];
  if (users.length > 0) {
    return "Users Found";
  } else {
    // return "No Users Found";
    throw new Error("No Users Found");
  }
}

console.log(getData()); // Users Found

// getData().then(
//   (resolvedValue) => console.log(resolvedValue),
//   (rejectedValue) => console.log("Rejected " + rejectedValue)
// );

/* ========================================================================== *|

function getData() {
  let users = [];
  if (users.length > 0) {
    return "Users Found";
  } else {
    throw new Error("No Users Found");
  }
}

console.log(getData());

/*
Uncaught Error: No Users Found
  at getData (main.js:102:11)
  at main.js:106:13
*/

// getData().then(
//   (resolvedValue) => console.log(resolvedValue),
//   (rejectedValue) => console.log("Rejected " + rejectedValue)
// );

/* ========================================================================== *|

async function getData() {
  let users = ["Osama"];
  if (users.length > 0) {
    return "Users Found";
  } else {
    // return "No Users Found";
    throw new Error("No Users Found");
  }
}

console.log(getData());

//Promise {<fulfilled>: 'Users Found'}
//  [[Prototype]]: Promise
//  [[PromiseState]]: "fulfilled"
//  [[PromiseResult]]: "Users Found"

getData().then(
  (resolvedValue) => console.log(resolvedValue), // Users Found
  (rejectedValue) => console.log("Rejected " + rejectedValue)
);

/* ========================================================================== *|

async function getData() {
  let users = [];
  if (users.length > 0) {
    return "Users Found";
  } else {
    throw new Error("No Users Found");
  }
}

console.log(getData());

//Promise {<rejected>: Error: No Users Found
//  at getData (http://127.0.0.1:5500/185/main.js:108:11)
//  at http://127.0…}
//  [[Prototype]]: Promise
//  [[PromiseState]]: "rejected"
//  [[PromiseResult]]: Error: No Users Found at getData (http://127.0.0.1:5500/185/main.js:108:11) at http://127.0.0.1:5500/185/main.js:112:13

getData().then(
  (resolvedValue) => console.log(resolvedValue),
  (rejectedValue) => console.log("Rejected " + rejectedValue) // Rejected Error: No Users Found
);

/* ========================================================================== */
