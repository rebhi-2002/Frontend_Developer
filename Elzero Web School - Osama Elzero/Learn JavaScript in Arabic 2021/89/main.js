/*
  DOM [Create Elements]
  - createElement
  - createComment
  - createTextNode
  - createAttribute
  - appendChild
*/

let myElement = document.createElement("div");
let myAttr = document.createAttribute("data-custom");
let myText = document.createTextNode("Product One");
let myComment = document.createComment("This Is Div");

myElement.className = "product"; // <div class="product"></div>
myElement.setAttributeNode(myAttr); // <div data-custom></div>
myElement.setAttribute("data-test", "Testing"); // <div data-test="Testing"></div>

// Append Comment To Element
myElement.appendChild(myComment); // <div><!--This Is Div--></div>

// Append Text To Element
myElement.appendChild(myText); // <div>Product One</div>

// Append Element To Body
document.body.appendChild(myElement);

//console.log(myElement);
/*
  <div class="product" data-custom data-test="Testing">
    <!--This Is Div-->
    "Product One"
  </div>
*/
