# pixellabs-site

A scalable static site for **PixelLabs** — a hub for our mobile apps with
landing, privacy, terms, and support pages per app.

Built with [Astro](https://astro.build) + TypeScript. Fully static output,
designed to deploy on Cloudflare Pages.

## Stack

- Astro 4 (static output)
- TypeScript (strict)
- Hand-rolled CSS — no UI framework

## Project structure

```
public/                       static assets (favicon, _headers)
src/
  apps.ts                     central app registry (name, tagline, contact, etc.)
  layouts/
    BaseLayout.astro          shell: <head>, header, footer
    AppLayout.astro           app shell: BaseLayout + per-app sub-nav
  components/
    Header.astro
    Footer.astro
    AppNav.astro
    LegalPrivacy.astro        privacy template, props-driven
    LegalTerms.astro          terms template, props-driven
  pages/
    index.astro               site home — lists all apps
    apps/
      folio/
        index.astro
        privacy-policy.astro
        terms.astro
        support.astro
      drobe/
        index.astro
        privacy-policy.astro
        terms.astro
        support.astro
  content/
    legal/
      privacy-template.md     canonical legal source text
      terms-template.md
  styles/
    global.css
astro.config.mjs
tsconfig.json
package.json
```

## Run locally

```bash
npm install
npm run dev          # http://localhost:4321
```

## Build

```bash
npm run build        # output in dist/
npm run preview      # serve the built site locally
```

## Deploy to Cloudflare Pages

1. Push this repo to GitHub.
2. In the Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the `pixellabs-site` repo.
4. Build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: 20 (set env var `NODE_VERSION=20`)
5. Save and deploy. Subsequent pushes to `main` redeploy automatically.

The `public/_headers` file ships sensible security headers and long-lived
cache control for hashed assets.

## Add a new app

1. Add an entry to `src/apps.ts`:
   ```ts
   apps.myapp = {
     slug: 'myapp',
     name: 'MyApp',
     tagline: '…',
     description: '…',
     contactEmail: 'support@pixellabs.app',
     legalUpdated: '2026-01-01',
   };
   ```
2. Duplicate `src/pages/apps/folio/` to `src/pages/apps/myapp/`.
3. In each of the 4 files, change the import line from
   `const app = apps.folio;` to `const app = apps.myapp;`.
4. Customize the landing copy in `index.astro` and the FAQs in `support.astro`.

The legal pages pick up the new app automatically — no edits needed.

## Updating legal text

The canonical text lives in `src/content/legal/*.md`. The Astro components in
`src/components/LegalPrivacy.astro` and `LegalTerms.astro` mirror those
templates with live prop substitution. If you change the policy wording, update
both the markdown source and the Astro component.

## License

© PixelLabs. All rights reserved.
