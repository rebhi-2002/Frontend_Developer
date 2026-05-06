/*
  BOM [Browser Object Model]
  Local Storage
  - setItem
  - getItem
  - removeItem
  - clear
  - key

  Info
  - No Expiration Time
  - HTTP And HTTPS
  - Private Tab
*/

// Set
window.localStorage.setItem("color", "#F00");
window.localStorage.fontWeight = "bold"; // Dot Notation
window.localStorage["fontSize"] = "20px"; // Bracket Notation

// Get
console.log(window.localStorage.getItem("color")); // #F00
console.log(window.localStorage.color); // #F00
console.log(window.localStorage["color"]); // #F00

// Remove One
// window.localStorage.removeItem("color");

// Remove All
// window.localStorage.clear();

// Get key
console.log(window.localStorage.key(0)); // fontSize

// Set Color In Page
document.body.style.backgroundColor = window.localStorage.getItem("color");

console.log(window.localStorage); // Storage {fontSize: '20px', color: '#F00', fontWeight: 'bold', length: 3}
console.log(typeof window.localStorage); // object
