import type { Collection } from 'tinacms';
import {
  mapSectionFields,
} from './templates';
import {
  largeImage,
  previewImage,
  publishedDate,
  tags,
  title,
} from './sharedFields';

export const neighborHoodCollection: Collection = {
  name: 'neighborHoodCollection',
  label: 'Neighborhoods',
  path: 'src/content/neighborhoods',
  format: 'mdx',
  fields: [
    title,
    publishedDate,
    largeImage,
    previewImage,
    tags,
    ...mapSectionFields,
  ],
};
