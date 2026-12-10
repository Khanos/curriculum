# Repository guide

This repository publishes Epilef Rodriguez’s résumé as a static site. Work on the current branch and preserve existing local edits.

## Source files

- `index.html` is the English résumé and default page. Keep `es/index.html` aligned with it when updating résumé facts, dates, or shared markup. Preserve approved wording and links unless the task calls for changing them.
- `src/resume.css` controls the responsive layout and A4 printing. Keep the two-page print layout and avoid splitting individual experience entries across pages.
- `src/print.js` enables the Print / Save PDF button. Keep the résumé and its links usable with JavaScript disabled, including the native skip link.
- `public/404.html` is the custom error page Vercel serves for unmatched paths.
- `vite.config.js` handles the build and share metadata. `vercel.json` configures the Vite build and static output on Vercel.

## Development and verification

- Use the Node version in `.nvmrc` and install with `npm ci`. Keep `package-lock.json` in sync with dependency changes.
- Start the local preview with `npm run dev -- --host 127.0.0.1 --port <port> --strictPort`.
- Run `bash factory/checks.sh` to install dependencies, lint, build, and run the Playwright suite.
- Run `npx playwright install --with-deps chromium` if Chromium or its system dependencies are missing, then run `npm test`. The suite builds the site and checks rendering without JavaScript, keyboard navigation, the 320px layout, two-page A4 PDF output, and 404 routing.
- For changes to domain or metadata handling, verify the generated HTML in `dist/`. The canonical URL defaults to `https://cv.epilef.app/` and can be overridden with `SITE_URL`.
- Keep generated files in `dist/`, `.quasar/`, `playwright-report/`, and `test-results/` out of new commits. Make changes in the source files above.

## Software factory

From the repository root in Codex, use `$factory run <issue>` for an issue
labeled `factory`. Jobs progress through intake, spec, build, gate, review and
approval, with a pull request for work that reaches review. Approved pull
requests wait for human merge by default. Checks run via `factory/checks.sh`.

Job state lives in the ignored `factory/jobs/` directory and is written by
`factory/bin/job`. Serve the dashboard with
`python3 -m http.server --bind 127.0.0.1 --directory factory 8000` and open
http://localhost:8000/dashboard.html.

Each job has its own checkout in the ignored `.worktrees/<job-id>` directory.
Exclude `.worktrees/` from tools that scan the repository without respecting
`.gitignore`.
