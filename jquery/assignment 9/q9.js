// Version 1: carousel rotation and active-widget highlighting.
jqV1(function () {
  jqV1("#versions").text("v" + jqV1.fn.jquery + " and v" + jqV2.fn.jquery);
  var $slides = jqV1(".carousel-item");
  var slideIndex = 0;

  setInterval(function () {
    $slides.eq(slideIndex).fadeOut(300);
    slideIndex = (slideIndex + 1) % $slides.length;
    $slides.eq(slideIndex).fadeIn(300);
  }, 3000);

  jqV1(".widget").on("click", function () {
    jqV1(".widget").removeClass("active");
    jqV1(this).addClass("active");
  });
});

// Version 2: notification modal and hover tooltips.
jqV2(function () {
  jqV2("#notify").on("click", function () {
    jqV2("#modal").css("display", "flex").hide().fadeIn(200);
  });
  jqV2("#closeModal, #modal").on("click", function (event) {
    if (event.target === this || event.target.id === "closeModal") {
      jqV2("#modal").fadeOut(200);
    }
  });

  jqV2(".widget").on("mouseenter", function () {
    var tip = jqV2(this).attr("data-tip");
    jqV2(this).attr("title", tip);
  });
});
