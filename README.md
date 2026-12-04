# NEXORA

NEXORA is a frontend electronics storefront with a six-category 3D showcase,
an interactive product catalog, and a PC builder. It runs as a static
single-page application.

- Detailed implementation report · [PDF](docs/NEXORA-UI-Reverse-Engineering-Report.pdf) · [Word](docs/NEXORA-UI-Reverse-Engineering-Report.docx)
- [Live Vercel demo](https://revenggevent.vercel.app/)

## Tech stack

Versions below are the versions resolved in [package-lock.json](package-lock.json).

| Layer | Technology | Role |
| --- | --- | --- |
| Runtime and dependencies | Node.js 24.x, npm | Local and Vercel builds use Node 24. npm installs the exact dependency tree from the lockfile. |
| UI | React and React DOM 19.3.1 | Render the storefront, catalog, product overlays, and PC builder. |
| Language | TypeScript 5.8.3 | Strict type checking for application code and build configuration. |
| Build | Vite 7.3.8, official React plugin 4.7.0 | Dev server, React Fast Refresh, production bundling, route splitting, and content-hashed assets. |
| Styling | Tailwind CSS 4.3.5 with its Vite plugin | Responsive utilities, theme tokens, and shared CSS. |
| Routing | React Router DOM 7.18.7 | Browser history routing and shareable catalog searches and filters. |
| Animation | Motion 12.43.0 | Spotlight scroll transforms, the Why Nexora word reveal, and collection transitions. |
| Graphics | Three.js 0.164.1 and WebGL | Curved gallery panels, reflections and particles, and the PC builder's interactive assembly viewport. |
| Icons and typography | Lucide React 0.511.0, Inter, Fira Code, Instrument Serif | Icon components and fonts loaded through Google Fonts. |
| Store state | React Context | In-session demo sign-in, cart, wishlist, and notifications. Refreshing the page resets that state. |
| Product data | TypeScript modules and local image assets | Product names, specs, INR prices, categories, inventory copy, and part compatibility data ship with the frontend. |
| Hosting | Vercel static deployment | Serves the Vite output from `dist`, including the route fallback for direct browser requests. |

Demo sign-in and shopping flows run in the browser. The project has no backend,
database, payment integration, live inventory feed, or required environment variables.
All Explore products have an INR price. PC Builder parts use illustrative
specifications, prices, and power estimates. The builder uses these values to
calculate the running total, check power supply capacity, and price the demo cart.

## Run locally

Use Node.js 24.x and npm, then run these commands from the repository root.

```sh
npm ci --include=dev
npm run dev
```

Vite prints the local development URL, normally `http://localhost:5173`.
To type-check, build, and preview the production output locally, run:

```sh
npm run build
npm run preview
```

`npm run build` runs `tsc -b` before Vite. The resulting
`dist/index.html` is the app entry point, `dist/assets/` contains
content-hashed bundles and imported images, and Vite copies `public/` into
the output directory.

## Pages and source layout

| Route | Features |
| --- | --- |
| `/` | Three.js category gallery with a drag ring and a photo fallback, Why Nexora, Departments, The Edit, and the Spotlight product reel. |
| `/explore` | Search, category and brand filters, price and rating filters, sorting, and pagination. |
| `/explore?filter=editors-picks` | The products featured in The Edit's Edit Topics tab. |
| `/explore?sort=popular` | Catalog sorted by popularity. |
| `/explore?filter=new` | New In catalog landing. |
| `/pc-builder` | Eight component slots, compatibility checks, power estimates, and a 3D assembly preview. |
| `/offers` | Offers and featured deals. |

- [src/App.tsx](src/App.tsx) defines routes and the shared storefront shell.
- [src/pages](src/pages) contains the page components.
- [src/components/home](src/components/home) contains the homepage sections and 3D gallery.
- [src/data](src/data) contains catalog and category data shared by the homepage, Shop menu, and Explore.
- [src/context/StoreContext.tsx](src/context/StoreContext.tsx) holds the demo store state.
- [src/builder](src/builder) contains compatibility rules, model generation, the scene, and component renders.
- [public/images](public/images) contains locally hosted product and category photography.

## Deploy to Vercel

Import this GitHub repository into Vercel and select the repository root as
the Root Directory. Use `main` for production builds of this release.
The existing project originally deployed `feat/nexora-skeleton`. Check
the Vercel Production Branch setting before expecting a push to `main`
to update the production domain.

| Setting | Value |
| --- | --- |
| Root Directory | Repository root, where `package.json` and `vercel.json` live |
| Framework Preset | Vite |
| Node.js Version | 24.x, declared in `package.json` |
| Install Command | `npm ci --include=dev` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment variables | None required |

[vercel.json](vercel.json) sets the framework, commands, output directory,
SPA rewrite, and asset cache policy. Direct requests to pages such as
`/explore` and `/pc-builder` load `index.html` for React Router to handle.
The rewrite excludes asset paths so missing images and bundles return file
errors. Content-hashed files under `/assets/` can be cached for a year.
Explore, Offers, PC Builder, and the Three.js carousel load in separate bundles.

Push the commit containing these settings to the connected production branch,
or use a preview branch to validate first. In Vercel, confirm the deployment
shows the intended Git commit and open its deployment URL. Check `/`,
`/explore?category=smartphones`, `/pc-builder`, and `/offers` directly,
including a page refresh. If deploying with the CLI, run `vercel login`,
`vercel link`, and `vercel deploy` to create a preview. Use
`vercel deploy --prod` when that deployment should go live.

### Troubleshooting a successful build with a 404

An earlier deployment returned HTTP 200 for `/favicon.svg` and category
images while `/` and `/index.html` returned 404. That pattern pointed to
Vercel serving the contents of `public/` without the built Vite entry point.
The deployment of commit `a0af230` restored the homepage and direct requests
to Explore, PC Builder, and Offers. [Vercel deployment record](https://vercel.com/karate-bear/revenggevent/5hEAa5sTCTEMjQ7jsEKeff8ieEyK)

1. Open the latest production deployment and check its Git commit. Git-based deployments can only build code that has been pushed to the connected repo.
2. Check that the Root Directory is the repository root and that the build log shows `npm run build` emitting `dist/index.html`. The Output Directory should be `dist`.
3. If the deployment URL works but the production domain still returns 404, check the project domain assignment and which deployment is marked as production.
4. If the homepage works but direct page requests return 404, check that the deployed commit includes the SPA rewrite in `vercel.json`.

Vercel references for [Vite deployments](https://vercel.com/docs/frameworks/frontend/vite),
[build settings](https://vercel.com/docs/builds/configure-a-build), and
[investigating 404 responses](https://vercel.com/kb/guide/why-is-my-deployed-project-giving-404).
