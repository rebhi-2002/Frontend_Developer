/* let title = "Hello Elzero";
let desc = "Elzero Web School";
let date = "25/10"; */
let title = "Hello Elzero",
  desc = "Elzero Web School",
  date = "25/10";

let markUp = `
  <div class="card">
    <h3>${title}</h3>
    <p>${desc}</p>
    <span>${date}</span>
  </div>
`;

document.write(markUp.repeat(4));
