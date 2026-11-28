// Sol: the GPT-6.1 article hero — stars streaming around a drifting sun.
(() => {
  "use strict";


  // Budget, palette and small math helpers from the article hero.
  const BUDGET = { desktop: 2600, mobile: 1400, dpr: 1.5, fps: 60 };
  const COLORS = ["109,203,244", "122,177,254", "248,121,21", "250,153,76", "245,246,251"];
  const SPRITE_STOPS = 5;
  const MOBILE = () => innerWidth < 600;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);


  // The page's 513-sample orbit curve and the per-star placement maths.
  function curvePoint(t, mobile = false) {
    if (mobile) {
      const s = 2.4 / (7.9 - 5 * t);
      return {
        x: (-0.18 + 1.62 * Math.sin(Math.PI * t) - 0.49) / (0.66 * s),
        y: (0.16 + 0.72 * t - 0.27) / (1.1 * s),
      };
    }
    const a = 1 - t;
    const x = -0.15 * a ** 3 + 2.1675 * a * a * t + 3 * 0.689 * a * t * t + 0.4214 * t ** 3;
    const y = 0.12 * a ** 3 + 0.3516 * a * a * t + 1.1748 * a * t * t + 1.2443 * t ** 3;
    const s = 2.4 / (7.9 - 5 * t);
    return { x: (x - 0.49) / (0.66 * s), y: (y - 0.27) / (1.1 * s) };
  }
  function curveTangent(t, mobile = false) {
    const p = curvePoint(t, mobile);
    const a = curvePoint(t - 0.001, mobile);
    const b = curvePoint(t + 0.001, mobile);
    return { ...p, dx: (b.x - a.x) / 0.002, dy: (b.y - a.y) / 0.002 };
  }
  function buildTable(mobile) {
    return Array.from({ length: 513 }, (_, i) => curveTangent(i / 512, mobile));
  }


  function starAt(progress, lane, swirl, excursion, table) {
    const u = 512 * clamp(progress, 0, 1);
    const i = Math.min(511, Math.floor(u));
    const f = u - i;
    const a = table[i];
    const b = table[i + 1] || a;
    const base = {
      x: a.x + (b.x - a.x) * f,
      y: a.y + (b.y - a.y) * f,
      dx: a.dx + (b.dx - a.dx) * f,
      dy: a.dy + (b.dy - a.dy) * f,
    };
    const ramp = Math.min(1, progress / 0.22);
    const ex = excursion * smooth(ramp);
    const spread = 0.055 + 0.035 * Math.sin(progress * Math.PI);
    const side = Math.cos(swirl) * lane * spread;
    const lift = Math.sin(swirl) * lane * spread;
    const dx = base.dx;
    const dy = base.dy;
    const len = Math.max(1e-4, Math.hypot(dx, dy));
    const bend = Math.hypot(len, 5);
    const x = base.x - (side * dy) / len + (5 * lift * dx) / (bend * len) + Math.cos(swirl) * ex * 0.85;
    const y = base.y + (side * dx) / len + (5 * lift * dy) / (bend * len) + Math.sin(swirl) * ex * 0.65;
    const depth = Math.max(0.1, 2.5 + (3 - 5 * progress + (lift * len) / bend - 0.6 * ex));
    const scale = 2.4 / (2.4 + depth);
    return {
      x: x * scale,
      y: y * scale,
      scale,
      blur: Math.min(1, depth / 5.5),
      opacity: Math.min(1, 15 * progress, (1 - progress) * 18),
    };
  }


  // Screen-space helpers and the neighbour flock that makes the stream shimmer.
  function pushOut(point, center, r, soft) {
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    const d = Math.hypot(dx, dy);
    if (d >= r + soft) return point;
    const rr = soft > 0 && d > r - soft ? r + (d - r + soft) ** 2 / (4 * soft) : r;
    return {
      x: center.x + (d > 1e-6 ? dx / d : 1) * rr,
      y: center.y + (d > 1e-6 ? dy / d : 0) * rr,
    };
  }


  class Flock {
    constructor(count) {
      this.offsets = Array.from({ length: count }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
      this.velocities = new Float64Array(2 * count);
    }
    step(targets, dt, time) {
      if (dt <= 0) return;
      const h = Math.min(dt, 1 / 30);
      const cells = new Map();
      const buckets = (this.buckets ||= []);
      let used = 0;
      for (let i = 0; i < targets.length; i++) {
        const p = targets[i];
        const key = (Math.floor(p.x / 0.1) + 1024) * 4096 + Math.floor(p.y / 0.1) + 1024;
        let cell = cells.get(key);
        if (!cell) {
          cell = buckets[used] || (buckets[used] = []);
          used++;
          cell.length = 0;
          cells.set(key, cell);
        }
        cell.push(i);
      }
      for (let i = 0; i < targets.length; i++) {
        const p = targets[i];
        const o = this.offsets[i];
        let vx = 0, vy = 0, ox = 0, oy = 0, count = 0, repX = 0, repY = 0;
        const cx = Math.floor(p.x / 0.1);
        const cy = Math.floor(p.y / 0.1);
        for (let a = -1; a <= 1; a++) {
          for (let b = -1; b <= 1; b++) {
            const cell = cells.get((cx + a + 1024) * 4096 + cy + b + 1024);
            if (!cell) continue;
            for (let k = 0; k < Math.min(6, cell.length); k++) {
              const j = cell[(i + k) % cell.length];
              if (i === j) continue;
              const r = this.offsets[j];
              const dx = p.x + o.x - targets[j].x - r.x;
              const dy = p.y + o.y - targets[j].y - r.y;
              const d2 = dx * dx + dy * dy;
              if (d2 > 0.01) continue;
              vx += r.vx; vy += r.vy;
              ox += r.x; oy += r.y;
              count++;
              if (d2 > 1e-6 && d2 < 4e-4) { repX += dx / d2; repY += dy / d2; }
            }
          }
        }
        const wobbleX = 0.035 * Math.sin(9 * p.y - 0.7 * time);
        const wobbleY = 0.022 * Math.sin(10 * p.x + 0.5 * time);
        const fx = (wobbleX - o.x) * 8 + (count ? (ox / count - o.x) * 4 + (vx / count - o.vx) * 2 : 0) + 15e-5 * repX;
        const fy = (wobbleY - o.y) * 8 + (count ? (oy / count - o.y) * 4 + (vy / count - o.vy) * 2 : 0) + 15e-5 * repY;
        this.velocities[2 * i] = (o.vx + fx * h) * Math.exp(-3 * h);
        this.velocities[2 * i + 1] = (o.vy + fy * h) * Math.exp(-3 * h);
      }
      for (let i = 0; i < targets.length; i++) {
        const o = this.offsets[i];
        o.vx = this.velocities[2 * i];
        o.vy = this.velocities[2 * i + 1];
        o.x += o.vx * h;
        o.y += o.vy * h;
      }
    }
  }


  // The sun: the page's shader disc, with a canvas fallback.
  function makeSunGL() {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      alpha: true, antialias: false, depth: false, stencil: false,
      premultipliedAlpha: false, powerPreference: "low-power",
    });
    if (!gl) return null;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const vs = `#version 300 es
      in vec2 aPos;
      out vec2 point;
      void main() {
        point = aPos * 2.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }`;

    const fs = `#version 300 es
      precision highp float;
      in vec2 point;
      out vec4 outColor;
      void main() {
        float radius = length(point);
        float edge = max(fwidth(radius), 0.001);
        float disc = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, radius);
        float facing = sqrt(max(0.0, 1.0 - radius * radius));
        vec3 surface = mix(vec3(0.94, 0.91, 0.68), vec3(0.96, 0.95, 0.86), smoothstep(0.0, 0.8, facing));
        float outside = max(radius - 1.0, 0.0);
        float halo = (exp(-outside * 4.8) * 0.8 + exp(-outside * 1.15) * 0.08)
                   * (1.0 - smoothstep(2.0, 2.5, radius)) * 0.75;
        float alpha = disc + halo * (1.0 - disc);
        vec3 color = (surface * disc + vec3(1.0, 0.65, 0.16) * halo * (1.0 - disc)) / max(alpha, 0.0001);
        outColor = vec4(color, alpha);
      }`;
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    gl.useProgram(p);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return {
      canvas,
      draw(sizePx) {
        if (canvas.width !== sizePx || canvas.height !== sizePx) {
          canvas.width = canvas.height = sizePx;
        }
        gl.viewport(0, 0, sizePx, sizePx);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  }


  function makeSun2D() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const g = canvas.getContext("2d");
    if (!g) return canvas;
    const grad = g.createRadialGradient(256, 256, 96, 256, 256, 256);
    grad.addColorStop(0, "#fffddc");
    grad.addColorStop(0.04, "#ffdf72");
    grad.addColorStop(0.12, "rgba(255,174,42,0.525)");
    grad.addColorStop(0.32, "rgba(255,144,21,0.1125)");
    grad.addColorStop(1, "rgba(255,117,20,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);
    g.beginPath();
    g.arc(256, 256, 102.4, 0, 2 * Math.PI);
    const core = g.createRadialGradient(256, 256, 0, 256, 256, 102.4);
    core.addColorStop(0, "#f5f2db");
    core.addColorStop(1, "#f0e8ad");
    g.fillStyle = core;
    g.fill();
    return canvas;
  }

  // Wrapper that keeps the sun canvas sized and positioned.
  function makeSunLayer() {
    const wrap = document.createElement("div");
    Object.assign(wrap.style, {
      position: "absolute", inset: "0", pointerEvents: "none", maskSize: "100% 100%",
    });
    let gl = null;
    try { gl = makeSunGL(); } catch (e) { gl = null; }
    const canvas = gl ? gl.canvas : makeSun2D();
    Object.assign(canvas.style, { position: "absolute", left: "0", top: "0" });
    wrap.appendChild(canvas);
    let cssSize = 0;
    return {
      element: wrap,
      render(time, x, y, halfSize, opacity) {
        const d = halfSize * 5;
        wrap.style.opacity = String(opacity);
        canvas.style.transform = `translate(${x - d / 2}px, ${y - d / 2}px)`;
        if (d !== cssSize) {
          canvas.style.width = canvas.style.height = `${d}px`;
          cssSize = d;
        }
        if (gl) {
          const dpr = Math.min(devicePixelRatio || 1, BUDGET.dpr);
          const px = Math.max(1, Math.min(2048, Math.ceil(d * dpr)));
          gl.draw(px);
        }
      },
      dispose() { wrap.remove(); },
    };
  }


  const particlesBase = () => (MOBILE() ? BUDGET.mobile : BUDGET.desktop);

  // Scene state: star sampling, pointer physics and the draw loop.
  class SolScene {
    constructor(stage, canvas) {
      this.stage = stage;
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.width = 1;
      this.height = 1;
      this.dpr = 1;
      this.time = 0;
      this.previous = 0;
      this.pace = 1;
      this.density = 1;
      this.pointer = null;
      this.sunDrift = { x: 0, y: 0, vx: 0, vy: 0 };
      this.sunPosition = { x: 0, y: 0 };
      this.screenPoint = { x: 0, y: 0 };
      this.screenCenter = { x: 0, y: 0 };
      this.particlePosition = { x: 0, y: 0, scale: 1 };
      this.curveTable = buildTable(false);
      this.mobileTable = buildTable(true);
      this.sprites = COLORS.map(rgb => Array.from({ length: SPRITE_STOPS }, (_, a) => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g = c.getContext("2d");
        if (g) {
          const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          grad.addColorStop(0, `rgba(255,255,255,${1 - 0.12 * a})`);
          grad.addColorStop(0.09 + 0.035 * a, `rgba(${rgb},${0.9 - 0.12 * a})`);
          grad.addColorStop(0.25 + 0.04 * a, `rgba(${rgb},0.16)`);
          grad.addColorStop(1, `rgba(${rgb},0)`);
          g.fillStyle = grad;
          g.fillRect(0, 0, 64, 64);
        }
        return c;
      }));
      this.buildParticles();
      this.sun = makeSunLayer();
      this.stage.appendChild(this.sun.element);
      this.skipEntrance = matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.onPointerMove = this.onPointerMove.bind(this);
      this.clearPointer = this.clearPointer.bind(this);
      this.resize = this.resize.bind(this);
      this.tick = this.tick.bind(this);
      this.mount();
    }

    buildParticles() {
      const count = Math.max(120, Math.round(particlesBase() * this.density));
      this.count = count;
      let seed = 7183;
      const rnd = () => (seed = (Math.imul(seed, 1664525) + 0x3c6ef35f) >>> 0) / 0x100000000;
      this.particles = Array.from({ length: count }, () => ({
        drift: { x: 0, y: 0, vx: 0, vy: 0 },
        speed: 0.015 + 0.045 * rnd(),
        phase: rnd(),
        lane: (rnd() + rnd() + rnd() - 1.5) * 3,
        swirl: rnd() * Math.PI * 2,
        size: rnd() > 0.975 ? 3 + 3 * rnd() : 0.35 + 1.2 * rnd(),
        color: rnd() > 0.42 ? 4 : Math.floor(4 * rnd()),
      }));
      this.flock = new Flock(count);
      this.points = [];
      this.targets = [];
    }

    mount() {
      this.ro = new ResizeObserver(this.resize);
      this.ro.observe(this.stage);
      this.stage.addEventListener("pointermove", this.onPointerMove, { passive: true });

      this.stage.addEventListener("mousemove", this.onPointerMove, { passive: true });
      this.stage.addEventListener("pointerleave", this.clearPointer);
      this.stage.addEventListener("mouseleave", this.clearPointer);
      this.stage.addEventListener("pointercancel", this.clearPointer);
      this.resize();
      requestAnimationFrame(this.tick);
    }

    onPointerMove(e) {
      const now = performance.now();
      if (e.type === "mousemove") {
        if (now - (this.lastPointerAt || 0) < 250) return;
      } else {
        this.lastPointerAt = now;
      }
      if (e.pointerType === "touch") return this.clearPointer();
      const r = this.stage.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const p = this.pointer;
      const lim = (v, m) => Math.max(-m, Math.min(m, v));
      this.pointer = {
        x, y,
        dx: p ? lim(p.dx + lim(x - p.x, 60), 80) : 0,
        dy: p ? lim(p.dy + lim(y - p.y, 60), 80) : 0,
      };
    }
    clearPointer() { this.pointer = null; }

    resize() {
      this.clearPointer();
      const r = this.stage.getBoundingClientRect();
      this.width = r.width;
      this.height = r.height;
      this.dpr = Math.min(devicePixelRatio || 1, BUDGET.dpr);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.draw(0);
    }


    drift(d, age, dt, pos, pointer) {
      if (dt <= 0) return;
      if (d.x || d.y || d.vx || d.vy) {
        const m = clamp((age - 1) / 13, 0, 1);
        const drag = 2.3 / Math.sqrt(0.65 + 1.75 * m * m * (3 - 2 * m));
        const decay = Math.exp(-drag * dt);
        const mix = (Math.exp(-dt) - decay) / (drag - 1);
        d.x = d.x * Math.exp(-dt) + d.vx * mix;
        d.y = d.y * Math.exp(-dt) + d.vy * mix;
        d.vx *= decay;
        d.vy *= decay;
      }
      if (!pointer || (!pointer.dx && !pointer.dy)) return;
      const w = Math.max(0, 1 - Math.hypot(pos.x + d.x - pointer.x, pos.y + d.y - pointer.y) / 190) ** 2;
      d.vx += pointer.dx * w * 8 * pos.scale;
      d.vy += pointer.dy * w * 8 * pos.scale;
    }


    driftSun(dt) {
      if (dt <= 0) return;
      const s = this.sunDrift;
      const p = this.pointer;
      const cx = this.width * (MOBILE() ? 0.72 : 0.46);
      const cy = this.height * (MOBILE() ? 0.55 : 0.5);
      const m = this.halfSize || 1;
      if (p) {
        const w = Math.max(0, 1 - Math.hypot((p.x - cx) / m, (p.y - cy) / m) / 3) ** 2;
        s.vx += (p.dx / m) * w * 0.8;
        s.vy += (p.dy / m) * w * 0.8;
      }
      const tx = 0.085 * Math.sin(0.32 * this.time);
      const ty = 0.065 * Math.sin(0.23 * this.time);
      const n = Math.max(1, Math.ceil(120 * dt));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        s.vx = (s.vx + (tx - s.x) * 12 * h) * Math.exp(-4 * h);
        s.vy = (s.vy + (ty - s.y) * 12 * h) * Math.exp(-4 * h);
        s.x += s.vx * h;
        s.y += s.vy * h;
        const len = Math.hypot(s.x, s.y);
        if (len > 0.32) {
          s.x *= 0.32 / len;
          s.y *= 0.32 / len;
          const vn = Math.max(0, (s.vx * s.x + s.vy * s.y) / 0.32);
          s.vx -= (vn * s.x) / 0.32;
          s.vy -= (vn * s.y) / 0.32;
        }
      }
    }

    tick(now) {
      const raw = this.previous ? Math.min((now - this.previous) / 1000, 0.05) : 0;
      this.previous = now;
      const dt = raw * this.pace;
      this.time += dt;
      this.draw(dt);
      if (this.pointer) this.pointer.dx = this.pointer.dy = 0;
      this.frame = requestAnimationFrame(this.tick);
    }

    draw(dt) {
      const { width: w, height: h } = this;
      if (w <= 0 || h <= 0) return;
      const mobile = w < 600;
      const count = this.count;
      if (!count) return;
      const scale = Math.min(0.43 * w, 0.42 * h);
      const half = Math.min(0.18 * w, 0.14 * h);
      this.halfSize = half;
      const cx = w * (mobile ? 0.72 : 0.46);
      const cy = h * (mobile ? 0.55 : 0.5);

      this.driftSun(dt);
      const sunX = cx + this.sunDrift.x * half;
      const sunY = cy + this.sunDrift.y * half;
      this.sunPosition.x = sunX;
      this.sunPosition.y = sunY;

      const introSwirl = this.skipEntrance ? 0 : Math.max(0, 1 - this.time / 8.7) ** 2;
      const introSun = this.skipEntrance ? 1 : Math.min(1, this.time / 2.4);
      const table = mobile ? this.mobileTable : this.curveTable;
      const points = this.points;
      const targets = this.targets;
      const sp = this.screenPoint;
      const sc = this.screenCenter;

      for (let i = 0; i < count; i++) {
        const p = this.particles[i];
        let progress = p.phase + this.time * p.speed;
        if (!this.skipEntrance) progress -= Math.max(0, 1 - this.time / 4.2) ** 2;
        if (progress < 0) progress = null;
        else progress %= 1;

        const at = starAt(progress ?? 0, p.lane, p.swirl,
          this.skipEntrance ? 0 : (() => {
            const r = 2 / 4.2 + p.speed;
            const s = Math.max(0, this.time - (2 * (1 - p.phase)) /
              (r + Math.sqrt(r * r - (4 * (1 - p.phase)) / 17.64)));
            const n = Math.max(0, 1 - s / 4.5) ** 2;
            return Math.sin(2.6 * s) * (1 - Math.exp(-4 * s)) * Math.exp(-0.9 * s) * n;
          })(), table);
        const center = starAt(progress ?? 0, 0, 0, 0, table);

        sp.x = w * (0.49 + 0.66 * at.x);
        sp.y = h * (0.27 + 1.1 * at.y);
        sc.x = w * (0.49 + 0.66 * center.x);
        sc.y = h * (0.27 + 1.1 * center.y);

        const pushed = pushOut(sc, this.sunPosition, 1.7 * half + 12, 0.5 * (1.7 * half + 12));
        const pt = points[i] || (points[i] = { x: 0, y: 0, scale: 0, blur: 0, opacity: 0 });
        pt.x = sp.x + pushed.x - sc.x;
        pt.y = sp.y + pushed.y - sc.y;
        pt.scale = at.scale;
        pt.blur = at.blur;
        pt.opacity = progress === null ? 0 : at.opacity;

        const tg = targets[i] || (targets[i] = { x: 0, y: 0 });
        tg.x = pt.x / scale;
        tg.y = pt.y / scale;
      }
      points.length = targets.length = count;

      const steps = Math.max(1, Math.ceil(60 * dt));
      for (let i = 0; i < steps; i++) this.flock.step(targets, dt / steps, this.time);

      this.sun.render(this.time, sunX, sunY, half, introSun);

      const ctx = this.ctx;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < count; i++) {
        const p = this.particles[i];
        const pt = points[i];
        if (!pt.opacity) continue;
        const size = p.size * pt.scale * 12 + 3 * pt.blur;
        const off = this.flock.offsets[i];
        const pos = this.particlePosition;
        pos.x = pt.x + off.x * scale;
        pos.y = pt.y + off.y * scale;
        pos.scale = pt.scale;
        this.drift(p.drift, 2 * p.size, dt, pos, this.pointer);
        const px = pos.x + p.drift.x;
        const py = pos.y + p.drift.y;
        const r = half * (1.05 + (p.swirl / (2 * Math.PI)) * (0.35 + 0.4 * introSwirl)) + size / 2 + 12;
        const q = pushOut({ x: px, y: py }, this.sunPosition, r, half * (0.16 + 0.2 * introSwirl));
        if (q.x + size / 2 < 0 || q.y + size / 2 < 0 || q.x - size / 2 > w || q.y - size / 2 > h) continue;
        ctx.globalAlpha = 0.95 * pt.opacity;
        ctx.drawImage(this.sprites[p.color][Math.round(4 * pt.blur)], q.x - size / 2, q.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }
  }


  // Boot: size the stage, start the loop and wire input.
  const stage = document.getElementById("stage");
  const canvas = document.getElementById("sky");
  new SolScene(stage, canvas);
})();
