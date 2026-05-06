/*
  Loop Challenge
*/

let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"];
let myEmployees = [
  "Amgad",
  "Samah",
  "Ameer",
  "Omar",
  "Othman",
  "Amany",
  "Samia",
  "Anwar",
];

document.write(`<div>We Have X Admins</div>`);
document.write(`<div>We Have 3 Admins</div>`);
document.write(`<hr />`);
for (let i = 0; i < myAdmins.length; i++) {
  if (myAdmins[i] === "Stop") {
    break;
  }
  document.write(`<div>The Admin For Team ${i + 1} Is ${myAdmins[i]}`);
  document.write(`<h3>Team Members: </h3>`);
  for (let j = 0; j < myEmployees.length; j++) {
    if (myEmployees[j][0] === "A") {
      document.write(`<p>- ${j + 1} ${myEmployees[j]}</p>`);
    }
  }
  document.write(`</div>`);
  document.write(`<hr />`);
}
