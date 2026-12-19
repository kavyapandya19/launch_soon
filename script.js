/* ==========================================================
   Countdown to launch — 27 December 2026 (visitor's local time)
   ========================================================== */

(function () {
  "use strict";

  // Month is zero-based: 11 = December
  var LAUNCH_DATE = new Date(2026, 11, 27, 0, 0, 0);

  var MS_PER_MINUTE = 60 * 1000;

  var countdownEl = document.getElementById("countdown");
  var liveEl = document.getElementById("live");
  var daysEl = document.getElementById("days");
  var hoursEl = document.getElementById("hours");
  var minutesEl = document.getElementById("minutes");

  var timerId = null;

  /** Pads a number to two digits, e.g. 7 -> "07". */
  function pad(value) {
    return String(value).padStart(2, "0");
  }

  /** Replaces the countdown with the "WE'RE LIVE" message. */
  function showLive() {
    countdownEl.hidden = true;
    liveEl.hidden = false;
    if (timerId) clearInterval(timerId);
  }

  /** Recalculates the remaining time and updates the page. */
  function update() {
    var remaining = LAUNCH_DATE.getTime() - Date.now();

    if (remaining <= 0) {
      showLive();
      return;
    }

    // Round up to the next minute so the display never shows 00:00:00 early
    var totalMinutes = Math.ceil(remaining / MS_PER_MINUTE);
    var days = Math.floor(totalMinutes / (24 * 60));
    var hours = Math.floor((totalMinutes % (24 * 60)) / 60);
    var minutes = totalMinutes % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
  }

  update();

  // Only minutes are shown, but a 1s tick keeps the switch to "live" precise
  if (LAUNCH_DATE.getTime() > Date.now()) {
    timerId = setInterval(update, 1000);
  }
})();
