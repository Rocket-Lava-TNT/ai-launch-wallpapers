// Terra: the GPT-6.1 article hero — a rotating Earth globe.
(() => {
  "use strict";

  const canvas = document.getElementById("earth");
  const gl = canvas.getContext("webgl2", {
    alpha: true, premultipliedAlpha: true, antialias: true,
    depth: false, stencil: false, powerPreference: "high-performance",
  });
  if (!gl) {
    document.body.textContent = "Earth requires WebGL 2";
    return;
  }


  // The article's Earth fragment shader and its fullscreen vertex pass.
  const VERT = `#version 300 es
in vec2 aPosition;
out vec2 vPosition;
void main() {
  vPosition = aPosition;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

  const FRAG = `#version 300 es
precision highp float;
in vec2 vPosition;
out vec4 outColor;
uniform sampler2D uBase, uCloud;
uniform vec2 uResolution;
uniform float uLon, uLat, uSun, uGlow, uZoom;
uniform bool uClouds;

const float PI = 3.141592653589793;

mat3 rx(float a) {
  float c = cos(a), s = sin(a);
  return mat3(1, 0, 0, 0, c, s, 0, -s, c);
}
mat3 ry(float a) {
  float c = cos(a), s = sin(a);
  return mat3(c, 0, -s, 0, 1, 0, s, 0, c);
}
vec2 uvFor(vec3 n) {
  vec3 w = ry(uLon) * rx(-uLat) * n;
  return vec2(
    fract(atan(w.x, w.z) / (2.0 * PI) + 0.5),
    clamp(0.5 - asin(clamp(w.y, -1.0, 1.0)) / PI, 0.00001, 0.99999)
  );
}

void main() {
  vec2 p = vPosition * uResolution / min(uResolution.x, uResolution.y);
  p /= uZoom * 0.76;
  float r = length(p);
  vec3 light = normalize(vec3(sin(uSun), 0.42, cos(uSun)));
  vec3 c = vec3(0.0);

  if (r <= 1.0) {
    vec3 n = vec3(p, sqrt(max(0.0, 1.0 - r * r)));
    vec2 uv = uvFor(n);
    vec2 gx = dFdx(uv), gy = dFdy(uv);
    gx.x -= round(gx.x);
    gy.x -= round(gy.x);
    vec2 cap = vec2(4.0) / vec2(textureSize(uBase, 0));
    gx = clamp(gx, -cap, cap);
    gy = clamp(gy, -cap, cap);
    vec3 base = pow(max(textureGrad(uBase, uv, gx, gy).rgb, vec3(0)), vec3(2.2));
    float cloud = 0.0;
    if (uClouds) {
      cloud = pow(smoothstep(0.10, 0.98, textureGrad(uCloud, uv, gx, gy).r), 1.3);
    }
    vec3 surface = mix(base, vec3(0.84, 0.86, 0.83), cloud * 0.76);

    {
      float nl = dot(n, light);
      float day = smoothstep(-0.12, 0.12, nl) * max(nl, 0.0);
      vec3 ambient = vec3(0.046, 0.063, 0.099);
      vec3 key = vec3(1.14, 0.94, 0.72);
      c = surface * (ambient + key * day * 1.4);
      float rim = pow(1.0 - n.z, 2.8);
      float facing = max(dot(normalize(vec3(p, 0.03)), light), 0.0);
      vec3 atmosphere = mix(vec3(0.07, 0.18, 0.45), vec3(1.0, 0.58, 0.22), pow(facing, 1.6));
      c += atmosphere * rim * (0.22 + 3.2 * facing) * uGlow;
    }
  } else {
    float facing = max(dot(normalize(vec3(p, 0.05)), light), 0.0);
    float distance = r - 1.0;
    float glowDistance = distance / 1.75;
    float core = exp(-distance * 110.0);
    float bloom = exp(-glowDistance * 18.0);
    float halo = exp(-glowDistance * 8.0);
    float haze = exp(-glowDistance * 3.8);
    vec3 sunlight = vec3(1.0, 0.84, 0.54) * core * 2.0
      + vec3(1.0, 0.46, 0.12) * bloom * 0.50
      + vec3(1.0, 0.27, 0.05) * halo * 0.16
      + vec3(1.0, 0.20, 0.04) * haze * 0.02;
    c += sunlight * pow(facing, 1.4) * uGlow;
  }

  vec3 color = clamp(pow(max(c, vec3(0)), vec3(1.0 / 2.2)), 0.0, 1.0);
  float fade = 1.0 - smoothstep(2.2, 2.5, r);
  color *= fade;
  float alpha = r <= 1.0 ? 1.0 : max(color.r, max(color.g, color.b));
  outColor = vec4(color, alpha);
}`;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1, 1, -1, -1, 1,
    -1, 1, 1, -1, 1, 1,
  ]), gl.STATIC_DRAW);
  const aPosition = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(aPosition);
  gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

  const U = {};
  for (const name of ["Base", "Cloud", "Resolution", "Lon", "Lat", "Sun", "Glow", "Zoom", "Clouds"]) {
    U[name] = gl.getUniformLocation(program, `u${name}`);
  }
  gl.uniform1i(U.Base, 0);
  gl.uniform1i(U.Cloud, 1);


  // Official globe settings, motion constants and intro easing.
  const SETTINGS = Object.freeze({
    longitude: -33.959617300197124,
    tilt: 10,
    sunPosition: -70,
    radiance: 0.58,
    zoom: 1 / 1.9,
    clouds: true,
  });
  const LAYER_SCALE = 2.5;
  const MOTION = { y: -5, S: -40, s: 4.5, t: -70, c0: 160 };
  const DEG = Math.PI / 180;
  const wrap180 = e => ((e + 180) % 360 + 360) % 360 - 180;


  function sunAt(e) {
    const t = Math.min(1, Math.max(0, e / 4.5));
    return MOTION.c0 + -(t ** 3 * (t * (6 * t - 15) + 10) * 230);
  }
  function lonIntegral(e) {
    const t = Math.max(0, e);
    const o = Math.min(1, t / MOTION.s);
    return MOTION.S * Math.min(t, MOTION.s)
      + (MOTION.y - MOTION.S) * MOTION.s * (o ** 6 - 3 * o ** 5 + 2.5 * o ** 4)
      + MOTION.y * Math.max(0, t - MOTION.s);
  }


  // Drag inertia and the globe's animated state.
  function createDrag() {
    let t = 0, i = 0, n = 0, l = null;
    const settle = () => { n = 0; i = t; };
    return {
      sample(e) {
        const o = Math.max(0, e);
        if (!l) {
          const decay = Math.exp(-2.4 * o);
          const a = (n * (1 - decay)) / 2.4;
          t += a; i += a;
          n *= decay;
          if (Math.abs(n) < 0.08) n = 0;
        }
        t += (i - t) * (1 - Math.exp(-22 * o));
        if (Math.abs(i - t) < 0.001) t = i;
        return t;
      },
      grab(point) { settle(); l = point; },
      move(point, snap) {
        if (!l) return;
        const a = Math.max(1, point.time - l.time);
        const r = -(0.3 * (point.x - l.x));
        i += r;
        const A = 1 - Math.exp(-a / 35);
        n = n * (a > 100 ? 0 : 1 - A)
          + Math.min(180, Math.max(-180, (1000 * r) / a)) * A;
        l = point;
        if (snap) t = i;
      },
      release(time, cancelled, snap) {
        if (!l) return;
        const stale = time - l.time > 100;
        l = null;
        if (cancelled || snap) settle();
        else if (stale) n = 0;
        else if (Math.abs(n) >= 0.08) i = t;
      },
      cancel() { l = null; settle(); },
      rotate(v) { l = null; settle(); t += v; i = t; },
      reset() { l = null; t = i = n = 0; },
    };
  }

  function createMotion(intro = true) {
    let elapsed = intro ? 0 : MOTION.s;
    let previous;
    let baseLon = SETTINGS.longitude;
    let reduced = false;
    let zoom = 0.8;
    const drag = createDrag();
    const state = { ...SETTINGS };
    return {
      sample(now) {
        const dt = previous === undefined || reduced ? 0 : Math.max(0, now - previous);
        const next = elapsed + dt;
        baseLon = wrap180(baseLon + lonIntegral(next) - lonIntegral(elapsed));
        elapsed = next;
        state.longitude = wrap180(baseLon + drag.sample(dt));
        previous = now;
        state.sunPosition = reduced ? MOTION.t : sunAt(elapsed);
        return state;
      },
      interaction: {
        grab: drag.grab,
        move(point, snap) { drag.move(point, snap || reduced); },
        release(time, cancelled, snap) { drag.release(time, cancelled, snap || reduced); },
        cancel: drag.cancel,
        rotate: drag.rotate,
        getScale: () => zoom / 0.8,
        zoom(d) { zoom = Math.min(1.17, Math.max(0.55, zoom + d)); },
        zoomTo(v) { zoom = Math.min(1.17, Math.max(0.55, v)); },
        setClouds(v) { state.clouds = !!v; },
        reset() {
          baseLon = SETTINGS.longitude;
          elapsed = MOTION.s;
          zoom = 0.8;
          drag.reset();
        },
      },
      setReducedMotion(v) {
        if (v === reduced) return;
        reduced = v;
        previous = undefined;
        if (v) {
          elapsed = Math.max(elapsed, MOTION.s);
          drag.cancel();
        }
      },
    };
  }


  // Load the official basecolour and cloud textures into GL.
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Earth texture could not load"));
      img.src = src;
    });
  }
  function uploadTexture(image, unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    return tex;
  }


  // The page's globe size and position for a given viewport.
  function layout(w, h) {
    const half = Math.min(w * 0.4, h * 0.34, 240);
    return { x: w / 2, y: h / 2, half };
  }

  const motion = createMotion(true);
  const reducedQuery = matchMedia("(prefers-reduced-motion: reduce)");
  motion.setReducedMotion(reducedQuery.matches);
  reducedQuery.addEventListener?.("change", e => motion.setReducedMotion(e.matches));


  // Pointer drag, wheel zoom and the page's keyboard controls.
  let pointerId = null;
  let lastPointer = 0;
  const point = e => ({ x: e.clientX, y: e.clientY, time: performance.now() });
  const cancelInteraction = () => {
    if (pointerId === null) return;
    pointerId = null;
    motion.interaction.cancel();
  };
  const grabAt = (id, e) => {
    if (pointerId !== null) return;
    if (typeof e.button === "number" && e.button > 0) return;
    pointerId = id;
    motion.interaction.grab(point(e));
  };
  const moveAt = (id, e) => {
    if (pointerId !== id) return;
    motion.interaction.move(point(e), false);
  };
  const releaseAt = (id, cancelled) => {
    if (pointerId !== id) return;
    pointerId = null;
    motion.interaction.release(performance.now(), cancelled, false);
  };
  addEventListener("pointerdown", e => {
    lastPointer = performance.now();
    grabAt(e.pointerId, e);
  }, { passive: true });
  addEventListener("pointermove", e => {
    lastPointer = performance.now();
    moveAt(e.pointerId, e);
  }, { passive: true });
  addEventListener("pointerup", e => {
    lastPointer = performance.now();
    releaseAt(e.pointerId, false);
  }, { passive: true });
  addEventListener("pointercancel", e => releaseAt(e.pointerId, true), { passive: true });
  addEventListener("mousedown", e => {
    if (performance.now() - lastPointer < 250) return;
    grabAt(1, e);
  }, { passive: true });
  addEventListener("mousemove", e => {
    if (performance.now() - lastPointer < 250) return;
    moveAt(1, e);
  }, { passive: true });
  addEventListener("mouseup", e => {
    if (performance.now() - lastPointer < 250) return;
    releaseAt(1, false);
  }, { passive: true });
  addEventListener("wheel", e => {
    motion.interaction.zoom(e.deltaY < 0 ? 0.05 : -0.05);
  }, { passive: true });

  addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "+", "=", "-"].includes(e.key)) return;
    e.preventDefault();
    cancelInteraction();
    if (e.key === "Home") motion.interaction.reset();
    else if (e.key === "+" || e.key === "=" || e.key === "-") {
      motion.interaction.zoom(e.key === "-" ? -0.05 : 0.05);
    } else {
      motion.interaction.rotate((e.key === "ArrowLeft" ? 1 : -1) * (e.shiftKey ? 10 : 2));
    }
  });


  let lastSize = 0;
  let lastCss = 0;

  // Per frame: clamp the render size, advance motion and draw the globe.
  function frame(nowMs) {
    const now = nowMs / 1000;
    const state = motion.sample(now);

    const w = innerWidth;
    const h = innerHeight;
    const { x, y, half } = layout(w, h);
    const scale = motion.interaction.getScale();
    const visibleHalf = half * scale;
    const cssSize = visibleHalf * LAYER_SCALE * 2;

    if (cssSize !== lastCss) {
      canvas.style.width = `${cssSize}px`;
      canvas.style.height = `${cssSize}px`;
      lastCss = cssSize;
    }
    canvas.style.transform = `translate(${x - cssSize / 2}px, ${y - cssSize / 2}px)`;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    const px = Math.max(1, Math.min(3072, Math.ceil(cssSize * dpr)));
    if (px !== lastSize) {
      canvas.width = canvas.height = px;
      lastSize = px;
    }

    gl.viewport(0, 0, px, px);
    gl.uniform2f(U.Resolution, px, px);
    gl.uniform1f(U.Lon, state.longitude * DEG);
    gl.uniform1f(U.Lat, state.tilt * DEG);
    gl.uniform1f(U.Sun, state.sunPosition * DEG);
    gl.uniform1f(U.Glow, state.radiance);
    gl.uniform1f(U.Zoom, state.zoom);
    gl.uniform1i(U.Clouds, +!!state.clouds);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    requestAnimationFrame(frame);
  }

  Promise.all([loadImage(window.TERRA_TEX.base), loadImage(window.TERRA_TEX.cloud)])
    .then(([base, cloud]) => {
      window.TERRA_TEX = null;
      uploadTexture(base, 0);
      uploadTexture(cloud, 1);
      requestAnimationFrame(frame);
    })
    .catch(err => {
      document.body.textContent = err.message;
    });
})();
