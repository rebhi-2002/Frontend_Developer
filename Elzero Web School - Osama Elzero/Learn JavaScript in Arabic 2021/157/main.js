/*
  Object Meta Data And Descriptor
  - writable
  - enumerable
  - configurable [Cannot Delete Or Reconfigure]
*/

const myObject = {
  a: 1,
  b: 2,
};

Object.defineProperty(myObject, "c", {
  writable: false,
  enumerable: false, // default : object دي , بس انا مش بحذفها من ال property بستثني ال looping أي حاجة فيها
  configurable: false, // default : property ال redefine نهائيا والحاجة الثانية إنك مش هتقدر property بتمنعك إنك تحذف أو تعدل في ال
  value: 3,
});

Object.defineProperty(myObject, "c", {
  writable: false,
  enumerable: false,
  configurable: true, // Cannot redefine property
  value: 3,
});

myObject.c = 100;
// [ (writable: true) تغيرت من 3 إلى 100 لأنه ال ] // {a: 1, b: 2, c: 100}
// [ (writable: false) => default : property بقدرش الشخص يعدل على ال ] // {a: 1, b: 2, c: 3}

for (let prop in myObject) {
  console.log(prop, myObject[prop]);
  // - enumerable: true,
  // a 1
  // b 2
  // c 3
  // - enumerable: false,
  // a 1
  // b 2
}

// - configurable: true
console.log(delete myObject.c); // true => {a: 1, b: 2}
// - configurable: false
console.log(delete myObject.c); // false => {a: 1, b: 2, c: 3}

console.log(myObject);
