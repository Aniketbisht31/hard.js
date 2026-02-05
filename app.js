import { createSignal } from "./framework/signal.js";
import { text, button } from "./framework/dom.js";
import { batch } from "./framework/scheduler.js";

const root = document.getElementById("app");

const [count, setCount] = createSignal(0);

text(root, () => `Count: ${count()}`);

button(root, "Increment", () => {
  setCount(count() + 1);
});

button(root, "Batch +2", () => {
  batch(() => {
    setCount(count() + 1);
    setCount(count() + 1);
  });
});
