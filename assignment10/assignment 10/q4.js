"use strict";

// Fetch all three endpoints concurrently; Promise.all waits for every request.
const baseUrl = "http://localhost:3004";
Promise.all([
  fetch(baseUrl + "/users"),
  fetch(baseUrl + "/orders"),
  fetch(baseUrl + "/products")
])
.then(function (responses) {
  // Treat an HTTP error as a failed API request.
  responses.forEach(function (response) {
    if (!response.ok) throw new Error("An API request failed");
  });
  return Promise.all(responses.map(function (response) { return response.json(); }));
})
.then(function (data) {
  document.getElementById("users").textContent = data[0].length;
  document.getElementById("orders").textContent = data[1].length;
  document.getElementById("products").textContent = data[2].length;
  document.querySelectorAll(".number").forEach(function (el) { el.classList.remove("skeleton"); });
})
.catch(function () {
  // If any endpoint fails, remove skeletons and show the required warning.
  document.getElementById("warning").textContent = "Some data could not be loaded.";
  ["users", "orders", "products"].forEach(function (id) {
    const el = document.getElementById(id);
    el.textContent = "—";
    el.classList.remove("skeleton");
  });
});
