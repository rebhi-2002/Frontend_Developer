/*
  Function Advanced Examples
*/

function sayHello(userName, age) {
  if (age < 20) {
    console.log(`App is Not Suitable For You`);
  } else {
    console.log(`Hi ${userName} Your Age is ${age}`);
  }
}

//sayHello() :function sayHello(userName: any, age: any): void
// sayHello("Osama"); // Hi Osama Your Age is undefined

sayHello("Osama", 38); // Hi Osama Your Age is 38
sayHello("Sayed", 40); // Hi Sayed Your Age is 40
sayHello("Ali", 18); // App is Not Suitable For You

function generateYears(start, end, exclude) {
  for (let i = start; i <= end; i++) {
    if (i === exclude) {
      continue;
    }
    console.log(i);
  }
}

generateYears(1982, 2021, 2020);
