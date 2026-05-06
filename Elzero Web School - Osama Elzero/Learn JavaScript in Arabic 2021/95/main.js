/*
  DOM [Events Simulation]
  - classList
  --- length
  --- contains
  --- item(index)
  --- add : (method) DOMTokenList.add(...tokens: string[]): void
  --- remove : (method) DOMTokenList.remove(...tokens: string[]): void
  --- toggle : (method) DOMTokenList.toggle(token: string, force?: boolean | undefined): boolean
*/

let element = document.getElementById("my-div");

console.log(element.classList); // DOMTokenList(4) ['one', 'two', 'show', 'test', value: 'one two show test']
console.log(typeof element.classList); // object
console.log(element.classList.contains("osama")); // false
console.log(element.classList.contains("show")); // true
console.log(element.classList.item("0")); // one
console.log(element.classList.item("3")); // test

element.onclick = function () {
  this.classList.add("add-one", "add-two"); // <div id="my-div" class="one two show test add-one add-two">Div With Many Classes</div>
};

element.onclick = function () {
  this.classList.remove("one", "two"); // <div id="my-div" class="show test">Div With Many Classes</div>
};

element.onclick = function () {
  this.classList.remove("one", "three"); // <div id="my-div" class="two show test">Div With Many Classes</div>
};

element.onclick = function () {
  this.classList.toggle("osama"); // <div id="my-div" class="one two show test osama">Div With Many Classes</div>
  // remove و add هيبحث عن الكلاس اذا موجود هيحذفه و اذا مش موجود هيضيفه يعني بعمل
};

element.onclick = function () {
  this.classList.toggle("show"); // <div id="my-div" class="one two test">Div With Many Classes</div>
};
