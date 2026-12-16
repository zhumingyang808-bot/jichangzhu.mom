import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BRANDS, isBrandIndexable } from './src/data/brands';

const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';
const outDir = isProdIndexable ? './dist-prod' : './dist';
const nonIndexableBrandPaths = new Set(
  BRANDS.filter((b) => !isBrandIndexable(b)).map((b) => `/brands/${b.id}/`)
);

export default defineConfig({
  site: 'https://jichangzhu.mom',
  output: 'static',
  outDir,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname.startsWith('/search')) return false;
        if (pathname === '/404/' || pathname === '/404.html') return false;
        if (nonIndexableBrandPaths.has(pathname)) return false;
        return true;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
