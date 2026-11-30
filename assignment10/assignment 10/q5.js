"use strict";
const daySelect = document.getElementById("day");
const schedule = document.getElementById("schedule");

async function loadTimetable() {
  const day = daySelect.value;
  schedule.textContent = "Loading timetable...";
  try {
    // The selected day is sent as a query parameter to /timetable.
    const response = await fetch("http://localhost:3005/timetable?day=" + encodeURIComponent(day));
    if (!response.ok) throw new Error("Request failed");
    const classes = await response.json();
    schedule.innerHTML = "";

    if (classes.length === 0) {
      schedule.textContent = "No classes today.";
      return;
    }

    classes.forEach(function (item) {
      const row = document.createElement("article");
      row.className = "class-row";
      const subject = document.createElement("strong");
      subject.textContent = item.subject;
      const faculty = document.createElement("span");
      faculty.textContent = item.faculty;
      const time = document.createElement("span");
      time.textContent = item.time;
      row.append(subject, faculty, time);
      schedule.appendChild(row);
    });
  } catch (error) {
    schedule.textContent = "Unable to load timetable. Check JSON Server.";
  }
}

daySelect.addEventListener("change", loadTimetable);
loadTimetable();
