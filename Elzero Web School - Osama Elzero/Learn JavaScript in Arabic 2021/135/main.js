/*
  Regular Expression

  Syntax
  /pattern/modifier(s);
  new RegExp("pattern", "modifier(s)")

  Modifiers => Flags
  i => case-insensitive
  g => global
  m => Multilines

  Search Methods
  - match(Pattern)

  Match
  -- Matches A String Against a Regular Expression Pattern
  -- Returns An Array With The Matches
  -- Returns null If No Match Is Found
*/

let myString = "Hello Elzero Web School I Love elzero";

// let regex = /Elzero/;
// console.log(myString.match(regex)); // ['Elzero', index: 6, input: 'Hello Elzero Web School I Love elzero', groups: undefined]
// console.log(myString.match(/Elzero/)); // ['Elzero', index: 6, input: 'Hello Elzero Web School I Love elzero', groups: undefined]

// let regex = /elzero/;
// console.log(myString.match(regex)); // ['elzero', index: 31, input: 'Hello Elzero Web School I Love elzero', groups: undefined]

// let regex = /elzero/i;
// console.log(myString.match(regex)); // ['Elzero', index: 6, input: 'Hello Elzero Web School I Love elzero', groups: undefined]

// let regex = /elzero/gi;
// console.log(myString.match(regex)); // (2) ['Elzero', 'elzero']

// let regex = /elzero/gi;
// console.log(myString.match(regex)); // (2) ['Elzero', 'elzero']

// let regex = /elzeros/gi;
// console.log(myString.match(regex)); // null

let regex = new RegExp("elzero", "ig");
console.log(myString.match(regex)); // (2) ['Elzero', 'elzero']
console.log(myString.match(new RegExp("elzero", "ig"))); // (2) ['Elzero', 'elzero']
