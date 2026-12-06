# Marlon Amos Makuyana

Personal site for Marlon Amos Makuyana. Static, built with Vite and React.

The page is a dark field. Each build has its own colour: fire for Felonzo Fireplaces, gold for FelonzoBuy, green for SmartStock, blue for StudyChommie. The hero is a moving grate in those four colours. The direction is written in [DESIGN.md](DESIGN.md).

## Run it on Windows Git Bash

Install [Node.js 22](https://nodejs.org/) (the current LTS is fine). Open Git Bash in this folder.

```bash
npm install
npm run dev
```

Open the address Vite prints, usually http://localhost:5173.

Stop the server with `Ctrl+C`.

Check the production build:

```bash
npm run build
npm run preview
```

`npm run build` writes the site to `dist/`.

## Edit the content

All of the words, links and preview copy live in `src/site.ts`. You do not need to touch the components.

At the top of that file:

| Field | What to put |
| --- | --- |
| `email` | `you@domain.com` |
| `linkedin` | `https://www.linkedin.com/in/your-handle` |
| `whatsapp` | Digits only, country code, no plus. Example: `27820000000` |
| `photo` | Save a picture in `public/`, then set `"/portrait.jpg"` |
| `url` | The live address, such as `https://your-name.vercel.app`. This fills the canonical link and the social image URL |

Empty email, LinkedIn, WhatsApp and photo stay visible as placeholders so you can see what is missing. GitHub is already set to https://github.com/makuyana.

Project order is the order of the `projects` array. Listing titles, the WhatsApp thread and the classroom week are in the same file. Those scenes are previews, not live shops or classes.

The four section colours are `palette` at the top of `src/site.ts`. Each project uses `color` and `ink` from that palette.

## Deploy for free

The build is a static `dist/` folder. Pick one host.

### Vercel

1. Push this repo to GitHub.
2. Sign in at [vercel.com](https://vercel.com) with GitHub.
3. Add New, then Project, and import the repo.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Deploy. Vercel gives you a `https://….vercel.app` address.
6. Put that address in `url` in `src/site.ts` and push again, so the social preview uses a full image link.

No `BASE_PATH` is required. Leave it unset.

### Netlify

1. Sign in at [netlify.com](https://www.netlify.com) with GitHub.
2. Add new site, then Import an existing project, and choose the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy. Put the `https://….netlify.app` address in `url` in `src/site.ts`.

### GitHub Pages

The workflow in `.github/workflows/pages.yml` builds with `BASE_PATH=/marlon-makuyana-portfolio/` and publishes `dist/`.

1. On GitHub, open Settings, then Pages.
2. Build and deployment source: GitHub Actions.
3. Push to `main`. The Pages action runs and prints a URL like `https://makuyana.github.io/marlon-makuyana-portfolio/`.
4. Put that URL in `url` in `src/site.ts`.

If you rename the repository, change `BASE_PATH` in the workflow to `/the-new-name/`. Vercel and Netlify ignore that variable.

## Notes

- Motion uses one easing curve and respects `prefers-reduced-motion`. Smooth scrolling runs for a mouse. Phones keep native scrolling.
- The hearth drawing is a canvas. It pauses when it is off screen.
- Favicon: `public/favicon.svg`. Social image: `public/og.png`.
