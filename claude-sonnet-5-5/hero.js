// Cupola: the Claude Sonnet 5.5 article hero — Earth through a spacecraft window.
(() => {
  "use strict";

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const canvas = document.getElementById("scene");
  const gl = canvas.getContext("webgl2", {
    alpha: false, antialias: false, depth: false, stencil: false,
    premultipliedAlpha: false, powerPreference: "high-performance",
  });
  if (!gl) {
    document.body.textContent = "WebGL2 unavailable";
    return;
  }

  // Unpack the page's packed LCP1 dataset (meta plus binary textures).
  const bin = (() => {
    const b = atob(window.CUPOLA_B64);
    const out = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  })();
  const view = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
  const jsonLen = view.getUint32(4, true);
  const meta = JSON.parse(new TextDecoder().decode(bin.subarray(8, 8 + jsonLen)));
  const blobs = meta.blobs;
  for (const key of ["bez", "grid", "earth", "det", "cld", "tag"]) {
    const [off, len] = blobs[key];
    meta[key].data = bin.subarray(off, off + len);
  }

  // Compile the page's shader and bind the fullscreen triangle.
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s) || "shader compile failed");
    }
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, window.CUPOLA_VERT));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, window.CUPOLA_FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "program link failed");
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  // Upload the packed textures and the cupola window outline.
  function texture(unit, w, h, data, internal, format, wrapS, wrapT) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS || gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT || gl.CLAMP_TO_EDGE);
    return tex;
  }

  const keys = meta.keys;
  const bez = meta.bez, grid = meta.grid, earth = meta.earth, det = meta.det;
  const cld = meta.cld, tag = meta.tag;
  texture(0, bez.u, bez.d * keys, bez.data, gl.RGB8, gl.RGB);
  texture(1, grid.x, grid.y * keys, grid.data, gl.RGB8, gl.RGB);
  texture(2, earth.a, earth.h * keys, earth.data, gl.RGB8, gl.RGB);
  texture(3, det.a, det.h, det.data, gl.R8, gl.RED, gl.MIRRORED_REPEAT, gl.CLAMP_TO_EDGE);
  texture(6, cld.w, cld.h, cld.data, gl.R8, gl.RED, gl.MIRRORED_REPEAT, gl.MIRRORED_REPEAT);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  texture(7, tag.w, tag.h, tag.data, gl.RGBA8, gl.RGBA);

  for (const unit of [4, 5]) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  const u = name => gl.getUniformLocation(program, name);
  gl.uniform1i(u("tBez"), 0);
  gl.uniform1i(u("tGrid"), 1);
  gl.uniform1i(u("tEarth"), 2);
  gl.uniform1i(u("tDet"), 3);
  gl.uniform1i(u("tVidA"), 4);
  gl.uniform1i(u("tVidB"), 5);
  gl.uniform1i(u("tCld"), 6);
  gl.uniform1i(u("tTag"), 7);

  const win = new Float32Array(meta.win);
  const nWin = meta.win.length / 2;
  const cum = [0];
  for (let i = 1; i <= nWin; i++) {
    const a = (i - 1) * 2;
    const b = (i % nWin) * 2;
    cum.push(cum[i - 1] + Math.hypot(meta.win[b] - meta.win[a], meta.win[b + 1] - meta.win[a + 1]));
  }
  const cumN = new Float32Array(cum.map(v => v / cum[nWin]));

  gl.uniform2fv(u("uWin"), win);
  gl.uniform1fv(u("uCum"), cumN);
  gl.uniform4f(u("uLimb"), meta.limb[0], meta.limb[1], meta.limb[2], 0);
  gl.uniform4f(u("uBezR"), 0, 0, bez.d0, bez.d1);
  gl.uniform4f(u("uEarthR"), earth.a0, earth.a1, earth.h0, earth.h1);
  gl.uniform1f(u("uDetH0"), det.h0);
  gl.uniform1f(u("uKeys"), keys);
  gl.uniform4f(u("uTag"), tag.x, tag.y, tag.w, tag.h);

  // Pointer state, smoothed the way the article damps it.
  const raw = { x: 0.5, y: 0.5 };
  const smoothed = { x: 0.5, y: 0.5 };
  addEventListener("pointermove", e => {
    raw.x = clamp(e.clientX / innerWidth, 0, 1);
    raw.y = clamp(e.clientY / innerHeight, 0, 1);
  }, { passive: true });
  addEventListener("pointerleave", () => { raw.x = raw.y = 0.5; });

  const sstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const smstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * t * (t * (6 * t - 15) + 10);
  };
  let previous = 0;
  let elapsed = 0;
  let flow = 0;
  let eE = null, eb = null;
  let eh = 1, ev = 1, ep = 0, em = 0;

  // The official timeline: intro, pointer influence and the 30 s day cycle.
  function frame(now) {

    const dt = previous ? Math.min(1 / 30, Math.max(0, (now - previous) / 1000)) : 0;
    previous = now;
    elapsed += dt;
    const sceneT = elapsed;

    const pe = dt ? 1 - Math.exp(-dt / 0.25) : 0;
    smoothed.x += (raw.x - smoothed.x) * pe;
    smoothed.y += (raw.y - smoothed.y) * pe;

    const w = innerWidth;
    const h = innerHeight;

    const dpr = Math.min(1, devicePixelRatio || 1, Math.sqrt(2100000 / Math.max(1, w * h)));
    const W = Math.max(1, Math.round(w * dpr));
    const H = Math.max(1, Math.round(h * dpr));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    gl.viewport(0, 0, W, H);
    gl.useProgram(program);

    const limb = meta.limb;
    const apex = h > w ? 0.515 : 0.53 - (w < 768 ? 24 / Math.max(1, h) : 0);
    const cap = limb[2] * Math.max(
      (w / 1920) * 1.01,
      (h * apex) / (limb[1] - limb[2]) * 1.01,
      ((h - apex * h) / (1080 - (limb[1] - limb[2]))) * 1.01
    );
    const scale = cap / limb[2];
    const ox = w / 2 - limb[0] * scale;
    const oy = apex * h + cap - limb[1] * scale;

    const z = sstep(2.9, 4.9, sceneT);
    let targetFlow = 0.141;
    if (z > 0) {
      const e = (smoothed.x - 0.5) * 2;
      const t = Math.max(0, Math.abs(e) - 0.06) / 0.94;
      const r = t * t * (3 - 2 * t) * 0.5 + 0.5 * t;
      targetFlow = 0.141 * Math.pow(e < 0 ? Math.pow(0.03, r) : Math.pow(8, r), z);
    }
    if (eE === null) { eE = targetFlow; eb = targetFlow; }
    const fe = dt ? 1 - Math.exp(-dt / 0.4) : 0;
    eE += (targetFlow - eE) * fe;
    eb += (eE - eb) * fe;
    flow += dt * eb;

    const B = (30 * z) / 100;
    const V = B * (smoothed.x - 0.5);
    const Hp = B * (smoothed.y - 0.5);
    const J = elapsed;
    const ee = 1 - Math.pow(1 - clamp(sceneT / 4.5, 0, 1), 3);
    const zoom = (1 + (1.08 - 1) * (1 - ee)) * (1 + 0.004 * Math.sin(0.2 * J));

    if (sceneT - 8.5 > 0) em = (em + dt / 30) % 1;
    const f = em;
    let eL, eM, eD;
    if (f < 0.12 || f >= 0.88) {
      eL = 1; eM = 1; eD = 0;
    } else if (f < 0.5) {
      eL = 1 - smstep(0.12, 0.45, f);
      eM = 1 - 0.64 * smstep(0.17, 0.5, f);
      eD = 1;
    } else {
      eL = smstep(0.55, 0.88, f);
      eM = 0.36 + 0.64 * smstep(0.5, 0.83, f);
      eD = 0;
    }
    const se = dt ? 1 - Math.exp(-dt / 0.5) : 0;
    eh += (eL - eh) * se;
    ev += (eM - ev) * se;
    ep = eD;

    const dawn = Math.min(0.34 + 0.66 * sstep(0, 3, sceneT), ev);
    const sun = Math.min(sstep(-0.6, 3.3, sceneT), eh);
    const term = [ep ? 1.45 - 1.8 * sun : -0.35 + 1.8 * sun, ep];
    const warm = sstep(0.4, 0.62, dawn) * (1 - sstep(0.7, 0.96, dawn));

    const mx = 0.5 - 0.9 * V;
    const my = 0.5 - 2.4 * Hp;
    const lean = [30 * V, 50 * Hp - (1 - ee) * 6];
    const sheen = [1.3 * V, 2.8 * Hp];
    const roll = 0.004 * V;
    const glass = 0.156 * (0.35 + 0.65 * z) * (0.32 + 0.68 * sstep(0.36, 0.9, dawn));
    const blur = Math.abs(eb) / 48;

    gl.uniform2f(u("uRes"), W, H);
    gl.uniform1f(u("uDpr"), dpr);
    gl.uniform3f(u("uXf"), scale, ox, oy);
    gl.uniform3f(u("uZ"), zoom, limb[0], limb[1] - limb[2] - 20);
    gl.uniform2f(u("uWo"), lean[0], lean[1]);
    gl.uniform1f(u("uWX"), 142);
    gl.uniform1f(u("uWY"), 0);
    gl.uniform2f(u("uFit"), 0, 0);
    gl.uniform1f(u("uT"), J);
    gl.uniform1f(u("uDawn"), dawn);
    gl.uniform2f(u("uMouse"), mx, my);
    gl.uniform1f(u("uVidK"), 0);
    gl.uniform2f(u("uTagOff"), 0, 0);
    gl.uniform2f(u("uSheen"), sheen[0], sheen[1]);
    gl.uniform4f(u("uShade"), 0, 0, 1, 1);
    gl.uniform1f(u("uShadeK"), 0);
    gl.uniform1f(u("uWarm"), warm);
    gl.uniform1f(u("uStarP"), 1.8);
    gl.uniform1f(u("uTagA"), 0);
    gl.uniform1f(u("uGlass"), glass);
    gl.uniform1f(u("uRoll"), roll);
    gl.uniform1f(u("uGrade"), 1);
    gl.uniform2f(u("uTerm"), term[0], term[1]);
    gl.uniform1f(u("uSunG"), sun);
    gl.uniform1f(u("uBlurF"), blur);
    gl.uniform1f(u("uLand"), 1);
    gl.uniform1f(u("uLens"), 1);
    gl.uniform1f(u("uLandX"), 0);
    gl.uniform1f(u("uMoon"), 1);
    gl.uniform1f(u("uFlow"), flow);
    gl.uniform1f(u("uAmt"), 0.64);
    gl.uniform1f(u("uVidMix"), 1);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

})();
