import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { postPath, sortPosts } from '@/lib/posts';
import { t, type Lang } from '@/i18n';

export async function GET(context: APIContext) {
  const lang: Lang = 'en';
  const c = t(lang);

  const posts = sortPosts(
    await getCollection('writing', ({ data }) => data.lang === lang && data.draft !== true),
  );

  return rss({
    title: c.site.title,
    description: c.meta.writing.description,
    site: context.site ?? 'https://bryangallardo.dev',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postPath(post),
    })),
    customData: `<language>${lang}</language>`,
  });
}
