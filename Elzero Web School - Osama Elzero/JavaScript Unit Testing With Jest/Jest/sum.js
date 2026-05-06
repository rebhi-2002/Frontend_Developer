/*
const theSum = (num) => {
  return num;
};

module.exports = theSum;
*/

/*
const theSum = (num1, num2) => {
  return num1 + num2;
};

module.exports = theSum;
*/

/*
const theSum = (num1, num2 = 0) => {
  return num1 + num2;
};

module.exports = theSum;
*/

/*
const theSum = (num1, num2) => {
  return num1 + (num2 || null);
};

module.exports = theSum;
*/

/*
const theSum = (num1, num2, num3) => {
  return num1 + (num2 || null) + (num3 || null);
};

module.exports = theSum;
*/

/*
const theSum = (num1, num2, num3) => {
  return (num1 || 0) + (num2 || null) + (num3 || null);
};

module.exports = theSum;
*/

/*
const theSum = (num1, num2, num3, num4) => {
  return (num1 || 0) + (num2 || null) + (num3 || null) + (num4 || null);
};

module.exports = theSum;
*/

/*
const theSum = (...numbers) => {
  // return args.reduce((previousValue, currentValue) => {
  //   return previousValue + currentValue;
  // });
  return numbers.reduce((pv, cv) => pv + cv);
};

module.exports = theSum;
*/

// const theSum = (...numbers) => {
//   return numbers.reduce((pv, cv) => pv + cv, 0); // initialValue: 0
// };

/*
  JSDoc: JavaScript Documentation
*/

/*
  theSum Function
  [1] Return 0 If No Number Passed
  [2] Return The Number If Its Only The Number Passed
  [3] If Theres 2 Numbers It Add Number 1 + 2
  [4] If Theres 3 Numbers It Add Number 1 + 2 + 3
  [5] If You have Any Number Of Numbers It Will Sum All The Numbers
*/

// ES6:
const theSum = (...numbers) => numbers.reduce((pv, cv) => pv + cv, 0); // initialValue: 0;

module.exports = theSum;
