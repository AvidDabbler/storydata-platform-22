import { z, defineCollection } from 'astro:content';

export const chaptersAstroCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    publishedDate: z.string(),
    snippet: z.string(),
    largeImage: z.string(),
    previewImage: z.string(),
    category: z.string(),
    tags: z.string().array(),
    body: z.string(),
    nextArticle: z.string(),
  }),
});
