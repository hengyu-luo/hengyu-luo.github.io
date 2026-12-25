import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per post: blog/<slug>/zh.md and/or blog/<slug>/en.md.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*/{zh,en}.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const home = defineCollection({
  loader: glob({ base: './src/content/home', pattern: '{zh,en}.md' }),
  // The bubble on your photo says where and when it was taken.
  schema: z.object({ photoPlace: z.string(), photoDate: z.string() }),
});

export const collections = { blog, home };
