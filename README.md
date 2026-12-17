# Rayyan's Portfolio

A polished, terminal-influenced developer portfolio with editorial typography, a custom visual system, and vanilla HTML, CSS, and JavaScript. No build step or framework is required. It can be hosted directly on GitHub Pages.

## Live site

https://oohhhyyaa1.github.io/portfolio/

## Structure

- `index.html`: page structure, metadata, and Tinylytics embed.
- `styles.css`: design tokens, layout, themes, responsive styles, and reduced-motion support.
- `script.js`: `PORTFOLIO_DATA`, rendering, theme persistence, live clock, expandable details, and command palette.

## Run locally

Open `index.html` in a browser, or run a static server:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `master` and the repository root.
4. Save to publish the site.

## Update content

Edit the `PORTFOLIO_DATA` object at the top of `script.js`:

- `profile`: name, role, location, availability, bio, email, and links.
- `experience`: timeline entries with role, organization, period, location, highlights, and tags.
- `projects`: case studies with summary, problem, solution, impact, tags, and optional live/source URLs.
- `stack`: skill categories and concise notes on how each tool is used.

Use an empty string for optional links that are not ready. Only valid HTTP(S) links are rendered.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `⌘K` / `Ctrl+K` | Open command palette |
| `/` | Open command palette |
| `↑` / `↓` | Move through palette results |
| `Enter` | Run selected command |
| `Esc` | Close palette |
| `j` / `k` | Scroll down / up |
| `t` | Toggle dark / light theme |

Single-key shortcuts are ignored while typing in inputs, textareas, selects, or editable content.

## Notes

- Dark mode is the default. Theme preference is stored as `portfolio_theme` in localStorage.
- The local clock uses the `Asia/Karachi` time zone (PKT, UTC+5).
- The command palette traps focus while open and restores focus when closed.
- Project and skill details expand inline and expose state through `aria-expanded` and `aria-controls`.
- The site respects `prefers-reduced-motion` and does not use Bootstrap, Font Awesome, or a JavaScript framework.
- Add the final LinkedIn, X/Twitter, and resume URLs in `PORTFOLIO_DATA.profile.links` when available.

- `motion.js`: scroll-speed animation
- `scene.js`: Three.js background
