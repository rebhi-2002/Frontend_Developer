/*
  JSON
  - JSON.parse => Convert Text Data To JS Object
  - JSON.stringify => Convert JS Object To JSON
*/

const myJsonObjectFromServer = `{"Username": "Osama", "Age": 39}`;
console.log(typeof myJsonObjectFromServer); // string
console.log(myJsonObjectFromServer); // {"Username": "Osama", "Age": 39}

const myJsObject = JSON.parse(myJsonObjectFromServer); // Converts a JavaScript Object Notation (JSON) string into an object.
console.log(typeof myJsObject); // object
console.log(myJsObject); // {Username: 'Osama', Age: 39}

myJsObject["Username"] = "Elzero";
myJsObject["Age"] = 40;

const myJsonObjectToServer = JSON.stringify(myJsObject);
console.log(typeof myJsonObjectToServer); // string
console.log(myJsonObjectToServer); // {"Username":"Elzero","Age":40}
