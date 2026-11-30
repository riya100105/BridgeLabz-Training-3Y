$(function () {
  let postNumber = 6;

  function highlightKeywords() {
    // Highlight posts containing selected keywords.
    $(".post").each(function () {
      const text = $(this).text().toLowerCase();
      $(this).toggleClass("keyword", text.includes("javascript") || text.includes("machine learning"));
    });
  }

  $("#add").on("click", function () {
    const $post = $("<article>").addClass("post")
      .append($("<h2>").text("New Blog Post " + postNumber++))
      .append($("<p>").text("This is a newly added post. Edit this content for your blog."));
    $("#posts").append($post);
    highlightKeywords();
  });

  $("#featured").on("click", function () {
    const $post = $("<article>").addClass("post featured")
      .append($("<h2>").text("Featured: Welcome to Our Blog"))
      .append($("<p>").text("This featured post appears at the beginning of the list."));
    $("#posts").prepend($post);
    highlightKeywords();
  });

  $("#remove").on("click", function () {
    $("#posts .post").last().remove();
  });

  $("#tag").on("click", function () {
    const $firstPost = $("#posts .post").first();
    // before() and after() place tags immediately around the first post.
    $firstPost.before($("<span>").addClass("tag").text("Editor's Pick"));
    $firstPost.after($("<span>").addClass("tag").text("Updated"));
  });

  highlightKeywords();
});
