import { schedule } from "./scheduler.js";

let currentEffect = null;

export function setCurrentEffect(effect) {
  currentEffect = effect;
}

export function getCurrentEffect() {
  return currentEffect;
}

export function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();

  function read() {
    const effect = getCurrentEffect();

    if (effect) {
      subscribers.add(effect);
      effect.deps.add(subscribers);
    }

    return value;
  }

  function write(newValue) {
    if (value === newValue) return;

    value = newValue;

    const effectsToRun = new Set(subscribers);
    effectsToRun.forEach(effect => schedule(effect));
  }

  return [read, write];
}
