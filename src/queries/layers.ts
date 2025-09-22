import { getCollection } from 'astro:content';

export const getAllLayers = async () => {
  const sections = await getCollection('layers');
  return sections
};

