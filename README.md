# Cool Galaxy Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/cool-galaxy-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 9.17-second screen recording titled **Cool Galaxy Animation — Using HTML CSS JS**.

## Video analysis

The recording shows a dark space scene with a glowing spiral galaxy made of thousands of tiny stars and dust particles. The galaxy rotates slowly, its four spiral arms shimmer, and the core glows warm gold. At different moments the galaxy expands into a bright horizontal star band, then contracts into a small spiral and grows again.

The visible HTML code panel clearly shows:
- `<!DOCTYPE html>` and `<html lang="en">`
- a stylesheet link to `./style.css`
- `<title>Galaxy Animation</title>`
- a `<canvas class="webgl">`
- a module script loaded from `script.js`

The video also labels the project as a full HTML/CSS/JS implementation. The tiny code panel is not fully legible, so the source here reconstructs the effect rather than claiming verbatim extraction.

## Features

- Procedurally generated four-arm spiral galaxy.
- Thousands of twinkling stars with warm and cool color variation.
- Rotating spiral arms and luminous central core.
- Fine interstellar dust.
- Responsive canvas rendering with high-DPI support.
- Pointer movement gently distorts the galaxy's center.
- Pause/resume control.
- Supernova shockwave button.
- Animation speed slider.
- No libraries, assets, or build step required.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
cool-galaxy-animation/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Implementation note

The original code panel names the canvas class `webgl`, but the compressed recording does not expose enough source to confirm the exact rendering API. This reconstruction uses the browser Canvas 2D API for a lightweight, dependency-free particle simulation. It recreates the visible spiral galaxy and animation behavior.
