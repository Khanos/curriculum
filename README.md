# Curriculum vitae

The résumé defaults to English at `/` (`index.html)). The Spanish version is at `/es/` (`es/index.html)). Both pages share the screen and A4 print styles in `src/resume.css`.

| Location                           | Purpose                                            |
| ---------------------------------- | -------------------------------------------------- |
| `index.html` and `public/404.html` | Résumé and error page                              |
| `src/`                             | Browser CSS and print control                      |
| `public/`                          | Icons and social preview image copied to the build |
| `tests/`                           | Chromium browser checks                            |
| `vite.config.js` and `vercel.json` | Static build and deployment settings               |

## Development

```bash
nvm install
npm ci
npm run dev
```

## Verification

```bash
npx playwright install --with-deps chromium
npm run lint
npm test
```

## Production

```bash
npm run build
npm start
```

Vercel builds the site with the Vite preset and serves `dist/`. The canonical URL defaults to `https://cv.epilef.app/`. Set `SITE_URL` to an absolute HTTPS URL when using a different production domain. GitHub Actions runs lint and the browser suite.
