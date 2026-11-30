"use strict";

const employeeContainer = document.getElementById("employees");
const errorMessage = document.getElementById("error");
const apiUrl = "http://localhost:3002/employees";

// XMLHttpRequest GET loads all employee records.
function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", apiUrl);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      renderEmployees(JSON.parse(xhr.responseText));
    } else {
      employeeContainer.textContent = "Could not load employees.";
    }
  };
  xhr.onerror = function () { employeeContainer.textContent = "Network error while loading employees."; };
  xhr.send();
}

function renderEmployees(employees) {
  employeeContainer.innerHTML = "";
  employees.forEach(function (employee) {
    const row = document.createElement("div");
    row.className = "employee";
    row.dataset.id = employee.id;

    const name = document.createElement("span");
    name.textContent = employee.name;

    const status = document.createElement("span");
    status.className = "status " + employee.status;
    status.textContent = employee.status.toUpperCase();

    const button = document.createElement("button");
    button.textContent = "Toggle Status";
    button.addEventListener("click", function () {
      toggleStatus(employee, status, button);
    });

    row.append(name, status, button);
    employeeContainer.appendChild(row);
  });
}

function toggleStatus(employee, statusElement, button) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";

  // Update the screen immediately, then send the PATCH request.
  employee.status = newStatus;
  statusElement.textContent = newStatus.toUpperCase();
  statusElement.className = "status " + newStatus;
  button.disabled = true;
  errorMessage.textContent = "";

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", apiUrl + "/" + employee.id);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () {
    button.disabled = false;
    if (xhr.status < 200 || xhr.status >= 300) {
      revert();
    }
  };
  xhr.onerror = function () { button.disabled = false; revert(); };

  function revert() {
    employee.status = oldStatus;
    statusElement.textContent = oldStatus.toUpperCase();
    statusElement.className = "status " + oldStatus;
    errorMessage.textContent = "Update failed. The employee status was reverted.";
  }

  xhr.send(JSON.stringify({ status: newStatus }));
}

loadEmployees();
