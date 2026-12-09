# Curriculum vitae

The résumé lives in `index.html`. Edit `src/resume.css` to change the screen or A4 print layout.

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

GitHub Pages publishes `dist/`. The workflow supplies the Pages base path and public URL. Set `SITE_URL` to the canonical HTTPS URL when building for another host. Set `PAGES_BASE_PATH` when the host serves the résumé from a subdirectory.
