$(function () {
  // Clicking a manager highlights only the employees in their direct reports container.
  $(".manager").on("click", function () {
    $(".employee").removeClass("highlight");
    $(this).next(".reports").children(".employee").addClass("highlight");
  });

  // The contact details are placed in the next span beside each employee name.
  $(".employee").hover(
    function () { $(this).children(".contact").show(); },
    function () { $(this).children(".contact").hide(); }
  );

  // Use children() to apply a background to all employee elements in a department.
  $(".department h2").on("click", function () {
    $(this).parent().children(".employee, .reports").find(".employee").addBack(".employee")
      .css("background", "#e4f7e9");
  });

  $("#random").on("click", function () {
    const $employees = $(".employee");
    const randomIndex = Math.floor(Math.random() * $employees.length);
    const $chosen = $employees.eq(randomIndex);
    $(".employee").removeClass("highlight");
    $chosen.siblings(".employee").addClass("highlight");
  });

  // parent() finds the team wrapper; find() selects all nested team content.
  $("#collapse").on("click", function () {
    const $team = $(this).parent().find("#team");
    $team.children().toggle();
  });
});
