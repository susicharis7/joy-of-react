---
name: joy-notes
description: Write Joy of React (Josh Comeau course) study notes into one Markdown file per module, in Haris's own note-taking voice, built so he can recall each lesson a month later without rereading. Use when Haris pastes lesson text/HTML from the course, or says "notes", "write this down", "add to module notes", "next lesson".
---

# Joy of React — module notes in Haris's style

Haris pastes a lesson (text, HTML, screenshots). You turn it into notes and append them to that module's single Markdown file. The goal is **recall a month later**: when he scrolls past a lesson he should go "aah, I remember this — Import → Create → Render".

Before writing, read `examples/hello-react.md` (the reference lesson) and the **Learned preferences** section at the bottom of this file. Preferences override anything above them.

## Where notes go

- One file per module: `03-joy-of-react/module-N-recap/NOTES.md` (e.g. `module-1-recap/NOTES.md`). Notes are written here, never inside `module-N/`.
- `module-N-recap/` mirrors `module-N/` 1:1. As Haris reaches each lesson, prepare the matching subfolder there (same folder name, e.g. `03-build-your-own-react/`) with the same files from `module-N/`. Do it one lesson at a time, when he gets to it, not all up front.
- Lesson headers in NOTES.md use the folder's number prefix where a folder exists (`03-build-your-own-react` → `🟦 03 ·`), so the notes and the folders line up.
- Create it with the module banner if it doesn't exist; otherwise append the new lesson at the end (keep lessons in course order).
- If the lesson has an exercise folder in `module-N/`, link it by its folder name.

## File skeleton

```md
# 📘 Module N — <Module Name>

> Lessons: 01 Hello React · 02 Build Your Own React · ...   ← keep this line updated as lessons are added

---

# 🟦 01 · Hello React
...

---

# 🟦 02 · Build Your Own React
...
```

**Headers must pop while scrolling.** Every lesson is an `#` H1 with `🟦 NN ·` prefix, preceded by `---`. Sub-lessons from the course sidebar (e.g. "Expression Slots" under "Understanding JSX") are also H1 but use `🟪 NN.M ·`. Sections inside a lesson are `##` with the course's own numbering when it has one (`## 1. Import dependencies`). Exercises get `## 🛠️ Exercise — <folder-name>`.

## Every lesson has these blocks, in this order

1. **`> 🧠 Hook:`** — one line, at the very top. The thing that makes it stick: an order ("Import → Create → Render"), a picture ("HTML is the blueprint, DOM is the car"), or a short slogan. Pick the course's own best analogy if it has one; invent only if it doesn't.
2. **The notes** — section by section, in his voice (rules below).
3. **`> 🔁 Recall check`** — 2–4 short questions he should be able to answer from memory, no answers. These are what he reads first next month.

## Haris's voice (copy this, don't polish it away)

Learned from his own notes:

- **Bullets, nested one level.** Short lines, one idea each. Not paragraphs.
- **Bold the term being defined**, then plain-words definition: "**React Element** is a JavaScript object that describes how the UI will look like".
- **Code first, then explain it.** Snippet, then bullets walking through it.
- **Walk through with concrete values.** "So, if `key` currently holds `href`, then `props[key]` is the same as `props['href']`, which evaluates to `https://wikipedia.org/`". Trace real values, don't stay abstract.
- **Label each piece of a code structure**: "`div` is the element type, parent element / `{ id: 'hello' }` is the attribute of the parent / `h1` is the first child ...".
- **Make his own extra example** when the course only shows one (he extended `createElement` to 3 children, then gave the children props). Keep it small and slightly playful (`'Click this bro.'` energy is fine).
- **"Instead of this … / We would write this …"** for before/after comparisons, as two code blocks.
- **Ask the question, then answer it**: "But how does it work ?" → answer.
- **"This is the structure of it, actually"** for the generic shape (`React.createElement(type, props, ...children)`).
- **Short asides**: "We know this", "PS. later, we will learn about **key** and **ref**".
- **`**IMPORTANT**`** label for things that changed or will bite (e.g. React 18 `createRoot` vs old `ReactDOM.render`).
- **Show what ends up in the browser** — the resulting DOM/HTML as a code block ("This is how the DOM looks like when it hits the WEB").
- First person plural: "we", "here, we are doing ...".
- Skip filler from the course (encouragement, "spend a couple of minutes poking"). Keep every concept, analogy, and gotcha.

## Callout markers (use sparingly, they're for scanning)

- `> 🧠 Hook:` — top of lesson only
- `> ⚠️ **IMPORTANT**` — gotchas, things that changed
- `> 💡` — the course's side boxes (e.g. "What the heck is the DOM?") condensed to bullets
- `> 🔁 Recall check` — bottom of lesson only

## Working loop

1. He pastes a lesson → write it, append it, then reply with only: the hook, the headers you added, and anything you weren't sure about. Don't echo the whole note back.
2. He reacts ("too long", "I'd say it like X", "more examples here") → fix the note, then **add the lesson to Learned preferences below** as one dated bullet in his words, so it carries to the next lesson and the next session. If it contradicts an older bullet, replace that bullet.
3. Exercises: he may paste his own solution code — explain *his* code in his style (the `for...in` + bracket-notation walk-through is the model).

## Learned preferences

<!-- Newest last. One line each: date — preference (why, if he said). Edit, don't just append contradictions. -->
- 2026-12-02 — Initial style taken from his Module 1 notes (Discord screenshots A–F) and the Hello React page.
- 2026-12-05 — **Haris writes the content, not me.** He tells me what goes in (or writes it himself in the MD), and my job is to make it look nice: apply the header/callout/code-block structure without rewriting his words or adding my own sections. I may *suggest* things he missed, in chat only — never add them to the file unless he says so. He'll also ask questions in chat first, then write the note his own way.
- 2026-12-05 — **No analogies/metaphors** (e.g. "HTML is the blueprint, DOM is the car") unless he asks for one. Explain things directly. The 🧠 Hook block is only for his own hooks.
- 2026-12-05 — **No back-references to the course** like "This is the build system from the Hello React video." Just state the fact.
- 2026-12-05 — **Show only what matters at his current stage.** E.g. a React element = `{ type, props }`; leave out `key`, `ref`, `_owner`, `_store` until he gets to them.
- 2026-12-05 — Notes live in `module-N-recap/`, which mirrors `module-N/` folder by folder, built up one lesson at a time. Starting with a Module 1 recap.
