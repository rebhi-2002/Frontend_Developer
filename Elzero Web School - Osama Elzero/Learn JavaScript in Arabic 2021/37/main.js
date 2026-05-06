/*
  If Challenge
*/

let a = 10;

if (a < 10) {
  console.log(10);
} else if (a >= 10 && a <= 40) {
  console.log("10 To 40");
} else if (a > 40) {
  console.log("> 40");
} else {
  console.log("Unknown");
}

a < 10
  ? console.log(10)
  : a >= 10 && a <= 40
  ? console.log("10 To 40")
  : a > 40
  ? console.log("> 40")
  : console.log("Unknown");

// Write With Ternary If Syntax

let st = "Elzero Web School";

if ("???" === "34") {
  console.log("Good");
}

// W Position May Change
if ("???" === "W") {
  console.log("Good");
}

if ("???" !== "String") {
  console.log("Good");
}

if ("???" === "Number") {
  console.log("Good");
}

if ("???" === "ElzeroElzero") {
  console.log("Good");
}
