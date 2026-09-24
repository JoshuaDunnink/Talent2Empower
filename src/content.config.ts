import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Knowledge-base articles (ticket G-01). Drafts render in `npm run dev` and in builds with
// PUBLIC_SHOW_DRAFTS=true (for review); a normal production build leaves them out.
const artikelen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikelen' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(155),
    audience: z.enum(['ouders', 'scholen', 'sportverenigingen']),
    author: z.string(),
    /** Publication date; set it when the article goes live, never before. */
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { artikelen };
