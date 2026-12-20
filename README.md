# Saint & Specter

Film-first website for [saintandspecter.com](https://saintandspecter.com). Cinematic AI short films, a directing portfolio, and the carried-over Archive features: Old Masters AI, Exhibitions, Marginalia, Support, and the Librarian welcome.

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
- SPA fallback: `/*` → `/index.html` (200)

## Media

All images and exhibition videos live under `public/media/`. No Lovable `/__l5e/` URLs are used.

WebP files that originally shipped with a `.png` extension are served as `.webp` so browsers receive the correct type:

- `public/media/old-masters/william-blake.webp`
- `public/media/old-masters/gustave-dore.webp`
- `public/media/marginalia/image-before-the-image.webp`
