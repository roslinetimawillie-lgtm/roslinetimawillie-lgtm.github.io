# Rosieskii: Personal Digital Portfolio

Portfolio for Rosline Tima Willie, built with HTML5, CSS3 and JavaScript (no build step).
Its look is adapted from the "Cinematic Studio" Lovable template (dark navigation bar, dot eyebrow labels,
film strip, polaroid clothesline, pinned poster board, status-pill form card, dark footer), re-coloured
in lavender and cream.

## Run it
Opening `index.html` works, but the 3D viewer needs a local server:

```
python -m http.server 5520
```
Then open http://localhost:5520

## Replace the placeholders
| What | Where |
|---|---|
| Email, GitHub | `SITE` object at the top of `js/main.js` (all pages update) |
| Resume | `assets/documents/Rosline-Tima-Willie-Resume.pdf` (keep the same name) |
| Photos, screenshots, diagrams, artwork | `assets/images/`, `assets/projects/`, `assets/images/creative/`. Each placeholder SVG shows its own path. Put your image there and change the `src` extension (e.g. `.svg` → `.jpg`) |
| SignBIM 3D model | Copy your GLB to `assets/models/`, then change `src="assets/models/demo-hand.glb"` in `index.html`, `projects.html` and `creative.html` |
| Videos | `assets/videos/signbim-demo.mp4` and `assets/videos/hand-animation.mp4` |
| Personal contributions (projects 2–4) | `projects.html`, look for `[Add your personal contribution…]` |
| Skills / qualities text | Data arrays at the bottom of `skills.html` and `qualities.html` |

## Full-page screenshots for the PDF
Add `?static` to any URL (e.g. `about.html?static`) or press **Shift + R** to show all
scroll-reveal sections at once before taking a full-page screenshot.
