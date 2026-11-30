$(function () {
  let searchTimer;

  // Debounce typing slightly so we do not send a request for every keystroke.
  $("#search").on("keyup", function () {
    clearTimeout(searchTimer);
    const value = $(this).val().trim();

    searchTimer = setTimeout(function () {
      $("#loading").show();
      $("#results").empty();

      // GET /products?q=value searches product records on JSON Server.
      $.ajax({
        url: "http://localhost:3001/products",
        method: "GET",
        data: { q: value },
        dataType: "json"
      }).done(function (products) {
        $("#loading").hide();
        if (products.length === 0) {
          $("#results").text("No products found");
          return;
        }

        products.forEach(function (product) {
          const $card = $("<article>").addClass("product");
          $("<img>").attr({ src: product.image, alt: product.name }).appendTo($card);
          const $details = $("<div>");
          $("<h3>").text(product.name).appendTo($details);
          $("<p>").text("Price: ₹" + product.price).appendTo($details);
          $card.append($details).appendTo("#results");
        });
      }).fail(function () {
        $("#loading").hide();
        $("#results").text("Unable to load products. Check that JSON Server is running.");
      });
    }, 250);
  });

  // Load all products on the first page visit.
  $("#search").trigger("keyup");
});
