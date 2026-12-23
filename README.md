# Thomas S. Yekee | Portfolio

Personal portfolio of **Thomas S. Yekee**, Software Engineer and Web Developer in Kigali, Rwanda.

Live site: https://tyekee8-creator.github.io/My_Portfolio_Site/

## Stack

React 19, Vite, Tailwind CSS 4, Lucide icons, Simple Icons (brand logos), Inter (self-hosted).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/My_Portfolio_Site/
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Editing content

All text, projects, skills and links live in `src/data/site.js`.

Each project supports optional fields that only render when present:

| Field | Effect |
| --- | --- |
| `image` | A screenshot in `public/projects/`, e.g. `'projects/ags.webp'`, replaces the placeholder visual |
| `repo` | Shows a GitHub button |
| `stack` | Lists the technologies used |

To add a project, copy an existing entry in the `projects` array.

## Deployment

### Firebase Hosting (shareable `web.app` link)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # choose your project; public directory: dist; single-page app: No; do not overwrite firebase.json or index.html
# edit VITE_SITE_URL in .env.firebase to https://<your-project-id>.web.app
npm run deploy:firebase
```

`npm run build:firebase` builds for the site root; `firebase deploy --only hosting` publishes `dist/`.

### GitHub Pages (optional)

Pushing to `main` runs `.github/workflows/deploy.yml`. Set **Settings > Pages > Source** to **GitHub Actions** once.
The default build (`npm run build`) uses the base path in `.env`. Delete the workflow if you only want Firebase.

## Backup

`legacy/` holds the original single-file site (`index.original.html`), its README and the original resume PDF.
