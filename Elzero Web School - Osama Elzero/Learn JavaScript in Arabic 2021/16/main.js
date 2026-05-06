/*
  Template Literals (Template Strings)
*/

let a = "We Love";
let b = "JavaScript";
let c = "And";
let d = "Programming";

console.log(a, b, c, d);
// We Love JavaScript And Programming

console.log(a + " " + b + c + " " + d);
// We Love JavaScriptAnd Programming

console.log(a + " " + b + "\n" + c + " " + d);
// We Love JavaScript
// And Programming

console.log(a + ' "" ' + b + "\n" + c + " " + d);
// We Love "" JavaScript
// And Programming

// ES 6

console.log(`${a} ${b} ${c} ${d}`);
//We Love JavaScript And Programming

console.log(`${a} ${b}
${c} ${d}`);
// We Love JavaScript
// And Programming

console.log(`${a} "" ${b}
${c} ${d}`);
// We Love "" JavaScript
// And Programming

console.log(`${a} "" '' \\ ${b}
${c} ${d}`);
// We Love "" '' \ JavaScript
// And Programming

console.log(`${a} "" '' \\ ${100 * 50}
${c} ${d}`);
// We Love "" '' \ 5000
// And Programming

let title = "Elzero";
let desc = "Elzero Web School";

let markUp = `
  <div class ="card">
    <div class="child">
      <h2>${title}</h2>
      <p>${desc}</p>
    </div>
  </div>
`;

document.write(markUp);
