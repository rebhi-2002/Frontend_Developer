/*
  DOM [Get / Set Elements Content And Attributes]
  - innerHTML
  - textContent
  - Change Attributes Directly
  - Change Attributes With Methods
  --- getAttribute
  --- setAttribute

  Search
  - innerText
*/

let myElement = document.querySelector(".js");

console.log(myElement.innerHTML); // JavaScript <span>Div</span> &lt;span&gt;
console.log(myElement.textContent); // JavaScript Div <span>

myElement.innerHTML = "Text From <span>Main.js</span> File"; // Text From Main.js File
myElement.textContent = "Text From <span>Main.js</span> File"; // Text From <span>Main.js</span> File

document.images[0].src = "https://google.com";
document.images[0].alt = "Alternate";
document.images[0].title = "Picture";
document.images[0].id = "pic";
document.images[0].className = "img";
// <img src="https://google.com" alt="Alternate" title="Picture" id="pic" class="img" />

let myLink = document.querySelector(".link");

console.log(myLink.getAttribute("class")); // link
console.log(myLink.getAttribute("href")); // #

console.log(myLink.setAttribute("href", "https://twitter.com")); // <a class="link" href="https://twitter.com">Google</a>
console.log(myLink.setAttribute("title", "Twitter")); // <a class="link" href="https://twitter.com" title="Twitter">Google</a>
