/*
  Date And Time
  - getTime() => Number Of Milliseconds
  - getDate() => Day Of The Month
  - getFullYear()
  - getMonth() => Zero Based
  - getDay() => Day Of The Week
  - getHours()
  - getMinutes()
  - getSeconds()
*/

let dateNow = new Date();
let birthday = new Date("Oct 25, 82");
let dateDiff = dateNow - birthday;

console.log(dateDiff); // Sat Aug 27 2022 14:32:08 GMT+0300 (توقيت إسرائيل الصيفي)
console.log(dateDiff / 1000 / 60 / 60 / 24 / 365); // console.log(dateDiff / (1000 * 60 * 60 * 24 * 365));

console.log(dateNow);
console.log(dateNow.getTime());
console.log(dateNow.getDate()); // 27
console.log(dateNow.getFullYear()); // 2022
console.log(dateNow.getMonth()); // 7 => by index
console.log(dateNow.getDay()); // 6 => saturday , 0 : sunday
console.log(dateNow.getHours()); // 14 => 14:32:08
console.log(dateNow.getMinutes()); // 32
console.log(dateNow.getSeconds()); // 8
