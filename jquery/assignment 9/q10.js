$(function () {
  // Demo list represents emails already registered on the website.
  const registeredEmails = ["admin@example.com", "student@example.com"];

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const $name = $("#name");
    const $email = $("#email");
    const $password = $("#password");
    const name = $name.val().trim();
    const email = $email.val().trim().toLowerCase();
    const password = $password.val();
    let allValid = true;

    function validate($field, isValid) {
      // css() dynamically marks invalid fields red and valid fields green.
      $field.css("border", isValid ? "2px solid green" : "2px solid red");
      $field.toggleClass("invalid", !isValid).toggleClass("valid", isValid);
      if (!isValid) allValid = false;
    }

    validate($name, name.length > 0);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValid = emailPattern.test(email) && !registeredEmails.includes(email);
    validate($email, emailValid);
    validate($password, password.length >= 8);

    if (allValid) {
      $("#result").css("color", "green").text("Registration successful! Welcome, " + name + ".");
      // Add this email to the demo list so it cannot be registered twice in this session.
      registeredEmails.push(email);
      this.reset();
      $("input").css("border", "1px solid #aaa").removeClass("valid invalid");
    } else {
      $("#result").css("color", "red").text("Please correct the highlighted fields. Email must be unique.");
    }
  });
});
