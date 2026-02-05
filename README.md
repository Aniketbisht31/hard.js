

# 🚀 hard.js

A lightweight reactive JavaScript runtime inspired by SolidJS that updates only the DOM elements affected by state changes — without using a Virtual DOM.

---

## ⭐ Features

* ⚡ Signal-based reactive state
* 🔄 Automatic dependency tracking
* 🧠 Effect-based reactive updates
* 📦 Batch scheduling for performance
* 🌐 Direct DOM binding

---

## 📂 Project Structure

```
framework/
 ├── signal.js
 ├── effect.js
 ├── scheduler.js
 ├── dom.js
app.js
index.html
```

---

## ▶️ Run Locally

Open with VS Code Live Server
OR

```bash
npx serve
```

---

## 🧪 Example

```js
const [count, setCount] = createSignal(0);

text(root, () => `Count: ${count()}`);
```

---

## 🧠 Built To Learn

This project demonstrates how modern UI frameworks implement:

* Fine-grained reactivity
* Dependency graph tracking
* Efficient UI update scheduling

---

## 👨‍💻 Author

Aniket Bisht

---


