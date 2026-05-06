/*
  Regular Expression

  Ranges

  - Part 1
  (X|Y) => X Or Y
  [0-9] => 0 To 9
  [^0-9] => Any Character Not 0 To 9
  Practice

  - Part 2
  [a-z]
  [^a-z]
  [A-Z]
  [^A-Z]
  [abc]
  [^abc]

*/

// let tld = "Com Net Org Info Code Io";
// let tldRe = /(org|info|io)/i;
// console.log(tld.match(tldRe)); // (2) ['Org', 'Org', index: 8, input: 'Com Net Org Info Code Io', groups: undefined]

// let tld = "Com Net Org Info Code Io";
// let tldRe = /(info|org|io)/i;
// console.log(tld.match(tldRe)); // (2) ['Org', 'Org', index: 8, input: 'Com Net Org Info Code Io', groups: undefined]

let tld = "Com Net Org Info Code Io";
let tldRe = /(info|org|io)/gi;
console.log(tld.match(tldRe)); // (3) ['Org', 'Info', 'Io']

// let nums = "12345678910";
// let numsRe = /[0-9]/g;
// console.log(nums.match(numsRe)); // (11) ['1', '2', '3', '4', '5', '6', '7', '8', '9', '1', '0']

let nums = "12345678910";
let numsRe = /[0-2]/g;
console.log(nums.match(numsRe)); // (4) ['1', '2', '1', '0']

let notNums = "12345678910";
let notNsRe = /[^0-2]/g;
console.log(notNums.match(notNsRe)); // (7) ['3', '4', '5', '6', '7', '8', '9']

let specialNums = "1!2@3#4$5%678910";
let specialNumsRe = /[^0-9]/g;
console.log(specialNums.match(specialNumsRe)); // (5) ['!', '@', '#', '$', '%']

let practice = "Os1 Os1Os Os2 Os8 Os8Os";
let practiceRe = /Os[5-9]Os/g;
console.log(practice.match(practiceRe)); // ['Os8Os']
