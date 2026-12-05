(function () {
  // Lively drives the scene through this listener; the page buttons stay hidden.
  // Auto picks the look from the local clock and rechecks once a minute.
  var AUTO = 3;
  var mode = AUTO;
  var pending = 0;

  function buttons() {
    return Array.prototype.slice.call(document.querySelectorAll("header.RCsuha_launch-hero .RCsuha_look"));
  }

  function activeIndex() {
    var list = buttons();
    for (var i = 0; i < list.length; i++) if (list[i].classList.contains("RCsuha_on")) return i;
    return -1;
  }

  function attempt() {
    if (pending === null) return;
    var list = buttons();
    if (!list.length) return;
    var button = list[Math.max(0, Math.min(list.length - 1, pending))];
    if (!button) return;
    if (!button.classList.contains("RCsuha_on")) button.click();
    if (button.classList.contains("RCsuha_on")) pending = null;
  }

  function setLook(index) {
    pending = index;
    attempt();
  }

  function autoIndex() {
    var hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return 2;
    if (hour >= 11 && hour < 17) return 0;
    return 1;
  }

  function applyAuto(force) {
    var want = autoIndex();
    if (force || activeIndex() !== want) setLook(want);
  }

  window.livelyPropertyListener = function (name, value) {
    if (name !== "timeOfDay") return;
    mode = Number(value);
    if (mode === AUTO) applyAuto(true);
    else setLook(mode);
  };

  setInterval(attempt, 500);
  setInterval(function () { if (mode === AUTO) applyAuto(false); }, 60000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && mode === AUTO) applyAuto(false);
  });
  applyAuto(true);
})();
