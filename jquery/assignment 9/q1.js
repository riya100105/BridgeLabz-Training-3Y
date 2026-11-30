$(function () {
  // Choose a greeting from the visitor's local time.
  const hour = new Date().getHours();
  let greeting = "Good Evening!";
  if (hour < 12) greeting = "Good Morning!";
  else if (hour < 17) greeting = "Good Afternoon!";
  $("#greeting").text(greeting);

  const quotes = [
    "Believe in yourself and keep going!",
    "Small steps every day lead to big results.",
    "Your effort today builds your success tomorrow.",
    "Stay curious, work hard, and be kind.",
    "Every day is a fresh opportunity."
  ];
  let quoteIndex = 0;

  $("#changeGreeting").on("click", function () {
    $("#greeting").text(quotes[quoteIndex]);
    quoteIndex = (quoteIndex + 1) % quotes.length;
  });

  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
  });

  // Clicking the greeting displays an alert.
  $("#greeting").on("click", function () {
    alert("Thanks for visiting our website!");
  });
});
