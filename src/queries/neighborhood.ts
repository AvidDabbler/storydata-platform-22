import { getCollection } from 'astro:content';
import { sortByTitle } from './utils';


export const getAllNeighborhoods = async () => {
  const sections = await getCollection('neighborhoods');
  if (sections.length == 0) {
    throw new Error('Section pages needs to be configured');
  } else {
    return sections.sort(sortByTitle);
  }
};


