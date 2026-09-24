import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

// Only published articles (not drafts, with a publication date) go into the feed.
export async function GET(context: APIContext) {
  const articles = (
    await getCollection('artikelen', ({ data }) => !data.draft && !!data.date)
  ).sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime());
  return rss({
    title: 'Talent2Empower kennisbank',
    description:
      'Artikelen voor ouders, scholen en sportverenigingen over hoogbegaafde en sensitieve kinderen.',
    site: context.site!,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.date,
      link: `/kennisbank/${article.id}/`,
    })),
    customData: '<language>nl-nl</language>',
  });
}
