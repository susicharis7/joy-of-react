# 📘 Module 1 — React Fundamentals

> Lessons: 01 Hello React · 01.1 Build Your Own React · ...

---

# 🟦 01 · Hello React

> 🧠 **Hook:** **Import → Create → Render.** Three steps, every React app.
> `createElement` makes a *description* (plain JS object) → `render` is the machine that turns it into real DOM.

```js
// 1. Import dependencies
import React from 'react';
import { createRoot } from 'react-dom/client';

// 2. Create a React element
const element = React.createElement(
  'p',
  { id: 'hello' },
  'Hello World!'
);

// 3. Render the application
const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

- Two files: `index.html` (barebones, has `<div id="root">`) and `index.js` (the React app)
- Result: a paragraph saying "Hello World!"

## 1. Import dependencies

- Two packages: `react` and `react-dom`
- But why two ? — because React is **platform agnostic**
  - `react` → the core, same everywhere
  - **renderers** → platform-specific bindings
    - `react-dom` → web
    - `react-native` → mobile (iOS / Android), desktop (Windows / macOS)
    - `react-three-fiber` → 3D scenes (WebGL, Three.js)
- Every platform has its own **primitives**
  - Web → `<div>`, `<p>`, `<button>`
  - React Native → `Text`, `View`, `Pressable`
  - react-three-fiber → lights, geometries, materials, cameras
- So, skills from React carry over to mobile / 3D too

> 💡 **What is the DOM ?**
> - HTML is the **blueprint** of a car, the DOM is **the car itself**, zipping around the city
> - "View source" → HTML (static) / "Inspect element" → DOM (live, you can change it)
> - React works by creating, updating, deleting DOM elements via JavaScript
> - DOM = Document Object Model

## 2. Create a React element

- **React Element** is a JavaScript object that describes how the UI will look like
- When we transform JSX, at the end we get React Elements (JS objects)
- `React.createElement()` is a function that accepts 3 or more arguments
  1. `type` → string for an HTML tag, OR a function for a component
  2. `props` → object, or `null` if there are none
  3. contents → what the element should have as children

- If we `console.log(element)`, we can see it is a plain JS object

```js
{
  type: "p",
  key: null,
  ref: null,
  props: {
    id: 'hello',
    children: 'Hello World!',
  },
  _owner: null,
  _store: { validated: false }
}
```

- Notice: the 3rd argument ends up as `props.children`
- `_owner`, `_store` → React internals, ignore
- PS. later, we will learn about **key** and **ref**

### `createElement()` can have many children

This is the structure of it, actually

```js
React.createElement(type, props, ...children);
```

For example:

```js
const element = React.createElement(
  'div',
  { id: 'hello' },
  React.createElement('h1', null, 'Welcome'),
  React.createElement('p', null, 'Hello World'),
  React.createElement('button', null, 'Click me')
);
```

- `div` is the element type, parent element
- `{ id: 'hello' }` is the attribute/property of the parent element
- `h1` is the first child
- `p` is the second child
- `button` is the third child

Children can also have properties

```js
const element = React.createElement(
  'div',
  { id: 'div-one' },
  React.createElement('h1', { className: 'title' }, 'Welcome'),
  React.createElement('p', { id: 'desc' }, 'This is my app'),
  React.createElement('button', { id: 'btn-one' }, 'Click this bro.')
);
```

> 💡 **DOM hierarchy** — the DOM is a tree, like a family tree (parents, siblings, children)
> - `<main>` has `<body>` as parent, `<p>` as its only child, `<footer>` as sibling
> - React elements form the same hierarchy → that's why we say "children"

### DOM hierarchy → CSS pseudo-class

- But what about **CSS pseudo-class** ? — we use it to style an element based on its position in the DOM hierarchy, without adding another class manually

Instead of this

```html
<p class="first">Hello</p>
<p>World</p>
```

```css
.first { margin-top: 0; }
```

We would write this

```css
p:first-child { margin-top: 0; }
```

- But how does it work ?
  - `p:first-child { ... }` means "Select every `<p>` element that is the first child of its parent"

## 3. Render the application

```js
const container = document.querySelector('#root');
const root = createRoot(container);
root.render(element);
```

- `document.querySelector('#root')` → grabs the existing `<div id="root"></div>` from `index.html` (modern `getElementById`)
- That div is our app's **container**
- `createRoot(container)` → this is the root of the app
- `root.render(element)` → we can think of `render` as a **machine that converts React Elements into DOM Elements/Nodes**

This is how the DOM looks like when it hits the WEB

```html
<p id="hello">
  Hello World!
</p>
```

> ⚠️ **IMPORTANT** — this changed in React 18 (March 2022)
> Old tutorials do this:
> ```js
> import ReactDOM from 'react-dom';
> ReactDOM.render(element, container);
> ```
> Now it's `createRoot` + `root.render`. Some course videos still show the old one.

## Build systems (video)

- Wait, there is no `<script>` tag in `index.html` ! — so how does `index.js` run ?
- React is used inside a **build system**, our files are just **inputs**
- Inspecting the result iframe → `index.js` + React + React DOM got bundled into files like `2.61b71a6f1.chunk.js`, and a `<script>` was injected for us
- Why not just add `<script>` ourselves like with jQuery ?
  - JSX needs to be compiled into JS
  - lets us use bleeding-edge JS features
  - performance → apps have hundreds/thousands of JS files that need bundling
- More in the "Tools of the Trade" module

## 🛠️ Exercise — 03-build-your-own-react

- Here, we are doing a first exercise, where we have to finish the `render` function

```js
for (const key in reactElement.props) {
  const value = reactElement.props[key];
  domElement.setAttribute(key, value);
}
```

- In the **for** loop, it iterates over each property name in the object (`id`, `href`)
- `reactElement.props[key]` is a bracket notation — it looks up the property whose name matches whatever string is stored in `key`
- So, if `key` currently holds `href`, then `reactElement.props[key]` is the same as `reactElement.props['href']`, which is `reactElement.props.href`, which evaluates to `https://wikipedia.org/`
- We use **bracket notation** so we can iterate dynamically, and don't have to write each key manually
- Now in the browser, the DOM has all the properties and values:

```html
<div id="root">
  <a id="firstLink" href="https://wikipedia.org/">Read more on wikipedia</a>
</div>
```

> 🔁 **Recall check**
> - What are the 3 steps of every React app, in order ?
> - Why are `react` and `react-dom` separate packages ?
> - What does `createElement` return, and where does the 3rd argument end up ?
> - What's the React 18 way to render vs the old way ?
