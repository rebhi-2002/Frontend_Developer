let section = document.querySelector(".three");
let spans = document.querySelectorAll(".progress span");

window.onscroll = function () {
  if (window.scrollY >= section.offsetTop) {
    // (window.scrollY >= section.offsetTop + 100)
    // (window.scrollY >= section.offsetTop - 100)
    console.log("Reached Section Three");
    spans.forEach((span) => {
      span.style.width = span.dataset.width; // data-width
    });
  }
};
