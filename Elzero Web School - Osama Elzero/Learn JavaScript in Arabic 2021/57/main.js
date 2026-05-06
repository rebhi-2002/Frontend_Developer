/*
  Function
  - What Is Function ?
  - User-Defined vs Built In
  - Syntax + Basic Usage
  - Example From Real Life
  - Parameter + Argument
  - Practical Example
*/

console.log(typeof console.log); // function

/* function sayHello() {
  console.log(`Hello Osama`);
}

//sayHello() :function sayHello(userName: any): void (+1 overload)
sayHello(); // Hello Osama */

/* ------------------------------------------------------------ */

/* console.log(`Hello Mohamed`);
console.log(`Hello Sayed`);
console.log(`Hello Ali`);
console.log(`Hello Osama`);
console.log(`Hello Manal`);
console.log(`Hello Eman`); */

/* function sayHello(userName) {
  console.log(`Hello ${userName}`);
}

sayHello("Osama"); // Hello Osama
sayHello("Sayed"); // Hello Sayed
sayHello("Ali"); // Hello Ali */

/* ------------------------------------------------------------ */

function sayHello(userName) {
  console.log(`Hi ${userName}`);
}

sayHello("Osama"); // Hi Osama
sayHello("Sayed"); // Hi Sayed
sayHello("Ali"); // Hi Ali
