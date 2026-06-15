# Branch Decoder — CSE vs Specializations vs ECE

**Live:** https://branchcomp.vercel.app/

An interactive page (light & dark builds) that breaks down what you *actually* study in each
engineering branch (CSE, AI/ML, Data Science, Cyber Security, ISE, ECE, EEE), based on
the real curricula of top Karnataka / COMEDK colleges. Built for a YouTube explainer.

## Two designs, same data
There are two complete designs, both reading from the same `data.js`:

| Open this | Design |
|---|---|
| **`index.html`** (default) | **Light** — editorial "field guide": long-scroll spreads, giant overlap numbers, clickable subject descriptions, head-to-head compare + theme matrix |
| **`index-dark.html`** | **Dark** — engineering "scheme decoder": tabs, overlap spectrum, compare picker |

## Open it
Just **double-click** either HTML file — it runs straight from the file system, no server
or install needed.

> If your browser blocks local scripts (rare), run a tiny server instead:
> ```
> cd this-folder && python3 -m http.server 8000
> ```
> then open http://localhost:8000

## Files
| File | What it is |
|---|---|
| `index.html` · `styles-light.css` · `app-light.js` | The **light** version (default homepage) |
| `index-dark.html` · `styles.css` · `app.js` | The **dark** version |
| **`data.js`** | **The single source of truth — both versions read from it** |
| `CURRICULUM.md` | Human-readable master notes / video-script base + citations |

## Editing the content
Everything on the page comes from `data.js` (`window.CURRICULUM`).

- **Change a branch's subjects:** edit its `semesters` object. Each subject is
  `{ n: "Subject Name", t: "theme" }`. Valid themes: `math, prog, corecs, ai, data,
  security, electronics, power, web, pro` (these drive the color-coding + filter).
- **Add a branch:** copy an existing object in the `branches` array, change the fields.
  The grid, hero spectrum, compare picker and detail view all update automatically.
- **Tweak overlap %, verdict, careers, electives:** all per-branch fields in `data.js`.
- Re-open `index.html` to see changes (no rebuild step).

## How it works (for recording)
- **Hero spectrum** — the 7 branches ranked by % shared with CSE. Click a bar to jump in.
- **Explore** — branch cards; click one for the full semester-by-semester breakdown,
  signature subjects (★), electives, careers and an honest verdict.
- **Filter subjects** — the legend chips highlight one theme (e.g. AI/ML) across the page.
- **Compare** — pick 2–3 branches; shared subjects fade, unique ones light up in the
  branch's color. This is the most screen-record-friendly view.

## Accuracy note
Curricula vary between colleges and revise every few years. The data is a *representative,
reconciled* view — accurate in spirit, not a 1:1 match for any single college. Sources are
listed in the page footer and in `CURRICULUM.md`.
