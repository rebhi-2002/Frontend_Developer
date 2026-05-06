/*
  Object
  - Intro and What Is Object
  - Testing Window Object
  - Accessing Object
*/

// typeof window // 'object'
// window.location // nested object from main object
// typeof window.location // 'object'
// typeof window.location.href // 'string'
// window.location.href
// window.location.assign("https://google.com")

let user = {
  // Properties
  theName: "Osama",
  theAge: 38,
  // Methods
  sayHello: function () {
    return `Hello`;
  },
};

console.log(user.theName); // Osama
console.log(user.theAge); // 38
console.log(user.sayHello()); // Hello
