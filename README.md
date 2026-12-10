# Curriculum vitae

Epilef Rodriguez is a Senior Software Engineer with deep frontend expertise and full-stack experience. He works as a Full-Stack Software Engineer at Kenect through Jobsity, building React and TypeScript frontends for core sales and service applications, developing SMS, email, and voice campaign workflows, and integrating REST APIs.

As Tech Lead at Achieve, he led frontend delivery across Achieve, Freedom Debt Relief, and Bills.com. He built shared components with Next.js, React, GraphQL, and Contentful and improved engineering workflows and release quality through shared frontend standards and automated testing with Jest.

## Technical skills

- **Frontend** — React, TypeScript, JavaScript, Next.js, Vue.js, and Redux
- **Backend** — Node.js, Express, REST APIs, GraphQL, PostgreSQL, and MongoDB
- **Delivery** — Automated testing with Jest and Playwright, Docker, and CI/CD

He is exploring AI-assisted development and agentic workflows in software engineering.

## Résumé site

The [published résumé](https://cv.epilef.app/) defaults to English at `/` (`index.html`). The Spanish version is at `/es/` (`es/index.html`). Both pages share the screen and A4 print styles in `src/resume.css`.

Contact Epilef by [email](mailto:epilef.rodriguez@gmail.com) or find him on [LinkedIn](https://www.linkedin.com/in/khanos/), [GitHub](https://github.com/Khanos), and his [personal site](https://www.epilef.app/).

| Location                           | Purpose                                            |
| ---------------------------------- | -------------------------------------------------- |
| `index.html` and `es/index.html`   | English and Spanish résumé pages                   |
| `public/404.html`                  | Custom error page                                  |
| `src/`                             | Browser CSS and print control                      |
| `public/`                          | Icons and social preview image copied to the build |
| `tests/`                           | Chromium browser checks                            |
| `vite.config.js` and `vercel.json` | Static build and deployment settings               |

## Development

Run `nvm install` from the repository root to use the Node version pinned in `.nvmrc`.

```bash
nvm install
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

## Verification

Install Chromium and its system dependencies, then run the same lint and browser checks as GitHub Actions. `npm test` builds the site before running Playwright. The factory gate runs the dependency install and checks through `bash factory/checks.sh`.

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

`npm start` previews the production build locally. Vercel uses the Vite preset, installs with `npm ci`, builds with `npm run build`, and serves `dist/`. Set `SITE_URL` to an absolute HTTPS URL to override the default canonical URL when deploying to a different production domain.
