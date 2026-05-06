/*
  DOM [Traversing]
  - nextSibling
  - previousSibling
  - nextElementSibling
  - previousElementSibling
  - parentElement
*/

let span = document.querySelector(".two");

// console.log(span.nextSibling); // <!-- comment -->
// console.log(span.nextElementSibling); // <span class="three">Three</span>
// console.log(span.nextElementSibling.remove()); // undefined => undefined مش هترجعلنا حاجة تنطبع ف جاب remove حاجة وهينا ال console على شان احنا بنطبع في ال

// console.log(span.previousElementSibling); // <span class="one">One</span>
// console.log(span.previousSibling); // <!-- comment -->

console.log(span.parentElement); // <div id="my-div">...</div>

span.onclick = function () {
  //span.parentElement.remove();
  span.parentElement.style.opacity = "0";
};
