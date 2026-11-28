// Mount the page's own launch hero (module 533228) on the section markup.
(function () {
  "use strict";
  var req = globalThis.__astraRequire;
  var section = document.querySelector("section[data-hero-ground]");
  if (!req || !section) return;
  var hero = req(533228).mountLaunchHero(section, {});
  globalThis.__fableHero = hero;
  if (hero && hero.started && hero.started.catch) {
    hero.started.catch(function (error) { console.error(error); });
  }
})();
