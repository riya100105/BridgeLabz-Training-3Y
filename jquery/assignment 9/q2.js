$(function () {
  // Select a product to highlight it; clicking its favorite button is handled separately.
  $(".product").on("click", function (event) {
    if ($(event.target).closest(".favorite").length) return;
    $(".product").removeClass("active");
    $(this).addClass("active");
    if ($(this).attr("data-stock") === "no") {
      alert("Sorry, this product is currently out of stock.");
    }
  });

  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected").text($(this).hasClass("selected") ? "♥" : "♡");
  });
});
