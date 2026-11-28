// Cyber at the Frontier: the article hero — a code-glyph field over a dawn planet limb.
(() => {
  "use strict";

  // The page's palette, glyph table and cover ratios.
  const D = window.CYBER_DATA;
  const canvas = document.getElementById("sky");
  const gl = canvas.getContext("webgl2", {
    alpha: false, antialias: false, depth: false, stencil: false,
    premultipliedAlpha: false, powerPreference: "high-performance",
  });
  if (!gl) {
    document.documentElement.dataset.cyberError = "WebGL2 unavailable";
    return;
  }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const clamp01 = v => (Number.isFinite(v) ? clamp(v, 0, 1) : 0);
  const smootherstep = v => {
    const e = clamp01(v);
    return e * e * e * (e * (6 * e - 15) + 10);
  };
  const fract = v => v - Math.floor(v);

  const ART_W = 1672;
  const ART_H = 941;
  const ART_ASPECT = ART_W / ART_H;
  const PALETTE = D.palette.map(c => c.map(v => v / 255));
  const TABLE = D.table.map(([glyphIndex, size, rotation, colorIndex, opacity]) => ({
    glyphIndex, size, rotation, color: PALETTE[colorIndex], opacity: opacity / 255,
  }));
  const GLYPHS = typeof D.glyphs === "string" ? D.glyphs.split(" ") : D.glyphs;

  // Compile the page's sky and glyph shaders on raw WebGL2.
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "shader compile failed");
    }
    return shader;
  }

  function program(vs, fs, attribs) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    if (attribs) {
      for (const name of Object.keys(attribs)) gl.bindAttribLocation(p, attribs[name], name);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(p) || "program link failed");
    }
    const u = {};
    const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(p, i).name;
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u, attribs: attribs || {} };
  }

  const GL3_VS = `#version 300 es
#define attribute in
#define varying out
`;
  const GL3_FS = `#version 300 es
#define varying in
#define texture2D texture
#define gl_FragColor pc_fragColor
layout(location = 0) out highp vec4 pc_fragColor;
precision highp float;
`;
  const VERT_POS_UV = `attribute vec3 position;
attribute vec2 uv;
`;
  const VERT_POS = `attribute vec3 position;
`;

  const skyProgram = program(GL3_VS + VERT_POS_UV + D.skyVS, GL3_FS + D.skyFS, { position: 0, uv: 1 });
  const glyphProgram = program(GL3_VS + VERT_POS + D.glyphVS, GL3_FS + D.glyphFS, {
    position: 0, aStyle: 1, aPose: 2, aColor: 3,
  });

  // Fullscreen quad, glyph sprite and per-particle instance buffers.
  const quad = new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]);
  const quadUv = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
  const quadIndex = new Uint16Array([0, 2, 1, 1, 2, 3]);

  const skyVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, skyVbo);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
  const skyUv = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, skyUv);
  gl.bufferData(gl.ARRAY_BUFFER, quadUv, gl.STATIC_DRAW);
  const skyIbo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, skyIbo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, quadIndex, gl.STATIC_DRAW);

  const sprite = new Float32Array([
    -0.5, -0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, 0.5, 0,
  ]);
  const spriteVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, spriteVbo);
  gl.bufferData(gl.ARRAY_BUFFER, sprite, gl.STATIC_DRAW);
  const spriteIbo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, spriteIbo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, quadIndex, gl.STATIC_DRAW);

  const styles = new Float32Array(TABLE.length * 4);
  const colors = new Float32Array(TABLE.length * 3);
  TABLE.forEach((item, i) => {
    styles[i * 4] = item.size * Math.cos(item.rotation);
    styles[i * 4 + 1] = item.size * Math.sin(item.rotation);
    styles[i * 4 + 2] = item.glyphIndex % 8;
    styles[i * 4 + 3] = Math.floor(item.glyphIndex / 8);
    colors[i * 3] = item.color[0];
    colors[i * 3 + 1] = item.color[1];
    colors[i * 3 + 2] = item.color[2];
  });
  const styleVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, styleVbo);
  gl.bufferData(gl.ARRAY_BUFFER, styles, gl.STATIC_DRAW);
  const colorVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, colorVbo);
  gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);
  const poseVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, poseVbo);
  gl.bufferData(gl.ARRAY_BUFFER, TABLE.length * 4 * 4, gl.DYNAMIC_DRAW);
  const poses = new Float32Array(TABLE.length * 4);

  // Build the page's 1024x1024 glyph atlas at runtime.
  function buildAtlas() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 1024;
    const ctx = c.getContext("2d");
    if (!ctx) throw new Error("Unable to create the cyber glyph atlas");
    ctx.clearRect(0, 0, 1024, 1024);
    ctx.fillStyle = "#fff";
    ctx.font = "500 96px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    GLYPHS.forEach((glyph, index) => {
      const m = ctx.measureText(glyph);
      const r = m.actualBoundingBoxLeft;
      const i = m.actualBoundingBoxRight;
      const s = m.actualBoundingBoxAscent;
      const n = m.actualBoundingBoxDescent;
      const scale = Math.min(1, 100 / Math.max(r + i, s + n, 1));
      const y = (Math.floor(index / 8) + 0.5) * 128;
      ctx.save();
      ctx.translate((index % 8 + 0.5) * 128, y);
      ctx.scale(scale, scale);
      ctx.fillText(glyph, (r - i) / 2, (s - n) / 2);
      ctx.restore();
    });
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    return tex;
  }
  const atlas = buildAtlas();

  // View state, resize and the official cover/scale maths.
  const state = {
    width: 1,
    height: 1,
    dpr: 1,
    artworkScale: 1,
    glyphScale: 1,
    count: TABLE.length,
    radialSpeed: 0.011,
    elapsed: 0,
    postIntro: false,
    progress: 0,
    current: 0,
    drifts: TABLE.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 })),
    pulses: [],
    stroke: null,
    sun: { x: 0.025, y: 0.25 },
    glowTaper: [720, 976],
  };

  function resize() {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    state.width = width;
    state.height = height;
    state.dpr = dpr;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    gl.viewport(0, 0, canvas.width, canvas.height);

    const P = Math.max(width / ART_W, height / ART_H);
    const U = Math.min(1, Math.max(P, 0.5 + (1440 / ART_W - 0.5) * clamp((width - 375) / 1065, 0, 1)));
    const T = P > 0 ? U / P : 1;
    state.artworkScale = P;
    state.glyphScale = U;
    state.count = Math.max(1, Math.round(TABLE.length / Math.max(1, T * T)));
    state.radialSpeed = 0.011 * T;
    state.artworkW = ART_W * P;
    state.artworkH = ART_H * P;
    state.coverX = width / state.artworkW;
    state.coverY = height / state.artworkH;

    const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    state.glowTaper = [720, 720 + 16 * rootFont];
  }
  resize();
  addEventListener("resize", resize, { passive: true });

  let down = null;
  let lastPointer = 0;

  // Pointer strokes and click pulses, as on the page.
  function strokeAt(x, y) {
    const s = state.stroke;
    if (!s || Math.hypot(x - s.x, y - s.y) > 160) {
      state.stroke = { x, y, dx: 0, dy: 0 };
      return;
    }
    s.dx += (x - s.x) * 0.5;
    s.dy += (y - s.y) * 0.5;
    s.x = x;
    s.y = y;
    const len = Math.hypot(s.dx, s.dy);
    if (len > 30) {
      s.dx *= 30 / len;
      s.dy *= 30 / len;
    }
  }

  function pressAt(x, y, time) {
    if (!down) down = { x, y, time };
  }

  function releaseAt(x, y, time) {
    if (!down) return;
    const moved = Math.hypot(x - down.x, y - down.y);
    const quick = time - down.time <= 350;
    down = null;
    if (!quick || moved > 10) return;
    state.pulses.push({ x, y, startedAt: performance.now() });
  }

  addEventListener("pointermove", e => {
    lastPointer = performance.now();
    if (e.pointerType === "touch") return;
    strokeAt(e.clientX, e.clientY);
  }, { passive: true });
  addEventListener("mousemove", e => {
    if (performance.now() - lastPointer < 250) return;
    strokeAt(e.clientX, e.clientY);
  }, { passive: true });

  addEventListener("pointerdown", e => {
    lastPointer = performance.now();
    pressAt(e.clientX, e.clientY, e.timeStamp);
  }, { passive: true });
  addEventListener("mousedown", e => {
    if (performance.now() - lastPointer < 250) return;
    pressAt(e.clientX, e.clientY, e.timeStamp);
  }, { passive: true });

  addEventListener("pointerup", e => {
    lastPointer = performance.now();
    releaseAt(e.clientX, e.clientY, e.timeStamp);
  }, { passive: true });
  addEventListener("mouseup", e => {
    if (performance.now() - lastPointer < 250) return;
    releaseAt(e.clientX, e.clientY, e.timeStamp);
  }, { passive: true });

  const clearInteraction = () => { state.stroke = null; down = null; };
  addEventListener("pointerleave", clearInteraction, { passive: true });
  addEventListener("mouseleave", clearInteraction, { passive: true });
  addEventListener("pointercancel", clearInteraction, { passive: true });
  addEventListener("blur", clearInteraction, { passive: true });
  addEventListener("scroll", clearInteraction, { passive: true });

  const PULSE_LIFETIME = 1400;

  function drift(d, age, dt, pos, stroke) {
    if (dt <= 0) return;
    if (d.x || d.y || d.vx || d.vy) {
      const n = Math.max(0, Math.min(1, (age - 1) / 13));
      const s = 2.3 / Math.sqrt(0.65 + 1.75 * n * n * (3 - 2 * n));
      const l = Math.exp(-s * dt);
      const c = (Math.exp(-dt) - l) / (s - 1);
      d.x = d.x * Math.exp(-dt) + d.vx * c;
      d.y = d.y * Math.exp(-dt) + d.vy * c;
      d.vx *= l;
      d.vy *= l;
    }
    if (!stroke || (!stroke.dx && !stroke.dy)) return;
    const w = Math.max(0, 1 - Math.hypot(pos.x + d.x - stroke.x, pos.y + d.y - stroke.y) / 190) ** 2;
    d.vx += stroke.dx * w * 8 * pos.scale;
    d.vy += stroke.dy * w * 8 * pos.scale;
  }

  function applyPulses(pos, now) {
    let dx = 0;
    let dy = 0;
    for (let i = 0; i < state.pulses.length; i++) {
      const p = state.pulses[i];
      const tx = pos.x - p.x;
      const ty = pos.y - p.y;
      const len = Math.hypot(tx, ty);
      if (len >= 150) continue;
      const o = (((now - p.startedAt) / PULSE_LIFETIME) * 258 - len) / 108;
      if (o <= 0 || o >= 1) continue;
      const c = (3 * (1 - len / 150) * Math.sin(Math.PI * o) ** 2) / Math.max(16, len);
      dx += tx * c;
      dy += ty * c;
    }
    const n = 1 / Math.sqrt(1 + (dx * dx + dy * dy) / 36);
    pos.x += dx * n;
    pos.y += dy * n;
  }

  // Official arc placement, intro timeline and the per-frame passes.
  function placement(index, count, elapsed, radialSpeed) {
    const cols = Math.min(64, count);
    const i = index % cols;
    const row = Math.floor(index / cols);
    const rows = Math.floor((count - 1 - i) / cols) + 1;
    const u = fract(Math.sin((i + 1) * 12.9898) * 43758.5453);
    const c = -Math.PI - 0.14 + ((i + 0.5) / cols) * (Math.PI + 0.28);
    const cosC = Math.cos(c);
    const sinC = Math.sin(c);
    const d = Math.min(
      0.5 * ART_ASPECT / Math.max(Math.abs(cosC), 1e-4),
      (sinC < 0 ? 0.58 : 0.42) / Math.max(Math.abs(sinC), 1e-4)
    );
    const m = d + 0.06 - 0.035;
    const x = (row + u) / rows;
    const g = 0.035 + ((x + radialSpeed * Math.max(0, elapsed - 0.9) / m) % 1) * m;
    const y = 0.012 * Math.sin(11 * g + u * Math.PI * 2);
    const fade = 1 - smootherstep((g - d - 0.02) / 0.04);
    return {
      x: 0.5 + Math.cos(c + y) * g / ART_ASPECT,
      y: 0.58 + Math.sin(c + y) * g,
      opacity: smootherstep((elapsed - 0.9 - 0.9 * Math.min(1, 0.035 + x * m)) / 1) * fade,
      scale: 0.6 + 0.4 * Math.min(1, (g - 0.035) / 0.8),
    };
  }

  function scrollProgress() {

    return 0.5 + 0.5 * clamp01(0);
  }

  let last = 0;
  let started = false;

  function frame(now) {
    const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 0;
    last = now;

    if (!started) {
      started = true;
      state.elapsed = 0;
    } else {
      state.elapsed += dt;
    }

    state.progress = state.postIntro || state.elapsed >= 2.8
      ? scrollProgress()
      : 0.5 * smootherstep((state.elapsed - 0.3) / 2.5);
    state.postIntro = state.postIntro || state.elapsed >= 2.8;
    const damp = Math.min(0.05, Math.max(0, dt));
    state.current += -((state.progress - state.current) * Math.expm1(-18 * damp));

    const r = clamp01(state.current);
    const i = Math.min(1, 2 * r);
    state.sun.x = (1 - i) * 0.025 - 0.018 * Math.max(0, 2 * r - 1);
    state.sun.y = 0.25 + 0.75 * i;

    while (state.pulses.length && now - state.pulses[0].startedAt >= PULSE_LIFETIME) {
      state.pulses.shift();
    }

    const W = state.width;
    const H = state.height;
    const coverX = state.coverX;
    const coverY = state.coverY;
    const glyphScale = state.glyphScale;
    const count = state.count;

    const point = { x: 0, y: 0, scale: 1 };
    for (let t = 0; t < count; t++) {
      const item = TABLE[t];
      const o = placement(t, count, state.elapsed, state.radialSpeed);
      point.x = W / 2 + (o.x - 0.5) * (ART_W * state.artworkScale);
      point.y = H / 2 + (o.y - 0.5) * (ART_H * state.artworkScale);
      point.scale = glyphScale;
      const d = state.drifts[t];
      drift(d, item.size * glyphScale * 0.3, dt, point, state.stroke);
      point.x += d.x;
      point.y += d.y;
      if (state.pulses.length) applyPulses(point, now);
      poses[t * 4] = point.x;
      poses[t * 4 + 1] = point.y;
      poses[t * 4 + 2] = glyphScale * o.scale;
      poses[t * 4 + 3] = item.opacity * o.opacity;
    }
    if (state.stroke) { state.stroke.dx = 0; state.stroke.dy = 0; }

    gl.disable(gl.BLEND);
    gl.useProgram(skyProgram.p);
    gl.uniform2f(skyProgram.u.uSize, W, H);
    gl.uniform2f(skyProgram.u.uCover, coverX, coverY);
    gl.uniform2f(skyProgram.u.uGlowTaper, state.glowTaper[0], state.glowTaper[1]);
    gl.uniform2f(skyProgram.u.uSun, state.sun.x, state.sun.y);
    gl.bindBuffer(gl.ARRAY_BUFFER, skyVbo);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, skyUv);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, skyIbo);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(glyphProgram.p);
    gl.uniform2f(glyphProgram.u.uSize, W, H);
    gl.uniform2f(glyphProgram.u.uCover, coverX, coverY);
    gl.uniform2f(glyphProgram.u.uSun, state.sun.x, state.sun.y);
    gl.uniform1i(glyphProgram.u.uImage, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, atlas);

    gl.bindBuffer(gl.ARRAY_BUFFER, spriteVbo);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, styleVbo);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);

    gl.bindBuffer(gl.ARRAY_BUFFER, poseVbo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, poses.subarray(0, count * 4));
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(2, 1);

    gl.bindBuffer(gl.ARRAY_BUFFER, colorVbo);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(3, 1);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, spriteIbo);
    gl.drawElementsInstanced(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0, count);

    gl.vertexAttribDivisor(1, 0);
    gl.vertexAttribDivisor(2, 0);
    gl.vertexAttribDivisor(3, 0);

    requestAnimationFrame(frame);
  }

  document.documentElement.dataset.cyberReady = "1";
  requestAnimationFrame(frame);
})();
