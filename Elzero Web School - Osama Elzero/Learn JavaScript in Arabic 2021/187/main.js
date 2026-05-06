/*
  Async & Await With Try, Catch, Finally
*/

/* =============================================================================== *|

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Iam The Good Promise");
  }, 3000);
});

async function readData() {
  console.log("Before Promise");
  try {
    console.log(await myPromise);
  } catch (reason) {
    console.log(`Reason: ${reason}`);
  } finally {
    console.log("After Promise");
  }
}
readData();

// "https://api.github.com/users/elzerowebschool/repos"

// Before Promise
// Iam The Good Promise
// After Promise

/* =============================================================================== *|

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Iam The Bad Promise");
  }, 3000);
});

async function readData() {
  console.log("Before Promise");
  try {
    console.log(await myPromise);
  } catch (reason) {
    console.log(`Reason: ${reason}`);
  } finally {
    console.log("After Promise");
  }
}
readData();

// "https://api.github.com/users/elzerowebschool/repos"

// Before Promise
// Reason: Iam The Bad Promise
// After Promise

/* =============================================================================== */

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Iam The Good Promise");
  }, 3000);
});

async function fetchData() {
  console.log("Before Fetch");
  try {
    let myData = await fetch(
      "https://api.github.com/users/elzerowebschool/repos"
    );
    /* console.log(myData); */
    /* console.log(myData.json()); */
    console.log(await myData.json());
  } catch (reason) {
    console.log(`Reason: ${reason}`);
  } finally {
    console.log("After Fetch");
  }
}
fetchData();
