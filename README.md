# Emeh Solomon Chiweike — Personal Website

A React/Vite personal website designed to serve as Emeh Solomon Chiweike's public professional identity.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

The GitHub Actions workflow builds the site and publishes the generated `dist/` directory. In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. Push to `main` to deploy.

## Before deployment

Replace every occurrence of:

```text
https://your-domain.com
```

with the real domain.

Also update the GitHub profile URL in `src/main.jsx` when the correct GitHub username/profile is available.

## Images

- `public/images/emeh-headshot.jpg` — main portrait
- `public/images/emeh-nestspot.jpg` — Nestspot work photo

## Next additions

The site is intentionally structured so future versions can add:

- Projects
- Detailed experience
- Certifications
- Awards
- Blog/articles
- Publications
- Speaking/events
- GitHub projects
- Individual project pages
- More structured data
