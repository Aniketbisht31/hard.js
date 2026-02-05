let queue = new Set();
let batching = false;

export function schedule(effect) {
  queue.add(effect);
  if (!batching) flush();
}

export function batch(fn) {
  batching = true;
  fn();
  batching = false;
  flush();
}

function flush() {
  queue.forEach(effect => effect());
  queue.clear();
}
