let toggler = document.querySelector(".toggle");
let nav = document.querySelector("nav");
let close = document.querySelector(".close");

toggler.onclick = function () {
  nav.classList.add("open");
};

close.onclick = function () {
  this.parentElement.classList.remove("open");
  // parentElement: nav
};

document.onkeyup = function (e) {
  // console.log(e);
  // onkeyup: Keyboard Event
  if (e.key === "Escape") {
    nav.classList.remove("open");
  }
};
