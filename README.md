# Saint & Specter

Film-first website for [saintandspecter.com](https://saintandspecter.com). Mythic Gothic Cinema: cinematic AI short films, flagship series, a directing portfolio, a gallery of AI-assisted artworks, Old Masters AI, Marginalia, and support.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- React Router
- Static deploy on Netlify

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Netlify settings are in `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- `/exhibitions` redirects to `/series`
- `/archive` redirects to `/`
- SPA fallback: `/*` → `/index.html` (200)

## Media

All images live under `public/media/` and `public/gallery/`. Film thumbnails are stored locally in `public/media/films/`. Gallery artworks are listed in `src/data/gallery.ts`.

WebP files that originally shipped with a `.png` extension are served as `.webp` so browsers receive the correct type:

- `public/media/old-masters/william-blake.webp`
- `public/media/old-masters/gustave-dore.webp`

Marginalia leaf illustrations live in `public/media/marginalia/` as 1638×960 JPEGs, one plate per essay slug.
