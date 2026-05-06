/*
  Function - Random Argument Challenge
  ====================================
  Create Function showDetails
  Function Accept 3 Parameters [a,b,c]
  Data Types For Info Is
  - String => Name
  - Number => Age
  - Boolean => Status
  Argument Is Random
  Data Is Not Sorted Output Depend On Data Types
  - Use Ternary Conditional Operator
*/

/* showDetails("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
showDetails(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
showDetails(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
showDetails(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire" */

function showDetails(a, b, c) {
  document.write(`<div>`);
  if (typeof a === "string") {
    document.write(`<p>Hello ${a}</p>`);
  } else if (typeof a === "number") {
    document.write(`<p>Your Age Is ${a}</p>`);
  } else if (typeof a === "boolean") {
    if (a === true) {
      document.write(`<p>You Are Available For Hire</p>`);
    } else if (a === false) {
      document.write(`<p>You Are No Available For Hire</p>`);
    }
  }
  if (typeof b === "string") {
    document.write(`<p>Hello ${b}</p>`);
  } else if (typeof b === "number") {
    document.write(`<p>Your Age Is ${b}</p>`);
  } else if (typeof b === "boolean") {
    if (b === true) {
      document.write(`<p>You Are Available For Hire</p>`);
    } else if (b === false) {
      document.write(`<p>You Are No Available For Hire</p>`);
    }
  }
  if (typeof c === "string") {
    document.write(`<p>Hello ${c}</p>`);
  } else if (typeof c === "number") {
    document.write(`<p>Your Age Is ${c}</p>`);
  } else if (typeof c === "boolean") {
    if (c === true) {
      document.write(`<p>You Are Available For Hire</p>`);
    } else if (c === false) {
      document.write(`<p>You Are No Available For Hire</p>`);
    }
  }
  document.write(`</div>`);
}

document.write(`<hr/>`);
showDetails("Osama", 38, true);
document.write(`<hr/>`);
showDetails(38, "Osama", true);
document.write(`<hr/>`);
showDetails(true, 38, "Osama");
document.write(`<hr/>`);
showDetails(false, "Osama", 38);
document.write(`<hr/>`);
