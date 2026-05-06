/*
  Date And Time

  - new Date(timestamp)
  - new Date(Date String)
  - new Date(Numeric Values)

  Format
  - "Oct 25 1982"
  - "10/25/1982"
  - "1982-10-25" => ISO International Standard
  - "1982 10"
  - "1982"
  - "82"
  - 1982, 9, 25, 2, 10, 0
  - 1982, 9, 25
  - "1982-10-25T06:10:00Z"

  Date.parse("String") // Read Date From A String
*/

console.log(Date.parse("Oct 25 1982"));

let date1 = new Date(0);
console.log(date1);

let date2 = new Date(404344800000);
console.log(date2);

let date3 = new Date("10-25-1982");
console.log(date3);

let date4 = new Date("1982-10-25");
console.log(date4);

let date5 = new Date("1982-10");
console.log(date5);

let date6 = new Date("82");
console.log(date6);

let date7 = new Date(1982, 9, 25, 2, 10, 0);
console.log(date7);

let date8 = new Date(1982, 9, 25);
console.log(date8);

let date9 = new Date("1982-10-25T06:10:00Z");
console.log(date9);

/*

console.log(Date.parse("Oct 25 1982")); // 404344800000

let date1 = new Date(0);
let date2 = new Date(404344800000);
let date3 = new Date("10/25/1982");
let date4 = new Date("10-25-1982");
let date5 = new Date("10@25@1982");
let date6 = new Date("10 25 1982");
let date7 = new Date("1982-10-25");
let date8 = new Date("1982-10");
let date9 = new Date("1982");
let date10 = new Date("82");
let date11 = new Date(1982, 9, 25, 2, 10, 0);
let date12 = new Date(1982, 9, 25);
let date13 = new Date("1982-10-25T06:10:00Z");
let date14 = new Date("1982-10-25T06:10:00");

console.log(date1); // Thu Jan 01 1970 02:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date2); // Mon Oct 25 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date3); // Mon Oct 25 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date4); // Mon Oct 25 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date5); // Mon Oct 25 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date6); // Mon Oct 25 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date7); // Mon Oct 25 1982 02:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date8); // Fri Oct 01 1982 02:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date9); // Fri Jan 01 1982 02:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date10); // Fri Jan 01 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date11); // Mon Oct 25 1982 02:10:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date12); // Mon Oct 25 1982 00:00:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date13); // Mon Oct 25 1982 08:10:00 GMT+0200 (توقيت إسرائيل الرسمي)
console.log(date14); // Mon Oct 25 1982 06:10:00 GMT+0200 (توقيت إسرائيل الرسمي)

*/
