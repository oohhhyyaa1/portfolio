# Rayyan Anwar's portfolio

My developer portfolio: web, Android and Windows projects in a terminal-inspired design.

**[Visit the live site](https://oohhhyyaa1.github.io/portfolio/)**

## Featured projects

| [Virtual Steering](https://github.com/oohhhyyaa1/virtual-steering) | [MouseHelper](https://github.com/oohhhyyaa1/MouseHelper) |
| --- | --- |
| ![Virtual Steering car controls](assets/shots/wheel-car.jpg) | ![MouseHelper settings](assets/shots/mousehelper.jpg) |
| Your Android phone as a steering wheel for PC games | Per-game mouse profiles for Windows |
| **[Algorythm](https://github.com/oohhhyyaa1/algorythm)** | **[Olympic Stories](https://github.com/oohhhyyaa1/Olympic-clone)** |
| ![Algorythm dashboard](assets/shots/algorythm.jpg) | ![Olympic Stories home page](assets/shots/olympics.jpg) |
| A desktop studio for learning algorithms | A multi-page Next.js fan site |

## What's on the site

- Projects you can filter by Web, Desktop, Android or Mods
- Skills, each with a short note on how I've used it
- A command palette (`Ctrl+K` or `⌘K`) and light and dark themes
- A Three.js background and animation that reacts to your scrolling

## Built with

Plain HTML, CSS and JavaScript, plus [GSAP](https://gsap.com/) and [Three.js](https://threejs.org/). There is no build step. It is hosted on GitHub Pages.

## Run it locally

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Project layout

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Themes and layout |
| `script.js` | Content (`PORTFOLIO_DATA`), rendering and controls |
| `motion.js` | Scroll-speed animation |
| `scene.js` | Three.js background |
| `tests/` | Browser tests, run by GitHub Actions |
