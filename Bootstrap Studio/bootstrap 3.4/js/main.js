/* Start Simple-Slider */
$(function () {
  // Initializing the swiper plugin for the slider.
  // Read more here: http://idangero.us/swiper/api/

  var mySwiper = new Swiper(".swiper-container", {
    loop: true,
    pagination: ".swiper-pagination",
    paginationClickable: true,
    nextButton: ".swiper-button-next",
    prevButton: ".swiper-button-prev",
  });
});
/* End Simple-Slider */

/*
document.addEventListener("DOMContentLoaded", function () {
  // Initializing the swiper plugin for the slider.
  // Read more here: http://idangero.us/swiper/api/

  var mySwiper = new Swiper(".swiper-container", {
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    paginationClickable: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});
*/

/*
if (document.querySelectorAll("[data-bss-baguettebox]").length > 0) {
  baguetteBox.run("[data-bss-baguettebox]", { animation: "slideIn" });
}
*/
