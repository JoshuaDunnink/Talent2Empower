import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'artikelen'>;
export type Audience = Article['data']['audience'];

export const audiences: { id: Audience; label: string; cta: { href: string; label: string } }[] = [
  {
    id: 'ouders',
    label: 'Voor ouders',
    cta: { href: '/contact/?voor=ouders', label: 'Plan een kennismakingsgesprek' },
  },
  {
    id: 'scholen',
    label: 'Voor scholen',
    cta: { href: '/contact/?voor=scholen', label: 'Plan een adviesgesprek voor uw school' },
  },
  {
    id: 'sportverenigingen',
    label: 'Voor sportverenigingen',
    cta: { href: '/contact/?voor=sport', label: 'Plan een gesprek over uw trainers' },
  },
];

export const audienceById = (id: Audience) => audiences.find((a) => a.id === id)!;

/** Drafts show in dev and in review builds (PUBLIC_SHOW_DRAFTS=true), never in a normal build. */
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

/** Visible articles, newest first; drafts (no date) last. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('artikelen', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));
}

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
