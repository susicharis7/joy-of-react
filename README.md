<div align="center">

# ⚛️ Joy of React

**My practice repo for the Joy of React course**

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Course](https://img.shields.io/badge/The_Joy_of_React-in_progress-FF6B9D?style=for-the-badge)

</div>

> [!NOTE]
> Not just syntax: the goal is to understand **how React actually works**, from what JSX compiles to all the way down to how rendering reaches the DOM.

## 📚 The Course

**[The Joy of React](https://www.joyofreact.com/)** by **Josh W. Comeau**: interactive lessons, exercises and projects focused on building a correct mental model of React.

> [!IMPORTANT]
> The course material belongs to Josh W. Comeau. This repo only holds my own practice code, solutions and notes.

## 🗺️ Progress

| | Module | Status |
|:-:|---|:-:|
| 🟦 | **Module 1:** React Fundamentals | ✅ Done |
| 🟪 | **Module 1 Recap:** going through it again, slower | 🚧 In progress |
| 🟧 | **Module 2:** coming up | ⏳ Next |

### 🟦 Module 1 Topics

| Topic | What's covered |
|---|---|
| 🧩 **JSX** | Expression slots, differences from HTML, whitespace gotcha |
| 🧱 **Components** | Props, children, app structure, fragments |
| 🔁 **Iteration** | Mapping over data, keys |
| 🔀 **Conditional Rendering** | `if`, `&&`, ternary, show/hide |
| 🎨 **Styling** | CSS Modules |

## 📁 Structure

```
joy-of-react/
├── 01-dom-basics/         🌐 Plain HTML/CSS/JS before React
├── 02-jsx-basics/         🚀 First Vite + React project
└── 03-joy-of-react/
    ├── module-1/          🟦 One folder per lesson (03 → 25)
    ├── module-1-recap/    🟪 Second pass, with notes (002 → …)
    └── module-2/          🟧 Coming up
```

## ▶️ Run a Lesson

```bash
cd 03-joy-of-react
npm install
npm run dev
```

Then open a lesson folder, e.g. `http://localhost:5173/module-1/23-conditional-rendering/`

> [!TIP]
> Folders ending in `-detailed` rewrite the JSX as plain `React.createElement` calls, to show what the compiler produces.
