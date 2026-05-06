/*
  BOM [Events]
  - Validate From Practice
  - Prevent Default
*/

/* document.links[0].onmouseenter = function (event) {
  console.log(event);
}; */

// -------------------------------------------------------------

/* document.links[0].onclick = function (event) {
  console.log(event);
  event.preventDefault(); // الإفتراضي event إمنع تصرف ال
}; */

// -------------------------------------------------------------

let userInput = document.querySelector("[name='username']");
let ageInput = document.querySelector("[name='age']");

/* console.log(userInput);
console.log(ageInput); */

document.forms[0].onsubmit = function (e) {
  let userValid = false; // Default Validation For User => فاضية ومحدش كتب فيها حاجة form ال
  let ageValid = false;

  /* console.log(userInput.value);
  console.log(userInput.value.length); */

  if (userInput.value !== "" && userInput.value.length <= 10) {
    //console.log("Valid");
    userValid = true;
  }

  if (ageInput.value !== "") {
    ageValid = true;
  }

  if (userValid === false || ageValid === false) {
    e.preventDefault();
  }
};
