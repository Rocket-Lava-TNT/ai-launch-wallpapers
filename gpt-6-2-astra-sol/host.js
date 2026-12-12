(function () {
  "use strict";
  const req = globalThis.__astraRequire;
  const root = document.getElementById("root");
  if (!req || !root) return;

  // Load the page's own React, providers and hero component.
  try {
    const React = req(138914);
    const ReactDOM = req(310092);
    const Intl = req(646092);
    const Perf = req(215453);
    const profileMod = req(72010);
    const hero = req(498764);
    const Hero = hero.AstraSolHero;
    if (!Hero) throw new Error("AstraSolHero export missing");
    const intlProps = {
      locale: "en",
      defaultLocale: "en",
      messages: {},
      onError: function () {},
    };

    // The page's GPU detector, pinned to the official tier-3 profile.
    const detector = function () {
      return Promise.resolve(
        profileMod.f({ supportsWebGL: true, tier: 3 }, { reducedMotion: false })
      );
    };

    // Mount the hero with the intro clock already past its 4.37 s reveal.
    ReactDOM.createRoot(root).render(
      React.createElement(
        Perf.g,
        { detector: detector, reducedMotion: false },
        React.createElement(
          Intl.R,
          intlProps,
          React.createElement(Hero, { intro: { current: { elapsed: 12 } } })
        )
      )
    );
  } catch (error) {
    // A blank page looks like a hang, so report the failure on <html>.
    console.error(error);
    document.documentElement.setAttribute("data-hero-error", String(error && error.message));
  }
})();
