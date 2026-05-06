/*
  Destructuring
  - Destructuring Array => Swapping Variables
*/

let book = "Video";
let video = "Book";

/*

// Save Book Value In Stash
let stash = book; // Video

// Change Book Value
book = video; // Book

// Change Video Value
video = stash; // Video

console.log(book);
console.log(video);

*/

// --------------------------------------

[book, video] = [video, book]; // [book, video] = ["Book", "Video"];

console.log(book); // Book
console.log(video); // Video
