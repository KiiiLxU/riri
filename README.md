# Riri — Happy Birthday, My Love ❤️

A mobile-first romantic birthday greeting website that also counts the time together, built with plain HTML, CSS and JavaScript for GitHub Pages.

Her birthday and your first anniversary share the same date (December 30), so the site celebrates both: birthday greetings throughout, plus a live "time together" counter and a dynamic "years together" line.

## Project structure
- `index.html` — page structure
- `css/style.css` — main visual styling and animations
- `css/flowers.css` — animated red, pink and blush tulip bouquet that blooms in the birthday gift section
- `js/script.js` — live relationship counter, typewriter message and interactions
- `assets/our-song.mp3` — add your chosen MP3 here (not included)

## Personalize it
1. Open `js/script.js` and edit `LOVE_MESSAGE` with your own words.
2. Add your music file to `assets/` and name it exactly `our-song.mp3`.
3. The counter starts at December 30, 2025 (her birthday and your anniversary). The date is configured in `START_DATE`.

## Publish with GitHub Pages
Upload the contents of this folder to the root of your GitHub repository (keep the `css`, `js`, and `assets` folders).
In GitHub: Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

Music starts only after the visitor taps the Continue button because mobile browsers block autoplay before a user gesture. If the MP3 is missing, the site still works silently.
