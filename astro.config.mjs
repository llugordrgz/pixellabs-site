import { defineConfig } from 'astro/config';

// Static output — deploys to Cloudflare Pages with no adapter needed.
// Just point CF Pages at the `dist/` folder produced by `npm run build`.
export default defineConfig({
  site: 'https://pixellabs.app',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
