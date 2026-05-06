/*
  - forEach
  --- method executesa provided function once for each array element.

  Syntax forEach(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array => The current Array

  Note
  - Doesnt Return Anything [Undefined]
  - Break Will Not Break The Loop
*/

// -------------------------------------------------------

/* let allLis = document.querySelectorAll("ul li");

//console.log(allLis);

allLis.forEach(function (ele) {
  //console.log(ele.innerHTML);
  //console.log(ele);
  ele.onclick = function () {
    //console.log(this);
    this.classList.add("active"); // in HTML
  };
}); */

// -------------------------------------------------------

/* let allLis = document.querySelectorAll("ul li");

allLis.forEach(function (ele) {
  ele.onclick = function () {
    // Remove Active class From All Elements
    allLis.forEach(function (ele) {
      ele.classList.remove("active");
    });
    // Add Active Class To This Element
    this.classList.add("active"); // in HTML
  };
}); */

// -------------------------------------------------------

let allLis = document.querySelectorAll("ul li");
let allDivs = document.querySelectorAll(".content div");

allLis.forEach(function (ele) {
  ele.onclick = function () {
    // Remove Active class From All Elements
    allLis.forEach(function (ele) {
      ele.classList.remove("active");
    });
    // Add Active Class To This Element
    this.classList.add("active"); // in HTML
    // Hide All Divs
    allDivs.forEach(function (ele) {
      ele.style.display = "none";
    });
  };
});
