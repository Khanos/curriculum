# Repository guide

This repository publishes Epilef Rodriguez’s résumé as a static site. Work on the current branch and preserve existing local edits.

## Source files

- `index.html` is the source of truth for résumé content and page markup. Preserve approved wording, dates, claims, and links unless the task calls for changing them.
- `src/resume.css` controls the responsive layout and A4 printing. Keep the two-page print layout and avoid splitting individual experience entries across pages.
- `src/print.js` enables the Print / Save PDF button. Keep the résumé and its links usable with JavaScript disabled, including the native skip link.
- `404.html` is the static error page. Keep its home link compatible with GitHub Pages project paths.
- `vite.config.js` handles asset paths and canonical and social metadata. `server.js` serves the production output locally and returns HTTP 404 for missing pages.

## Development and verification

- Use the Node version in `.nvmrc` and install with `npm ci`. Keep `package-lock.json` in sync with dependency changes.
- Use `npm run dev` for local preview and `npm run lint` for linting.
- Run `npx playwright install --with-deps chromium` if Chromium or its system dependencies are missing, then run `npm test`. The suite builds the site and checks rendering without JavaScript, keyboard navigation, the 320px layout, two-page A4 PDF output, and 404 routing.
- For changes to paths or metadata, verify a build with a non-root `PAGES_BASE_PATH` and an absolute HTTPS `SITE_URL`. The Pages workflow sets both values and publishes `dist/`.
- Keep generated files in `dist/`, `.quasar/`, `playwright-report/`, and `test-results/` out of new commits. Make changes in the source files above.
