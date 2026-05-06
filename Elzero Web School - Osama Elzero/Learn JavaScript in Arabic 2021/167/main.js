/*
  Modules
  - Import And Export
*/

export let a = 10;
export let arr = [1, 2, 3, 4];

export function saySomething() {
  return `Something`;
}

// --------------------------------------------

let a = 10;
let arr = [1, 2, 3, 4];

function saySomething() {
  return `Something`;
}

export { a, arr, saySomething };
