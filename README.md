# Recipe Blog (React + Vite + Tailwind)

A clean, user-friendly recipe blog built with React and Tailwind CSS. Browse recipes, filter by category/cuisine, search by ingredient or keyword, and read detailed recipes with ingredients, steps, and nutrition. Includes blog, about, and contact pages.

## Scripts

- dev: Start local dev server
- build: Production build
- preview: Preview build locally

## Local Development

```bash
npm install
npm run dev
```

## Deploy

This is a single-page app (SPA). Ensure 404 rewrites to `index.html`.

- Vercel: Vite preset (build: `vite build`, output: `dist`)
- Netlify: Add a `_redirects` file with `/* /index.html 200`

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router

## Future Enhancements

- Connect a CMS (Sanity or Contentful)
- Real images and forms (Netlify forms or serverless)
- Newsletter provider
