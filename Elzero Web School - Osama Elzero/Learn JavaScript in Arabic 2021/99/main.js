/*
  DOM [Cloning]
  - cloneNode(Deep)
*/

/* let myP = document.querySelector("p");
let myDiv = document.querySelector("div");

myDiv.appendChild(myP); */

// -----------------------------------------------------

/* let myP = document.querySelector("p").cloneNode(); // let myP = document.querySelector("p").cloneNode(false);
let myDiv = document.querySelector("div");

myDiv.appendChild(myP); */

// -----------------------------------------------------

/* let myP = document.querySelector("p").cloneNode(true);
let myDiv = document.querySelector("div");

myDiv.appendChild(myP); */

// -----------------------------------------------------

/* let myP = document.querySelector("p").cloneNode();
let myDiv = document.querySelector("div");

console.log(myP); // <p id="my-p" class="my-p"></p>
myDiv.appendChild(myP); */

// -----------------------------------------------------

let myP = document.querySelector("p").cloneNode(true);
let myDiv = document.querySelector("div");

myP.id = `${myP.id}-clone`;
myDiv.appendChild(myP);
