(function () {
  "use strict";
  const req = globalThis.__astraRequire;
  const host = document.getElementById("hero");
  if (!req || !host) return;

  const LOOKS = ["day", "night", "morning"];
  const CURRENT = 3;
  let mode = CURRENT;
  let applied = false;

  // The page's own hero, mounted on a bare element; its look buttons stay off.
  function start() {
    const mod = req(222197);
    const create = mod.createFableHero || (mod.default && mod.default.createFableHero);
    if (!create) throw new Error("createFableHero export missing");
    const hero = create(host, { assets: "./fx/hero/", looks: false });
    if (!hero) throw new Error("hero refused to initialise");
    globalThis.__fableHero = hero;

    // Current time picks from the local clock: morning 05-11, day 11-17, night otherwise.
    function byClock() {
      const hour = new Date().getHours();
      return hour >= 5 && hour < 11 ? "morning" : hour >= 11 && hour < 17 ? "day" : "night";
    }

    function apply(index) {
      hero.setLook(index === CURRENT ? byClock() : LOOKS[index] || "day");
      applied = true;
    }

    // Lively drives the look through this listener.
    globalThis.livelyPropertyListener = function (name, value) {
      if (name !== "timeOfDay") return;
      mode = Number(value);
      apply(mode);
    };

    // With no call from Lively yet, fall back to the clock like the default option.
    setTimeout(function () { if (!applied) apply(mode); }, 1200);

    // Cross a time-of-day boundary while running and the scene follows.
    setInterval(function () { if (mode === CURRENT) apply(mode); }, 60000);
  }

  try {
    start();
  } catch (error) {
    console.error(error);
    document.documentElement.setAttribute("data-hero-error", String((error && error.message) || error));
  }
})();
