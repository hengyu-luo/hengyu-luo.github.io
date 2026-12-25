import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type Post = {
  slug: string;
  lang: Lang;
  /** Every language this post is written in. */
  langs: Lang[];
  entry: CollectionEntry<'blog'>;
};

/** All posts, newest first. Drafts appear in `npm run dev` but never in a build. */
export async function getPosts(): Promise<Post[]> {
  const entries = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  const split = entries.map((entry) => {
    const [slug, lang] = entry.id.split('/') as [string, Lang];
    return { slug, lang, entry };
  });
  return split
    .map((post) => ({
      ...post,
      langs: split.filter((other) => other.slug === post.slug).map((other) => other.lang),
    }))
    .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

/** One entry per post: the reader's language when it exists, otherwise the other one. */
export async function listPosts(lang: Lang): Promise<Post[]> {
  return (await getPosts()).filter((post) => post.lang === lang || !post.langs.includes(lang));
}
