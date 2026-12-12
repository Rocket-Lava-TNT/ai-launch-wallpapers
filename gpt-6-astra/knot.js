// Astra knot: the GPT-6 Astra page's own star-knot renderer, standalone.
(() => {
  "use strict";

  const { createAstraRenderer } = globalThis.__astraRequire(947344);
  const { createAstraAnimationState, updateAstraAnimation } = globalThis.__astraRequire(324944);

  const canvas = document.getElementById("astra");
  const knotSvg = document.getElementById("knot");


  // The article's default scene config and GPU profile, copied verbatim.
  const ANIMATION = Object.freeze({
    animationPlaying: true,
    animationRestartKey: 0,
    bloomIntensity: .7,
    bloomThreshold: .08,
    colorMode: true,
    convergeDuration: 5.5,
    faceForward: true,
    pathShapeAutoRotate: true,
    pathShapeAutoRotateAmount: .42,
    pathShapeAutoRotateSpeed: .22,
    pathShapeScatter: 1,
    rotationDepth: 1.4,
    scrollDisperseDistance: 800,
    scrollEffects: true,
    scrollStarDriftSpeed: 3,
    scrollStartOffset: 0,
    scrollTextFadeDistance: 200,
    showCenterCluster: true,
  });
  const STARS = Object.freeze({
    density: 4, densityFalloff: .22, flowInward: true, flowSpeed: .8,
    intensity: 1.35, scatter: .4, size: 2.05, sizeFalloff: .45, twinkleSpeed: .62,
  });
  const INTERACTION = Object.freeze({
    depthDisplacement: .5, followDamping: 6, illumination: .55, magnification: .18,
    particleRepel: true, repelDistance: 52, repelFalloff: 2, repelHighlight: .16,
    repelHighlightRadius: 196, repelPressMultiplier: 2.2, repelRadius: 176,
    repelReturnSpring: 2.8, repelSpring: 7, rotationLag: .68, radius: 156,
    smearCurl: .24, smearTrailLength: 2.25,
  });
  const ORBITAL_DUST = Object.freeze({
    density: .55, driftSpeed: .2, enabled: false, intensity: 2, reach: .17,
    spread: .4, tightSpread: .03,
  });
  const LENS_FLARE = Object.freeze({
    animated: true, enabled: true, ghosts: .1, halo: .12, intensity: .28,
    secondary: .55, streakLength: .03485, streaks: .18, verticalStreaks: 1,
  });
  const DIRTY_GLASS = Object.freeze({
    distortion: .68, drift: true, driftStrength: .28, enabled: true, grain: .031,
    procedural: 0, texture: 0,
  });
  const ACCRETION = Object.freeze({
    accretionRatio: .42, ambientAmount: .04, ambientSpeed: .55, coreIntensity: 1.45,
    duration: 8, exhaleStrength: .42, inwardStrength: 1.2, propagationSoftness: .16,
    settleDuration: 1.2, startScale: .58,
  });
  const GROW = Object.freeze({ duration: 8, growthSpeed: .55, softness: .075, startZoom: 4 });
  const PALETTE = Object.freeze(["#6DCBF4", "#7AB1FE", "#F87915", "#FA994C", "#F5F6FB"]);

  const config = {
    ...ANIMATION,
    accretionExhale: ACCRETION,
    animationPreset: "converge-tilt",
    colorPalette: "astra",
    colorPaletteColors: PALETTE,
    dirtyGlass: DIRTY_GLASS,
    grow: GROW,
    interaction: INTERACTION,
    interactionMode: "rotate",
    lensFlare: LENS_FLARE,
    orbitalDust: ORBITAL_DUST,
    stars: STARS,
  };


  const profile = {
    canUseWebGL: () => true,
    getAntialias: () => false,
    getDpr: () => [1, 2],
    getMaxParticleCount: () => 4e4,
    getMaxShaderSamples: () => 16,
    getPostprocessing: () => "full",
    getShaderQuality: () => "high",
    getShaderQualityLevel: () => 3,
    shouldUseContinuousMotion: () => true,
    tier: 3,
  };


  // Scroll and pointer input parked at the pose the article shows at the cue.
  const input = {
    centerCore: false,
    contentBounds: null,
    heroViewportHeight: null,
    heroViewportTop: 0,
    reducedMotion: false,
    progress: 1,
    scatterProgress: 1,
    tiltProgress: 1,
    starsOpacity: 1,
    scrolling: false,
    returning: false,
    rotation: { x: 0, y: 0 },
    pointer: { active: false, pressed: false, reset: false, x: 0, y: 0 },
    shape: {
      centerNdc: { x: 0, y: 0 },
      id: "openai-knot",
      samples: null,
      sizeNdc: { x: 0, y: 0 },
      strength: 1,
    },
  };


  // Sample the cue's SVG paths into the page's 1024-point shape.
  function sampleShape(element, id) {
    const svg = element.tagName === "svg" ? element : element.querySelector("svg");
    const viewBox = svg?.viewBox.baseVal;
    if (!svg || !viewBox || viewBox.width <= 0 || viewBox.height <= 0) return null;
    const root = svg.getScreenCTM();
    const parts = Array.from(svg.querySelectorAll("path")).map(path => {
      try {
        const length = path.getTotalLength();
        const ctm = path.getScreenCTM();
        const matrix = root && ctm ? root.inverse().multiply(ctm) : null;
        return length > 0 && Number.isFinite(length) ? { path, length, matrix } : null;
      } catch {
        return null;
      }
    }).filter(part => part !== null);
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    if (total <= 0) return null;
    const samples = new Float32Array(4096);
    let index = 0;
    let offset = 0;
    for (let i = 0; i < 1024; i += 1) {
      const distance = (i + .5) / 1024 * total;
      while (index < parts.length - 1 && distance > offset + parts[index].length) {
        offset += parts[index].length;
        index += 1;
      }
      const { path, length, matrix } = parts[index];
      const point = path.getPointAtLength(distance - offset);
      const mapped = matrix ? new DOMPoint(point.x, point.y).matrixTransform(matrix) : point;
      const at = 4 * i;
      samples[at] = (mapped.x - viewBox.x) / viewBox.width - .5;
      samples[at + 1] = .5 - (mapped.y - viewBox.y) / viewBox.height;
      samples[at + 2] = offset / total;
      samples[at + 3] = (offset + length) / total;
    }
    return samples.some(value => !Number.isFinite(value))
      ? null
      : { element, id, samples, aspectRatio: viewBox.width / viewBox.height };
  }


  const KNOT_ASPECT = 1726 / 1538;

  // The cue's box size and position for this viewport.
  function applyShapeLayout(width, height) {
    const boxHeight = Math.max(1, height * .8);
    const boxWidth = Math.max(1, boxHeight * .9);
    knotSvg.style.width = `${boxWidth}px`;
    knotSvg.style.height = `${boxHeight}px`;
    const drawnWidth = boxWidth / boxHeight > KNOT_ASPECT ? boxHeight * KNOT_ASPECT : boxWidth;
    const drawnHeight = drawnWidth / KNOT_ASPECT;
    input.shape.sizeNdc.x = drawnWidth / width * 2;
    input.shape.sizeNdc.y = drawnHeight / height * 2;
  }


  // Drag, hover and keyboard interaction; completed drags ease back.
  const MAX_ROTATION = 4 * Math.PI;
  const DRAG_THRESHOLD = 3;
  const clampRotation = value => Number.isFinite(value)
    ? Math.min(MAX_ROTATION, Math.max(-MAX_ROTATION, value))
    : 0;
  const clampNdc = value => Number.isFinite(value) ? Math.min(1, Math.max(-1, value)) : 0;
  const pointerLike = event => event.pointerType !== "touch";

  let drag = null;
  let lastPointer = 0;

  function eventPoint(event) {
    let x = event.clientX;
    let y = event.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    const rect = canvas.getBoundingClientRect();
    if (!(rect.width > 0) || !(rect.height > 0)) return null;
    const dpr = window.devicePixelRatio || 1;
    const vw = Math.max(window.innerWidth, 1);
    const vh = Math.max(window.innerHeight, 1);
    if (dpr > 1 && (x > vw + 1 || y > vh + 1)) { x /= dpr; y /= dpr; }
    return { x, y, rect };
  }

  function movePointer(event, pressed) {
    const point = eventPoint(event);
    if (!point) return false;
    const x = clampNdc((point.x - point.rect.left) / point.rect.width * 2 - 1);
    const y = clampNdc(-((point.y - point.rect.top) / point.rect.height * 2 - 1));
    const pointer = input.pointer;
    if (!pointer.active || pointer.pressed !== pressed || pointer.reset || pointer.x !== x || pointer.y !== y) {
      pointer.active = true;
      pointer.pressed = pressed;
      pointer.reset = false;
      pointer.x = x;
      pointer.y = y;
    }
    return true;
  }

  function dropPointer() {
    const pointer = input.pointer;
    if (pointer.active || pointer.pressed || !pointer.reset) {
      pointer.active = false;
      pointer.pressed = false;
      pointer.reset = true;
    }
  }

  function endDrag(event) {
    const rotating = drag?.rotating;
    drag = null;
    if (!rotating) return;
    input.rotation.x = 0;
    input.rotation.y = 0;
    input.returning = true;
    if (!event || !movePointer(event, false)) dropPointer();
  }

  function onDown(event, id) {
    if (event.button > 0 || drag !== null) return;
    const point = eventPoint(event);
    if (!point) return;
    drag = { id, x: point.x, y: point.y, rotating: false };
    if (id !== null) {
      try { canvas.setPointerCapture(id); } catch {}
    }
  }

  function onMove(event, id) {
    if (!drag) {
      movePointer(event, false);
      return;
    }
    if (id !== drag.id) return;
    // Lively can report buttons=8 during a forwarded left-button drag.
    if (!(event.buttons & 1) && event.buttons !== 8) {
      if (!drag.rotating) movePointer(event, false);
      endDrag(event);
      return;
    }
    const point = eventPoint(event);
    if (!point) return;
    const movedX = point.x - drag.x;
    const movedY = point.y - drag.y;
    // Keep hover active until the held pointer moves past click jitter.
    if (!drag.rotating && Math.hypot(movedX, movedY) <= DRAG_THRESHOLD) return;
    if (!movePointer(event, true)) return;
    // A new drag can pick up the angle currently on screen.
    if (!drag.rotating && input.returning && state) {
      input.rotation.x = state.shapePointerRotation.x;
      input.rotation.y = state.shapePointerRotation.y;
    }
    drag.rotating = true;
    const dx = Math.max(-60, Math.min(60, movedX));
    const dy = Math.max(-60, Math.min(60, movedY));
    if (dx === 0 && dy === 0) return;
    input.rotation.x = clampRotation(input.rotation.x + dy * .005);
    input.rotation.y = clampRotation(input.rotation.y + dx * .005);
    input.returning = false;
    drag.x = point.x;
    drag.y = point.y;
  }

  function onUp(event, id) {
    if (!drag || drag.id !== id) return;
    const point = eventPoint(event);
    const inside = point
      ? point.x >= point.rect.left && point.x <= point.rect.right
        && point.y >= point.rect.top && point.y <= point.rect.bottom
      : false;
    endDrag(point && event.pointerType !== "touch" && inside ? event : undefined);
  }

  function onCancel(event) {
    if (drag?.id === event.pointerId) endDrag();
  }

  function onLeave() {
    if (!drag) dropPointer();
  }

  function onKeyDown(event) {
    const delta = {
      ArrowDown: { x: 0, y: .08 },
      ArrowLeft: { x: -.08, y: 0 },
      ArrowRight: { x: .08, y: 0 },
      ArrowUp: { x: 0, y: -.08 },
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    input.rotation.x = clampRotation(input.rotation.x + delta.y);
    input.rotation.y = clampRotation(input.rotation.y + delta.x);
    input.returning = false;
  }

  addEventListener("pointerdown", event => {
    lastPointer = performance.now();
    if (pointerLike(event)) onDown(event, event.pointerId);
  }, { passive: true });
  addEventListener("pointermove", event => {
    lastPointer = performance.now();
    if (pointerLike(event)) onMove(event, event.pointerId);
  }, { passive: true });
  addEventListener("pointerup", event => {
    lastPointer = performance.now();
    onUp(event, event.pointerId);
  }, { passive: true });
  addEventListener("pointercancel", onCancel, { passive: true });
  addEventListener("lostpointercapture", onCancel, { passive: true });
  addEventListener("mousedown", event => {
    if (performance.now() - lastPointer < 250) return;
    onDown(event, null);
  }, { passive: true });
  addEventListener("mousemove", event => {
    if (performance.now() - lastPointer < 250) return;
    onMove(event, null);
  }, { passive: true });
  addEventListener("mouseup", event => {
    if (performance.now() - lastPointer < 250) return;
    onUp(event, null);
  }, { passive: true });
  canvas.addEventListener("pointerleave", onLeave, { passive: true });
  canvas.addEventListener("mouseleave", onLeave, { passive: true });
  addEventListener("keydown", onKeyDown, true);
  // Lively can blur WebView2 on a desktop press while input keeps arriving.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    endDrag();
    dropPointer();
  }, { passive: true });


  const viewport = { width: 1, height: 1 };
  let ratio = 1;
  let last = 0;
  let renderer = null;
  let state = null;

  // Resize, build the renderer once and drive the page's animation state.
  function resize(force) {
    if (!renderer) return false;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    const dpr = devicePixelRatio || 1;
    if (!force && width === viewport.width && height === viewport.height && dpr === ratio) return false;
    viewport.width = width;
    viewport.height = height;
    ratio = dpr;
    renderer.resize(width, height, dpr);
    applyShapeLayout(width, height);
    return true;
  }

  function tick(now) {
    if (!state) return;
    resize(false);
    const dt = last === 0 ? 0 : Math.min(.05, Math.max(0, (now - last) / 1e3));
    last = now;
    updateAstraAnimation({
      state,
      config,
      input,
      camera: renderer.camera,
      animationRoot: renderer.animationRoot,
      spinRoot: renderer.spinRoot,
      field: renderer.field,
      viewport,
    }, dt, dt);
    renderer.render(dt, state, config, false);
    requestAnimationFrame(tick);
  }

  async function start() {
    const sampled = sampleShape(knotSvg, input.shape.id);
    if (!sampled) throw new Error("Astra knot samples unavailable");
    input.shape.samples = sampled.samples;
    renderer = createAstraRenderer(canvas, config, profile, { invalidate() {} });
    await renderer.ready;
    state = createAstraAnimationState(config, input.progress);
    last = 0;
    resize(true);
    requestAnimationFrame(tick);
  }

  start().catch(error => {
    console.error(error);
    document.documentElement.dataset.astraError = error.message;
  });

})();
