/*
  Loop
  - Loop On Sequences
*/

// let myFriends = ["Osama", "Ahmed", "Sayed", "Ali", "Amira"];

/* console.log(myFriends[0]);
console.log(myFriends[1]);
console.log(myFriends[2]);
console.log(myFriends[3]);
console.log(myFriends[4]); */

// for (let i = 0; i < 5; i++) { console.log(myFriends[i]); }

// -------------------------------------------------------------------------

/* let myFriends = ["Osama", "Ahmed", "Sayed", "Ali"];
for (let i = 0; i < 5; i++) { console.log(myFriends[i]); } */

// -------------------------------------------------------------------------

/* let myFriends = ["Osama", "Ahmed", "Sayed", "Ali"];
for (let i = 0; i < myFriends.length; i++) { console.log(myFriends[i]); } */

// -------------------------------------------------------------------------

let myFriends = [1, 2, "Osama", "Ahmed", 3, 4, "Sayed", 6, "Ali"];
let onlyNames = [];

/* if (typeof myFriends[0] === "string") {
  onlyNames.push(myFriends[0]);
}
if (typeof myFriends[1] === "string") {
  onlyNames.push(myFriends[1]);
}
if (typeof myFriends[2] === "string") {
  onlyNames.push(myFriends[2]);
}
if (typeof myFriends[3] === "string") {
  onlyNames.push(myFriends[3]);
}

console.log(onlyNames); // ['Osama', 'Ahmed'] */

for (let i = 0; i < myFriends.length; i++) {
  if (typeof myFriends[i] === "string") {
    onlyNames.push(myFriends[i]);
  }
}
console.log(onlyNames); // ['Osama', 'Ahmed', 'Sayed', 'Ali']
