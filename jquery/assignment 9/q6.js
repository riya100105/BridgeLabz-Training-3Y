$(function () {
  let notificationsEnabled = false;

  function showMessage(message) {
    // Insert a fresh success message into the DOM.
    $("<p>").addClass("success").text(message).appendTo("#messages");
  }

  $("#subscribe").on("click", function () {
    notificationsEnabled = true;
    $("#status").text("Notifications are enabled.");
    showMessage("You have subscribed successfully.");
  });

  $("#unsubscribe").on("click", function () {
    notificationsEnabled = false;
    $("#status").text("Notifications are disabled.");
    showMessage("You have unsubscribed successfully.");
  });

  function topicClick() {
    showMessage("Selected topic: " + $(this).find("span").text());
  }

  // Delegated .on() also works for topic rows added later.
  $("#topics").on("click", ".topic", topicClick);

  $("#addTopic").on("click", function () {
    const topic = $("#newTopic").val().trim();
    if (!topic) return;
    const $row = $("<div>").addClass("topic")
      .append($("<span>").text(topic + " "))
      .append($("<button>").addClass("remove").text("Remove"));
    $("#topics").append($row);
    $("#newTopic").val("");
    showMessage("New topic added.");
  });

  // .off() detaches the topic click handler from the selected row before removal.
  $("#topics").on("click", ".remove", function (event) {
    event.stopPropagation();
    const $row = $(this).closest(".topic");
    $row.off("click", topicClick);
    $row.remove();
    showMessage("Subscription topic removed.");
  });
});
