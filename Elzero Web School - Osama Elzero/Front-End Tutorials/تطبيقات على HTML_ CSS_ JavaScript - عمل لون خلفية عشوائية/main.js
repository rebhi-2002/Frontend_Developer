/*
  Practice
  - Random Background Color
*/

// let test = ["A", "B", "C"];

// console.log(Math.random());
// console.log(Math.random() * test.length);
// Math.ceil(2.892290840846585); // 3
// Math.floor(2.892290840846585); // 2

// console.log(Math.floor(Math.random() * test.length)); // 0 or 1 or 2

/* =================================================================================== */

// let test = ["A", "B", "C", "D"];
// console.log(Math.floor(Math.random() * test.length)); // 0 or 1 or 2 or 3

/* =================================================================================== */

// let test = ["A", "B", "C", "D"];

// console.log(test[Math.floor(Math.random() * test.length)]); // A or B or C or D

/* =================================================================================== */

// #fd34f7 FF00FF

let hexArray = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
let colorParts = [];

for (let i = 0; i < 6; i++) {
  colorParts.push(hexArray[Math.floor(Math.random() * hexArray.length)]);
}

let finalColor = `#${colorParts.join("")}`;

document.body.append(finalColor);
document.body.style.backgroundColor = finalColor;
