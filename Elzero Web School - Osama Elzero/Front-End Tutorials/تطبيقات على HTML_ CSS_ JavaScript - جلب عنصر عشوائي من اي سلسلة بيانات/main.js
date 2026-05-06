// Ahmed => Index 0
// Sayed => Index 1
// Ali => Index 2

let arr = ["Ahmed", "Sayed", "Ali"];

console.log(arr.length); // 3

console.log(Math.random() * arr.length);

console.log(Math.floor(Math.random() * arr.length)); // 0 || 1 || 2
// console.log(Math.ceil(Math.random() * arr.length)); // 1 || 2 || 3
console.log(Math.trunc(Math.random() * arr.length));
// تاعتنا تبدأ من صفر وتنتهي عند 2 ورقم 3 ما يطلعش خالص index's ف لو عندك 0.1 برجعلك 0 ولو عندك 1.9 برجعلك ال 1 وهو ده المطلوب إنو ال dot بشيل الرقم يلي بعد ال :trunc

console.log(arr[Math.trunc(Math.random() * arr.length)]); // Ahmed | Sayed | Ali
console.log(arr[Math.ceil(Math.random() * arr.length)]); // Sayed | Ali | undefined
