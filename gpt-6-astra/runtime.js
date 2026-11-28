// Minimal Turbopack registry so the page's own chunks can run unchanged.
(() => {
  "use strict";

  // Module tables: factories, tagged exports and instances.
  const factories = new Map();
  const tagged = new Map();
  const cache = new Map();

  // Register the (id, factory) tuples the page's chunks push.
  function register(chunk) {
    for (let i = 1; i < chunk.length; ) {
      if (typeof chunk[i] !== "number") { i += 1; continue; }
      if (typeof chunk[i + 1] === "function") {
        factories.set(chunk[i], chunk[i + 1]);
        i += 2;
      } else if (typeof chunk[i + 2] === "function") {
        factories.set(chunk[i], chunk[i + 2]);
        factories.set(chunk[i + 1], chunk[i + 2]);
        i += 3;
      } else {
        i += 1;
      }
    }
  }

  globalThis.TURBOPACK = { push: register };

  // Run a factory once and return its exports.
  function requireModule(id) {
    if (tagged.has(id)) return tagged.get(id);
    if (cache.has(id)) return cache.get(id);
    const factory = factories.get(id);
    if (!factory) throw new Error(`Astra module ${id} is missing`);
    const exports = {};
    cache.set(id, exports);
    factory({
      i: requireModule,
      s(list, tag) {
        let target = exports;
        if (tag !== undefined) {
          target = {};
          tagged.set(tag, target);
        }
        if (Array.isArray(list)) {
          for (let i = 0; i < list.length; i += 3) target[list[i]] = list[i + 2];
        } else {
          Object.assign(target, list);
        }
      },
    });
    return tagged.get(id) ?? exports;
  }

  globalThis.__astraRequire = requireModule;
})();
