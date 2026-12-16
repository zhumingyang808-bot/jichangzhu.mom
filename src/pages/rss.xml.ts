import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  return rss({
    title: '机场主 - 机场推荐、深度评测与选购指南',
    description: '好机场，经得起比较。提供 30 家品牌档案、套餐价格研究与 48 篇原创技术与评测长文。',
    site: context.site || 'https://jichangzhu.mom',
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: new Date(article.data.publishedAt),
      description: article.data.description,
      link: `/articles/${article.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
