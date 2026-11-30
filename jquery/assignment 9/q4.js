$(function () {
  const $banners = $(".banner");
  $("#hide").on("click", function () { $banners.first().hide(); });
  $("#show").on("click", function () { $banners.show(); });
  $("#slideUp").on("click", function () { $banners.stop(true, true).slideUp(); });
  $("#slideDown").on("click", function () { $banners.stop(true, true).slideDown(); });
  $("#fadeOut").on("click", function () { $banners.stop(true, true).fadeOut(400); });
  $("#fadeIn").on("click", function () { $banners.stop(true, true).fadeIn(400); });

  // Rotate the visible banner every five seconds.
  let current = 0;
  $banners.hide().eq(0).show();
  setInterval(function () {
    $banners.eq(current).stop(true, true).fadeOut(400);
    current = (current + 1) % $banners.length;
    $banners.eq(current).stop(true, true).fadeIn(400);
  }, 5000);
});
