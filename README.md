# YouTube-Inspired Interface

A small static HTML, CSS, and JavaScript exercise that recreates a video
browsing layout. The page renders a short hard-coded list of sample video
cards.

> This is a front-end learning project, not a functional YouTube client. Search
> and category controls are visual only; there is no video service or account
> integration.

## Preview

Open `youtube.html` in a modern browser. No build tools or packages are
required.

## How it is organized

```mermaid
flowchart LR
    HTML["youtube.html"]
    CSS["style.css"]
    JS["script.js"]
    Browser["Browser"]
    HTML --> CSS
    HTML --> JS
    JS -->|"Renders sample cards"| Browser
```

## Files

```text
youtube.html   Page structure
style.css      Layout and visual styling
script.js      Sample video data and card rendering
```
