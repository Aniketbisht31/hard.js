import { setCurrentEffect } from "./signal.js";

export function createEffect(fn) {

  function effect() {
    cleanup(effect);
    setCurrentEffect(effect);
    fn();
    setCurrentEffect(null);
  }

  effect.deps = new Set();
  effect();

  return effect;
}

function cleanup(effect) {
  effect.deps.forEach(dep => dep.delete(effect));
  effect.deps.clear();
}
