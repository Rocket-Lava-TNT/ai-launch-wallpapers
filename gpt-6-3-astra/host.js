(function () {
  "use strict";
  const req = globalThis.__astraRequire;
  const root = document.getElementById("root");
  if (!req || !root) return;
  try {
    const React = req(138914);
    const ReactDOM = req(310092);
    const hero = req(413500);
    const Hero = hero.default || hero;
    if (!Hero) throw new Error("hero export missing");
    ReactDOM.createRoot(root).render(React.createElement(Hero, {}));
  } catch (error) {
    console.error(error);
    document.documentElement.setAttribute("data-hero-error", String((error && error.message) || error));
  }
})();
