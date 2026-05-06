/*
  DOM [Events]
  - Use Events On HTML
  - Use Events On JS
  --- onclick
  --- oncontextmenu
  --- onmouseenter
  --- onmouseleave

  --- onload
  --- onscroll
  --- onresize

  --- onfocus
  --- onblur
  --- onsubmit
*/

let myBtn = document.getElementById("btn");

myBtn.onclick = function () {
  console.log("Clicked");
};

myBtn.oncontextmenu = function () {
  console.log("Clicked"); // click right
};

myBtn.onmouseenter = function () {
  console.log("Clicked"); // لما أحط الماوس
};

myBtn.onmouseleave = function () {
  console.log("Clicked"); // لما اشيل الماوس
};

window.onscroll = function () {
  console.log("Scroll");
};

window.onresize = function () {
  console.log("Scroll");
};
