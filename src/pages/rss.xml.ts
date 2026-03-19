import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const articles = await getCollection('microtrends');
  const sorted = articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: 'Microtrends Healthcare',
    description: 'Spotting the small signals that reshape healthcare before they become obvious.',
    site: context.site!.toString(),
    items: sorted.map((article) => ({
      title: article.data.title,
      description: article.data.signal,
      link: `/microtrends/${article.id}/`,
      pubDate: article.data.date,
      categories: [article.data.category],
    })),
  });
}
