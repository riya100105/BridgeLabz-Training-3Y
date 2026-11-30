$(function () {
  // A single click opens/closes the answer below its question.
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle(180);
  });

  $(".question").hover(
    function () { $(this).css("color", "#e06b24"); },
    function () { $(this).css("color", "#244b9b"); }
  );

  // Double-clicking any question closes every answer.
  $(".question").on("dblclick", function () {
    $(".answer").stop(true, true).slideUp(180);
  });

  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background", "#fff0bd");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background", "");
  });
});
