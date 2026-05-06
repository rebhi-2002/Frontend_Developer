let nums = document.querySelectorAll(".nums .num");
let section = document.querySelector(".three");
let started = false; // Function Started ? No

window.onscroll = function () {
  if (window.scrollY >= section.offsetTop) {
    if (!started) {
      nums.forEach((num) => startCount(num));
    }
    started = true;
  }
};

function startCount(el) {
  let goal = el.dataset.goal;
  let conut = setInterval(() => {
    el.textContent++;
    if (el.textContent == goal) {
      clearInterval(conut);
    }
  }, 2000 / goal);
  // على العناصر كلها duration على شان يوزع الوقت بتاع ال goal على ال duration قسمنا ال
  // بنفس الوقت يلي جنبه goal يلي بتخليه يبدأ من الصفر لحد ال steps ال
}

// Search:- 1) Asynchronous Programming. 2) Request Animation Frame.

// startCount(document.querySelectorAll(".nums .num")[0]);
