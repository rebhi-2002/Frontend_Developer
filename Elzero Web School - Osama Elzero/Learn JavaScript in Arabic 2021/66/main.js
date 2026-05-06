/*
  Function
  - Arrow Function
  -- Regular vs Arrow [Param + No Param]
  -- Multiple Lines
*/

/* function print() {
  return 10;
}

console.log(print()); // 10 */

// -----------------------------------------------------------

/* let print = function () {
  return 10;
};

console.log(print()); // 10 */

// -----------------------------------------------------------

/* let print = () => {
  return 10;
};

console.log(print()); // 10 */

// -----------------------------------------------------------

/* let print = () => 10; // In One Line (Statement) Only => return بشيل القوسين و ال

console.log(print()); // 10 */

// -----------------------------------------------------------

/* /* let print = _ => 10;

console.log(print()); // 10 */

// -----------------------------------------------------------

/* let print = (_) => 10;

console.log(print()); // 10 */

// -----------------------------------------------------------

/* let print = function (num) {
  return num;
};

console.log(print(100)); // 100 */

// -----------------------------------------------------------

/* let print = (num) => num; // (num) => one parameter القوس ملوش لزمة في حالة عندك

console.log(print(100)); // 100 */

// -----------------------------------------------------------

/* let print = function (num1, num2) {
  return num1 + num2;
};

console.log(print(100, 50)); // 150 */

// -----------------------------------------------------------

let print = (num1, num2) => num1 + num2;

console.log(print(100, 50)); // 150 */
