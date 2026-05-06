/*
  Object
  - Create Object With create Method
*/

let user = {
  age: 20,
  doubleAge: function () {
    //return user.age * 2;
    return this.age * 2;
  },
};

console.log(user); // {age: 20, doubleAge: ƒ}
console.log(user.age); // 20
console.log(user.doubleAge()); // 40

// ---------------------------------------------

/* let obj = Object.create({});

console.log(obj); // {} */

// ---------------------------------------------

let obj = Object.create({});

obj.a = 100;

console.log(obj); // {a: 100} */

// ---------------------------------------------

let copyObj = Object.create(user);

copyObj.age = 50;

console.log(copyObj);
console.log(copyObj.age); // 50
console.log(copyObj.doubleAge()); // 100 */
