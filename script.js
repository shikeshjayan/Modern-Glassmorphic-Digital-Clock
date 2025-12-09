// Tracks whether the clock is currently using 24-hour format
let is24Hour = false;

function updateClock() {
  const now = new Date();

  // -------- Update the date display --------
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  // Formats example: "Tuesday, March 5, 2025"
  document.getElementById("dateDisplay").textContent =
    now.toLocaleDateString("en-US", options);

  // -------- Extract time components --------
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Reference for showing/hiding AM/PM indicator
  const periodElement = document.getElementById("period");

  // -------- Handle 12-hour vs 24-hour mode --------
  if (is24Hour) {
    // Hide AM/PM display in 24-hour mode
    periodElement.style.display = "none";

    // Directly display hours (0–23)
    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");
  } else {
    // Show AM/PM indicator in 12-hour mode
    periodElement.style.display = "inline-block";

    // Determine AM or PM
    const period = hours >= 12 ? "PM" : "AM";

    // Convert 0–23 → 1–12 format
    hours = hours % 12 || 12;

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    // Update AM/PM label
    periodElement.textContent = period;
  }

  // -------- Update minutes and seconds --------
  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

function toggleFormat() {
  // Switch between formats (true ⇄ false)
  is24Hour = !is24Hour;

  // Update button label to reflect new mode
  const btn = document.getElementById("formatBtn");
  btn.textContent = is24Hour
    ? "Switch to 12-Hour Format"
    : "Switch to 24-Hour Format";

  // Refresh display immediately after switching
  updateClock();
}

// -------- Initialize and start live update --------

// Update once immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);
