/*
  DOM
  - What Is DOM
  - DOM Selectors
  --- Find Element By ID
  --- Find Element By Tag Name
  --- Find Element By Class Name
  --- Find Element By CSS Selectors
  --- Find Element By Collection
  ------ title
  ------ body
  ------ images
  ------ forms
  ------ links
*/

let myIdElement = document.getElementById("my-div");
let myTagElements = document.getElementsByTagName("p");
let myClassElement = document.getElementsByClassName("my-span");
let myQueryElement_1 = document.querySelector(".special");
let myQueryElement_2 = document.querySelector("#my-div");
let myQueryElement_3 = document.querySelector(".my-span");
let myQueryAllElement = document.querySelectorAll(".my-span");

console.log(myIdElement); // <div id="my-div">Hello Div</div>

console.log(myTagElements); // HTMLCollection(2) [p, p]
console.log(myTagElements[1]); // <p>Hello Paragraph 2</p>
console.log(myTagElements[1].innerHTML); // Hello Paragraph 2
//myTagElements[1].innerHTML = "Test"; // <p>Test</p>

console.log(myClassElement); // HTMLCollection(2) [span.my-span.special, span.my-span]
console.log(myClassElement[1]); // <span class="my-span">My Span 2</span>

console.log(myQueryElement_1); // <span class="my-span special">My Span 1</span>
console.log(myQueryElement_2); // <div id="my-div">Hello Div</div>
console.log(myQueryElement_3); // <span class="my-span special">My Span 1</span>

console.log(myQueryAllElement); // NodeList(2) [span.my-span.special, span.my-span]
console.log(myQueryAllElement[1]); // <span class="my-span">My Span 2</span>

console.log(document.title); // Learn JavaScript
console.log(document.body); // <body>...</body>
console.log(document.forms); // HTMLCollection(2) [form, form]
console.log(document.forms[0]); // <form action>...</form>
console.log(document.forms[0].one); // <input type="text" name="one" value="Hello" />
console.log(document.forms[0].one.value); // Hello
console.log(document.links); // HTMLCollection(2) [a, a]
console.log(document.links[1]); // <a href="https://facebook.com">Facebook</a>
console.log(document.links[1].href); // https://facebook.com/
