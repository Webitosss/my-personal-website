import type { CollectionEntry } from 'astro:content';
import { localePath } from '@/i18n';

export type Post = CollectionEntry<'writing'>;

export function postSlug(post: Post): string {
  return post.id.split('/').pop() ?? post.id;
}

export function postPath(post: Post): string {
  return localePath(`/writing/${postSlug(post)}/`, post.data.lang);
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
