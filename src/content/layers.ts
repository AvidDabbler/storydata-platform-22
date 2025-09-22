import { z, defineCollection } from 'astro:content';

export const layerCollectionReference = z.object({
  name: z.string(),
  layerID: z.any(),
  url: z.string(),
  renderer: z.string().optional(),
  type: z.string(),
})

export const layersCollection = defineCollection({
  schema: layerCollectionReference
})


