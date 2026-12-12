(function () {
  "use strict";
  var section = document.querySelector("section[data-hero-ground]");
  if (!section) return;
  var lastPointer = 0;

  // Replay a mouse event as a pointer event on the hero section.
  function fire(type, event, buttons) {
    section.dispatchEvent(new PointerEvent(type, {
      clientX: event.clientX,
      clientY: event.clientY,
      buttons: buttons,
      pointerId: 1,
      pointerType: "mouse",
      isPrimary: true,
      bubbles: true,
      cancelable: true,
      composed: true,
    }));
  }

  // Track real pointer activity so mouse replays can be skipped when it exists.
  addEventListener("pointermove", function () { lastPointer = performance.now(); }, { passive: true, capture: true });
  addEventListener("pointerdown", function () { lastPointer = performance.now(); }, { passive: true, capture: true });
  addEventListener("pointerup", function () { lastPointer = performance.now(); }, { passive: true, capture: true });

  // Forward mouse-only input as the pointer events the hero listens for.
  addEventListener("mousemove", function (event) {
    if (performance.now() - lastPointer < 250) return;
    fire("pointermove", event, event.buttons | 0);
  }, { passive: true });

  addEventListener("mousedown", function (event) {
    if (performance.now() - lastPointer < 250) return;
    fire("pointerdown", event, 1);
  }, { passive: true });

  addEventListener("mouseup", function (event) {
    if (performance.now() - lastPointer < 250) return;
    fire("pointerup", event, 0);
  }, { passive: true });

  addEventListener("mouseleave", function () {
    fire("pointerleave", { clientX: 0, clientY: 0 }, 0);
  }, { passive: true });
})();
