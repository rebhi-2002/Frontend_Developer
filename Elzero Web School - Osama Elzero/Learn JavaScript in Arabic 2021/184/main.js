/*
  Promise
  - All
  - All Settled
  - Race
*/

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});

Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues) // (3) ['Iam The First Promise', 'Iam The Second Promise', 'Iam The Third Promise']
);

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Third Promise");
  }, 2000);
});

Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`) // Rejected: Iam The Third Promise
);

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});

Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`) // Rejected: Iam The First Promise
);

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});

Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`) // Rejected: Iam The Second Promise
);

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});

// Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

Promise.allSettled([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
);

/*
(3) [{…}, {…}, {…}]
 0: {status: 'fulfilled', value: 'Iam The First Promise'}
 1: {status: 'fulfilled', value: 'Iam The Second Promise'}
 2: {status: 'fulfilled', value: 'Iam The Third Promise'}
 length: 3
 [[Prototype]]: Array(0)
*/

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Third Promise");
  }, 2000);
});

// Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

Promise.allSettled([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
);

/*
(3) [{…}, {…}, {…}]
 0: {status: 'fulfilled', value: 'Iam The First Promise'}
 1: {status: 'fulfilled', value: 'Iam The Second Promise'}
 2: {status: 'rejected', reason: 'Iam The Third Promise'}
 length: 3
 [[Prototype]]: Array(0)
*/

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Third Promise");
  }, 2000);
});

// Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

// Promise.allSettled([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

Promise.race([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`) // Iam The Second Promise
);

/* ================================================================================ *|

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 5000);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});

// Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

// Promise.allSettled([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

Promise.race([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`) // Iam The Second Promise
);

/* ================================================================================ */

const myFirstPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The First Promise");
  }, 500);
});
const mySecondPromise = new Promise((res, rej) => {
  setTimeout(() => {
    rej("Iam The Second Promise");
  }, 1000);
});
const myThirdPromise = new Promise((res, rej) => {
  setTimeout(() => {
    res("Iam The Third Promise");
  }, 2000);
});

// Promise.all([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

// Promise.allSettled([myFirstPromise, mySecondPromise, myThirdPromise]).then(
//   (resolvedValues) => console.log(resolvedValues),
//   (rejectedValues) => console.log(`Rejected: ${rejectedValues}`)
// );

Promise.race([myFirstPromise, mySecondPromise, myThirdPromise]).then(
  (resolvedValues) => console.log(resolvedValues),
  (rejectedValues) => console.log(`Rejected: ${rejectedValues}`) // Iam The First Promise
);

/* ================================================================================ */
