/*global $, alert, console */

$(function () {
  "use strict";
  $("span").click(function () {
    /* ------------------------------------------------------------ */
    /* console.log("." + $(this).attr("class") + "div"); */
    /* $("." + $(this).attr("class") + "div").show(); */
    /* ------------------------------------------------------------ */
    /* console.log($(this).attr("data-class")); */
    console.log($(this).data("class"));
    $($(this).data("class")).show();
    /* ------------------------------------------------------------ */
    console.log($(this).data("number"));
    /* ------------------------------------------------------------ */
  });
});
