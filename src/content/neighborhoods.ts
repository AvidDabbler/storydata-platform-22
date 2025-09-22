import { z, defineCollection } from 'astro:content';
import { mapSectionschema, mapUpdateSchema } from './map';

export const neighborHoodAstroCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    publishedDate: z.date(),
    largeImage: z.string(),
    previewImage: z.string(),
    tags: z.array(z.string()),
    mapStart: mapUpdateSchema,
    mapSections: z.array(mapSectionschema).optional(),
    layers: z.array(z.object({
      layerID: z.string(),
      layerName: z.string(),
    })).optional(),
  }),
});
