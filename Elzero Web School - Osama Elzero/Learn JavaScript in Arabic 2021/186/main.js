/*
  Await
  - Await Works Only Inside Asnyc Functions
  - Await Make JavaScript Wait For The Promise Result
  - Await Is More Elegant Syntax Of Getting Promise Result
*/

/* ========================================================================== *|

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Iam The Good Promise");
  }, 3000);
});

function readData() {
  console.log("Before Promise");
  myPromise.then((resolvedValue) => console.log(resolvedValue));
  console.log("After Promise");
}

readData();

// Before Promise
// After Promise
// Iam The Good Promise

/* ========================================================================== *|

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Iam The Good Promise");
  }, 3000);
});

async function readData() {
  console.log("Before Promise");
  // myPromise.then((resolvedValue) => console.log(resolvedValue));
  console.log(await myPromise);
  console.log("After Promise");
}

readData();

// Before Promise
// Iam The Good Promise
// After Promise

/* ========================================================================== *|

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(Error("Iam The Bad Promise"));
  }, 3000);
});

async function readData() {
  console.log("Before Promise");
  // myPromise.then((resolvedValue) => console.log(resolvedValue));
  console.log(await myPromise.catch((err) => err));
  console.log("After Promise");
}

readData();

// Before Promise
// Error: Iam The Bad Promise
// After Promise

/* ========================================================================== */

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("Iam The Good Promise");
    reject(Error("Iam The Bad Promise"));
  }, 3000);
});

async function readData() {
  console.log("Before Promise");
  // myPromise.then((resolvedValue) => console.log(resolvedValue));
  // console.log(await myPromise);
  console.log(await myPromise.catch((err) => err));
  console.log("After Promise");
}

readData();

// Before Promise
// Error: Iam The Bad Promise
// After Promise
