import { getCollection } from 'astro:content';
import { sortByTitle } from './utils';

export const getAllChapters = async () => {
  const sections = await getCollection('chapters');
  if (sections.length == 0) {
    throw new Error('Section pages needs to be configured');
  } else {
    return sections.sort(sortByTitle);
  }
};

export const getChapter = async (slug: string) => {
  const sections = await getAllChapters();
  // @ts-ignore tina keys are not being added
  const section = sections.find((el) => el.slug == slug);
  return section;
};
