# bradfrere.co

Portfolio site for Brad Frere. Built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## Editing content
- All copy and project data: `src/data/site.json`
- Images: `src/assets/projects/<project-slug>/` (originals; Astro makes web sizes at build)
- Add a project: add a folder of images + an entry in `site.json` (`order`, `projects`)

## Commands
- `npm install` then `npm run dev` for a local preview
- `npm run build` outputs the static site to `dist/`

## Hosting
Cloudflare Pages: build command `npm run build`, output directory `dist`.
Every push to `main` deploys; other branches get preview URLs.
