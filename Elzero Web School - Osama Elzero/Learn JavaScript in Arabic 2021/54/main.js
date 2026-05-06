/*
  Loop
  - While
*/

let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];

let index = 0;

/* while (index < 10) {
  console.log(index);
  index += 1;
  if (index === 3) {
    break;
  }
} */

/* while (true) {
  console.log(index);
  index += 1;
  if (index === 3) {
    break;
  }
} */

while (index < products.length) {
  console.log(products[index]);
  index += 1;
}
