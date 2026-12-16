import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const isProdIndexable = process.env.PUBLIC_INDEXABLE === 'true';
  const body = isProdIndexable
    ? `User-agent: *\nAllow: /\n\nSitemap: https://jichangzhu.mom/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
