import { z } from 'astro:content';

export const mapUpdateSchema = z.object({
  lat: z.string(),
  lon: z.string(),
  alt: z.string(),
});

export const layerFilterSchema = z.object({
  name: z.string(),
  filter: z.string(),
});

export const mapSectionschema = z.object({
  title: z.string().optional(),
  content: z.string(),
  mapUpdate: mapUpdateSchema.optional(),
  layerFilter: z.array(layerFilterSchema).optional(),
});


