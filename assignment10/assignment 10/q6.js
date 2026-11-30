"use strict";
const registrationForm = document.getElementById("registerForm");
const message = document.getElementById("message");
const usersApi = "http://localhost:3006/users";

registrationForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (!name || !email || password.length < 8) {
    message.style.color = "red";
    message.textContent = "Enter a name, valid email and password of at least 8 characters.";
    return;
  }

  try {
    // First check whether this email already exists in the Q6 users database.
    const existing = await axios.get(usersApi, { params: { email: email } });
    if (existing.data.length > 0) {
      message.style.color = "red";
      message.textContent = "Email already registered.";
      return;
    }

    // Only a new email is submitted with POST.
    await axios.post(usersApi, { name: name, email: email, password: password });
    message.style.color = "green";
    message.textContent = "Registration successful!";
    registrationForm.reset();
  } catch (error) {
    message.style.color = "red";
    message.textContent = "Registration failed. Make sure JSON Server is running.";
  }
});
