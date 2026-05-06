/*
  scrollHeight: Entire Content & Padding (Visible or Not)
  clientHeight: Visible Content & Padding
*/

let el = document.querySelector(".scroller");
let height =
  document.documentElement.scrollHeight - document.documentElement.clientHeight;

// console.log(document.documentElement.scrollHeight); //5000
// console.log(document.documentElement.clientHeight); //714
// console.log(height); //4286

window.addEventListener("scroll", () => {
  let scrollTop = document.documentElement.scrollTop;
  // console.log(scrollTop);
  el.style.width = `${(scrollTop / height) * 100}%`;
});
