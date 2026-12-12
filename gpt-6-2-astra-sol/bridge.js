// Replay Lively's forwarded desktop input as the pointer events the official hero expects.
(function () {
  "use strict";

  var POINTER_ID = 1;
  var lastRealDown = 0;
  var lastRealUp = 0;
  var lastRealFieldMove = { x: 0, y: 0, t: 0 };
  var lastBridgedDown = 0;
  var lastBridgedUp = 0;
  var lastReplay = { x: -1, y: -1, t: 0 };
  var dragTarget = null;
  var lastMouse = null;
  var hoverInField = false;

  // Input helpers: coordinate mapping and hit-testing inside the hero.
  function hero() { return document.querySelector(".ATS_Ya_hero"); }
  function field() { return document.querySelector(".ATS_Ya_field"); }
  function fieldCanvas() { var f = field(); return f ? f.querySelector("canvas") : null; }

  function coords(event) {
    var x = event.clientX;
    var y = event.clientY;
    if (typeof x !== "number" || typeof y !== "number" || !isFinite(x) || !isFinite(y)) return null;
    var w = Math.max(window.innerWidth, 1);
    var h = Math.max(window.innerHeight, 1);
    var dpr = window.devicePixelRatio || 1;
    if (dpr > 1 && (x > w + 1 || y > h + 1)) { x /= dpr; y /= dpr; }
    if (x < 0 || y < 0 || x > w || y > h) return null;
    return { x: x, y: y };
  }

  function hitTarget(x, y) {
    var el = document.elementFromPoint(x, y);
    if (el && el.closest) {
      var handle = el.closest(".ATS_Ya_sunHandle, .ATS_Ya_starHandle");
      if (handle) return handle;
      var f = el.closest(".ATS_Ya_field");
      if (f) return f.querySelector("canvas") || f;
      var h = el.closest(".ATS_Ya_hero");
      if (h) return fieldCanvas() || h;
    }
    return fieldCanvas() || field() || hero();
  }

  // Build a well-formed pointer event and dispatch it on the deepest hero node.
  function pointerEvent(type, point, buttons, button) {
    var event = new PointerEvent(type, {
      clientX: point.x,
      clientY: point.y,
      button: button || 0,
      buttons: buttons,
      pointerId: POINTER_ID,
      pointerType: "mouse",
      isPrimary: true,
      bubbles: true,
      cancelable: true,
      composed: true
    });
    event.__astraBridge = true;
    return event;
  }

  function fire(type, point, target, buttons, button) {
    if (!point) return;
    target = target || hitTarget(point.x, point.y);
    if (!target) return;
    try { target.dispatchEvent(pointerEvent(type, point, buttons, button)); }
    catch (error) {}
  }

  // Replay one button-free hover move, throttled to one per physical movement.
  function replayHover(x, y) {
    var now = performance.now();
    if (now - lastReplay.t < 30 &&
        Math.abs(x - lastReplay.x) <= 2 && Math.abs(y - lastReplay.y) <= 2) return;
    lastReplay = { x: x, y: y, t: now };
    fire("pointermove", { x: x, y: y }, null, 0, 0);
  }

  // Track genuine pointer activity so replays are skipped when it already exists.
  addEventListener("pointermove", function (event) {
    if (event.isTrusted && event.pointerType === "mouse" &&
        event.target instanceof Element && event.target.closest(".ATS_Ya_field")) {
      lastRealFieldMove = { x: event.clientX, y: event.clientY, t: performance.now() };
    }
  }, { passive: true, capture: true });
  addEventListener("pointerdown", function (event) {
    if (event.isTrusted && event.pointerType === "mouse") lastRealDown = performance.now();
  }, { passive: true, capture: true });
  addEventListener("pointerup", function (event) {
    if (event.isTrusted && event.pointerType === "mouse") lastRealUp = performance.now();
  }, { passive: true, capture: true });

  // Correct forwarded pointer events whose fields the hero would reject.
  addEventListener("pointermove", function (event) {
    if (event.__astraBridge) return;
    var point = coords(event);
    if (!point) return;
    var usable = event.pointerType === "mouse" && event.isPrimary && event.buttons === 0;
    if (usable && event.target instanceof Element && event.target.closest(".ATS_Ya_field")) return;

    event.stopPropagation();
    replayHover(point.x, point.y);
  }, { passive: true, capture: true });

  // Turn Lively's mouse messages into pointer moves on the field.
  addEventListener("mousemove", function (event) {
    lastMouse = { clientX: event.clientX, clientY: event.clientY };
    var point = coords(event);
    if (!point) return;

    var now = performance.now();
    if (now - lastRealFieldMove.t < 80 &&
        Math.abs(point.x - lastRealFieldMove.x) <= 2 &&
        Math.abs(point.y - lastRealFieldMove.y) <= 2) {
      return;
    }
    var target = dragTarget || hitTarget(point.x, point.y);
    var inField = !!(target && target.closest && target.closest(".ATS_Ya_field"));
    if (hoverInField && !inField) {

      var f = field();
      if (f) {
        try {
          f.dispatchEvent(new PointerEvent("pointerout", {
            pointerId: POINTER_ID,
            pointerType: "mouse",
            isPrimary: true,
            bubbles: true,
            cancelable: true,
            composed: true,
            relatedTarget: target
          }));
        } catch (error) {}
      }
    }
    hoverInField = inField;
    replayHover(point.x, point.y);
  }, { passive: true });

  // Forward presses and releases from either event family so handle drags work.
  addEventListener("pointerdown", function (event) {
    if (event.__astraBridge) return;
    if (event.isPrimary && event.button === 0) return;
    if (performance.now() - lastBridgedDown < 50) return;
    var point = coords(event);
    if (!point) return;
    lastBridgedDown = performance.now();
    event.stopPropagation();
    fire("pointerdown", point, null, 1, 0);
  }, { passive: true, capture: true });

  addEventListener("pointerup", function (event) {
    if (event.__astraBridge) return;
    if (performance.now() - lastBridgedUp < 50) return;
    var point = coords(event);
    if (!point) return;
    lastBridgedUp = performance.now();
    event.stopPropagation();
    fire("pointerup", point, dragTarget, 0, 0);
  }, { passive: true, capture: true });

  addEventListener("mousedown", function (event) {
    lastMouse = { clientX: event.clientX, clientY: event.clientY };
    var point = coords(event);
    if (!point) return;
    if (performance.now() - lastRealDown < 120 || performance.now() - lastBridgedDown < 50) return;
    var target = hitTarget(point.x, point.y);
    var handle = target && target.closest
      ? target.closest(".ATS_Ya_sunHandle, .ATS_Ya_starHandle")
      : null;
    dragTarget = handle;
    lastBridgedDown = performance.now();
    fire("pointerdown", point, handle || target, 1, 0);
  }, { passive: true });

  addEventListener("mouseup", function (event) {
    lastMouse = { clientX: event.clientX, clientY: event.clientY };
    var point = coords(event) || { x: event.clientX, y: event.clientY };
    var target = dragTarget || hitTarget(point.x, point.y);
    if (performance.now() - lastRealUp >= 120 && performance.now() - lastBridgedUp >= 50) {
      lastBridgedUp = performance.now();
      fire("pointerup", point, target, 0, 0);
    }
    dragTarget = null;
  }, { passive: true });

  // Drop hover and drag state when the cursor leaves or the page hides.
  function releaseHover() {

    if (dragTarget && lastMouse) {
      fire("pointerup", { x: lastMouse.clientX, y: lastMouse.clientY }, dragTarget, 0, 0);
    }
    dragTarget = null;
    hoverInField = false;

    var f = field();
    if (!f) return;

    try {
      f.dispatchEvent(new PointerEvent("pointermove", {
        clientX: lastMouse ? lastMouse.clientX : 0,
        clientY: lastMouse ? lastMouse.clientY : 0,
        buttons: 1,
        pointerId: POINTER_ID,
        pointerType: "mouse",
        isPrimary: true,
        bubbles: true,
        cancelable: true,
        composed: true
      }));
    } catch (error) {}
    try {
      f.dispatchEvent(new PointerEvent("pointerout", {
        pointerId: POINTER_ID,
        pointerType: "mouse",
        isPrimary: true,
        bubbles: true,
        cancelable: true,
        composed: true,
        relatedTarget: null
      }));
    } catch (error) {}
  }

  addEventListener("mouseleave", function (event) {
    if (!event.relatedTarget) releaseHover();
  }, { passive: true });
  addEventListener("mouseout", function (event) {
    if (!event.relatedTarget) releaseHover();
  }, { passive: true });
  addEventListener("blur", releaseHover, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) releaseHover();
  }, { passive: true });
})();
