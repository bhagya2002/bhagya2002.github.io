# bhagya2002.github.io

Personal portfolio — React + Vite, deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev
```

## Edit content

All text (experience, projects, skills, links, motto) lives in `src/data.js`.
The résumé PDF is `public/Bhagya_Patel_Resume.pdf`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.
One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`npm run build` also copies `index.html` to `404.html` so deep links like `/work` load correctly on GitHub Pages.
