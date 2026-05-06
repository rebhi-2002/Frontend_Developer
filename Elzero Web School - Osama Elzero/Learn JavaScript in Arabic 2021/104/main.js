/*
  BOM [Browser Object Model]
  - setTimeout(Function, Timeout, Additional Params)
  - clearTimeout(Identifier)
*/

/* setTimeout(function () {
  console.log(`Msg`);
}, 3000); */

// ---------------------------------------------

/* setTimeout(sayMsg, 3000);

function sayMsg() {
  console.log(`Iam Message`);
} */

// ---------------------------------------------

/* setTimeout(sayMsg, 3000, "Osama", 38);

function sayMsg(user, age) {
  console.log(`Iam Message For ${user} His Age Is: ${age}`); // Iam Message For Osama His Age Is: 38
} */

// ---------------------------------------------

let counter = setTimeout(sayMsg, 3000);

function sayMsg() {
  console.log(`Iam Message`);
}

// console.log(counter); // 1

let btn = document.querySelector("button");

btn.onclick = function () {
  clearTimeout(counter);
  // clearTimeout(1);
};
