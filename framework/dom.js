import { createEffect } from "./effect.js";

export function text(parent, accessor) {
  const node = document.createTextNode("");
  parent.appendChild(node);

  createEffect(() => {
    node.data = accessor();
  });
}

export function button(parent, label, onClick) {
  const btn = document.createElement("button");
  btn.textContent = label;
  btn.onclick = onClick;

  parent.appendChild(btn);
}
