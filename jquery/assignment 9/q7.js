$(function () {
  const $courses = $(".course");

  function filterCourses() {
    const term = $("#search").val().trim().toLowerCase();
    let count = 0;

    $courses.each(function () {
      const $course = $(this);
      const originalText = $course.data("original") || $course.text();
      $course.data("original", originalText);
      // Restore original text before applying a new highlight.
      $course.text(originalText);

      if (originalText.toLowerCase().includes(term)) {
        $course.show();
        count++;
        if (term) {
          const index = originalText.toLowerCase().indexOf(term);
          const before = $("<span>").text(originalText.slice(0, index));
          const matched = $("<span>").addClass("match").text(originalText.slice(index, index + term.length));
          const after = $("<span>").text(originalText.slice(index + term.length));
          $course.empty().append(before, matched, after);
          // css() emphasizes the matched text.
          matched.css({ backgroundColor: "#fff0a8", color: "#8a4b00" });
        }
      } else {
        $course.hide();
      }
    });
    $("#count").text("Showing " + count + " of " + $courses.length + " courses");
  }

  $("#search").on("keyup", filterCourses);
  $("#clear").on("click", function () {
    $("#search").val("");
    filterCourses();
    $("#search").focus();
  });
  filterCourses();
});
