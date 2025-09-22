import { z, defineCollection } from 'astro:content';

export const zTimelineColleciton = z.array(
  z.object({
    title: z.string(),
    label: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    description: z.string(),
  }))

export const timelineCollection = defineCollection({
  schema: zTimelineColleciton,
});
