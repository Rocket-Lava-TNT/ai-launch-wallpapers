(function () {
  "use strict";
  if (!globalThis.process) {
    globalThis.process = { env: { NODE_ENV: "production" } };
  }

  // Module tables: factories, tagged exports and instances.
  const registry = new Map();
  const tagged = new Map();
  const cache = new Map();

  // The page's chunks register their (ids... , factory) tuples through this hook.
  globalThis.TURBOPACK = {
    push(chunk) {
      let i = 1;
      while (i < chunk.length) {
        if (typeof chunk[i] !== "number") { i++; continue; }
        let j = i;
        while (j < chunk.length && typeof chunk[j] === "number") j++;
        if (typeof chunk[j] === "function") {
          for (let k = i; k < j; k++) registry.set(chunk[k], chunk[j]);
          i = j + 1;
        } else {
          i = j;
        }
      }
    },
  };

  // Run a factory once and return its exports, like the page's bundler.
  function requireModule(id) {
    if (tagged.has(id)) return tagged.get(id);
    if (cache.has(id)) return cache.get(id);
    const factory = registry.get(id);
    if (!factory) throw new Error("Astra module " + id + " is missing");
    const mod = { exports: {} };
    cache.set(id, mod.exports);
    const put = function (list, tag) {
      let target = mod.exports;
      if (tag !== undefined) { target = {}; tagged.set(tag, target); }
      if (Array.isArray(list)) {
        let i = 0;
        while (i < list.length) {
          const name = list[i];
          if (list[i + 1] === 0) {
            target[name] = list[i + 2];
            i += 3;
          } else {
            const thunk = list[i + 1];
            target[name] = typeof thunk === "function" ? thunk() : thunk;
            i += 2;
          }
        }
      } else {
        Object.assign(target, list);
      }
    };
    // The bundler helpers the page's factories call.
    const helpers = {
      i: requireModule,
      r: requireModule,
      s: put,
      S(list, tag) {
        let target = mod.exports;
        if (tag !== undefined) { target = {}; tagged.set(tag, target); }
        let i = 0;
        while (i + 1 < list.length) {
          if (typeof list[i] === "number") { i++; continue; }
          const source = list[i];
          const names = String(list[i + 1] || "").split(",");
          for (let k = 0; k + 1 < names.length; k += 2) {
            if (names[k]) target[names[k]] = source[names[k + 1]];
          }
          i += 2;
          if (i < list.length && typeof list[i] === "number") i++;
        }
      },
      v(value) {
        if (value && typeof value === "object" && !Array.isArray(value)) {
          Object.assign(mod.exports, value);
        }
      },
      q(url) {
        const local =
          typeof url === "string"
            ? url.replace(/^.*\/_next\/static\/immutable\/media\//, "./media/")
            : url;
        mod.exports = { default: local };
        return local;
      },
      l() { return Promise.resolve(); },
      g: globalThis,
    };
    factory(helpers, mod, mod.exports);
    if (mod.exports !== cache.get(id)) cache.set(id, mod.exports);
    const out = cache.get(id);
    if (out && (typeof out === "object" || typeof out === "function") && !("default" in out)) {
      try {
        Object.defineProperty(out, "default", { value: out, enumerable: false, configurable: true });
      } catch (error) { }
    }
    return tagged.get(id) !== undefined ? tagged.get(id) : out;
  }

  // Expose the loader to the host script.
  globalThis.__astraRequire = requireModule;
})();
