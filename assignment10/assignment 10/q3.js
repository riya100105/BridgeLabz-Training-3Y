$(function () {
  const apiUrl = "http://localhost:3003/tasks";

  function loadTasks() {
    const selected = $("#filter").val();
    let params = {};
    // Convert the dropdown selection into JSON Server query parameters.
    if (selected === "completed") params.completed = true;
    else if (selected !== "all") params.priority = selected;

    $.ajax({ url: apiUrl, method: "GET", data: params, dataType: "json" })
      .done(function (tasks) {
        $("#tasks").empty();
        if (!tasks.length) {
          $("#tasks").append($("<li>").text("No tasks found."));
          return;
        }

        tasks.forEach(function (task) {
          const $item = $("<li>").addClass("task");
          const $checkbox = $("<input>", { type: "checkbox", checked: task.completed })
            .on("change", function () { updateTask(task, this.checked, this); });
          $item.append($checkbox, $("<span>").text(task.title),
            $("<span>").addClass("priority").text(task.priority + " priority"));
          $("#tasks").append($item);
        });
      })
      .fail(function () { $("#message").text("Could not load tasks. Check JSON Server."); });
  }

  function updateTask(task, completed, checkbox) {
    const oldValue = task.completed;
    task.completed = completed;
    checkbox.disabled = true;

    $.ajax({
      url: apiUrl + "/" + task.id,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: completed })
    }).done(function () {
      $("#message").text("Task updated.");
      loadTasks();
    }).fail(function () {
      task.completed = oldValue;
      checkbox.checked = oldValue;
      checkbox.disabled = false;
      $("#message").text("Update failed. Please try again.");
    });
  }

  $("#filter").on("change", loadTasks);
  loadTasks();
});
