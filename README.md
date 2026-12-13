<p align="center">
  <img src="docs/atom-banner.svg" width="520" alt="Atom" />
</p>

<h1 align="center">Atom Website</h1>

<p align="center">
  Product website for <a href="https://github.com/absmach/atom">Atom</a>, the open-source Rust backend from
  <a href="https://www.absmach.eu/">Abstract Machines</a>.
</p>

<p align="center">
  <a href="https://www.absmach.eu/docs/atom/">Documentation</a> ·
  <a href="https://github.com/absmach/atom">Atom repository</a>
</p>

---

## Run locally

Use Node.js 20 or newer to build the site. The preview server and checks also
use Python 3. No package installation is required.

```sh
npm run dev
```

Open [localhost:4173](http://localhost:4173/). After editing a source file,
run `npm run build` in another terminal and refresh the browser.

For an offline preview, run `node atom/src/build.mjs` and open
`atom/dist/index.html` directly. The console, policy playground, and product
walkthroughs use fictional data and run entirely in the browser.

## Edit the site

| Source | Contents |
| --- | --- |
| [build.mjs](atom/src/build.mjs) | Page layout, navigation, homepage, quickstart, developer hub, and security page |
| [components.mjs](atom/src/components.mjs) | Shared links, icons, guide sections, and code samples |
| [stories.mjs](atom/src/stories.mjs) | Homepage sections, platform, use cases, deployment, and About |
| [products.mjs](atom/src/products.mjs) and [walkthroughs.mjs](atom/src/walkthroughs.mjs) | Product copy, API examples, interactive steps, and reference diagrams |
| [hardware.mjs](atom/src/hardware.mjs) and [visuals.mjs](atom/src/visuals.mjs) | SVG illustrations for both themes |
| [static/](atom/src/static/) | Styles, browser scripts, logos, and fonts |

## Check and publish

Run `npm run check` to rebuild the site and check JavaScript syntax, page
metadata, local links, fragments, and assets. For changes to interactive
examples, test both themes and keyboard navigation on the affected pages.

Cloudflare Workers builds `main` with `npm run build` and runs `npx wrangler deploy`
from the repository root. [wrangler.jsonc](wrangler.jsonc) points the
`atom-website` Worker at `atom/dist/` for [atom.absmach.eu](https://atom.absmach.eu/).
After building, run `npx wrangler deploy --dry-run` to check the configuration
without publishing.

The build replaces `atom/dist/` each time. Keep the
[Geist font license](atom/src/static/assets/Geist-LICENSE.txt) with the fonts.

## Link previews

Each page has its own title, description, and canonical URL. All pages share
the [preview image](atom/src/static/assets/og-image.png). To refresh it, run
`npm run build` and capture [the card template](scripts/og-card.html) at
1200 × 630 pixels. With Playwright and its Chromium browser installed, run

```sh
npx playwright screenshot --viewport-size=1200,630 \
  "file://$PWD/scripts/og-card.html" atom/src/static/assets/og-image.png
npm run check
```
