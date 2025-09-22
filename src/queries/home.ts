import { getCollection } from 'astro:content';

export const getHomePage = async () => {
  const homePage = await getCollection('home');
  if (homePage.length == 0) {
    throw new Error('Home page needs to be configured');
  } else {
    return homePage[0];
  }
};
