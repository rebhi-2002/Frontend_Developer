/*
  BOM [Browser Object Model]
  - alert(Message) => Need No Response Only Ok Available
  - confirm(Message) => Need Response And Return A Boolean
  - prompt(Message, Default Message) => Collect Data
*/

// window.alert("Test");
// this.alert("Test"); // this => window تعود على ال // Available In Global Scope
// alert("Test"); // Available In Global Scope

// --------------------------------------------

// alert("Test");
// console.log("Test");

// --------------------------------------------

/* let confirmMsg = confirm("Are You Sure?");

console.log(confirmMsg); // حسنا => true // إلغاء => false

if (confirmMsg === true) {
  console.log("Item Deleted");
} else {
  console.log("Item Not Deleted");
} */

// --------------------------------------------

let promptMsg = prompt("Good Day To You?", "Write Day With 3 Characters");

console.log(promptMsg);

// فراغ <= console لو حطيت حسنا من غير ما اكتب حاجة هيطبع في ال
// null <= console لو حطيت إلغاء من غير ما اكتب حاجة هيطبع في ال
