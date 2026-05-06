/* ======================================================================= *|

// Solution_1

function convert(n) {
  // Convert To String
  let str = n.toString();

  // Convert To Array
  let arr = str.split("");

  // Convert All Elements To Number
  arr = arr.map((x) => parseInt(x));
  arr = arr.map((x) => +x);

  // Reverse The Array
  arr = arr.reverse();

  return arr;
}

/* ======================================================================= *|

// Arrow Function Version

function convert(n) {
  return n
    .toString()
    .split("")
    .map((x) => +x)
    .reverse();
}

/* ======================================================================= *|

// Solution_2

function convert(n) {
  // Convert To String
  let str = n.toString();

  // Create Empty Array
  let emptyArray = [];

  // Loop On String
  for (let i = 0; i < str.length; i++) {
    emptyArray.push(+str[i]);
  }

  // Reverse Array
  let result = emptyArray.reverse();

  return result;
}

/* ======================================================================= */

// Solution_3

function convert(n) {
  // Convert To String
  let str = n.toString();

  // Create Empty Array
  let emptyArray = [];

  // Loop On String
  for (let i = 0; i < str.length; i++) {
    emptyArray.unshift(+str[i]);
  }

  // [1, 2, 3, 4] => push
  // [4, 3, 2, 1] => unshift => array كل عنصر جديد بييجي بضيفه في أول ال

  return emptyArray;
}

/* ======================================================================= */

console.log(convert(564987654)); // [4, 5, 6, 7, 8, 9, 4, 6, 5]
console.log(convert(529132)); // [2, 3, 1, 9, 2, 5];
